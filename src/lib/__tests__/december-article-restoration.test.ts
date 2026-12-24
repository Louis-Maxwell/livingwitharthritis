// @vitest-environment jsdom
import { readFileSync } from 'node:fs';
import { describe, expect, it } from 'vitest';
import { blogPostSchema } from '@/lib/blog/schema';
import { rewriteHead } from '../../../scripts/inject-canonicals.mjs';

const slugs = [
  'hip-oa-frailty-getting-into-car-uk',
  'care-home-life-arthritis-pain-frailty-uk',
  'falls-clinic-arthritis-what-to-expect-uk',
  'diabetes-arthritis-frailty-feet-uk',
  'giant-cell-arteritis-headache-warning-signs',
  'arthritis-exercise-programme',
];
const reconciled = new Set([slugs[0], slugs[1], slugs[2], slugs[5]]);
const template = '<!doctype html><html><head><title>Home</title></head><body><div id="root"><div id="seo-fallback"></div></div></body></html>';
const heads = JSON.parse(readFileSync('scripts/blog-head-data.json', 'utf8'));

describe('December article restoration', () => {
  it.each(slugs)('keeps the long-form replacement and direct payload for %s', (slug) => {
    const article = JSON.parse(readFileSync(`src/content/blog/posts/${slug}.json`, 'utf8'));
    expect(blogPostSchema.safeParse(article).success).toBe(true);
    expect(article.content.length).toBeGreaterThan(12000);
    // The existing display keeps q-heading sections in the body instead of
    // silently dropping them after its six-question FAQ limit.
    expect(article.content).not.toMatch(/<h[23]>[^<]*\?<\/h[23]>/);
    expect(article.citations.length).toBeGreaterThan(2);
    const head = heads[`/blog/${slug}`];
    expect(head.article.content).toBe(article.content);
    expect(head.article.meta_description).toBe(article.meta_description);
    expect(head.article.editorial_review_note).toBe(article.editorial_review_note);
    const rendered = rewriteHead(template, `/blog/${slug}`, head);
    const doc = new DOMParser().parseFromString(rendered, 'text/html');
    expect(doc.querySelector('meta[name="description"]')?.getAttribute('content')).toBe(head.description);
    expect(doc.querySelector('#seo-fallback')?.textContent?.length).toBeGreaterThan(8000);
    expect(doc.querySelector('#seo-fallback')?.textContent).toContain(article.title);
    if (reconciled.has(slug)) {
      expect(article.reviewed_by).toBeNull();
      expect(article).not.toHaveProperty('last_reviewed');
      expect(article.editorial_review_note).toContain('has not yet had a fresh clinical review');
      expect(rendered).toContain('No new clinical sign-off is claimed.');
    } else {
      expect(article.reviewed_by).toBe('Louis Maxwell');
      expect(article.last_reviewed).toBe('2026-12-20');
    }
  });
  it.each(slugs.slice(0, 3))('retains the approved fever-independent warning for %s', (slug) => {
    const article = JSON.parse(readFileSync(`src/content/blog/posts/${slug}.json`, 'utf8'));
    expect(article.content).toContain('Do not wait for a fever.');
    expect(article.content).toContain('In Northern Ireland, phone your GP or the GP out-of-hours service.');
    expect(article.content).not.toContain('a hot, swollen joint with fever');
    expect(article.content).toContain('Call 999 or go to A&amp;E if someone suddenly becomes confused');
  });
});
