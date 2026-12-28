import { readdirSync, readFileSync, statSync } from 'node:fs';
import { join } from 'node:path';
import { describe, expect, it } from 'vitest';

/**
 * Maxwell's rule (28 December 2026): the site must never name the charity
 * Arthritis UK or Versus Arthritis in anything a reader can see or an AI
 * crawler can read.
 *
 * Two kinds of false positive have to be excluded:
 *  - lowercase search keywords such as "hip arthritis uk", which are ordinary
 *    search terms, not the charity. The names are therefore matched
 *    case-sensitively.
 *  - page titles such as "Elbow Arthritis UK | Causes, Treatment & Exercises",
 *    where a condition name is followed by UK. A match preceded by a body part
 *    or condition word is a title, not the charity.
 * The charity's domains are matched case-insensitively, since a URL carries no
 * capitalisation cue.
 */
const TITLE_CONTEXT = /(?:^|[^A-Za-z])(?:elbow|shoulder|knee|hip|hand|wrist|back|neck|foot|ankle|spine|spinal|cervical|lumbar|finger|thumb|toe|jaw|heel|joint|osteo|rheumatoid|psoriatic|gout|arthritis|sacroiliac|tmj)\s+$/i;
const VERSUS = /Versus Arthritis/g;
const ARTHRITIS_UK = /(?<![A-Za-z])Arthritis UK/g;
const DOMAIN = /versusarthritis\.org|arthritis-uk\.org/gi;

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

export function charityHits(text: string): string[] {
  const hits: string[] = [];
  for (const match of text.matchAll(ARTHRITIS_UK)) {
    const before = text.slice(Math.max(0, match.index! - 40), match.index);
    if (TITLE_CONTEXT.test(before)) continue;
    hits.push(match[0]);
  }
  for (const match of text.matchAll(VERSUS)) hits.push(match[0]);
  for (const match of text.matchAll(DOMAIN)) hits.push(match[0]);
  return hits;
}

describe('the charity Arthritis UK is never named in published content', () => {
  const files = CONTENT_ROOTS.flatMap(collect);

  it('scans a real set of content files', () => {
    expect(files.length).toBeGreaterThan(300);
  });

  it('finds no Arthritis UK or Versus Arthritis name or domain', () => {
    const failures = files
      .map((file) => ({ file, hits: charityHits(readFileSync(file, 'utf8')) }))
      .filter((entry) => entry.hits.length > 0)
      .map((entry) => `${entry.file}: ${[...new Set(entry.hits)].join(', ')}`);
    expect(failures).toEqual([]);
  });

  it('does not trip on keyword phrases or condition-page titles', () => {
    expect(charityHits('hip arthritis uk, knee arthritis UK')).toEqual([]);
    expect(charityHits('osteoarthritis UK guidance')).toEqual([]);
    expect(charityHits('## Elbow Arthritis UK | Causes, Treatment & Exercises')).toEqual([]);
    expect(charityHits('## Shoulder Arthritis UK | Symptoms & Exercises')).toEqual([]);
    expect(charityHits('Arthritis UK recommends two portions of oily fish')).toEqual(['Arthritis UK']);
    expect(charityHits('see Versus Arthritis for more')).toEqual(['Versus Arthritis']);
    expect(charityHits('https://www.versusarthritis.org/x')).toEqual(['versusarthritis.org']);
  });
});
