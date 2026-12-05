/// <reference types="node" />
import { existsSync, readFileSync } from "node:fs";
import { resolve } from "node:path";
import { describe, expect, it } from "vitest";

const read = (p: string) => readFileSync(resolve(process.cwd(), p), "utf8");
const BASE = "https://livingwitharthritis.org.uk";

describe("llms.txt structure for answer engines", () => {
  const llms = read("public/llms.txt");
  const sitemap = read("public/sitemap.xml");
  const live = new Set([...sitemap.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1]));

  it("names the charity, the clinical lead and the primary guides", () => {
    expect(llms).toContain("HCPC PH128483");
    expect(llms).toContain("not a clinical-review certificate");
    expect(llms).not.toMatch(/Living With Arthritis UK/);
    for (const path of [
      "/guides/knee-exercises-for-osteoarthritis",
      "/guides/benefits-pip",
      "/guides/diet",
      "/guides/newly-diagnosed",
      "/guides/free-arthritis-resources-uk",
      "/arthritis-flare-ups",
    ]) {
      expect(llms).toContain(`${BASE}${path}`);
    }
  });

  it("links only to live, indexable pages", () => {
    const urls = [...llms.matchAll(/\]\((https:\/\/livingwitharthritis\.org\.uk[^)]*)\)/g)].map((m) => m[1]);
    expect(urls.length).toBeGreaterThan(20);
    expect(urls.length).toBeLessThan(80);
    for (const url of urls) expect(live.has(url) || url === `${BASE}/`, url).toBe(true);
  });

  it("mirrors stay identical", () => {
    expect(read("public/.well-known/llms.txt")).toBe(llms);
    expect(read("public/ai.txt")).toBe(llms);
  });
});

describe("curated llms.txt stays a short index", () => {
  it("is under 10 KB, names the charity, and points at the full file", () => {
    const llms = read("public/llms.txt");
    expect(Buffer.byteLength(llms)).toBeLessThan(10_000);
    expect(llms).toContain("1218461");
    expect(llms).toContain("https://livingwitharthritis.org.uk/llms-full.txt");
    expect(llms).toContain("https://livingwitharthritis.org.uk/supplements");
    expect(llms).toContain("https://livingwitharthritis.org.uk/guides/benefits-pip");
    expect(llms).toContain("https://livingwitharthritis.org.uk/guides/diet");
    expect(llms).not.toContain("/blog/anti-inflammatory-shopping-list-uk");
    expect(llms).not.toMatch(/Living With Arthritis UK/);
  });
});

describe("llms-full.txt covers the published catalogue", () => {
  const catalog = JSON.parse(read("src/content/blog/catalog.generated.json")) as Array<{ slug: string }>;
  const redirects = new Map(
    [...read("public/_redirects").matchAll(/^(\/blog\/[a-z0-9-]+)\s+(\/\S*)\s+30[18]/gm)].map((m) => [m[1], m[2]]),
  );
  const sitemapUrls = new Set(
    ["public/sitemap.xml", "public/sitemap-articles.xml"].flatMap((f) => [...read(f).matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1])),
  );

  for (const file of ["public/llms-full.txt"]) {
    it(`${file} lists every published guide at its canonical URL`, () => {
      const body = read(file);
      const missing = catalog
        .map(({ slug }) => redirects.get(`/blog/${slug}`) ?? `/blog/${slug}`)
        .filter((path) => !body.includes(`${BASE}${path}`));
      expect(missing).toEqual([]);
      expect(catalog.length).toBeGreaterThan(500);
    });

    it(`${file} only cites published pages or real files`, () => {
      const body = read(file);
      const urls = [...new Set([...body.matchAll(/https:\/\/livingwitharthritis\.org\.uk(\/[^\s)\]>"',]*)?/g)]
        .map((m) => (m[1] || "/").replace(/[.;:]+$/, "")))];
      const dead = urls.filter((path) => path !== "/" && !sitemapUrls.has(`${BASE}${path}`) && !existsSync(resolve("public", `.${path}`)));
      expect(dead).toEqual([]);
      expect(urls.length).toBeGreaterThan(600);
    });

    it(`${file} only links to article URLs that exist`, () => {
      const body = read(file);
      const blogUrls = [
        ...new Set(
          [...body.matchAll(/https:\/\/[^\s)>\]"'<]+/g)]
            .map((m) => new URL(m[0].replace(/[.,;:]+$/, "")))
            .filter((u) => u.hostname === "livingwitharthritis.org.uk" && u.pathname.startsWith("/blog/"))
            .map((u) => `${u.origin}${u.pathname}`),
        ),
      ];
      const dead = blogUrls.filter((url) => !sitemapUrls.has(url));
      expect(blogUrls.length).toBeGreaterThan(500);
      expect(dead).toEqual([]);
    });
  }
});
