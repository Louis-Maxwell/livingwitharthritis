import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { normalizeStaticMeta } from '../lib/meta-lengths.mjs';
import { SEO_DESCRIPTION_MAX, SEO_TITLE_MAX, isOwnerApprovedExactTitle } from '../../src/lib/technicalSeo.mjs';
import { patchShareMeta } from '../inject-canonicals.mjs';

test('crawler title preserves the subject before shortening the brand', () => {
  const data = normalizeStaticMeta({
    title: 'Arthritis Medicines Explained: A Plain-English UK Guide | Living With Arthritis',
    description: 'Read about arthritis medicines.',
    bodyHtml: '<p>Full article remains intact.</p>',
  });
  assert.equal(data.title, 'Arthritis Medicines Explained: A Plain-English UK Guide');
  assert.equal(data.bodyHtml, '<p>Full article remains intact.</p>');
});

test('long crawler copy ends on a word boundary within the limits', () => {
  const data = normalizeStaticMeta({ title: 'A useful arthritis guide '.repeat(8), description: 'Practical arthritis support for UK readers. '.repeat(8) });
  assert.ok(data.title.length <= 60);
  assert.ok(data.description.length <= SEO_DESCRIPTION_MAX);
  assert.ok(data.description.endsWith('…'));
});

test('existing snapshots refresh search and social metadata consistently', () => {
  const head = '<title>Old</title><meta property="og:title" content="Old"><meta name="twitter:title" content="Old"><meta name="description" content="Old"><meta property="og:description" content="Old"><meta name="twitter:description" content="Old">';
  const data = { title: 'Arthritis Medicines Explained: A Plain-English UK Guide | Living With Arthritis', description: 'Useful UK guidance. '.repeat(15) };
  const expected = normalizeStaticMeta(data);
  const updated = patchShareMeta(head, data);
  assert.equal(updated.split(expected.title).length - 1, 3);
  assert.equal(updated.split(expected.description).length - 1, 3);
});

test('homepage HTML has one H1 before JavaScript removes the boot shell', () => {
  const html = readFileSync('index.html', 'utf8');
  assert.equal((html.match(/<h1\b/g) ?? []).length, 1);
  assert.ok(html.includes('id="boot-hero"'));
});

// Truncation at source: every generated and hand-maintained head-data layer
// already fits the live limits, so normalizeStaticMeta is a no-op on stored
// values and the source data matches what crawlers are served.
const HEAD_DATA_FILES = [
  'blog-head-data.json',
  'condition-head-data.json',
  'child-health-head-data.json',
  'library-head-data.json',
  'hub-guide-head-data.json',
  'editorial-head-data.json',
  'ai-head-data.json',
  'route-head-curated.json',
  'nice-safety-overrides.json',
];

test('stored head-data titles and descriptions fit the live limits', () => {
  const violations = [];
  for (const file of HEAD_DATA_FILES) {
    const data = JSON.parse(readFileSync(`scripts/${file}`, 'utf8'));
    for (const [route, entry] of Object.entries(data)) {
      if (!entry || typeof entry !== 'object') continue;
      // Sole exemption: the owner-approved exact diabetes title (74 chars).
      if (typeof entry.title === 'string' && entry.title.length > SEO_TITLE_MAX && !isOwnerApprovedExactTitle(entry.title)) {
        violations.push(`${file} ${route} title ${entry.title.length} > ${SEO_TITLE_MAX}`);
      }
      if (typeof entry.description === 'string' && entry.description.length > SEO_DESCRIPTION_MAX) {
        violations.push(`${file} ${route} description ${entry.description.length} > ${SEO_DESCRIPTION_MAX}`);
      }
      const normalized = normalizeStaticMeta(entry);
      if (typeof entry.title === 'string' && normalized.title !== entry.title && !normalized.title.endsWith(' | Guide') && !normalized.title.endsWith(' | Living With Arthritis')) {
        violations.push(`${file} ${route} title is not already fitted`);
      }
      if (typeof entry.description === 'string' && normalized.description !== entry.description) {
        violations.push(`${file} ${route} description is not already fitted`);
      }
    }
  }
  assert.deepEqual(violations, []);
});
