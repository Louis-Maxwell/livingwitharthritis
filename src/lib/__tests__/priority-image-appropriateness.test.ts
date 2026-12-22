import { readFileSync } from 'node:fs';
import { describe, expect, it } from 'vitest';
import { coverFromFile, pickArticleImages } from '@/lib/articleImagePicks';

const slugs = ['bereavement-arthritis-frailty-living-alone-uk', 'post-hip-replacement-frailty-home-uk'];
describe('Article-specific image appropriateness repair', () => {
  for (const slug of slugs) it(`uses a relevant real photograph without unrelated inserts: ${slug}`, () => {
    const post = JSON.parse(readFileSync(`src/content/blog/posts/${slug}.json`, 'utf8'));
    // All-589 real-photo programme: title card superseded by a checked photograph.
    const filename = `cover-${slug}.webp`;
    expect(post.cover).toBe(filename);
    expect(post.slug).toBe(slug);
    expect(post.is_published).toBe(true);
    const cover = coverFromFile(post.cover);
    expect(cover.alt).not.toContain('title card');
    const picks = pickArticleImages(cover, post.category, post.title, post.slug, post.keywords);
    expect(picks).toEqual([cover]);
  });
  it('does not guess gallery images for an unreviewed article', () => {
    const cover = coverFromFile('arthritis-01-arthritic-hands-in-pain.webp');
    expect(pickArticleImages(cover, 'Exercise', 'Pilates for arthritis', 'an-unrelated-pilates-guide')).toEqual([cover]);
  });
});
