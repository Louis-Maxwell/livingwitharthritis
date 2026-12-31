/**
 * Clinical review records for static HTML, read from the same data the React
 * pages render (src/data/reviewRecords.json, libraryReviewStatus.json,
 * faqArticles.ts, conditionSubpages.ts). Never infers a date: routes without
 * an explicit record return null.
 */
import { readFileSync } from "node:fs";
import { resolve } from "node:path";

const read = (p) => readFileSync(resolve(p), "utf8");
const RECORDS = JSON.parse(read("src/data/reviewRecords.json"));
const LIBRARY = JSON.parse(read("src/data/libraryReviewStatus.json"));
const FAQ_SOURCE = read("src/data/faqArticles.ts");
const FAQ_PENDING = new Set(FAQ_SOURCE.split(/\n  \{\n/).filter((block) => /reviewStatus: 'pending'/.test(block)).map((block) => (/^\s+id: \d+,\n\s+slug: '([a-z0-9-]+)'/.exec(block) || [])[1]).filter(Boolean));
const FAQ_SLUGS = new Set([...FAQ_SOURCE.matchAll(/^\s+slug: '([a-z0-9-]+)'/gm)].map((m) => m[1]).filter((slug) => !FAQ_PENDING.has(slug)));
const SUBPAGE_CONDITIONS = new Set([...read("src/data/conditionSubpages.ts")
  .matchAll(/^ {2}"?([a-z-]+)"?: \{/gm)].map((m) => m[1]));
const SUBPAGES = new Set(["symptoms", "treatment", "exercises", "diet"]);
const REVISED_SINCE = JSON.parse(read("src/data/revisedSinceReview.json"));
const BLOCK = JSON.parse(read("src/data/reviewBlock.json"));

const BLOG_REVIEW_INDEX = JSON.parse(read("src/data/blogReviewIndex.generated.json"));
/**
 * The last-reviewed date the blog page shows for a post. src/lib/blog/reviewIndex.ts
 * applies this index over the post own field, so the static block must too.
 */
export function blogLastReviewedFor(slug) {
  if (!slug) return undefined;
  const value = BLOG_REVIEW_INDEX?.lastReviewed?.[slug];
  return typeof value === "string" && ISO.test(value) ? value : undefined;
}

/** Date of an unreviewed revision made after the page's review record, if any. */
export function revisedSinceReview(route) {
  for (const [key, date] of Object.entries(REVISED_SINCE)) {
    if (key.startsWith("_")) continue;
    if (key.endsWith("/*") ? route.startsWith(key.slice(0, -1)) : route === key) return date;
  }
  return undefined;
}
const ISO = /^\d{4}-\d{2}-\d{2}$/;
const MONTHS = ["January", "February", "March", "April", "May", "June", "July",
  "August", "September", "October", "November", "December"];

/** Same 12-month cycle as src/lib/reviewDates.ts (REVIEW_CYCLE_MONTHS). */
export const REVIEW_CYCLE_MONTHS = 12;
export function nextReviewDate(iso) {
  const m = /^(\d{4})-(\d{2})-(\d{2})/.exec(iso || "");
  if (!m) return null;
  const d = new Date(Date.UTC(Number(m[1]) + REVIEW_CYCLE_MONTHS / 12, Number(m[2]) - 1, Number(m[3])));
  return d.toISOString().slice(0, 10);
}
export function formatReviewDate(iso) {
  const [y, mo, d] = iso.split("-").map(Number);
  return `${d} ${MONTHS[mo - 1]} ${y}`;
}

/** @returns {{reviewer:string,lastReviewed:string}|null} */
export function reviewRecordFor(route) {
  const path = String(route || "").replace(/\/$/, "") || "/";
  if (revisedSinceReview(path)) return null;
  let date = RECORDS.pages[path] || null;
  let m;
  if (!date && (m = /^\/conditions\/([^/]+)\/([^/]+)$/.exec(path))) {
    if (SUBPAGE_CONDITIONS.has(m[1]) && SUBPAGES.has(m[2])) date = RECORDS.conditionSubpage;
  } else if (!date && (m = /^\/faq\/([^/]+)$/.exec(path))) {
    if (FAQ_SLUGS.has(m[1])) date = RECORDS.faqArticles[m[1]] || RECORDS.faqArticleFallback;
  } else if (!date && (m = /^\/library\/([^/]+)$/.exec(path))) {
    const entry = LIBRARY[m[1]];
    // Mirrors getLibraryLastReviewed(): pending topics show no review date.
    if (!entry) date = RECORDS.librarySitewide;
    else if (entry.reviewStatus === "reviewed" && ISO.test(entry.lastReviewed || "")) date = entry.lastReviewed;
  }
  return date && ISO.test(date) ? { reviewer: RECORDS.reviewer, lastReviewed: date } : null;
}

/** Visible review block for a route: reviewer, publication date, next review. */
export function reviewBlockFor(route) {
  const path = String(route || "").replace(/\/$/, "") || "/";
  if (revisedSinceReview(path)) return null;
  if (!reviewRecordFor(path)) return null;
  const published = BLOCK.published[path] || null;
  return { reviewer: BLOCK.reviewer, published, nextReview: BLOCK.nextReview };
}

export function reviewBlockHtml(block) {
  if (!block) return "";
  // A withdrawn review credit passes an empty reviewer and no next review, so
  // the block keeps the publication date and claims nothing else.
  const reviewer = block.reviewer ? `<p>Reviewed by ${block.reviewer}</p>` : "";
  const published = block.published && ISO.test(block.published)
    ? `<p>Published on: <time datetime="${block.published}">${formatReviewDate(block.published)}</time></p>`
    : "";
  const lastReviewed = block.lastReviewed && ISO.test(block.lastReviewed)
    ? `<p>Last reviewed: <time datetime="${block.lastReviewed}">${formatReviewDate(block.lastReviewed)}</time></p>`
    : "";
  const nextReview = block.nextReview && ISO.test(block.nextReview)
    ? `<p>Next review: <time datetime="${block.nextReview}">${formatReviewDate(block.nextReview)}</time></p>`
    : "";
  return `<div class="review-block" data-review-block>${reviewer}${published}${lastReviewed}${nextReview}</div>`;
}

export function reviewLineHtml({ reviewer, lastReviewed }) {
  const next = nextReviewDate(lastReviewed);
  return `Clinically reviewed by ${reviewer} · Last reviewed <time datetime="${lastReviewed}">${formatReviewDate(lastReviewed)}</time>`
    + ` · Next review <time datetime="${next}">${formatReviewDate(next)}</time>`;
}

// Older snapshot wording of the same review line (scripts/data/rendered-bodies.json).
const OLD_LINE = /Clinically reviewed · Louis Maxwell, HCPC PH128483 · \d{1,2} [A-Z][a-z]+ \d{4}/;

/** Attach reviewedBy/lastReviewed and the visible line to a route's head data. */
export function withReviewRecord(route, data) {
  if (!data || data.noindex || data.article) return data;
  const rec = reviewRecordFor(route);
  if (!rec) {
    const { reviewedBy: _reviewer, lastReviewed: _date, ...withoutUnrecordedReview } = data;
    return withoutUnrecordedReview;
  }
  const line = reviewLineHtml(rec);
  const body = String(data.bodyHtml || "");
  const hasCurrent = body.includes(line);
  const inBody = hasCurrent || OLD_LINE.test(body);
  return {
    ...data,
    reviewBlock: reviewBlockFor(route),
    reviewedBy: "Louis Maxwell",
    reviewerCredentials: "HCPC PH128483",
    lastReviewed: rec.lastReviewed,
    ...(inBody && !hasCurrent ? { bodyHtml: body.replace(OLD_LINE, line) } : {}),
    reviewLine: inBody ? "body" : line,
  };
}
