# Mobile render check

Loads prerendered routes in headless Chromium at mobile viewports and
fails on JavaScript errors, blank hydration, missing/duplicate visible
`<h1>`, horizontal overflow, sub-16px main text, or a same-origin
document/JS/CSS response of 400 or above. The static gates verify the
HTML on disk; this check verifies what a phone actually renders.

Script: `scripts/check-mobile-render.mjs`. It reuses the Puppeteer
driver the prerender build already requires — no new dependency — and
serves the built `dist/` from a local static server. External requests
are aborted, so it makes no calls to production and uses no hosting
credits.

## Run it

```sh
npm run build:prerender
npm run check:mobile-render                    # ~30 priority routes
npm run check:mobile-render -- --full          # every sitemap route
npm run check:mobile-render -- --routes=/,/helpline
npm run check:mobile-render -- --report-only   # counted baseline, exit 0
```

Viewports: 375×667, 390×844, 412×915 for every route. The priority
set covers the homepage, hubs, the citation-plan priority pages, and
one representative of each template. Failure lines are
`route viewport detail`, followed by a summary count; screenshots of
the first failures land in `.preflight-reports/mobile-render/`
(git-ignored, suitable as a CI artifact).

## No silent skips

A missing `dist/`, a missing Puppeteer/Chromium binary, or an expired
allowlist entry exits non-zero with the reason — the same rule
`scripts/prerender-availability.ts` applies to `PRERENDER=1` builds.
A green run always means the pages were actually loaded. Environments
without Chromium (including some local sandboxes) cannot run this
check; CI on `ubuntu-latest`, where `build:prerender` already runs,
is the supported environment. Set `PUPPETEER_EXECUTABLE_PATH` to point
at an existing Chromium where Puppeteer's bundled browser is absent.

## Allowlist

`scripts/mobile-render-allowlist.json` starts empty. An entry is
`{ "route": "/example", "errorSubstring": "...", "reason": "...",
"expires": "YYYY-MM-DD" }` (`route` may be `"*"`). Expired or
malformed entries fail the check, so a suppression cannot outlive the
date agreed for revisiting it. Prefer fixing the page; allowlist only
a known, owned, time-boxed failure, and say why in `reason`.

## CI status: not wired as a gate yet

This check is deliberately **not** a gating CI step in the change that
introduces it. It has not yet produced a counted baseline against a
prerendered build, and wiring an unbaselined browser check into every
pull request risks turning unrelated PRs red for pre-existing console
errors or overflow — which would train everyone to ignore it.

Planned sequence:

1. Run the priority tier report-only in CI (or locally where Chromium
   exists) and record the baseline: routes × viewports, failures by
   assertion.
2. Fix or time-box-allowlist the baseline failures.
3. Add it as a gating step in the existing prerender job in
   `.github/workflows/ci.yml`, after `build:prerender` and the static
   gates, never with `continue-on-error`. Prove it with a deliberate
   break (a thrown error or a `120vw`-wide element on a test route
   must fail the job naming route and viewport) before relying on it.
4. Add a weekly scheduled `--full` run, report-only for its first two
   runs, then gating.

Until step 3 lands, treat a local/report-only run as evidence, not as
a required check, and never describe the gate as enforced.
