# Guide upgrade plan

Upgrade all **533 published guides** on livingwitharthritis.org.uk to a strong on-page standard (clear H1 and search intent, a 40–60 word answer after the H1, question-style H2s, key takeaways, FAQs with matching FAQPage schema, internal links, readable copy, meta title ≤ 60 and description ≤ 155, descriptive image alt text), give each guide **5–8 real citations**, and give each guide a **topic-relevant, respectful image**.

Work ships in pull requests of about 25 guides, merged only after the 9 required checks pass (no bypass, no force-push). After each merge, **publish in Lovable** so the live site and the sitemap stay in step. This plan does not add new posts or change slugs.

Machine-readable snapshot: [`guide-upgrade-audit.json`](./guide-upgrade-audit.json). Refresh it with `python3 scripts/audit-guide-upgrade.py`. Batch progress: [`guide-upgrade-batches.json`](./guide-upgrade-batches.json).

## Audit totals (29 November 2026)

| Measure | Count |
| --- | ---: |
| Published blog guides | 533 |
| JSON post files (including unpublished) | 744 |
| Standalone `/guides`, `/conditions` and `/exercises` pages | 197 |
| Citations below 5 | 266 |
| Citations 5–8 | 183 |
| Citations above 8 (keep genuine extras; do not pad or strip blindly) | 84 |
| No citations | 40 |
| Direct answer already 40–60 words | 301 |
| Fewer than 3 extractable FAQ questions | 275 |
| Key takeaways field present | 19 |
| Under 400 words (expand only with sourced, useful content) | 57 |
| 400–799 words | 65 |
| 800–1,399 words | 249 |
| 1,400+ words | 162 |
| Unique covers already in place | 533 |
| Branded title-card covers (safe, not photographic) | 423 |
| Photographic or custom covers | 110 |
| Covers or mid-article images flagged as disrespectful or graphic (this foundation batch) | 3 covers; 78 mid-article figures removed |
| Meta titles still over 60 characters in JSON (trimmed at build) | 12 |
| Meta descriptions still over 155 characters in JSON (trimmed at build) | 71 |

Priority bands after the curated P0 list: **P0 27**, **P1 90**, **P2 289**, **P3 127**. About **22 batches of 25** will cover the 533 blog guides, plus further passes for the 197 standalone pages.

## Search Console re-ranking (29 November 2026)

A 90-day Google Search Console extract (31 August–26 November 2026, property `https://livingwitharthritis.org.uk/`, dimension `page`, final data) was used to re-rank remaining work. Duplicate page rows were aggregated by canonical path. After the 25 P0 blog guides and nine standalone P0 pages, the next 25 blog guides are the 2 remaining P0 posts plus the 23 P1 posts with the highest clicks, then impressions. Later batches in `guide-upgrade-batches.json` (`remaining_batches`) follow the same GSC rank regardless of the earlier P2/P3 band, so high-traffic P2 guides such as turmeric and methotrexate come next. The first of those GSC remaining batches (turmeric and methotrexate through arthritis and mental health) was upgraded in user batch 3; tracking is in `guide-upgrade-batches.json`.

## How priority was set

Semrush organic reports were unavailable (no API units). Ahrefs top-pages returned “Insufficient plan”. There is no complete per-URL traffic table in the repo, so ranking uses:

1. The 14-day host-dashboard baseline (28 October–11 November 2026): `/blog/hip-replacement-recovery-week-by-week` (274 visits), `/blog/pip-for-arthritis-uk` (122), `/blog/best-supplements-arthritis-uk` (120), `/guides/knee-exercises-for-osteoarthritis` (120).
2. `GEO_TOP_PAGES` (WhatsApp and lead-magnet cards), including `/guides/benefits-pip` and `/conditions/polymyalgia-rheumatica/symptoms`.
3. A curated P0 list of core PIP, exercise, symptom, surgery and safety guides.
4. GSC “champion” slugs already tracked in the test suite.
5. A score for thin copy, citation gaps, missing FAQs or takeaways, answer length, category (conditions, PIP, exercise and symptoms first), and image-risk.

## Standard each upgraded guide must meet

- English (United Kingdom). Brand name exactly **Living With Arthritis**, never followed by “UK”.
- No invented clinical claims, statistics, trials or reviewers. The only reviewer is Louis Maxwell, HCPC PH128483, and only where a review record already exists. Do not add review badges or change `last_reviewed`.
- Correct any claim that NHS, NICE or the other allowed sources contradict. Flag the correction in the batch report.
- Direct answer 40–60 words immediately after the H1; 3–4 key takeaways; at least three question headings with answers long enough for FAQPage schema (the template extracts `h2`/`h3` questions that end in “?”).
- 5–8 citations, each fetched and checked so the URL resolves **and** supports the sentence it is attached to. Allowed sources only: NHS (including SPS), NICE (including CKS and BNF), British Society for Rheumatology, Versus Arthritis, GOV.UK / DWP, NHS Inform, MHRA, Cochrane, and PubMed / DOI peer-reviewed papers. Official UK nation sites (for example nidirect and mygov.scot) may be used where the topic is nation-specific. If a guide cannot honestly reach five relevant sources, use as many genuine ones as fit and list it under `flagged_below_5_citations`. Do not pad with irrelevant links.
- Render citations with the existing `citations` array (`label`, `url`, `publisher`) so `ArticleCitations` and schema output keep working.
- Internal links to related live guides; keep existing slugs; no political content; no “AI” or “bot” labels.
- Do not pad word counts with fluff. Thin posts under 400 words are the expansion priority, and only with sourced, useful content.

