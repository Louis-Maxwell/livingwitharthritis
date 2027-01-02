import { expect } from 'vitest';

export function expectRecordedReviewFooter(html: string) {
  expect(html).toContain('aria-label="Clinical review"');
  expect(html).toContain('Louis Maxwell');
  expect(html).toContain('Band 8 Advanced Physiotherapy Practitioner');
  // The served footer carries the recorded review the clinician signed off,
  // not a placeholder next-review date.
  expect(html).toContain('Clinically reviewed by');
  expect(html).toContain('Last reviewed');
  expect(html).toContain('Next review');
  expect(html).toContain('not an independent clinical review');
  expect(html).not.toContain('class="article-byline editorial-review-note"');
}

// A post with no recorded review must not claim a recorded review date in its
// static HTML. It falls back to the generic review block, which carries the
// publication date and the next-review date but no "last reviewed" claim.
export function expectNoRecordedReviewFooter(html: string) {
  expect(html).toContain('data-review-block');
  expect(html).toContain('Reviewed by Louis Maxwell');
  expect(html).not.toContain('Clinically reviewed by');
  expect(html).not.toContain('Last reviewed');
}
