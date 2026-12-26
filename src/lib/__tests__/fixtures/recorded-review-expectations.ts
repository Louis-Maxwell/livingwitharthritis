import { expect } from 'vitest';

export function expectRecordedReviewFooter(html: string) {
  expect(html).toContain('aria-label="Clinical review"');
  expect(html).toContain('Louis Maxwell');
  expect(html).toContain('Band 8 Advanced Practice Physiotherapist');
  expect(html).toContain('datetime="2026-03-03">3 March 2026');
  expect(html).toContain('datetime="2027-03-03">3 March 2027');
  expect(html).toContain('not an independent clinical review');
  expect(html).not.toContain('class="article-byline editorial-review-note"');
}

// For posts whose source record has reviewed_by: null and an editorial note
// awaiting fresh clinical review: static output must not carry a recorded
// clinical-review footer (regenerated head data removed the inherited one).
export function expectAwaitingClinicalReview(html: string) {
  expect(html).not.toContain('aria-label="Clinical review"');
  expect(html).toContain('class="article-byline editorial-review-note"');
  expect(html).toContain('Awaiting separate clinical review');
  expect(html).not.toContain('Clinically reviewed by');
}
