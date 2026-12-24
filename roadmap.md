# Roadmap

- [x] Project monitoring: care infographic fix passed 10 image tests and both phone-screen checks; only generated WebP variants are requested. Finding resolved; not published.
- [x] Project monitoring: approved restoration of six December articles completed with original covers, regenerated article payloads and feeds, retained newer safety wording, and full-body question headings; direct visits and Blog navigation passed for all six.
- [ ] Clinical review: four reconciled restored articles explicitly await a fresh clinical review; no new sign-off is claimed.
- [ ] Existing infrastructure checks: six assertions conflict with Lovable Cloud's generated files; leave protected generated files untouched pending the owner's separate infrastructure decision.

- [x] Search snippets: owner rewrote all ten on 5-6 Dec; left as they are
- [x] Direct answer blocks: PIP guide, hand arthritis and Mediterranean diet already open with an answer summary
- [x] Event tracking: reading progress, social clicks and downloads already recorded in Google Analytics
- [x] Bing report: checked against the built site; items already resolved or deliberate (see chat, 15 Dec)
- [ ] PostHog: on hold until Louis confirms (new US service must be named in privacy and cookie policies); browser key not yet available to the site build

- [x] Red surface readability: pure-white foregrounds, AA-calibrated red fills, 24 focused tests, desktop/mobile and hover/focus checks passed; wider-suite infrastructure guards repaired

- [x] Repair six infrastructure guard failures: 2,039 tests across 348 files passed; dependency-security checks passed (two existing optional comparisons skipped); all 24 readability regressions passed

- [x] Click-through pass (15 Dec): five untouched low-click article listings reworded from their reviewed answers (PIP for fibromyalgia, gout diet, glucosamine vs collagen, vitamin D, night pain); listings the owner rewrote 5-14 Dec left to gather data
- [x] Click-through pass (16 Dec): Search Console re-read; the five lowest-click pages were all reworded by the owner 5-14 Dec, so left alone; three untouched listings reworded (swimming, magnesium, Motability)
- [x] "NHS" wording: rule lifted 16 Dec; the 117 listings that mention it stay as written
- [ ] Re-measure click-through for all reworded listings after 28 days of data (from about 12 Jan 2027) before any further rewrites
- [x] Homepage refresh (17 Dec): opening section fits one laptop screen, larger photo, safety note moved to a strip below the buttons, blog link in black, section fade-in; top menu untouched and guarded by a check
- [ ] Owner decision: database speed warnings on access rules (60) and the organisation details missing from the homepage's first response - reported, not changed
- [ ] GitHub main reconciliation: direct GitHub verification found the homepage refresh and latest descriptions on Lovable sync branches, not GitHub main. Prepare an approved-changes-only candidate, pass checks and review, then verify the merged main directly. Leave unrelated generated infrastructure on the original sync branch.
- [x] Search tools pass (17 Dec): Bing connected; two PDFs wrongly listed as sitemaps removed from Bing and the main sitemap resubmitted; Google sitemaps show 0 errors; six cut-off article descriptions completed from their reviewed answers
- [x] 36 more cut-off article descriptions completed from their reviewed answers (17 Dec); before-and-after list for Louis in `.lovable/reviews/cut-off-descriptions-17-dec.md`
- [ ] Owner decision: the GP medication-worries article keeps its cut-off description because `record-links-expansion.test.ts` locks its details
- [ ] Owner action in Google Analytics: mark `purchase`, `generate_lead`, `email_signup`, `lead_magnet_conversion` and `resource_download` as key events (cannot be done from here)
