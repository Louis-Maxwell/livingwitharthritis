# Google Search Console indexing — 24 Dec 2026 disposition

Audit: 896 indexed, ~1,009 not indexed. Sitemaps successful (1,946 URLs
advertised across files); breadcrumbs valid; HTTPS, manual actions and
security clean; Core Web Vitals no data. This change set addresses every
category that is a code defect; the rest is Google recrawl lag or a
deliberate editorial decision recorded here.

| GSC category | Count | Disposition |
|---|---|---|
| Crawled, not indexed | 692 | Mostly templated frailty batch, lwa-archive-*, faq/exercises/translated. No clinical content deleted. Keepers: frailty hub (/guides/frailty-management-hub) internally links 92 frailty articles (FRAILTY_ARTICLE_LINKS); city hubs stay indexable and sitemap-listed. Templated matrices (city×service, exercise×condition) pruned from sitemap to concentrate crawl on hubs/keepers. Consolidation of near-duplicate frailty/archive posts remains an editorial/clinical-review task, not a blind delete. |
| Discovered, not indexed | 58 | City support + blog category. City hubs remain in sitemap; category archives are now deliberate noindex,follow and out of the sitemap. |
| Blocked by robots.txt | 21 | ?_r= parameter variants. Chunk-recovery no longer generates ?_r= (clean-URL reload, sessionStorage guard retained); legacy params still stripped on load. Robots query-string rules are handled in the parallel robots PR (#1013) — not duplicated here. |
| Indexed though blocked | 213 | Live robots.txt does not block blog/library/resources; mid-Dec lag/cache. Recrawl after #1013 + this PR publish; then Validate fix. |
| Excluded by noindex | 51 | Translated glossary overlap. Locale glossary URLs 301 to the English term (host _redirects splats + client SeoRedirectGate pattern); no translated glossary is advertised. Category archives join this group deliberately. |
| Soft 404 | 55 | Translated glossary fr/es/de. Same locale→English 301 consolidation; unknown glossary terms render noindex NotFound. |
| Page with redirect | 121 | Normal consolidation; redirect audit passes with no chains/loops. Added: /glossary/arthritis/ → /conditions/arthritis, /library/managing-arthritis/ → /library, /library/managing-arthritis/work/ → /guides/work-with-arthritis. |
| Sitemap bloat | 1,946 advertised | public/sitemap.xml pruned 1,359 → 1,149 URLs (category, archive, city×service, exercise×condition removed; generator enforces). Pages stay live and prerendered. |

## Follow-up (not code)
1. Publish, then GSC Validate fix for robots/soft-404/noindex groups.
2. Editorial consolidation review of frailty/archive near-duplicates with
   clinical review before any deletion or canonicalisation.
3. Re-check indexed count after 14 days; expect crawled-not-indexed to
   fall as crawl concentrates on hubs and keeper articles.
