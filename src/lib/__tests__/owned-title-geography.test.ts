import { readFileSync } from 'node:fs';
import { describe, expect, it } from 'vitest';
import curated from '../../../scripts/route-head-curated.json';
import { ROUTE_TITLE_OVERRIDES } from '@/data/routeTitleOverrides';

const read = (path: string) => readFileSync(path, 'utf8');
describe('owned titles keep UK separate from arthritis', () => {
  it('keeps resource directory title and visible heading unambiguous', () => {
    expect(curated['/resources-directory'].title).toBe('Arthritis Resource Directory | Living With Arthritis');
    expect(read('src/pages/ResourceDirectory.tsx')).not.toContain('UK Arthritis Resource Directory');
  });
  it('protects final support and elbow titles from older head-data layers', () => {
    expect(ROUTE_TITLE_OVERRIDES['/arthritis-support']).toBe('Arthritis Support Directory in the UK | Living With Arthritis');
    expect(ROUTE_TITLE_OVERRIDES['/conditions/elbow-arthritis']).toBe('Elbow Arthritis in the UK | Causes, Treatment & Exercises');
  });
  it('keeps generic geography out of owned navigation titles', () => {
    for (const path of ['src/components/Footer.tsx', 'src/components/InternalLinks.tsx', 'src/lib/guideRegistry.ts']) {
      expect(read(path)).not.toMatch(/title[:=]\s*["']UK arthritis guide/i);
    }
    expect(read('src/pages/ResourceDirectory.tsx')).toContain("Arthritis UK (formerly Versus Arthritis)");
  });
});
