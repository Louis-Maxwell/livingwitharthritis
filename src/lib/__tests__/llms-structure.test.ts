/// <reference types="node" />
import { readFileSync } from "node:fs";
import { resolve } from "node:path";
import { describe, expect, it } from "vitest";

const read = (p: string) => readFileSync(resolve(process.cwd(), p), "utf8");
const BASE = "https://livingwitharthritis.org.uk";

describe("llms.txt structure for answer engines", () => {
  const llms = read("public/llms.txt");
  const sitemap = read("public/sitemap.xml");
  const live = new Set([...sitemap.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1]));

  it("has mission, condition index, exercise programmes and clinical governance", () => {
    for (const heading of ["## Mission", "## Condition index", "## Exercise programmes", "## Clinical governance"]) {
      expect(llms).toContain(heading);
    }
    expect(llms).toContain("HCPC PH128483");
    expect(llms).not.toMatch(/Living With Arthritis UK/);
  });

  it("maps each common UK question to one best page", () => {
    expect(llms).toContain("## Best page for common UK questions");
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

  it("links only to live, indexable pages in those sections", () => {
    const start = llms.indexOf("## Mission");
    const end = llms.indexOf("## Source-based priority answers");
    const section = llms.slice(start, end);
    const urls = [...section.matchAll(/\]\((https:\/\/livingwitharthritis\.org\.uk[^)]*)\)/g)].map((m) => m[1]);
    expect(urls.length).toBeGreaterThan(40);
    for (const url of urls) expect(live.has(url) || url === `${BASE}/`, url).toBe(true);
  });

  it("mirrors stay identical", () => {
    expect(read("public/.well-known/llms.txt")).toBe(llms);
    expect(read("public/ai.txt")).toBe(llms);
  });
});
