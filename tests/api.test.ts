import { Database } from 'bun:sqlite'
import { expect, test } from 'bun:test'
import app from '../src/worker/index'

const routes = ['/api/contact']

/** The smallest stand-in for a D1 binding: real SQLite, no network. */
function sqliteD1() {
  const sqlite = new Database(':memory:')
  const db = {
    prepare: (sql: string) => {
      const statement = sqlite.prepare(sql)
      const call = (args: unknown[]) => ({
        first: async () => statement.get(...(args as never[])) ?? null,
        run: async () => {
          statement.run(...(args as never[]))
          return { success: true }
        },
      })
      return { ...call([]), bind: (...args: unknown[]) => call(args) }
    },
  } as unknown as D1Database
  return { db, sqlite }
}

test('malformed public form input is rejected with JSON rather than a server error', async () => {
  for (const route of routes) {
    for (const body of ['null', '[]', '{}', '{', '{"email": {}}']) {
      const response = await app.request(`https://example.test${route}`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body,
      })
      expect(response.status).toBeGreaterThanOrEqual(400)
      expect(response.status).toBeLessThan(500)
      expect((await response.json()).error).toBeString()
    }
  }
})

test('oversized requests and unknown API routes never fall through to HTML', async () => {
  const oversized = await app.request(`https://example.test${routes[0]}`, {
    method: 'POST',
    body: 'x'.repeat(20_000),
  })
  expect(oversized.status).toBe(413)
  const missing = await app.request('https://example.test/api/missing')
  expect(missing.status).toBe(404)
  expect((await missing.json()).error).toBeString()
})

test('a filled honeypot answers like a send but never calls the email API', async () => {
  const { db } = sqliteD1()
  let calls = 0
  const original = globalThis.fetch
  globalThis.fetch = (async () => {
    calls += 1
    return new Response(JSON.stringify({ id: 'stub' }), { status: 200 })
  }) as typeof fetch
  try {
    const response = await app.request(
      'https://example.test/api/contact',
      {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', 'cf-connecting-ip': '198.51.100.4' },
        body: JSON.stringify({ name: 'Bot', email: 'bot@example.com', message: 'buy now', _gotcha: 'http://spam.example' }),
      },
      { RESEND_API_KEY: 'test', DB: db } as never,
    )
    expect(await response.json()).toEqual({ ok: true })
    expect(calls).toBe(0)
  } finally {
    globalThis.fetch = original
  }
})

test('the per-IP budget stops the fourth message inside the hour', async () => {
  const { db, sqlite } = sqliteD1()
  let emails = 0
  const original = globalThis.fetch
  globalThis.fetch = (async () => {
    emails += 1
    return new Response(JSON.stringify({ id: 'stub' }), { status: 200 })
  }) as typeof fetch
  try {
    const send = (message: string) =>
      app.request(
        'https://example.test/api/contact',
        {
          method: 'POST',
          headers: { 'Content-Type': 'application/json', 'cf-connecting-ip': '203.0.113.7' },
          body: JSON.stringify({ name: 'Someone', email: 'someone@example.com', message, _gotcha: '' }),
        },
        { RESEND_API_KEY: 'test', DB: db } as never,
      )

    for (const n of [1, 2, 3]) {
      const ok = await send(`message ${n}`)
      expect(ok.status).toBe(200)
    }

    const blocked = await send('message 4')
    expect(blocked.status).toBe(429)
    expect((await blocked.json()).error).toBeString()
    expect(blocked.headers.get('retry-after')).not.toBeNull()
    expect(emails).toBe(3)

    const row = sqlite.query('SELECT ip, count FROM contact_rate').get() as { ip: string; count: number }
    expect(row.ip).toBe('203.0.113.7')
    expect(row.count).toBe(4)
  } finally {
    globalThis.fetch = original
  }
})
