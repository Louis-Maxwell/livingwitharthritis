import { describe, expect, it } from 'vitest';
import { readFileSync, writeFileSync, mkdirSync, mkdtempSync, rmSync, existsSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { execFileSync } from 'node:child_process';
const p = JSON.parse(readFileSync('src/content/blog/posts/pip-for-arthritis-uk.json', 'utf8'));

describe('PIP eligibility substantive source revision', () => {
  it('keeps the existing published path and records the 31 December 2026 review', () => {
    expect(p.slug).toBe('pip-for-arthritis-uk');
    expect(p.is_published).toBe(true);
    expect(p.date).toBe('2026-03-01');
    // Maxwell read the revision and recorded his review on 31 December 2026, so the
    // guide now carries the review record instead of the pending-review note.
    expect(p.reviewed_by).toBe('Louis Maxwell');
    expect(p.reviewer_credentials).toBe('Band 8 Advanced Physiotherapy Practitioner, HCPC PH128483');
    expect(p.last_reviewed).toBe('2026-12-31');
    expect(p.next_review).toBe('2027-09-18');
    expect(p.content).not.toContain('not had a fresh specialist welfare-rights or qualified clinical review');
    expect(p.citations.length).toBeGreaterThanOrEqual(5);
    expect(p.citations.length).toBeLessThanOrEqual(12);
    // All-589 real-photo programme: the cover is now a credited photograph,
    // not a checksum-validated editorial title card, so there is no base64
    // title-card entry for it. Assert the photographic cover and its exact
    // credit instead; path/review-status assertions above are unchanged.
    expect(p.cover).toBe('cover-pip-for-arthritis-uk.webp');
    expect(existsSync(`public/openverse/${p.cover}`)).toBe(true);
    const attribution = JSON.parse(readFileSync('public/openverse/ATTRIBUTION.json', 'utf8'));
    expect(attribution[p.cover]?.credit).toBe('Photo: Matt Moloney (StockSnap) · CC0');
    const fixture = mkdtempSync(join(tmpdir(), 'lwa-pip-credit-'));
    try {
      for (const dir of ['public/openverse', 'scripts/data', 'src/data']) mkdirSync(join(fixture, dir), { recursive: true });
      for (const file of ['public/openverse/ATTRIBUTION.json', 'scripts/data/editorial-covers.json', 'scripts/generate-cover-credits.mjs']) writeFileSync(join(fixture, file), readFileSync(file));
      execFileSync(process.execPath, ['scripts/generate-cover-credits.mjs'], { cwd: fixture });
      expect(JSON.parse(readFileSync(join(fixture, 'src/data/cover-credits.generated.json'), 'utf8'))[p.cover]).toBe('Photo: Matt Moloney (StockSnap) · CC0');
    } finally { rmSync(fixture, { recursive: true, force: true }); }
  });
  it('separates nations, components, reliability and fluctuating activity evidence', () => {
    expect(p.content).toContain('Pension Age Disability Payment');
    expect(p.content).toContain('new working-age disability claims');
    expect(p.content).toContain('three months');
    expect(p.content).toContain('another nine months');
    expect(p.content).toContain('Daily living points cannot be added to mobility points');
    expect(p.content).toContain('no more than twice as long');
    expect(p.content).toContain('more than half the days');
    expect(p.content).toContain('not automatic standalone PIP points');
    expect(p.content).toContain('does not include carrying shopping');
    expect(p.content).toContain('whether you can repeat it');
  });
  it('dates rates and explains deadlines, award risk and adviser limits', () => {
    for (const value of ['£76.70', '£114.60', '£30.30', '£80.00']) expect(p.content).toContain(value);
    expect(p.content).toContain('Checked on 31 December 2026');
    expect(p.content).toContain('Late requests may be possible');
    expect(p.content).toContain('go down as well as up');
    expect(p.content).toContain('not a benefit decision');
    expect(p.content).toContain('/resources/pip-evidence-diary');
    expect(p.content).toContain('/guides/benefits-pip');
    expect(p.content).not.toContain('Call <strong>999');
  });
});
