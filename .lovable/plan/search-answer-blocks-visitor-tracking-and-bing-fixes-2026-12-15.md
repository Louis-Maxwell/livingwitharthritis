# Search, answer blocks, visitor tracking and Bing fixes

All four parts, delivered as four separate batches in this order so each
can be checked and reverted on its own. Nothing is published; each batch
ends with the build and tests passing.

## What the checks found today

- Search snippets: of the ten pages, only the PIP guide has a curated
  entry. The seven blog posts already carry carefully worded titles
  (question-style, with safety caveats). Two existing blog descriptions
  contain "NHS", which the site rule forbids.
- Answer blocks: five pages have one (hip, knee, PMR, diet guide,
  supplements). PIP guide, hand arthritis and the Mediterranean diet page
  do not.
- Tracking: helpers for reading progress, social clicks, downloads and
  scroll depth exist but nothing on the site calls them. Donate clicks
  are tracked. PostHog is connected but not yet in the site.
- Bing: /privacy, /terms and /partners are already in the sitemap, and
  /auth is already marked not-for-search. /connect and
  /nhs-waiting-list-help are not routes in the site. The not-found page
  already asks search engines not to index it. The Blog, Community and
  Impact pages get their heading from a shared banner, so the "missing
  heading" report may be stale.

## Batch 1 - Search snippets (10 pages)

1. Add titles (60 characters or fewer, brand included where used) and
   descriptions (155 or fewer) for the ten pages.
2. Changes to my earlier drafts, to keep to the site rules:
   - No "NHS" anywhere; the rheumatology title becomes
     "First Rheumatology Appointment: What to Expect".
   - No "Best ..." product or supplement claims; the shoes and
     supplements titles keep their current cautious framing.
   - Remove "NHS" from the two existing blog descriptions (shoes,
     smoothies) without changing the advice.
   - Benefits wording stays factual and matches what the page says.
3. Each snippet is changed in the one place that actually wins for that
   page, and the in-browser title is kept identical.

## Batch 2 - Direct answer blocks (3 pages)

1. Add blocks to /guides/benefits-pip, /conditions/hand-arthritis and
   /diet/mediterranean-diet-for-arthritis, using the existing block.
2. Wording is built only from statements already on each page and its
   listed sources; anything in my earlier drafts not backed by the page
   (for example specific point thresholds or named splints) is left out
   and reported for Louis to confirm.
3. Keep the answer files for search assistants in step.

## Batch 3 - Visitor tracking

1. Call the existing helpers from the site: reading progress at
   25/50/75/100% on guides and blog posts, footer and share social
   clicks, resource downloads. Donate tracking stays as it is.
2. Add PostHog, loaded only after a visitor accepts analytics cookies,
   mirroring every event already sent to Google Analytics. No personal
   details, search text or form contents are sent.
3. Allow the PostHog address in the site's security headers.
4. Database logging of page views and social clicks is not included:
   it adds running cost and a new public write path. Say if you want it.

## Batch 4 - Bing fixes

1. Sitemap: confirm /buddy is listed with a genuine date; leave
   /connect and /nhs-waiting-list-help out (not real pages; the old
   waiting-list address already redirects).
2. Headings: check the built pages for /blog, /community and /impact
   and fix only if a heading is truly absent in the first response.
3. Image descriptions on the eight flagged pages; decorative images
   marked as decorative.
4. Duplicate titles and descriptions: group the causes (tracking
   parameters, paging, fallback text) and fix the fallback text; report
   the counts before and after.
5. Not-found page: it already blocks indexing; a true "404" response
   needs a hosting change, which is reported rather than attempted.
6. Automatic search-engine notifications stay on the existing
   publish-gated path; confirm nothing resends in bulk.

## Technical details

- Snippet sources: scripts/blog-head-data.json (generated from
  src/content/blog/posts via scripts/generate-blog-head-data.mjs, so edit
  the post front matter), scripts/editorial-head-data.json (FAQ),
  scripts/ai-head-data.json (/supplements), scripts/route-head-curated.json
  and scripts/pip-head-overrides.json (PIP guide), plus
  src/data/routeTitleOverrides.ts / SeoDefaults for the running app.
  Verify with scripts/audit-meta-lengths.ts and built HTML in dist/.
- Answer blocks: src/data/priority-direct-answers.json,
  src/lib/priorityDirectAnswer.ts, DirectAnswerCapsule; regenerate
  llms-full via scripts/generate-llms-full.mjs; run check-aeo-sync.
- Tracking: src/lib/analytics.ts (hasAnalyticsConsent, lwa_cv3 key);
  new src/lib/posthog.ts using VITE_LOVABLE_CONNECTOR_POSTHOG_API_KEY and
  the US host; posthog-js added with the package manager; CSP in
  public/_headers and any meta CSP source; unit test that no PostHog
  request or init happens without consent, plus a browser check.
- Bing: scripts/generate-sitemap.ts, src/components/ui/PageHero.tsx,
  scripts/route-head-fallback.mjs, scripts/audit-sitemap-integrity.mjs
  (stop treating sitemap-images.xml page entries as duplicates).
- Rules held throughout: brand exactly "Living With Arthritis", UK
  English, no "NHS", no invented claims or reviewers, Tailwind v3,
  JSON-LD via useEffect, no publish.
