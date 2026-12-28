import { createHash } from 'node:crypto';
import { readFileSync } from 'node:fs';
import { describe, expect, it } from 'vitest';
import editions from '@/data/blogReviewEditions-2026-03-03.json';
import { applyRecordedReview, reviewEdition, SITE_NEXT_REVIEW_DATE, SITE_REVIEW_DATE } from '@/lib/blog/recordedReview.mjs';
import type { BlogPost } from '@/lib/blog/schema';
import { buildStaticArticleInner } from '../../../scripts/static-article-html.mjs';

const slug = 'commode-night-arthritis-frailty-uk';
const article = JSON.parse(readFileSync(`src/content/blog/posts/${slug}.json`, 'utf8')) as BlogPost;
const hash = (post: BlogPost) => createHash('sha256').update(reviewEdition(post)).digest('hex');

function reviewed(post: BlogPost) {
  return applyRecordedReview(post, editions, hash(post));
}

describe('recorded clinical review of published editions', () => {
  it('updates only the public review record and preserves the emergency text', () => {
    const result = reviewed(article);
    expect(result.last_reviewed).toBe(SITE_REVIEW_DATE);
    expect(result.next_review).toBe(SITE_NEXT_REVIEW_DATE);
    expect(result.editorial_review_note).toBeUndefined();
    expect(result.content).toContain('Call 999 or go to A&amp;E if someone suddenly becomes confused.');
    expect(result.citations).toEqual(article.citations);
  });
  it('removes the old pending-review sentence but keeps the adjoining advice', () => {
    const post = JSON.parse(readFileSync('src/content/blog/posts/best-low-impact-exercises.json', 'utf8')) as BlogPost;
    const result = reviewed(post);
    expect(result.content).not.toContain('The revised wording has not yet had a fresh clinical review.');
    expect(result.content).toContain('This information is general and does not replace personalised medical advice.');
  });
  it('does not carry the site-wide attestation onto a rewritten or unpublished edition', () => {
    const replacement = { ...article, content: article.content + '<p>Different guide text.</p>' };
    expect(reviewed(replacement)).toBe(replacement);
    const unpublished = { ...article, is_published: false };
    expect(reviewed(unpublished)).toBe(unpublished);
  });
  it('shows both dates below the article body in the static view', () => {
    const html = buildStaticArticleInner({ article: reviewed(article), question: article.title });
    const footer = html.indexOf('aria-label="Clinical review"');
    expect(footer).toBeGreaterThan(html.indexOf('static-article-body'));
    const footerText = html.slice(footer).replace(/<[^>]+>/g, '');
    expect(footerText).toContain('Clinically reviewed by Louis Maxwell, Band 8 Advanced Physiotherapy Practitioner');
    expect(html.slice(footer)).toContain('Last reviewed');
    expect(html.slice(footer)).toContain('3 March 2026');
    expect(html.slice(footer)).toContain('Next review');
    expect(html.slice(footer)).toContain('3 March 2027');
    expect(html).not.toContain('editorial-review-note');
  });
});
