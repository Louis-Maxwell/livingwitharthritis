import { stripSupersededBodyReview } from '../blog/recordedReview.mjs';
import {describe,it,expect} from 'vitest';
import post from '@/content/blog/posts/pip-osteoarthritis-both-knees.json';
import {splitHtmlAfterFirstSection,splitHtmlAtMiddleH2} from '../splitHtmlAtMiddleH2';
import {headDataFor,rewriteHead} from '../../../scripts/inject-canonicals.mjs';
import { isDec28Reviewed, DEC28_REVIEWER, DEC28_CREDENTIALS, DEC28_DATE } from "@/lib/__tests__/dec28Review";
describe('knee osteoarthritis PIP source scope',()=>{
 it('keeps benefit entitlement separate from clinical guidance',()=>{
  expect(post.content).toContain('not PIP entitlement rules');
  expect(post.content).toContain('NICE NG226, recommendations 1.1.2 and 1.2.2');
  expect(post.content).toContain('does not automatically qualify you or rule you out');
  expect(post.content).toContain('Avoid unsafe walking tests');
  expect(post.content).toContain('Adult Disability Payment');
  expect(post.content).toContain('own PIP claim service');
  expect(post.content).toContain('payments could be reduced or stopped');
  expect(post.reviewed_by).toBe("Louis Maxwell");
 });
 it('does not suppress mid-article modules or invent fresh sign-off',()=>{
  const split=splitHtmlAfterFirstSection(post.content);
  expect(split.second).not.toBe('');
  expect(splitHtmlAtMiddleH2(split.second).second).not.toBe('');
  expect((post.editorial_review_note||'').includes('not yet had a fresh clinical review')).toBe(!isDec28Reviewed(post));
  const route='/blog/pip-osteoarthritis-both-knees';
  expect((headDataFor(route).article as {content:string}).content).toBe(stripSupersededBodyReview(post.content));
  const html=rewriteHead('<html><head></head><body><div id="root"></div></body></html>',route);
  expect(html).toContain('not PIP entitlement rules');
  expect(html).not.toContain('"reviewedBy"');
 });
});
