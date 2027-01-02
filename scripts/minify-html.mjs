#!/usr/bin/env node
// Minify shipped HTML only: strip comments, compact JSON script payloads
// and collapse inter-tag whitespace. Improves text-to-HTML ratio and HTML
// transfer size (SEMrush low-ratio / slow-HTML warnings) without changing
// visible copy. <pre>/<textarea> content is preserved verbatim.
import { readdirSync, readFileSync, writeFileSync, statSync } from 'node:fs';
import { join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

export function minifyHtml(html) {
  const preserved = [];
  let out = String(html).replace(/<(pre|textarea)\b[\s\S]*?<\/\1>/gi, (m) => {
    preserved.push(m);
    return `\u0000${preserved.length - 1}\u0000`;
  });
  // Compact JSON / JSON-LD script payloads.
  out = out.replace(
    /(<script\b[^>]*type=["']application\/(?:ld\+)?json["'][^>]*>)([\s\S]*?)(<\/script>)/gi,
    (m, open, body, close) => {
      try {
        return `${open}${JSON.stringify(JSON.parse(body)).replace(/</g, '\\u003c')}${close}`;
      } catch {
        return m;
      }
    },
  );
  // Strip HTML comments (no conditional comments are used). Loop so a
  // nested marker cannot survive a single pass.
  let previous;
  do {
    previous = out;
    out = out.replace(/<!--[\s\S]*?-->/g, '');
  } while (out !== previous);
  // Drop redundant self-closing slashes on void elements (valid HTML,
  // ~2 bytes x dozens of head/body tags per page).
  out = out.replace(/<(meta|link|img|input|br|hr|source|wbr)\b([^>]*?)\s*\/>/gi, '<$1$2>');
  // Collapse whitespace runs that contain a newline (indentation), and
  // whitespace strictly between tags. Single spaces inside text survive.
  out = out.replace(/>\s+</g, '><').replace(/[ \t]*\n[ \t]*/g, '\n').replace(/\n{2,}/g, '\n');
  out = out.replace(/\u0000(\d+)\u0000/g, (_, i) => preserved[Number(i)]);
  return out.trim() + '\n';
}

function walk(dir, files = []) {
  for (const name of readdirSync(dir)) {
    const file = join(dir, name);
    if (statSync(file).isDirectory()) walk(file, files);
    else if (name.endsWith('.html')) files.push(file);
  }
  return files;
}

export function minifyHtmlFiles(dist = resolve('dist')) {
  let before = 0;
  let after = 0;
  const files = walk(dist);
  for (const file of files) {
    const source = readFileSync(file, 'utf8');
    const minified = minifyHtml(source);
    before += Buffer.byteLength(source);
    after += Buffer.byteLength(minified);
    if (minified !== source) writeFileSync(file, minified);
  }
  return { files: files.length, before, after };
}

if (process.argv[1] && resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  console.log('[minify-html]', JSON.stringify(minifyHtmlFiles(process.argv[2] || resolve('dist'))));
}
