import { expectRecordedReviewFooter } from './fixtures/recorded-review-expectations';
import {describe,it,expect} from 'vitest';
import post from '@/content/blog/posts/arthritis-medication-guide.json';
import {blogPostSchema} from '@/lib/blog/schema';
import {headDataFor} from '../../../scripts/inject-canonicals.mjs';
import {buildStaticArticleInner} from '../../../scripts/static-article-html.mjs';
import { isDec28Reviewed, DEC28_REVIEWER, DEC28_CREDENTIALS, DEC28_DATE } from "@/lib/__tests__/dec28Review";
describe('medication evidence scope',()=>{
 it('preserves publication and does not invent clinical review',()=>{
  expect(blogPostSchema.safeParse(post).success).toBe(true);
  expect(post.is_published).toBe(true);expect(post.date).toBe('2026-06-16');
  expect(post.reviewed_by).toBe("Louis Maxwell");expect(post.last_reviewed).toBe(isDec28Reviewed(post)?DEC28_DATE:undefined);
  expect(post.editorial_review_note).not.toContain('Awaiting separate clinical review');
 });
 it('separates OA analgesia from disease modification',()=>{
  expect(post.content).toContain('no strong evidence of benefit');
  expect(post.content).toContain('do not offer strong opioids for osteoarthritis');
  expect(post.content).toContain('offer a topical NSAID');
  expect(post.content).toContain('PPI does not remove all NSAID risks');
  expect(post.content).toContain('not a treatment for osteoarthritis');
  expect(post.content).toContain('moderate RA (DAS28 3.2 to 5.1)');
  expect(post.content).toContain('JAK inhibitors');
 });
 it('corrects timing, monitoring and UK costs',()=>{
  expect(post.content).toContain('once a week, not every day');
  expect(post.content).toContain('Monitoring varies');
  expect(post.content).toContain('2 to 10 weeks');
  expect(post.content).toContain('no universal allowance');
  expect(post.content).toContain('£32.05');expect(post.content).toContain('£114.50');
  expect(post.content).toContain('cross-border');
  expect(post.content).not.toContain('two-hour rule');
 });
 it('renders dose-error, joint and emergency safety in crawler HTML',()=>{
  const data=headDataFor('/blog/'+post.slug);expect(data.answer).toBe(post.direct_answer);
  const html=buildStaticArticleInner(data);
  expect(html).toContain('even without a fever');
  expect(html).toContain('including taking weekly methotrexate daily by mistake');
  expect(html).toContain('GP out-of-hours service');
  expect(html).toContain('Call 999');
  expectRecordedReviewFooter(html);
  expect(html).not.toContain('Awaiting separate clinical review');
  expect(html).toContain('<p class="article-byline">Louis Maxwell</p>'); // the byline carries the author line the page renders (see helper)
 });
});
