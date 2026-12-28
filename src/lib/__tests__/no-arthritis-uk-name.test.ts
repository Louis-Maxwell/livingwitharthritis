import { readdirSync, readFileSync, statSync } from 'node:fs';
import { join } from 'node:path';
import { describe, expect, it } from 'vitest';

/**
 * Maxwell's rule (28 December 2026): the site must never name Arthritis UK or
 * Versus Arthritis in anything a reader can see or an AI crawler can read.
 *
 * The two names are matched case-sensitively and only as whole words, because
 * "hip arthritis uk", "osteoarthritis UK" and similar keyword phrases are
 * ordinary search terms, not the charity. The charity's domains are matched
 * case-insensitively, since a URL carries no capitalisation cue.
 */
const CHARITY_NAME = /(?<![A-Za-z])Arthritis UK|Versus Arthritis/;
const CHARITY_DOMAIN = /versusarthritis\.org|arthritis-uk\.org/i;

const CONTENT_ROOTS = [
  'src/content/blog/posts',
  'src/content',
  'src/data',
  'src/pages',
  'src/components',
  'public/llms.txt',
  'public/llms-full.txt',
  'public/ai.txt',
  'public/answer-engine.json',
  'public/search-index.json',
  'scripts/data/rendered-bodies.json',
  'scripts/data/rendered-bodies.overrides.json',
  'scripts/ai-head-data.json',
  'scripts/editorial-head-data.json',
];

const TEXT_FILE = /\.(json|ts|tsx|md|mdx|txt)$/;

function collect(target: string): string[] {
  if (target.split('/').includes('__tests__')) return [];
  let info;
  try {
    info = statSync(target);
  } catch {
    return [];
  }
  if (info.isFile()) return TEXT_FILE.test(target) ? [target] : [];
  return readdirSync(target).flatMap((name) => collect(join(target, name)));
}

function offending(file: string): string[] {
  const text = readFileSync(file, 'utf8');
  const hits: string[] = [];
  for (const match of text.matchAll(new RegExp(CHARITY_NAME.source, 'g'))) {
    hits.push(match[0]);
  }
  for (const match of text.matchAll(new RegExp(CHARITY_DOMAIN.source, 'gi'))) {
    hits.push(match[0]);
  }
  return hits;
}

describe('the charity Arthritis UK is never named in published content', () => {
  const files = CONTENT_ROOTS.flatMap(collect);

  it('scans a real set of content files', () => {
    expect(files.length).toBeGreaterThan(300);
  });

  it('finds no Arthritis UK or Versus Arthritis name or domain', () => {
    const failures = files
      .map((file) => ({ file, hits: offending(file) }))
      .filter((entry) => entry.hits.length > 0)
      .map((entry) => `${entry.file}: ${[...new Set(entry.hits)].join(', ')}`);
    expect(failures).toEqual([]);
  });

  it('does not trip on ordinary arthritis-plus-UK keyword phrases', () => {
    expect(CHARITY_NAME.test('hip arthritis uk, knee arthritis UK')).toBe(false);
    expect(CHARITY_NAME.test('osteoarthritis UK guidance')).toBe(false);
    expect(CHARITY_NAME.test('Arthritis UK')).toBe(true);
    expect(CHARITY_DOMAIN.test('https://www.versusarthritis.org/x')).toBe(true);
  });
});
