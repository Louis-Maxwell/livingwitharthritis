# Living With Arthritis

[![CI](https://github.com/Louis-Maxwell/livingwitharthritis/actions/workflows/ci.yml/badge.svg?branch=main)](https://github.com/Louis-Maxwell/livingwitharthritis/actions/workflows/ci.yml)

Charity website for Living With Arthritis: free, clinically reviewed arthritis guides, condition explainers, exercise pages and a blog for people in the UK. Vite + React + TypeScript, hosted on Lovable as a static front-end.

Live URL: https://livingwitharthritis.org.uk

Living With Arthritis is a registered charity in England and Wales (no. 1218461), based in Oswestry.
We are independent of Arthritis UK. Clinical content is reviewed by HCPC-registered clinician PH128483.

A member/admin backend will return later when traffic grows. Until then the public site is static: guides, conditions, donate pages and the blog snapshot in src/data/.

## Run locally

Prerequisites: Node.js ^22.13.0, ^24.0.0, or 26+ (see the `engines` field in `package.json`).

    npm ci
    npm run dev

Open http://localhost:8080

    npm run build
    npm run lint
    npm run seo:ai-identity

Copy .env.example to .env.local if you need Stripe, PayPal or analytics keys. Never commit .env.local.

## Project layout

- `src/` - site code: pages, components, data and content
- `public/` - static assets, robots.txt, _redirects
- `scripts/` - build, SEO and integrity tooling
- `docs/` - documentation: `docs/planning/` (roadmaps and plans), `docs/reports/` (audits and status reports), `docs/archive/` (retired material)
- `e2e/`, `tests/` - Playwright and Vitest suites

## What still works without a backend

- Homepage, about, donate, zakat appeal, guides, conditions and the static blog
- Stripe/PayPal donate UI (hosted payment link via VITE_STRIPE_DONATE_URL, otherwise email)
- Contact, appointment, volunteer and partnership forms open a mailto draft to info@ (never claim automatic delivery success)
- Help chat uses local UK-safe canned answers only (no Worker streaming API)
- Site search is client-side; Cloudflare Worker APIs were removed (see docs/archive/CLOUDFLARE-API-REMOVED.md)

Admin, sign-in, comments, forum, appointments, CMS and article audio are paused.

## Identity checks

npm run seo:ai-identity asserts charity 1218461, independence from Arthritis UK, clinician HCPC PH128483, and Bytespider Disallow: / in public/robots.txt. The Oswestry registered address is intentionally not published on the public site.

## Contributing

See CONTRIBUTING.md. Agent rules live in AGENTS.md. Report security issues privately via SECURITY.md.

## License

MIT - see LICENSE.

## Production hosting

**Lovable only** for the live site today. Soft-404 mitigation uses prerendered HTML, public/_redirects and static redirect stubs. See docs/STATIC-HOSTING.md and docs/GSC-INDEXING-FIX.md.

## SEO resources

SEO research and working notes are maintained in the project’s private workspace. Do not publish shared or access-token URLs in this repository.