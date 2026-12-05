import { Hono } from 'hono'
import { bodyLimit } from 'hono/body-limit'

type Env = {
  ASSETS: Fetcher
  /** D1 database that stores the per-IP counters. Attached by Sites as `DB`. */
  DB?: D1Database
  /** Resend API key. Set it in Sites → Secrets; without it the form answers 503. */
  RESEND_API_KEY?: string
  /** Inbox that receives the messages. Defaults to the address printed on the site. */
  CONTACT_TO?: string
  /** Verified Resend sender. onboarding@resend.dev only delivers to the Resend account owner. */
  CONTACT_FROM?: string
}

/** Per-IP budget: 3 messages per window, well under Resend's 100/day free cap. */
const WINDOW_MS = 60 * 60 * 1000
const MAX_PER_WINDOW = 3
/** A name no autofill heuristic recognises, so only a bot ever fills it in. */
const HONEYPOT = '_gotcha'

const app = new Hono<{ Bindings: Env }>()

app.use('/api/*', bodyLimit({ maxSize: 16 * 1024, onError: (c) => c.json({ error: 'Request is too large.' }, 413) }))

app.get('/api/health', (c) => c.json({ ok: true }))

function escapeHtml(value: string) {
  return value
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;')
}

let schema: Promise<unknown> | null = null

function ensureSchema(db: D1Database) {
  schema ??= db
    .prepare('CREATE TABLE IF NOT EXISTS contact_rate (ip TEXT PRIMARY KEY, window_start INTEGER NOT NULL, count INTEGER NOT NULL)')
    .run()
    .catch((error) => {
      schema = null
      throw error
    })
  return schema
}

/**
 * Counts this attempt against the caller's IP in one atomic upsert: a stale
 * window starts over, a live one increments, and the result says whether the
 * message fits in the budget. Fails open so a broken counter never loses mail.
 */
async function takeQuota(db: D1Database | undefined, ip: string): Promise<{ allowed: boolean; retryAfter: number }> {
  if (!db) return { allowed: true, retryAfter: 0 }
  const now = Date.now()
  try {
    await ensureSchema(db)
    const row = await db
      .prepare(
        `INSERT INTO contact_rate (ip, window_start, count) VALUES (?1, ?2, 1)
         ON CONFLICT(ip) DO UPDATE SET
           count = CASE WHEN contact_rate.window_start > ?3 THEN contact_rate.count + 1 ELSE 1 END,
           window_start = CASE WHEN contact_rate.window_start > ?3 THEN contact_rate.window_start ELSE ?2 END
         RETURNING window_start, count`,
      )
      .bind(ip, now, now - WINDOW_MS)
      .first<{ window_start: number; count: number }>()

    if (row && row.count > MAX_PER_WINDOW) return { allowed: false, retryAfter: Math.ceil((row.window_start + WINDOW_MS - now) / 1000) }
    return { allowed: true, retryAfter: 0 }
  } catch (error) {
    console.error('rate limit store unavailable', error)
    return { allowed: true, retryAfter: 0 }
  }
}

// Contact form: honeypot + per-IP budget, then Resend's REST API so the message
// lands in the owner's inbox and replies go straight back to the sender.
app.post('/api/contact', async (c) => {
  const env = c.env
  const body = await c.req.json<Record<string, unknown>>().catch(() => null)

  // A filled honeypot gets the same answer as a real send, so the bot moves on
  // while no email is sent and no quota is spent.
  const bait = body?.[HONEYPOT]
  if (typeof bait === 'string' && bait.trim()) return c.json({ ok: true })

  if (typeof body?.email !== 'string' || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(body.email)) return c.json({ error: 'Enter a valid email address.' }, 400)
  if (typeof body.message !== 'string' || !body.message.trim() || body.message.length > 2000) return c.json({ error: 'Write a few words about the project.' }, 400)

  const email = body.email.trim().slice(0, 254)
  const message = body.message.trim()
  const name = typeof body.name === 'string' && body.name.trim() ? body.name.trim().replace(/\s+/g, ' ').slice(0, 100) : 'Someone'

  if (!env.RESEND_API_KEY) return c.json({ error: 'The form is not connected to an inbox yet. Email me directly in the meantime.' }, 503)

  const quota = await takeQuota(env.DB, c.req.header('cf-connecting-ip') ?? 'unknown')
  if (!quota.allowed) {
    return c.json(
      { error: 'That is a lot of messages from one place. Try again later, or email me directly.' },
      429,
      quota.retryAfter > 0 ? { 'retry-after': String(quota.retryAfter) } : undefined,
    )
  }

  const sent = await fetch('https://api.resend.com/emails', {
    method: 'POST',
    headers: { authorization: `Bearer ${env.RESEND_API_KEY}`, 'content-type': 'application/json' },
    body: JSON.stringify({
      from: env.CONTACT_FROM ?? 'Portfolio <onboarding@resend.dev>',
      to: [env.CONTACT_TO ?? 'moch.iqbaldc@gmail.com'],
      reply_to: email,
      subject: `Portfolio message from ${name}`,
      text: `${name} <${email}>\n\n${message}`,
      html: `<p><strong>${escapeHtml(name)}</strong> &lt;${escapeHtml(email)}&gt;</p><p>${escapeHtml(message).replace(/\n/g, '<br>')}</p>`,
    }),
  })

  if (!sent.ok) {
    console.error('resend rejected the message', sent.status, await sent.text().catch(() => ''))
    return c.json({ error: 'Could not send the message right now. Try again, or email me directly.' }, 502)
  }

  return c.json({ ok: true })
})

app.all('/api/*', (c) => c.json({ error: 'Not found.' }, 404))

app.all('*', (c) => c.env.ASSETS.fetch(c.req.raw))

export default app
