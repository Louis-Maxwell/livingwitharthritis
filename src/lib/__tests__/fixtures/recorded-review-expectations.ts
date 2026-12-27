import { expect } from 'vitest';

export function expectRecordedReviewFooter(html: string) {
  expect(html).toContain('aria-label="Clinical review"');
  expect(html).toContain('Louis Maxwell');
  expect(html).toContain('Band 8 Advanced Physiotherapy Practitioner');
  expect(html).toContain('Next review:');
  expect(html).toContain('18 September 2027');
  expect(html).toContain('not an independent clinical review');
  expect(html).not.toContain('class="article-byline editorial-review-note"');
}
