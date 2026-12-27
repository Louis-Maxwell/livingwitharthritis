# Search visibility after 7 December 2026: diagnosis and classification

Prepared 27 December 2026 against main `11ba4b52`. Read-only diagnosis from Search Console, GA4 and the
repository. No recovery is claimed: Search Console has not yet shown improvement after a recrawl.

## 1. What Search Console reports now

Property `https://livingwitharthritis.org.uk`, Indexing > Pages, last update 21 December 2026.

| Status | Pages |
| --- | --- |
| Indexed | 896 |
| Not indexed | 1,010 |

Not-indexed reasons:

| Reason | Pages | Validation |
| --- | --- | --- |
| Crawled - currently not indexed | 690 | Failed |
| Page with redirect | 120 | Failed |
| Soft 404 | 55 | Started |
| Excluded by noindex | 51 | Not started |
| Blocked by robots.txt | 21 | Not started |
| Discovered - currently not indexed | 58 | Passed |
| Alternate page with proper canonical tag | 7 | Started |
| Not found (404) | 3 | Not started |
| Duplicate without user-selected canonical | 1 | Not started |

The figures quoted in the brief ("213 indexed although blocked by robots.txt") predate the 25 December
robots.txt change, which removed the query-string disallow groups so Google can recrawl those URLs and see
their noindex or canonical. `public/robots.txt` now documents that decision in place, including a warning
not to re-add query-string disallows.

## 2. The 690 "Crawled - currently not indexed" URLs

All 690 were read from the report and grouped by the first path segment.

| Family | URLs | In sitemap |
| --- | --- | --- |
| `/blog/...` | 201 | yes (588 blog URLs submitted) |
| `/exercises/<joint>/...` | 121 | no |
| `/uk/<city>/<service>` | 99 | no |
| `/glossary/...` | 64 | partly (45 submitted) |
| `/arthritis-support/...` | 30 | yes (51 submitted) |
| `/conditions/...` | 22 | yes (81 submitted) |
| `/faq/...` | 15 | yes (50 submitted) |
| `/es/...`, `/fr/...` | 30 | no |
| `/de/...`, `/pt/...` | 16 | no |
| root and one-segment URLs | 57 | mixed |
| `/guides/...`, `/library/...` | 24 | yes |
| `/search`, `/blog/category`, others | 11 | no |

Shape of the set: 358 URLs sit at depth 2, 180 at depth 3, 95 at depth 4; 28 carry a query string; 19 are
`lwa-archive-*` imports.

The structural finding is that roughly 260 of the 690 belong to four families that the sitemaps never
submit: exercise-condition pages, city-service pages, language-prefixed URLs and search/category pages.
Google finds them by crawling and keeps rejecting them. They are indexable and internally linked, so they
consume crawl attention without ever being served.

Language-prefixed URLs (`/es/`, `/fr/`, `/de/`, `/pt/`) do not correspond to any route in `src/App.tsx`.
They resolve to the catch-all `NotFound` route, which returns a page titled "Page Not Found (404)" with
`robots: noindex,follow`. They are not duplicates to be canonicalised; they are legacy URLs that Google is
still recrawling, and they need no code change beyond keeping them out of the sitemaps, which is already
the case.

## 3. Clicks and CTR, 19-25 December 2026

Search results, web, seven days: 137 clicks, 85,682 impressions, 0.2% CTR, average position 37, across 758
pages with at least one impression.

Impressions by ranking band:

| Average position | Pages | Impressions |
| --- | --- | --- |
| 1-10 | 291 | 7,407 |
| 11-20 | 139 | 12,716 |
| 21-30 | 94 | 22,260 |
| worse than 30 | 234 | 43,299 |

73% of impressions come from pages ranking worse than 30. 28 pages carry 200 or more impressions, rank
inside the top 30 and convert below 0.5%; together they hold 28,461 impressions.

The eight pages named in the brief, same seven days:

| Page | Impressions | Clicks | CTR | Position |
| --- | --- | --- | --- | --- |
| `/blog/best-walking-shoes-arthritis-uk` | 862 | 4 | 0.5% | 15.6 |
| `/blog/nsaid-stomach-protection-when-you-need-a-ppi` | 384 | 3 | 0.8% | 14.2 |
| `/guides/benefits-pip` | 250 | 2 | 0.8% | 20.6 |
| `/blog/turmeric-and-methotrexate-interaction` | 279 | 0 | 0% | 6.7 |
| `/blog/medication-supplement-interactions-arthritis` | 117 | 0 | 0% | 7.9 |
| `/blog/pip-for-arthritis-uk` | 97 | 0 | 0% | 11.2 |
| `/blog/rheumatology-appointment-what-to-expect-uk` | 94 | 1 | 1.1% | 26.6 |
| `/blog/walking-with-arthritis` | 24 | 0 | 0% | 21.3 |

Three of these rank inside the top twelve and still earn no clicks. That is worth investigating before any
title is rewritten: the live titles and descriptions already match intent, for example "Can You Take
Turmeric With Methotrexate?" with a description that opens "Ask your pharmacist or rheumatology team".
Rewriting them without the queries behind those impressions would be guesswork, and this repository does
not guess.

## 4. Technical layer: what was checked and what passed

Run against `main` `11ba4b52` on 27 December 2026:

