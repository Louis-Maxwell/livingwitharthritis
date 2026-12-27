import { describe, expect, it } from 'vitest';
import allPosts from '@/content/blog/catalog.generated.json';
import { resolveSeoRedirect } from '@/lib/seoRedirects';
const catalog = allPosts.filter(p => !resolveSeoRedirect(`/blog/${p.slug}`));
import { relatedBlogPosts, PIP_FROZEN_SOURCES } from '@/lib/relatedBlogPosts.mjs';
describe('topic-matched blog peers across the published inventory', () => {
  it('gives every published blog six distinct, existing peers and never itself (PIP-frozen sources keep three)', () => {
    const slugs = new Set(catalog.map(p => p.slug));
    for (const post of catalog) {
      const picks = relatedBlogPosts(post, catalog);
      expect(picks, post.slug).toHaveLength(PIP_FROZEN_SOURCES.has(post.slug) ? 3 : 6);
      expect(new Set(picks.map(p => p.slug)).size).toBe(picks.length);
      for (const pick of picks) {
        expect(slugs.has(pick.slug), pick.slug).toBe(true);
        expect(pick.slug).not.toBe(post.slug);
      }
    }
  });
  it('balances peer inbound so no live article is orphaned or below five peer inbound, except the frozen PIP target', () => {
    const inbound = new Map(catalog.map(p => [p.slug, 0]));
    for (const post of catalog) {
      for (const pick of relatedBlogPosts(post, catalog)) {
        inbound.set(pick.slug, (inbound.get(pick.slug) ?? 0) + 1);
      }
    }
    for (const [slug, count] of inbound) {
      if (slug === 'pip-for-arthritis-uk') continue; // frozen: no new edges during PIP measurement
      expect(count, slug).toBeGreaterThanOrEqual(5);
    }
  });
  it('keeps knee exercise recommendations on knee topics', () => {
    const post = allPosts.find(p => p.slug === 'knee-arthritis-exercises-uk')!;
    expect(relatedBlogPosts(post, catalog).every(p => /knee/i.test(p.title))).toBe(true);
  });
  it('keeps medicine-interaction reading on medicines and supplements', () => {
    const post = catalog.find(p => p.slug === 'turmeric-and-methotrexate-interaction')!;
    expect(relatedBlogPosts(post, catalog).every(p => /turmeric|ginger|vitamin|alcohol|supplement|medicine|methotrexate/i.test(p.title))).toBe(true);
  });
});
