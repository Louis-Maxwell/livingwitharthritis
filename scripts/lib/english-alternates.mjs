/** English hreflang clusters for the single-domain multi-region strategy.
 *
 * The classification lives in src/lib/technicalSeo.mjs (hreflangLangsFor),
 * shared with the runtime <SeoDefaults />, so the static patch and the
 * rendered page emit the same cluster and cannot drift. This module only
 * adds the build-time blog-category lookup (filesystem) and the HTML patch.
 *
 * Never label translated pages as English or fabricate country/language
 * versions.
 */
import { readdirSync, readFileSync } from "node:fs";
import { resolve } from "node:path";
import { HREFLANG_MANAGED_LANGS, hreflangLangsFor as sharedHreflangLangsFor } from "../../src/lib/technicalSeo.mjs";

const MANAGED_LANGS = HREFLANG_MANAGED_LANGS;

let blogCategories;
function blogCategoryFor(slug) {
  if (!blogCategories) {
    blogCategories = new Map();
    const dir = resolve("src/content/blog/posts");
    for (const file of readdirSync(dir)) {
      if (!file.endsWith(".json")) continue;
      try {
        const data = JSON.parse(readFileSync(resolve(dir, file), "utf8"));
        if (data?.slug && data?.category) blogCategories.set(data.slug, data.category);
      } catch {
        // Unparseable post files are skipped; the build validates them elsewhere.
      }
    }
  }
  return blogCategories.get(slug);
}

/** Locale set a route declares. Pure classification: no page content is read. */
export function hreflangLangsFor(route) {
  const clean = route.split(/[?#]/)[0];
  const path = clean === "/" ? "/" : clean.replace(/\/+$/, "");
  const category = path.startsWith("/blog/")
    ? blogCategoryFor(path.slice("/blog/".length))
    : undefined;
  return sharedHreflangLangsFor(route, category);
}

/** Replace the managed English hreflang cluster in a page head. */
export function patchEnglishAlternates(html, route, base) {
  if (/^\/(es|fr|de|pt)(?:\/|$)/.test(route)) return html;
  const clean = route.split(/[?#]/)[0];
  const path = clean === "/" ? "/" : clean.replace(/\/+$/, "");
  const url = `${base}${path}`;
  const attr = (value) => value.replace(/&/g, "&amp;").replace(/"/g, "&quot;").replace(/</g, "&lt;");
  let out = html;
  for (const lang of MANAGED_LANGS) {
    // Remove only the managed English cluster; leave genuine translated alternates intact.
    out = out.replace(/<link\b[^>]*>/gi, (tag) => {
      const rel = /\brel=["']([^"']+)["']/i.exec(tag)?.[1];
      const code = /\bhreflang=["']([^"']+)["']/i.exec(tag)?.[1];
      return rel?.toLowerCase() === "alternate" && code?.toLowerCase() === lang.toLowerCase() ? "" : tag;
    });
  }
  const links = route.includes("?")
    ? ""
    : hreflangLangsFor(route).map((lang) => `  <link rel="alternate" hreflang="${lang}" href="${attr(url)}" />`).join("\n");
  return out.replace(/<\/head>/i, `${links}\n</head>`);
}
