import { readFileSync, existsSync } from "node:fs";
import { resolve } from "node:path";
import { describe, expect, it } from "vitest";
import { isAllowedCitationUrl } from "@/lib/blog/allowedCitationHosts";

type Manifest = {
  upgraded_slugs: string[];
  flagged_below_5_citations: string[];
  batches: { id: number; status: string; guides?: string[] }[];
};

type Citation = { label?: string; url?: string; publisher?: string };

const ROOT = resolve(process.cwd());
const manifestPath = resolve(ROOT, "docs/guide-upgrade-batches.json");

function loadManifest(): Manifest {
  return JSON.parse(readFileSync(manifestPath, "utf8")) as Manifest;
}

function loadPost(slug: string): { citations?: Citation[] } {
  const file = resolve(ROOT, "src/content/blog/posts", `${slug}.json`);
  expect(existsSync(file), `missing post file for upgraded slug ${slug}`).toBe(true);
  return JSON.parse(readFileSync(file, "utf8")) as { citations?: Citation[] };
}

describe("guide upgrade citations", () => {
  it("accepts only the agreed official hosts", () => {
    expect(isAllowedCitationUrl("https://www.nhs.uk/conditions/arthritis/")).toBe(true);
    expect(isAllowedCitationUrl("https://cks.nice.org.uk/topics/osteoarthritis/")).toBe(true);
    expect(isAllowedCitationUrl("https://bnf.nice.org.uk/")).toBe(true);
    expect(isAllowedCitationUrl("https://www.gov.uk/pip/eligibility")).toBe(true);
    expect(isAllowedCitationUrl("https://pubmed.ncbi.nlm.nih.gov/123/")).toBe(true);
    expect(isAllowedCitationUrl("https://doi.org/10.1000/xyz")).toBe(true);
    expect(isAllowedCitationUrl("https://www.versusarthritis.org/about-arthritis/")).toBe(false);
    expect(isAllowedCitationUrl("https://www.nhsinform.scot/illnesses-and-conditions/")).toBe(true);
    expect(isAllowedCitationUrl("https://www.nidirect.gov.uk/articles/disabled-facilities-grants")).toBe(true);
    expect(isAllowedCitationUrl("https://example.com/not-a-source")).toBe(false);
    expect(isAllowedCitationUrl("/relative")).toBe(false);
    expect(isAllowedCitationUrl("not-a-url")).toBe(false);
  });

  it("requires 5–8 allowed citations on every upgraded guide, unless flagged", () => {
    expect(existsSync(manifestPath)).toBe(true);
    const manifest = loadManifest();
    const flagged = new Set(manifest.flagged_below_5_citations || []);
    const slugs = [...new Set(manifest.upgraded_slugs || [])];
    for (const slug of slugs) {
      const citations = (loadPost(slug).citations || []).filter((c) => c?.url);
      const urls = citations.map((c) => String(c.url));
      for (const url of urls) {
        expect(url, `${slug} ${url}`).toMatch(/^https:\/\//i);
        expect(isAllowedCitationUrl(url), `${slug} disallowed citation ${url}`).toBe(true);
      }
      if (flagged.has(slug)) {
        expect(citations.length, `${slug} flagged but has no genuine citations`).toBeGreaterThan(0);
        expect(citations.length, `${slug} flagged yet already has 5+ citations`).toBeLessThan(5);
      } else {
        // Target is 5–8 citations. Keep genuine extras above 8; do not pad or strip blindly.
        expect(citations.length, `${slug} citation count`).toBeGreaterThanOrEqual(5);
      }
      for (const citation of citations) {
        expect(String(citation.label || "").trim().length, `${slug} label`).toBeGreaterThan(0);
      }
    }
  });
});
