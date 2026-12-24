import { readFileSync } from "node:fs";
import { resolve } from "node:path";
import { describe, expect, it } from "vitest";

// Indexing batch 2 (12 Dec 2026 GSC export): 29 crawled-not-indexed URLs
// carried query strings (mostly ?_r= chunk-recovery reloads, 6 of them
// /search variants) plus /blog?q={search_term_string}. Parameterised
// variants must stay out of the index: /search is noindex in its head,
// clean canonicals cover ?_r= variants and sitemaps list clean URLs only.
// robots.txt must NOT block parameterised variants: Dec 2026 GSC showed 213
// indexed URLs flagged blocked by robots.txt because Google could not
// recrawl them to see the noindex/canonical.

const robots = readFileSync(resolve("public/robots.txt"), "utf8");
const searchPage = readFileSync(resolve("src/pages/SearchPage.tsx"), "utf8");
const injectCanonicals = readFileSync(
  resolve("scripts/inject-canonicals.mjs"),
  "utf8",
);

function agentBlock(agent: string): string {
  const block = robots
    .split(/\n(?=User-agent:)/i)
    .find((b) => new RegExp(`^User-agent:\\s*${agent}\\s*$`, "im").test(b));
  expect(block, `robots.txt group for ${agent}`).toBeTruthy();
  return block as string;
}

describe("parameter/search URL hygiene", () => {
  it.each(["Googlebot", "Bingbot", "DuckDuckBot", "\\*"])(
    "robots.txt leaves parameterised variants crawlable for %s so noindex/canonical can be seen",
    (agent) => {
      const block = agentBlock(agent);
      expect(block).not.toContain("Disallow: /search?");
      expect(block).not.toContain("Disallow: /*?q=");
      expect(block).not.toContain("Disallow: /*&q=");
      expect(block).not.toContain("Disallow: /*?_r=");
      expect(block).not.toContain("Disallow: /*&*_r=");
      expect(block).toContain("Allow: /");
      // Clean URLs and assets stay crawlable: no blanket query or path block.
      expect(block).not.toMatch(/^Disallow:\s*\/\*\?\s*$/m);
      expect(block).not.toMatch(/^Disallow:\s*\/search\s*$/m);
      expect(block).not.toMatch(/^Disallow:\s*\/assets/m);
    },
  );

  it("search page is noindex in React and in the static head injection", () => {
    expect(searchPage).toContain('<meta name="robots" content="noindex,follow" />');
    expect(injectCanonicals).toMatch(/NOINDEX_PREFIXES\s*=\s*\[[\s\S]*?"\/search"/);
  });

  it("sitemaps list no search or parameterised URLs", () => {
    for (const file of [
      "public/sitemap.xml",
      "public/sitemap-articles.xml",
      "public/sitemap-images.xml",
      "public/sitemap-index.xml",
    ]) {
      const xml = readFileSync(resolve(file), "utf8");
      const locs = [...xml.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1]);
      expect(locs.length, file).toBeGreaterThan(0);
      for (const loc of locs) {
        expect(loc, file).not.toContain("?");
        expect(loc, file).not.toMatch(/livingwitharthritis\.org\.uk\/search(\/|$)/);
      }
    }
  });
});
