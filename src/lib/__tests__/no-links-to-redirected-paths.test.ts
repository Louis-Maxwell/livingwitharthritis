import { readdirSync, readFileSync } from 'node:fs';
import { join, relative } from 'node:path';
import { describe, expect, it } from 'vitest';
import { EXACT_SEO_REDIRECTS } from '@/lib/seoRedirects';

const SRC_ROOT = join(process.cwd(), 'src');

// Route tables and the redirect map name old addresses on purpose.
const SKIPPED_FILES = new Set([
  'App.tsx',
  'lib/seoRedirects.ts',
]);

const LINK_PATTERN =
  /\b(?:href|to|link|url)\s*[:=]\s*\{?["'`](\/[^"'`$\s]*)["'`]/g;

function sourceFiles(dir: string): string[] {
  return readdirSync(dir, { withFileTypes: true }).flatMap((entry) => {
    const full = join(dir, entry.name);
    if (entry.isDirectory()) {
      return entry.name === '__tests__' ? [] : sourceFiles(full);
    }
    if (!/\.(ts|tsx)$/.test(entry.name)) return [];
    if (/\.(test|spec)\.tsx?$/.test(entry.name)) return [];
    return [full];
  });
}

export function redirectedLinks(source: string): string[] {
  const hits: string[] = [];
  for (const match of source.matchAll(LINK_PATTERN)) {
    const bare = match[1].split(/[?#]/)[0];
    const path = bare.length > 1 ? bare.replace(/\/+$/, '') : bare;
    if (EXACT_SEO_REDIRECTS[path]) {
      hits.push(`${path} -> ${EXACT_SEO_REDIRECTS[path]}`);
    }
  }
  return hits;
}

describe('internal links skip retired addresses', () => {
  it('flags a link to a forwarded address and ignores live ones', () => {
    expect(redirectedLinks('<Link to="/shop">Shop</Link>')).toEqual([
      '/shop -> /supplements',
    ]);
    expect(redirectedLinks("{ href: '/conditions/' }")).toEqual([
      '/conditions -> /conditions/arthritis',
    ]);
    expect(redirectedLinks('<Link to="/supplements">x</Link>')).toEqual([]);
    expect(redirectedLinks('to={`/conditions/${slug}`}')).toEqual([]);
    expect(redirectedLinks('href="/sitemap.xml"')).toEqual([]);
  });

  it('has no link in the site pointing at a forwarded address', () => {
    const offenders = sourceFiles(SRC_ROOT).flatMap((file) => {
      const name = relative(SRC_ROOT, file).split('\\').join('/');
      if (SKIPPED_FILES.has(name)) return [];
      return redirectedLinks(readFileSync(file, 'utf8')).map(
        (hit) => `${name}: ${hit}`,
      );
    });
    expect(offenders).toEqual([]);
  });
});
