import { describe, expect, it } from "vitest";
import { readFileSync } from "node:fs";
import { EXACT_SEO_REDIRECTS, BLOG_SLUG_REDIRECTS } from "../../../scripts/seo-redirect-map.mjs";
import { buildStaticArticleInner as buildStaticArticleInnerRaw } from "../../../scripts/static-article-html.mjs";

const read = (path: string) => readFileSync(path, "utf8");
const locs = (path: string) =>
  [...read(path).matchAll(/<loc>https:\/\/livingwitharthritis\.org\.uk(\/[^<]+)<\/loc>/g)].map((m) => m[1]);
const redirectSources = new Set<string>([
  ...Object.keys(EXACT_SEO_REDIRECTS as Record<string, string>),
  ...Object.keys(BLOG_SLUG_REDIRECTS as Record<string, string>).map((s) => `/blog/${s}`),
]);
const buildStaticArticleInner = buildStaticArticleInnerRaw as (data: Record<string, unknown>) => string;

describe("priority audit guards (29 Dec 2026)", () => {
  it("article/image sitemaps and search index carry exactly the canonical blog set", () => {
    const canonicalBlog = new Set(locs("public/sitemap.xml").filter((p) => p.startsWith("/blog/")));
    for (const file of ["public/sitemap-articles.xml", "public/sitemap-images.xml"]) {
      expect(new Set(locs(file)), file).toEqual(canonicalBlog);
    }
    const search = JSON.parse(read("public/search-index.json")) as { items: { href: string }[] };
    const searchBlog = new Set(search.items.map((i) => i.href).filter((h) => h.startsWith("/blog/")));
    expect(searchBlog).toEqual(canonicalBlog);
    for (const path of canonicalBlog) expect(redirectSources.has(path), path).toBe(false);
  });

  it("hub spotlight and rendered-body snapshots link to final URLs, not redirect stubs", () => {
    const spotlight = read("src/data/hub-spotlight.json");
    const rendered = read("scripts/data/rendered-bodies.json");
    const offenders: string[] = [];
    for (const m of spotlight.matchAll(/"href":\s*"(\/[^"]*)"/g)) {
      if (redirectSources.has(m[1])) offenders.push(`hub-spotlight ${m[1]}`);
    }
    for (const m of rendered.matchAll(/href=\\"(\/[^"\\]*)\\"/g)) {
      const path = m[1].split(/[?#]/)[0].replace(/\/+$/, "") || "/";
      if (redirectSources.has(path)) offenders.push(`rendered-bodies ${path}`);
    }
    expect(offenders).toEqual([]);
  });

  it("static FAQ section repeats a pair whose exact schema answer is not already visible", () => {
    const html = buildStaticArticleInner({
      title: "Example",
      question: "Example question?",
      answer: "A short direct answer for the example page.",
      bodyHtml: "<h2>What is MSM?</h2><p>Different body wording about MSM.</p>",
      faqs: [{ q: "What is MSM?", a: "The exact schema answer that must be visible." }],
    });
    expect(html).toContain("Frequently asked questions");
    expect(html).toContain("The exact schema answer that must be visible.");
    expect((html.match(/<h1\b/g) || []).length).toBe(1);
  });
});