The test `src/lib/__tests__/guide-upgrade-citations.test.ts` enforces citation count and allowed URL shape for every slug listed as upgraded in `docs/guide-upgrade-batches.json`.

## Images (so people are not offended)

Each guide already has its own unique cover file. Many are branded title cards, which are safe. The problem is **graphic or stereotyped photographs** used as covers or mid-article figures, and **shared social images** on standalone pages.

Do not use graphic medical or surgical imagery, X-rays of joint damage, photographs of deformity, needle close-ups, identifiable people without a clear licence, stereotyped “frail elderly” or distressed-patient images, fake clinicians, brand logos, or any text that claims endorsement.

Preferred sources, in order:

1. Openly licensed photos (Openverse / Wikimedia Commons, CC0, CC BY or public domain) with attribution stored in `public/openverse/ATTRIBUTION.json`, licence verified, respectful everyday activity.
2. Clean branded title cards or simple diagrams (white / black / crimson) from `scripts/generate-branded-covers.py` or the route OG generator.

The denylist is `src/data/guide-image-denylist.json`. A test fails if a published cover or mid-article figure uses a denylisted file. This foundation batch removes 78 graphic mid-article figures from 49 guides and replaces three covers (identifiable mother-and-daughter selfie; motion-blurred patient with a walking frame; close-up of an older hand on a cane in a clinical setting). A respectful rear-view photograph of a couple walking (`cover-0159-elderly-couple-walk-together.webp` on `exercise-for-hip-arthritis`) is kept.

Standalone `/guides`, `/exercises` and `/conditions` pages often share `/og/landing-share.png`. This foundation batch generates a unique 1200×630 branded share image per route and wires it into static head tags.

All images: WebP or the existing PNG OG size, explicit width and height, descriptive alt text, and the cover-integrity check must keep passing.

## Live-site fixes included in the foundation batch

1. **Soft 404s.** Unknown paths such as `/blog/this-slug-does-not-exist` and wrong-prefix URLs such as `/blog/can-exercise-make-osteoarthritis-worse` were returning HTTP 200 with the homepage HTML. Lovable ignores `_redirects` and serves `dist/index.html` for any path without its own file. The fallback noindex guard previously treated `/blog/:slug` as a known route, so junk slugs kept the homepage canonical and `index` robots tag. The guard now allows only exact prerendered paths (and a short list of app prefixes such as `/admin`). Unknown routes under `/blog`, `/guides`, `/conditions`, `/exercises` and similar prefixes get `404.html` (noindex) on hosts that honour `_redirects`, and noindex on the SPA shell where they do not. Known wrong-prefix slugs 301 to their canonical URL, with static redirect stubs so Lovable cannot serve the homepage.
2. **Mid-word meta trimming.** `/conditions/osteoarthritis` had a 155-character description ending in “Treatm”. `fitSeoDescription` only trimmed values *longer* than 155, so an already-clipped string was left alone, and a few pages used `.slice(0, 155)`. Trimming now always cuts at a word boundary, the clipped source strings are rewritten, and a test forbids the “Treatm” stub and other mid-word endings in head data after normalisation.
3. **Shared OG images.** Unique share images for `/guides`, `/exercises` and `/conditions` routes, instead of `/og/landing-share.png`.

## Batch order (blog guides)

Batch 1 (curated P0, then highest remaining scores):

hip-replacement-recovery-week-by-week, pip-for-arthritis-uk, best-supplements-arthritis-uk, pip-for-arthritis-how-to-build-a-strong-application, hip-replacement-arthritis-uk, knee-exercises-for-arthritis, best-plantar-fasciitis-shoes-women-uk, swimming-exercises-hip-osteoarthritis, arthritis-flare-up-what-to-do, managing-arthritis-flare-ups-at-home, septic-arthritis-hot-swollen-joint-emergency, giant-cell-arteritis-headache-warning-signs, signs-rheumatoid-arthritis-early-stages, how-to-sleep-with-arthritis-uk, best-sleep-positions-joint-pain, walking-with-arthritis-start-build-up-keep-going, arthritis-fatigue-management-uk, foods-to-avoid-with-arthritis, knee-replacement-arthritis-uk, best-walking-shoes-arthritis-uk, turmeric-for-arthritis, what-is-arthritis, plus three high-scoring remainder guides if needed to fill the batch.

Standalone P0 pages to upgrade in parallel or immediately after the first blog batches: `/guides/knee-exercises-for-osteoarthritis`, `/guides/benefits-pip`, `/guides/can-exercise-make-osteoarthritis-worse`, `/guides/hip-exercises-for-osteoarthritis`, `/conditions/polymyalgia-rheumatica/symptoms`, `/conditions/osteoarthritis`, `/conditions/knee-arthritis`, `/conditions/hip-arthritis`, `/conditions/rheumatoid-arthritis`.

Later batches follow `proposed_batches` in the audit file (P1 core and GSC champions, then P2 citation/FAQ/thin gaps, then P3 polish).

## Working rules

- No Lovable credits and no Cursor cloud agents. Typecheck, lint, tests, `npm run build` and `content:generate` drift checks must pass.
- Do not change live databases. There is no SQL to apply for this programme.
- After every merged batch, Louis needs to **publish in Lovable**, then the sitemap can be resubmitted and the updated URLs requested for indexing.
