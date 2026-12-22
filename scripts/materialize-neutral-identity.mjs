#!/usr/bin/env node
/** Exact owned-identity clauses only. Keep source names, links and clinical copy. */
import { readFileSync, writeFileSync } from 'node:fs';
import { pathToFileURL } from 'node:url';

const rules = [
  ['We are separate from Arthritis UK and the US Arthritis Foundation.', 'We are not part of any other arthritis organisation.'],
  ['independent of Versus Arthritis (now Arthritis UK)', 'an independent charity, not part of any other arthritis organisation'],
  ['Independent of Arthritis UK (formerly Versus Arthritis)', 'Not part of any other arthritis organisation'],
  ['independent of Arthritis UK (formerly Versus Arthritis)', 'not part of any other arthritis organisation'],
  ['independent of Arthritis UK', 'not part of any other arthritis organisation'],
  ['Independent of Arthritis UK', 'Not part of any other arthritis organisation'],
];
export const IDENTITY_MIRRORS = ['scripts/ai-head-data.json', 'scripts/data/rendered-bodies.overrides.json', 'public/llms-full.txt'];

export function neutralMirrorIdentity(text) {
  return rules.reduce((result, [before, after]) => result.split(before).join(after), text);
}

export function materializeIdentityMirrors() {
  const snapshots = JSON.parse(readFileSync('scripts/data/rendered-bodies.json', 'utf8'));
  const overridePath = 'scripts/data/rendered-bodies.overrides.json';
  const beforeOverrides = readFileSync(overridePath, 'utf8');
  const overrides = JSON.parse(beforeOverrides);
  for (const route of ['/press', '/guides/free-arthritis-resources-uk']) {
    const value = overrides[route] ?? snapshots[route];
    if (typeof value !== 'string') throw new Error(`Missing scoped snapshot: ${route}`);
    overrides[route] = neutralMirrorIdentity(value);
  }
  if (JSON.stringify(JSON.parse(beforeOverrides)) !== JSON.stringify(overrides)) writeFileSync(overridePath, JSON.stringify(overrides, null, 2) + '\n');
  for (const path of IDENTITY_MIRRORS) {
    const before = readFileSync(path, 'utf8');
    const after = neutralMirrorIdentity(before);
    if (path.endsWith('.json')) JSON.parse(after);
    const urls = text => text.match(/https?:\/\/[^\s<>"\)]+/g) || [];
    if (JSON.stringify(urls(before)) !== JSON.stringify(urls(after))) throw new Error(`Identity update changed URLs: ${path}`);
    if (after !== before) writeFileSync(path, after);
  }
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) materializeIdentityMirrors();
