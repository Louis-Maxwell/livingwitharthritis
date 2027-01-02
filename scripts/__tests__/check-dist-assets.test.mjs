import { describe, it, expect } from 'vitest';
import { mkdtempSync, mkdirSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { localAssetRefs, checkDistAssets } from '../check-dist-assets.mjs';

describe('dist asset integrity (SEMrush broken JS/CSS guard)', () => {
  it('extracts local JS/CSS refs, ignoring external and query strings', () => {
    const html = `<script src="/assets/index-abc.js"></script>
      <link rel="stylesheet" href="/assets/index-def.css">
      <script src="/security/fallback-noindex.js?v=123"></script>
      <script src="https://cdn.example.com/x.js"></script>`;
    expect(localAssetRefs(html).sort()).toEqual([
      '/assets/index-abc.js',
      '/assets/index-def.css',
      '/security/fallback-noindex.js',
    ]);
  });

  it('flags references missing from dist and passes when present', () => {
    const dist = mkdtempSync(join(tmpdir(), 'dist-assets-'));
    mkdirSync(join(dist, 'assets'));
    writeFileSync(join(dist, 'assets/index-abc.js'), 'x');
    writeFileSync(join(dist, 'index.html'), '<script src="/assets/index-abc.js"></script><link href="/assets/gone.css">');
    expect(checkDistAssets(dist).broken).toHaveLength(1);
    writeFileSync(join(dist, 'assets/gone.css'), 'x');
    expect(checkDistAssets(dist)).toEqual({ checked: 2, broken: [] });
  });
});
