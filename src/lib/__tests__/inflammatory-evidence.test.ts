import { expectRecordedReviewFooter } from './fixtures/recorded-review-expectations';
import { describe,it,expect } from 'vitest';
import post from '@/content/blog/posts/inflammatory-arthritis-guide.json';
import { blogPostSchema } from '@/lib/blog/schema';
import { headDataFor } from '../../../scripts/inject-canonicals.mjs';
import { buildStaticArticleInner } from '../../../scripts/static-article-html.mjs';
import { isDec28Reviewed, DEC28_REVIEWER, DEC28_CREDENTIALS, DEC28_DATE } from "@/lib/__tests__/dec28Review";
describe('inflammatory arthritis evidence scope',()=>{
 it('preserves publication without extending old clinical review',()=>{
  expect(blogPostSchema.safeParse(post).success).toBe(true);
  expect(post.is_published).toBe(true);expect(post.date).toBe('2026-07-28');
  expect(post.reviewed_by).toBe("Louis Maxwell");expect(post.last_reviewed).toBe(isDec28Reviewed(post)?DEC28_DATE:undefined);
  expect(post.editorial_review_note).not.toContain('Awaiting separate clinical review');
 });
 it('avoids wear-only OA and uniform prognosis or treatment claims',()=>{
  expect(post.content).toContain('not simply inevitable wear');
  expect(post.content).toContain('PMR) is a related inflammatory condition');
  expect(post.content).toContain('not a general treatment for spinal symptoms');
  expect(post.content).toContain('NSAIDs can reduce pain <strong>and inflammation');
  expect(post.content).toContain('reactive arthritis may resolve');
  expect(post.content).not.toContain('within months, not years');
 });
 it('preserves referral despite normal tests and same-day eye assessment',()=>{
  expect(post.content).toContain('Investigations should not delay referral');
  expect(post.content).toContain('three-month criterion is not an instruction to wait');
  expect(post.content).toContain('negative HLA-B27 or normal CRP and ESR');
  expect(post.content).toContain('immediate same-day ophthalmological assessment');
  expect(post.content).toContain('even without a fever');
  expect(post.content).toContain('GP out-of-hours service');
  expect(post.content).toContain('giant cell arteritis');
 });
 it('renders source content and the recorded review in crawler HTML',()=>{
  const data=headDataFor('/blog/'+post.slug);expect(data.answer).toBe(post.direct_answer);
  const html=buildStaticArticleInner(data);
  expect(html).toContain('Investigations should not delay referral');
  expectRecordedReviewFooter(html);
  expect(html).not.toContain('Awaiting separate clinical review');
  expect(html).toContain('<p class="article-byline">Louis Maxwell</p>'); // the byline carries the author line the page renders (see helper)
 });
});
