/**
 * Clinical review helpers. A blog guide counts as clinically reviewed only
 * where a verified reviewer (Louis Maxwell, HCPC PH128483) and a recorded
 * review date are both present on that post; guides without that record
 * must not claim clinical review (full check, 14 Dec 2026: 383 of 588
 * published posts recorded, 205 unrecorded — no blanket stamping).
 * `BlogReviewStatus` also serves the library topic review flow
 * (src/data/libraryReview.ts).
 */
export const BLOG_REVIEW_STATUSES = ["reviewed", "pending"] as const;
export type BlogReviewStatus = (typeof BLOG_REVIEW_STATUSES)[number];

/** Byline used by library topics still awaiting review (not used for blog guides). */
export const PENDING_REVIEW_TEXT =
  "Clinical review status: not yet recorded";

/**
 * Review-related JSON-LD fields for a blog guide: `reviewedBy` only for the
 * verified clinician, plus `lastReviewed` when a real review date is known.
 */
export function blogReviewSchemaFields<R extends object>(opts: {
  reviewStatus?: BlogReviewStatus;
  reviewedBy: R | null;
  lastReviewed?: string | null;
}): { reviewedBy?: R; lastReviewed?: string } {
  if (opts.reviewStatus === "pending" || !opts.reviewedBy) return {};
  return {
    reviewedBy: opts.reviewedBy,
    ...(opts.lastReviewed ? { lastReviewed: opts.lastReviewed } : {}),
  };
}

/**
 * True when a recorded reviewer is Louis Maxwell with his HCPC number. Posts store
 * "Louis Maxwell" while older code compared against "Maxwell", so match on the
 * surname (case/whitespace-insensitive) rather than an exact string.
 */
export function isVerifiedMaxwellReviewer(
  name: string | null | undefined,
  credentials: string | null | undefined,
): boolean {
  const n = (name || "").replace(/\s+/g, " ").trim();
  return /\bmaxwell\b/i.test(n) && /\bPH128483\b/i.test(credentials || "");
}

function personKey(name: string | null | undefined): string {
  return (name || "").toLowerCase().replace(/[^a-z]+/g, " ").trim();
}

/**
 * True when the named author and reviewer are the same person.
 * That review is a disclosed self-review, not an independent clinical review.
 */
export function isDisclosedSelfReview(
  author: string | null | undefined,
  reviewer: string | null | undefined,
): boolean {
  const a = personKey(author);
  const r = personKey(reviewer);
  if (!a || !r) return false;
  if (a === r) return true;
  return /\bmaxwell\b/.test(a) && /\bmaxwell\b/.test(r);
}

export const SELF_REVIEW_DISCLOSURE =
  "This is a disclosed self-review by the author, not an independent clinical review.";
