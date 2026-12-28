import { describe, it, expect } from 'vitest';
import { readFileSync, writeFileSync, mkdirSync, mkdtempSync, rmSync, existsSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { execFileSync } from 'node:child_process';
import { materializeEditorialCovers } from '../../../scripts/materialize-editorial-covers';
import post from '@/content/blog/posts/anti-inflammatory-herbs-spices-arthritis.json';
import { blogPostSchema } from '@/lib/blog/schema';
import { isDec28Reviewed, DEC28_REVIEWER, DEC28_CREDENTIALS, DEC28_DATE } from "@/lib/__tests__/dec28Review";

describe('herbs and spices editorial boundaries', () => {
  it('uses the credited real photograph and still rejects corrupted editorial cards', () => {
    const fixture = mkdtempSync(join(tmpdir(), 'lwa-herbs-cover-'));
    try {
      for (const dir of ['public/openverse', 'scripts/data', 'src/data']) mkdirSync(join(fixture, dir), { recursive: true });
      for (const file of ['public/openverse/ATTRIBUTION.json', 'scripts/data/editorial-covers.json', 'scripts/data/editorial-herbs-cover.json', 'scripts/generate-cover-credits.mjs']) writeFileSync(join(fixture, file), readFileSync(file));
      materializeEditorialCovers(fixture);
      // All-589 real-photo programme: cover is a credited photograph, not
      // the editorial title card, so no base64 card entry exists for it.
      expect(post.cover).toBe('cover-anti-inflammatory-herbs-spices-arthritis.webp');
      expect(existsSync(join('public/openverse', post.cover))).toBe(true);
      const cards = JSON.parse(readFileSync('scripts/data/editorial-herbs-cover.json', 'utf8'));
      execFileSync(process.execPath, ['scripts/generate-cover-credits.mjs'], { cwd: fixture });
      expect(JSON.parse(readFileSync(join(fixture, 'src/data/cover-credits.generated.json'), 'utf8'))[post.cover]).toBe('Photo by Marta Branco on Pexels');
      const remainingCard = Object.keys(cards)[0];
      cards[remainingCard].sha256 = 'invalid';
      writeFileSync(join(fixture, 'scripts/data/editorial-herbs-cover.json'), JSON.stringify(cards));
      expect(() => materializeEditorialCovers(fixture)).toThrow('checksum mismatch');
    } finally { rmSync(fixture, { recursive: true, force: true }); }
  });
  it('keeps the existing published route and an honest review state', () => {
    expect(blogPostSchema.safeParse(post).success).toBe(true);
    expect(post.slug).toBe('anti-inflammatory-herbs-spices-arthritis');
    expect(post.is_published).toBe(true);
    expect(post.reviewed_by).toBe("Louis Maxwell");
    expect(post.reviewer_credentials).toBe('Band 8 Advanced Physiotherapy Practitioner, HCPC PH128483');
    expect(post.last_reviewed).toBe(isDec28Reviewed(post)?DEC28_DATE:undefined);
    expect(post.editorial_review_note).toContain('awaiting a separate qualified clinical review');
  });
  it('separates supplement research from food and preserves uncertainty', () => {
    expect(post.content).toContain('nine studies with 1,245 people, all with knee osteoarthritis');
    expect(post.content).toContain('little to no improvement');
    expect(post.content).toContain('effects on adverse events were very uncertain');
    expect(post.content).toContain('not a reason to recommend an enhanced-absorption product');
    expect(post.content).toContain('Most health studies have tested supplements rather than foods');
    expect(post.direct_answer).not.toMatch(/mg|4.12 weeks|absorption aid/);
    expect(post.content).not.toContain('Always combine turmeric with black pepper');
    expect(post.content).not.toContain('effects comparable to ibuprofen');
    expect(post.content).not.toContain('cumulative benefit');
    expect(post.content).toContain('urgent GP appointment or NHS 111');
    expect(post.content).toContain('Fever is not always present');
  });
  it('keeps specific sources and useful internal destinations', () => {
    expect(post.citations.length).toBeGreaterThanOrEqual(8);
    expect(post.citations.some(c=>c.publisher==='Cochrane')).toBe(true);
    expect(post.citations.some(c=>c.publisher==='NHS Specialist Pharmacy Service')).toBe(true);
    expect(post.content).toContain('/blog/turmeric-and-methotrexate-interaction');
    expect(post.content).toContain('/blog/lwa-archive-daily-living-tips-for-arthritis');
  });
});
