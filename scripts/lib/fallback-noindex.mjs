/**
 * Soft-404 guard for the SPA fallback shell (dist/index.html).
 *
 * Lovable hosting ignores _redirects and serves dist/index.html with HTTP 200
 * for every URL without its own file. Every indexable route is prerendered to
 * its own file, so the shell only ever answers for "/" (the homepage), app
 * routes that are not prerendered, and junk URLs. This inline script runs
 * before hydration: if the path is not "/" and matches no known route, it
 * switches robots to noindex and drops the homepage canonical, so unknown
 * URLs stop being indexable while real routes keep "index".
 */

import { createHash } from 'node:crypto';
import { parse } from 'parse5';

/** Turn React Router paths into anchored regex sources. */
export function routePatterns(paths) {
  const out = new Set();
  for (const p of paths) {
    if (!p || p === '*' || p === '/') continue;
    const src = p
      .replace(/\/+$/, '')
      .split('/')
      .map((seg) => (seg === '*' ? '.*' : seg.startsWith(':') ? '[^/]+' : seg.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')))
      .join('/');
    out.add(`^${src}${p.endsWith('/*') ? '' : '/?$'}`);
  }
  return [...out].sort();
}

/**
 * Exact prerendered paths plus app-only prefixes. Used instead of
 * `/blog/:slug` wildcards so unknown slugs are noindexed on the SPA shell.
 */
export function knownPathPatterns(exactPaths, spaPrefixes = []) {
  const out = new Set();
  for (const p of exactPaths || []) {
    if (!p || p === '*' || p === '/') continue;
    const normalised = String(p).replace(/\/+$/, '') || '/';
    // Exact paths are stored compactly ("=/path"): the guard script builds
    // one Set from a space-joined string instead of compiling a RegExp per
    // route. 587 regex sources cost ~22KB of homepage HTML; the Set form
    // is ~5KB smaller and an O(1) lookup on every shell hit.
    out.add(`=${normalised}`);
  }
  for (const p of spaPrefixes || []) {
    if (!p) continue;
    const normalised = String(p).replace(/\/+$/, '') || '/';
    const src = normalised
      .split('/')
      .map((seg) => seg.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'))
      .join('/');
    out.add(`^${src}(?:/.*)?$`);
  }
  return [...out].sort();
}

export function buildFallbackScript(patterns) {
  const exact = [];
  const regexes = [];
  for (const pattern of patterns || []) {
    if (typeof pattern === 'string' && pattern.startsWith('=') && !/[\s<>]/.test(pattern)) exact.push(pattern.slice(1));
    else regexes.push(pattern);
  }
  const exactList = JSON.stringify(exact.join(' ')).replace(/</g, '\\u003c');
  const list = JSON.stringify(regexes).replace(/</g, '\\u003c');
  return `<script id="fallback-noindex">(function(){try{var p=location.pathname;if(p==="/")return;if(p==="/index.html"){location.replace("/"+location.search+location.hash);return;}var e=new Set(${exactList}.split(" "));var r=${list};var known=function(q){var t=q.length>1&&q.charAt(q.length-1)==="/"?q.slice(0,-1):q;if(e.has(t))return true;for(var i=0;i<r.length;i++){if(new RegExp(r[i]).test(q))return true;}return false;};var lower=p.toLowerCase();if(lower!==p&&known(lower)){location.replace(lower+location.search+location.hash);return;}if(known(p))return;document.title="Page Not Found (404) | Living With Arthritis";var h=document.head,m=h.querySelectorAll('meta[name="robots"],meta[name="googlebot"],link[rel="canonical"],meta[name="description"],meta[property="og:title"],meta[property="og:description"],meta[name="twitter:title"],meta[name="twitter:description"]');for(var j=0;j<m.length;j++)m[j].parentNode.removeChild(m[j]);var n=document.createElement("meta");n.name="robots";n.content="noindex, follow";h.appendChild(n);var d=document.createElement("meta");d.name="description";d.content="The page you are looking for could not be found. Search Living With Arthritis or pick a popular guide instead.";h.appendChild(d);}catch(e){}})();</script>`;
}

/** Insert the guard at the end of <head>, after the static robots/canonical tags it replaces. Idempotent. */
export function injectFallbackNoindex(html, patterns) {
  const source = String(html);
  const ranges = [];
  function findGuards(node) {
    if (node.tagName === 'script' && node.attrs?.some((attr) => attr.name === 'id' && attr.value === 'fallback-noindex')) {
      const loc = node.sourceCodeLocation;
      if (loc) ranges.push([loc.startOffset, loc.endOffset]);
    }
    for (const child of node.childNodes || []) findGuards(child);
    if (node.content) findGuards(node.content);
  }
  findGuards(parse(source, { sourceCodeLocationInfo: true }));
  let clean = source;
  for (const [start, end] of ranges.sort((a, b) => b[0] - a[0])) {
    let from = start;
    while (from > 0 && /[ \t]/.test(clean[from - 1])) from--;
    const to = clean[end] === '\n' ? end + 1 : end;
    clean = clean.slice(0, from) + clean.slice(to);
  }
  // Preserve the existing formatting so repeated injection is byte-stable.
  clean = clean.replace(/[ \t]+\n<\/head>/i, '</head>');
  const script = buildFallbackScript(patterns);
  const body = script.slice(script.indexOf('>') + 1, script.lastIndexOf('</script>'));
  const hash = `'sha256-${createHash('sha256').update(body).digest('base64')}'`;
  // Only this exact generated guard is allowed. Do not weaken script-src with
  // unsafe-inline: the live meta CSP otherwise blocks the fallback guard.
  const permitted = clean.replace(/(<meta\b[^>]*http-equiv=["']Content-Security-Policy["'][^>]*content=")([^"]*)(")/i, (_, start, policy, end) => {
    const next = policy.replace(/(^|;\s*)script-src\s+([^;]+)/i, (directive, prefix, sources) =>
      sources.includes(hash) ? directive : `${prefix}script-src ${sources.trim()} ${hash}`);
    return `${start}${next}${end}`;
  });
  return permitted.replace(/<\/head>/i, (m) => `    ${script}\n${m}`);
}
