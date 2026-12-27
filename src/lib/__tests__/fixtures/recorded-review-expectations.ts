import { expect } from 'vitest';

export function expectRecordedReviewFooter(html: string) {
  expect(html).toContain('aria-label="Clinical review"');
  expect(html).toContain('Louis Maxwell');
  expect(html).toContain('Band 8 Advanced Physiotherapy Practitioner');
  expect(html).toContain('datetime="2026-03-03">3 March 2026');
  expect(html).toContain('datetime="2027-03-03">3 March 2027');
  expect(html).toContain('not an independent clinical review');
  expect(html).not.toContain('class="article-byline editorial-review-note"');
}
