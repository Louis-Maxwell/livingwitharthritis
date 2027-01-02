#!/usr/bin/env node
// Fail the build if any shipped HTML/CSS references a local JS/CSS asset
// that is not in dist. SEMrush reported 258 pages with broken JS/CSS
// (2 Jan 2027 re-crawl); sampled live pages were clean, so the likely
// cause was a crawl across a publish boundary — this gate makes a real
// broken reference impossible to ship unnoticed.
import { existsSync, readdirSync, readFileSync, statSync } from 'node:fs';
import { join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

function walk(dir, files = []) {
  for (const name of readdirSync(dir)) {
    const file = join(dir, name);
    if (statSync(file).isDirectory()) walk(file, files);
    else files.push(file);
  }
  return files;
}

/** Local /assets/* and /security/* JS/CSS references in one document. */
export function localAssetRefs(text) {
  const refs = new Set();
  for (const m of String(text).matchAll(/(?:src|href)=["'](\/(?:assets|security)\/[^"']+\.(?:js|css))(?:\?[^"']*)?["']/gi)) {
    refs.add(m[1]);
  }
  for (const m of String(text).matchAll(/url\((\/(?:assets|security)\/[^)]+\.(?:js|css|woff2))\)/gi)) {
    refs.add(m[1]);
  }
  return [...refs];
}

export function checkDistAssets(dist = resolve('dist')) {
  const broken = [];
  let checked = 0;
  for (const file of walk(dist)) {
    if (!/\.(html|css)$/.test(file)) continue;
    for (const ref of localAssetRefs(readFileSync(file, 'utf8'))) {
      checked += 1;
      if (!existsSync(join(dist, ref))) broken.push(`${file.slice(dist.length)} -> ${ref}`);
    }
  }
  return { checked, broken };
}

if (process.argv[1] && resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  const { checked, broken } = checkDistAssets(process.argv[2] || resolve('dist'));
  if (broken.length) {
    console.error(`[dist-assets] ${broken.length} broken local JS/CSS references:\n${broken.slice(0, 20).join('\n')}`);
    process.exit(1);
  }
  console.log(`[dist-assets] ${checked} local JS/CSS references OK`);
}
