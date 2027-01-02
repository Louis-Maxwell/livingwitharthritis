# GA4 AI-referral exploration

How to measure visits that arrive from AI assistants, in the existing
GA4 property. Documentation only: this file changes no analytics code
and adds no tag.

## Property

- Measurement ID: `G-ZLLSD3PXZ9` (livingwitharthritis.org.uk). This is
  the only measurement ID the site ships; guard tests enforce a single
  ID. Do not add a second measurement ID for AI traffic — AI referrals
  are a reporting segment inside this property, not a new property.
- Event and key-event definitions live in `docs/GA4-CONVERSIONS.md`;
  this document does not redefine them.
- Data retention was verified in GA4 Admin as 14 months for event and
  user data on 6 December 2026. Retention is an Admin setting, not a
  code setting, so re-verify it in Admin (Data settings → Data
  retention) before relying on year-on-year comparisons.

## Exploration recipe (GA4 → Explore → Free-form)

Build one free-form exploration and reuse it; do not rebuild variants
with different filters, or periods stop being comparable.

- **Dimensions (rows):** Session source/medium, then Landing page +
  query string. Add Date when reading a trend.
- **Filter:** Session source matches the regular expression
  `chatgpt|openai|perplexity|gemini|claude|copilot`
  (case-insensitive). Keep one row per source: never report a single
  lumped "AI" number without the per-source split beside it.
- **Owned-link tagging:** where a link we control points back at the
  site, follow `docs/UTM-CONVENTIONS.md` (for example
  `utm_source=chatgpt.com` on a link we place ourselves) and read it
  via Session campaign / Session source. Never fabricate UTMs on
  links we do not control, and never treat a tagged owned link as
  proof an assistant cited us.
- **Metrics:** Sessions, Engaged sessions, Engagement rate, Average
  engagement time per session, Key events.
- **Key events to read:** only the canonical names the site code
  actually emits (see the table in `docs/GA4-CONVERSIONS.md`), in
  particular `resource_download` for guide/PDF downloads and
  `helpline_engagement` for phone/email/WhatsApp contact intent.
  Confirm each name appears in GA4 Admin → Events (or DebugView)
  before reporting it, and only count it as a key event if it is
  marked as one there. Legacy aliases (`file_download`,
  `phone_click`, `email_click`, and the rest listed in
  `docs/GA4-CONVERSIONS.md`) are rewritten before dispatch and must
  never be reported as separate outcomes.

## Rules

- Direct traffic is not AI-assistant traffic. A session with no
  referrer must never be reported as ChatGPT (or any assistant)
  traffic, however plausible that seems.
- Three different numbers, reported separately, never merged into
  one score:
  1. **Estimated** visibility (third-party tools),
  2. **Observed** mentions/citations (the prompt benchmark in
     `docs/ai-visibility-benchmark.md`),
  3. **Visits** (GA4 sessions from this exploration).
- Consent-gated collection means GA4 counts only consented visits;
  treat the numbers as a floor and a trend, not a census.

## Baseline (supplied, unverified)

December 2026 AI referrals as supplied by the owner on 1 January
2027, not yet re-derived from this exploration: 30 visits in total —
ChatGPT 19, Gemini 8, Perplexity 2, Claude 1 — with 86.7% bounce
and 21.3s average engagement. Label these figures supplied and
unverified wherever they are quoted, and replace them with the
exploration's own numbers once it has been built and checked.

## Cadence

- Compare equivalent periods only (24 hours, 7 days, 28 days),
  through the existing monitoring guards; never compare a partial
  period with a full one.
- Annotate merge/publish dates on the exploration (for example the
  internal-linking and citation batches that went live on
  1 January 2027) so movement is read against what shipped.
- Do not claim uplift from any change until a post-recrawl period
  of the same length exists. A single day's movement at these
  volumes is noise.

## Acceptance check

A second person can rebuild the exploration from this document alone
and get the same per-source table for the same period, and every
event name quoted in a report has been seen in the property.
