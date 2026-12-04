import { describe, it, expect } from 'vitest';
import pages from '@/data/approvedHubPages.json';
import { headDataFor } from '../../../scripts/inject-canonicals.mjs';
const route = '/guides/arthritis-pain-relief';
const page = pages[route];
describe('Approved 29 November hub edition', () => {
  it('has five sourced questions and honest review status', () => {
    expect(page.faqs).toHaveLength(5);
    expect(page.note).toContain('No independent clinical review');
    expect(page.sections.every(s => s.sources.length > 0)).toBe(true);
    const head = headDataFor(route);
    expect(head.reviewedBy).toBeUndefined();
    expect(head.lastReviewed).toBeUndefined();
    expect(head.faqs).toEqual(page.faqs);
  });
  it('puts urgent care before self care', () => {
    expect(page.sections[0].heading).toBe('When self-care is not enough');
    expect(page.sections[0].paragraphs.join(' ')).toContain('Go to A&E or call 999');
    expect(page.sections[0].paragraphs.join(' ')).toContain('inability to walk or bear weight');
  });
});
