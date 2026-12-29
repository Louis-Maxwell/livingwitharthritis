import { describe, it, expect } from 'vitest';
import { readFileSync, writeFileSync, mkdirSync, mkdtempSync, rmSync, existsSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { execFileSync } from 'node:child_process';
import { materializeEditorialCovers } from '../../../scripts/materialize-editorial-covers';
import post from '@/content/blog/posts/anticholinergic-load-arthritis-frailty-uk.json';
import { blogPostSchema } from '@/lib/blog/schema';
import { isDec28Reviewed, DEC28_REVIEWER, DEC28_CREDENTIALS, DEC28_DATE } from "@/lib/__tests__/dec28Review";

describe('anticholinergic burden editorial boundaries', () => {
  it('preserves the public route and publication date without inherited review', () => {
    expect(blogPostSchema.safeParse(post).success).toBe(true);
    expect(post.slug).toBe('anticholinergic-load-arthritis-frailty-uk');
    expect(post.date).toBe('2026-09-03');
    expect(post.is_published).toBe(true);
    expect(post.reviewed_by).toBe("Louis Maxwell");
    expect(post.reviewer_credentials).toBe('Band 8 Advanced Physiotherapy Practitioner, HCPC PH128483');
    expect(post.last_reviewed).toBe(isDec28Reviewed(post)?DEC28_DATE:undefined);
    expect(post.editorial_review_note).not.toContain('awaiting a separate qualified clinical review');
  });
  it('distinguishes a review score from diagnosis and uncertain cognitive benefit', () => {
    expect(post.content).toContain('not a diagnosis, a personal prediction of dementia');
    expect(post.content).toContain('three small trials involving 299 older adults');
    expect(post.content).toContain('one to three months');
    expect(post.content).toContain('trials did not investigate safety outcomes');
    expect(post.content).toContain('not a complete interaction check');
    expect(post.citations.length).toBeGreaterThanOrEqual(10);
  });
  it('routes sudden confusion to emergency help, not a routine review', () => {
    expect(post.content).toContain('Go to A&amp;E or call 999 if someone suddenly becomes confused');
    expect(post.content).not.toContain('Contact NHS 111 or your GP urgently</strong> for sudden new confusion');
    expect(post.content).toContain('Speak to a doctor urgently if you cannot pee at all');
    expect(post.content).toContain('does not provide a taper schedule');
    expect(post.content).toContain('not a list of medicines everyone should avoid or replace');
  });
  it('uses the credited real photograph with the correct credit', () => {
    const fixture = mkdtempSync(join(tmpdir(), 'lwa-anticholinergic-cover-'));
    try {
      for (const dir of ['public/openverse', 'scripts/data', 'src/data']) mkdirSync(join(fixture, dir), { recursive: true });
      for (const file of ['public/openverse/ATTRIBUTION.json', 'scripts/data/editorial-covers.json', 'scripts/data/editorial-herbs-cover.json', 'scripts/generate-cover-credits.mjs']) writeFileSync(join(fixture, file), readFileSync(file));
      materializeEditorialCovers(fixture);
      // All-589 real-photo programme: cover is a credited photograph, not
      // the editorial title card, so no base64 card entry exists for it.
      expect(post.cover).toBe('cover-anticholinergic-load-arthritis-frailty-uk.webp');
      expect(existsSync(join('public/openverse', post.cover))).toBe(true);
      const cards = JSON.parse(readFileSync('scripts/data/editorial-herbs-cover.json', 'utf8'));
      execFileSync(process.execPath, ['scripts/generate-cover-credits.mjs'], { cwd: fixture });
      expect(JSON.parse(readFileSync(join(fixture, 'src/data/cover-credits.generated.json'), 'utf8'))[post.cover]).toBe('Photo by Kampus Production on Pexels');
    } finally { rmSync(fixture, { recursive: true, force: true }); }
  });
});
