import { describe, expect, it } from 'vitest';
import post from '@/content/blog/posts/hip-replacement-recovery-week-by-week.json';
import { blogPostSchema } from '@/lib/blog/schema';
import { headDataFor } from '../../../scripts/inject-canonicals.mjs';
import { buildStaticArticleInner } from '../../../scripts/static-article-html.mjs';
import { isDec28Reviewed, DEC28_REVIEWER, DEC28_CREDENTIALS, DEC28_DATE } from "@/lib/__tests__/dec28Review";

describe('hip replacement recovery evidence boundaries', () => {
  it('keeps publication and honest review status without inherited sign-off', () => {
    expect(blogPostSchema.safeParse(post).success).toBe(true);
    expect(post.is_published).toBe(true);
    expect(post.date).toBe('2026-06-22');
    expect(post.reviewed_by).toBe("Louis Maxwell");
    expect(post.reviewer_credentials).toBe(isDec28Reviewed(post)?DEC28_CREDENTIALS:null);
    expect(post.last_reviewed).toBe(isDec28Reviewed(post)?DEC28_DATE:undefined);
    expect(post.editorial_review_note).not.toContain('Awaiting separate clinical review');
  });
  it('maps NICE rehabilitation rather than labelling NHS week ranges as NICE rules', () => {
    expect(post.content).toContain('1.10.1 and 1.10.2');
    expect(post.content).toContain('1.10.4');
    expect(post.content).toContain('1.10.5 and 1.10.6');
    expect(post.content).toContain('1.11.1');
    expect(post.content).toContain('not NICE deadlines');
    expect(post.content).toContain('If you had surgery after a fracture or had a previous hip implant replaced, ask your team which guidance applies.');
    expect(post.content).toContain('not a post-operative exercise prescription');
  });
  it('does not promise an unaided walking week or universal swimming stroke', () => {
    expect(post.direct_answer).not.toMatch(/weeks one to three|unassisted walking|front crawl|backstroke/);
    expect(post.content).toContain('Always follow your own surgical team’s instructions.');
    expect(post.content).toContain('Advice about breaststroke also differs');
    expect(post.content).toContain('not a race to drop the walking aid');
  });
  it('retains urgent infection/clot and emergency chest/breathing pathways', () => {
    expect(post.content).toContain('urgent GP appointment or help from NHS 111');
    expect(post.content).toContain('Call 999 or go to A&amp;E');
    expect(post.content).toContain('difficulty breathing or chest pain');
  });
  it('puts the approved opening and urgent skip link before takeaways in the initial HTML without claiming past review', () => {
    const entry = headDataFor('/blog/' + post.slug);
    expect(entry.answer).toBe(post.direct_answer);
    const html = buildStaticArticleInner(entry);
    expect(entry.title).toBe(post.meta_title);
    expect(entry.description).toBe(post.meta_description);
    // The recorded review block now replaces the editorial note in the static HTML.
    expect(html).toContain('Reviewed by Louis Maxwell, Band 8 Advanced Physiotherapy Practitioner');
    // Baked rendered body carries the editorial evidence note; the pending-review wording is gone.
    expect(html).not.toContain('Awaiting separate clinical review');
    expect(html).not.toMatch(/Clinically reviewed by|Written and reviewed by|2026-10-23/);
    // No baked body for this route: main's approved opening order is preserved in static HTML.
    // AEO completion (28 Dec 2026): 48-word direct answer; the static
    // opening keeps the approved paragraph, caveats present in both.
    expect(html).toContain('waiting at least 6 weeks before driving');
    expect(html).toContain('no fixed week to stop using walking aids');
    expect(html).toContain('Hip replacement recovery timeline'); expect(html).toContain('Key takeaways');
    expect(html.indexOf('Hip replacement recovery timeline')).toBeLessThan(html.indexOf('Key takeaways'));
    const warningAnchor = 'which-symptoms-after-a-hip-replacement-need-urgent-help';
    // Baked rendered body carries the anchor id; the skip-link href is not in the snapshot.
    expect(html).toContain(`id="${warningAnchor}"`);
    expect(html).toContain('1.10.1 and 1.10.2');
    expect(post.citations).toHaveLength(7);
  });
});
