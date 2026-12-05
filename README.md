# Portfolio

A personal site for a designer or developer: a counted preloader, an
oversized name, a services marquee, a selected-work grid with parallax and a
cursor-following label, an about teaser, an expanding services list, rotating
principles and a contact section with a working form. Each project has a
case-study page with a next-project link, and there is a full about page.

## Run it

```sh
bun install
bun run dev        # http://localhost:5173
bun run build      # dist/client (assets) + dist/portfolio/index.js (Worker)
```

## Make it yours

- `src/data/site.ts` is the whole site: your name, role, location, socials,
  projects, services, principles and experience. Images live in
  `public/images`; each project has one cover and the case-study page crops it
  for detail shots until you add more.
- `src/app/pages/*` are the three pages; `src/app/components/motion.tsx` holds
  the reusable animation pieces (masked line reveals, parallax, magnetic
  buttons, the rotating badge).
- `src/styles.css` holds the tokens: a paper canvas, ink text, one electric
  accent, Bricolage Grotesque for display type. Everything rounded is a
  squircle via `corner-shape`; true circles use `.round`.
- `src/worker/index.ts` receives the contact form at `/api/contact` and sends
  it through Resend (`POST api.resend.com/emails`). Put `RESEND_API_KEY` in
  Sites → Secrets; `CONTACT_TO` (default: the address in `src/data/site.ts`) and
  `CONTACT_FROM` are optional. Until the key exists the endpoint answers 503, so
  the form never claims a message was sent when it was not.
- Spam: a hidden `_gotcha` field (honeypot, named so browser and extension
  autofill never fills it) is answered with a fake success and drops the
  message. Each IP gets 3 sends per hour, counted in the D1 `DB` binding's
  `contact_rate` table (created on first use) with one atomic upsert per
  attempt. Over the budget the endpoint answers 429 with `retry-after`.

Motion respects `prefers-reduced-motion`, and the preloader runs once per tab.

## Deploy with Freebuff Sites

`deploy.json` points at the build output. After `bun run build`, deploy with
the `sites_deploy` tool from this directory.