- `seo:redirects` - 236 blog mappings plus host adapters, no chains, loops, sitemap sources or missing
  destinations; `public/_redirects` matches the map.
- `seo:sitemap-integrity` - 1,147 unique page URLs and 587 image-sitemap pages across two files.
- `seo:crawler-access` - required crawler Allow directives, private-path disallows and sitemap
  declarations present.
- No sitemap URL is listed in `src/data/route-noindex.json`; no sitemap URL is a redirect source.
- Live spot check of the homepage and seven priority pages: all 200, all self-canonical, all
  `index, follow`, all with a title and description, and the hydrated title matches the server-rendered
  title on every page checked.
- A page Google labels a soft 404 (`/blog/reablement-after-discharge-arthritis-uk`) returns 264 KB of
  HTML with the article text in the served document, `index,follow` and a self-canonical. The label looks
  stale rather than structural.

Not run here: `seo:prerender-meta` needs `dist`, and `build:prerender` aborts with a JavaScript heap out
of memory in this environment (2 GB). CI runs both on every pull request.

## 5. Classification for follow-up

| Outcome | URLs | Where |
| --- | --- | --- |
| Retain and improve | 201 blog, 30 arthritis-support, 22 conditions, 15 FAQ, 13 guides, 11 library | submitted, real content, competing on weak relevance |
| Improve as programmatic families | 121 exercise-condition, 99 city-service | submitted by no sitemap; being enhanced separately |
| Keep noindexed | 51 noindex, plus the language-prefixed URLs that resolve to NotFound | intentional |
| Redirect | 120 page-with-redirect | expected from the 236-entry map |
| Remove from sitemap | none found | sitemaps are already clean |
| Investigate manually | 55 soft 404, 1 duplicate without user-selected canonical | validation started by Google; spot checks look stale |

## 6. Recommended follow-ups, in order

1. Request validation of the soft 404 group in Search Console once the two sample URLs are confirmed
   unchanged, so Google recrawls rather than the report ageing further.
2. Keep the exercise-condition, city-service and glossary families out of the sitemaps until their
   content is deepened; they are the largest crawled-not-indexed block and the least likely to be served
   as they stand.
3. Pull the queries behind the three top-twelve zero-click pages before touching their titles. If the
   impressions come from queries the page does not answer, the fix is a different page, not a new title.
4. Re-check `/library/hip-pain` (6,150 impressions, 0 clicks, position 25.3) and
   `/blog/best-supplements-joint-pain` (3,327 impressions, 0 clicks, position 23.6). Both sit at the edge
   of page two to three, where a title and a stronger opening answer can move CTR without new content.
5. Revisit Core Web Vitals with the repository Lighthouse workflow. The public PageSpeed Insights endpoint
   returned HTTP 429 without an API key, so no field or lab number is reported here.

## 7. Method and limits

Search Console data was read from the property's own reports on 27 December 2026. The 690-URL set was
extracted in full from the report and grouped by path. Query-level data could not be pulled reliably
inside a page filter in this session, which is why no title or description was rewritten in this change.
No claim is made that rankings or indexing have recovered; that can only be established after Google
recrawls the affected URLs.

## 8. Analytics: the measurement ID does not match the brief

The live site loads exactly one Google Analytics 4 tag: `G-ZLLSD3PXZ9`, from
`googletagmanager.com/gtag/js?id=G-ZLLSD3PXZ9`. The repository contains no other measurement ID.

The connected GA4 property is "Living With Arthritis", account `livingwitharthritis.org.uk`
(`a401549176p546097857`). Its single web stream is `https://livingwitharthritis.org.uk/`,
stream ID `15285387876`, **measurement ID `G-ZLLSD3PXZ9`**, and GA4 reports it as receiving
traffic in the past 48 hours. So the tag, the stream and the site agree.

The brief names the property `G-X8GTW05JJS`. That ID is not in the site's HTML, not in the
repository, and is not this property's stream. Either it belongs to another property that this
site does not feed, or it is out of date. Until that is settled, any GA4 figure read from
`G-X8GTW05JJS` describes something other than the traffic this site generates, and the key-event
drop to 26 should be re-read from `G-ZLLSD3PXZ9` before it is treated as a site problem.

On key events specifically: the site emits `page_view` on client-side route changes through
`src/hooks/useAnalyticsPageView.ts`, which is unit-tested for repeated and parameterised routes.
`src/lib/analytics.ts` aliases the legacy `donate_click` to `donation_click` so one action is not
counted twice. The three marked key events are `donation_click`, `generate_lead` and `purchase`.

## 9. Speed: measured, not guessed

The public PageSpeed Insights endpoint returned HTTP 429 without an API key, so there is no field
data here. One local Lighthouse run against the live homepage, mobile emulation, performance
category only, on 27 December 2026: performance score 94, LCP 2.6 s, CLS 0, total blocking time
0 ms, FCP 2.3 s, speed index 2.3 s. The largest opportunities it reported were render-blocking
resources (about 150 ms), unused CSS (about 28 KiB), unused JavaScript (about 25 KiB) and
responsive images (about 24 KiB).

That is a lab measurement of one page on one connection, not a Core Web Vitals assessment, and it
does not show a speed problem on the homepage. No performance claim in this document rests on it.
