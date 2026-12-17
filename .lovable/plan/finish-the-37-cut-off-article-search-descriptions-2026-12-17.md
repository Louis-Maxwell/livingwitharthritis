# Finish the 37 cut-off article search descriptions

## What is wrong
37 published articles have a search description that was cut part-way through a sentence and closed with a full stop, for example "…the joints affected, other health." I confirmed the list earlier today by comparing each description with the article's own reviewed short answer. Six others were already completed today.

## What I will do
1. Rewrite each of the 37 descriptions as one or two complete sentences, taken from that article's reviewed short answer.
2. Keep every description between 120 and 155 characters, with no trailing "…", so it fits the site's existing length rules.
3. Refresh the generated article listings so search engines and the page itself show the same wording.
4. Run the existing description and listing checks, and open two of the changed articles to confirm the new wording appears.
5. Save a before-and-after list of all 37 for Louis to check, and note it in the roadmap.

## Rules I will follow
- Only wording already in the article's reviewed answer; no new claims, numbers, sources or reviewer names.
- Where an answer lists several items, I either keep the whole list or reword so the shorter version is not presented as complete (for example "including…").
- For medicine articles (anti-inflammatory tablets and gels, biologics, early disease-modifying medicines, prescriptions), the description keeps the caution or "ask your GP or pharmacist" point rather than only the benefit.
- Titles, headings, article text, summaries shown on Blog cards, review dates and reviewer details stay exactly as they are.
- UK English; brand written exactly "Living With Arthritis".

## Not included
- The listings Louis reworded on 5–14 December for click-through stay untouched, apart from three of these 37 whose description was replaced again in the 12 December clinical batch and is now cut off (morning stiffness, walking, what makes pain worse). Tell me if you would rather I skip those three.
- Publishing. The changes reach the live site only when you next publish.

## Technical details
- Files: the `meta_description` field in 37 files under `src/content/blog/posts/`, then `npm run content:generate` to refresh `scripts/blog-head-data.json` and the catalogue.
- Checks: `blog-title-meta-guards`, `blog-catalog-integrity`, `generate-blog-head-data`, `static-meta-lengths`, `technical-seo`; Playwright read of `meta[name="description"]` on two articles.
- Before-and-after list saved as a review file under `.lovable/reviews/`.

## Optional ideas
- A check that fails when a new article's description is a mid-sentence cut of its answer, so later clinical batches cannot bring the problem back.
