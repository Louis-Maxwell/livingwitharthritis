# Old-address clean-up and search visibility check

## What I checked before writing this

The uploaded brief is the one I wrote in my last reply. I checked the site
against it and most of it is already in place:

- All 119 old addresses (such as `/shop`, `/zakat`, `/about-us`,
  `/exercise-hub`, `/tracker`) already forward to their current pages.
- No article, guide or data file links to an old address, and none is listed
  in the sitemap.
- The sign-in page and the not-found page are already marked as not for
  search engines.
- The summary files for AI assistants (`llms.txt`, `llms-full.txt`) exist and
  list the current primary pages.
- Earlier checks in this conversation found one main heading per page, no
  duplicate titles or descriptions across 1,078 pages, and a description on
  every image.

## Correction to my last reply

I said the whole Library section had been retired. That was wrong. The
Library is live with 52 pages in the sitemap; only a set of duplicate or
mistyped Library topics forward elsewhere. The brief should not be used to
remove or redirect the Library.

## What is left to do

1. Fix the seven links inside the site that still go through a forward:
   five to `/conditions` (should go straight to `/conditions/arthritis`) and
   two to `/sitemap` (should go straight to `/site-index`).
2. Add a test that fails if any link in the site points at an address on the
   forwarding list, so this cannot creep back.
3. Compare the AI-assistant summary files against the forwarding list and the
   sitemap, and correct any entry that names an old or unlisted address.
4. Run the full test suite and a full site build, then report before and
   after numbers.

## What I will not do from the brief, and why

- "True 301 redirects": this hosting does not run redirect files, so the
  forwards happen in the page. I will not claim otherwise.
- "A 40–55 word answer at the top of every section" and "Louis Maxwell as
  reviewer on every guide": these change medical wording and reviewer
  claims. Pages only name a reviewer where a review really happened, so this
  needs Louis's sign-off page by page. Held.
- A real "not found" status code: also not possible on this hosting; the
  page already tells search engines not to index it.
- Nothing is published.

## Technical details

- Redirect source of truth: `src/lib/seoRedirects.ts` (119 entries); routes
  in `src/App.tsx`. Keep using this shared map; do not add `_redirects`
  rules.
- Step 1: locate the seven `to=`/`href=` usages of `/conditions` and
  `/sitemap` under `src/` and point them at the canonical targets.
- Step 2: new test beside `src/lib/__tests__/seo-redirects.test.ts` that
  scans `src/` (excluding tests, the map itself and `*.generated.json`) for
  `to`/`href`/markdown links whose path is a key of the redirect map.
- Step 3: script check of `public/llms.txt` and `public/llms-full.txt` URLs
  against the map and `public/sitemap.xml`; fix at the generator, not the
  output, if they are generated.
- `src/data/keywords.generated.json` still names `/trust-credibility` as a
  target page; it is only read by keyword scripts, not rendered. Fix at
  `scripts/generate-keywords.py` if cheap, otherwise leave.
- Verify: `npm test -- --maxWorkers=2`, `npm run build`, restore any
  regenerated sitemap noise before committing.
