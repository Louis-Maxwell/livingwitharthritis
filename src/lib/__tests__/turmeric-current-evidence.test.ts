import { expectRecordedReviewFooter } from './fixtures/recorded-review-expectations';
import { describe, expect, it } from 'vitest';
import turmeric from '@/content/blog/posts/turmeric-for-arthritis.json';
import uk from '@/content/blog/posts/best-supplements-arthritis-uk.json';
import joint from '@/content/blog/posts/best-supplements-joint-pain.json';
import { blogPostSchema } from '@/lib/blog/schema';
import { headDataFor } from '../../../scripts/inject-canonicals.mjs';
import { buildStaticArticleInner } from '../../../scripts/static-article-html.mjs';
import { isDec28Reviewed, DEC28_REVIEWER, DEC28_CREDENTIALS, DEC28_DATE } from "@/lib/__tests__/dec28Review";

const cochrane = 'https://www.cochrane.org/evidence/CD014683_what-are-benefits-and-risks-turmeric-curcuma-longa-supplements-people-osteoarthritis';
describe('current turmeric evidence', () => {
  for (const post of [turmeric, uk, joint]) {
    it(`carries the November Cochrane finding and the recorded review: ${post.slug}`, () => {
      expect(blogPostSchema.safeParse(post).success).toBe(true);
      expect(post.is_published).toBe(true);
      expect(post.reviewed_by).toBe("Louis Maxwell");
      expect(post.last_reviewed).toBe(isDec28Reviewed(post)?DEC28_DATE:undefined);
      expect(post.content).toContain('little or no');
      expect(post.content).toContain('low-certainty');
      expect(post.citations.some(c => c.url === cochrane)).toBe(true);
      const data = headDataFor('/blog/' + post.slug);
      expect(data.answer).toBe(post.direct_answer);
      const html = buildStaticArticleInner(data);
      expect(html).toContain('little or no');
      if (post.slug === 'best-supplements-joint-pain') {
        // The recorded block replaces the editorial note; the self-review disclosure stays.
        expect(html).toContain('Reviewed by Louis Maxwell, Band 8 Advanced Physiotherapy Practitioner');
        expect(html).not.toContain('Clinically reviewed by');
      } else {
        expectRecordedReviewFooter(html);
        expect(html).not.toContain('Awaiting separate clinical review');
        expect(html).toContain('<p class="article-byline">Louis Maxwell</p>'); // the byline carries the author line the page renders (see helper)
      }
    });
  }
  it('limits the new review to knee OA and describes uncertainty', () => {
    expect(turmeric.content).toContain('all with knee osteoarthritis');
    expect(turmeric.content).toContain('0.72 points');
    expect(turmeric.content).toContain('very uncertain about adverse events');
    expect(turmeric.content).toContain('trustworthiness');
    expect(turmeric.content).toContain('1.8.8 to 1.8.10');
  });
  it('does not turn dose, absorption or timing into a recommendation', () => {
    expect(turmeric.content).toContain('No universal dose or trial period');
    expect(turmeric.content).toContain('no tested safe spacing rule');
    expect(turmeric.content).toContain('Do not choose an enhanced-absorption product');
    expect(turmeric.content).toContain('even without a fever');
    expect(turmeric.content).toContain('GP out-of-hours service');
    expect(turmeric.content).not.toContain('Give a single product several weeks');
    expect(turmeric.citations.length).toBeGreaterThanOrEqual(8);
    expect(turmeric.citations.every((c: {url: string}) => /^https:\/\//.test(c.url))).toBe(true);
    expect(turmeric.date).toBe('2026-03-08');
  });
});
