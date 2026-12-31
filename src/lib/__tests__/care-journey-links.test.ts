import { describe, expect, it } from "vitest";
import { createRequire } from "node:module";
import { CARE_JOURNEY_CLUSTERS } from "@/data/careJourneyClusters";
import { isResolvableClusterHref } from "@/lib/clusterHref";

const require = createRequire(import.meta.url);
const { EXACT_SEO_REDIRECTS, BLOG_SLUG_REDIRECTS } = require("../../../scripts/seo-redirect-map.mjs");

const redirectSources = new Set<string>([
  ...Object.keys(EXACT_SEO_REDIRECTS as Record<string, string>),
  ...Object.keys(BLOG_SLUG_REDIRECTS as Record<string, string>).map((s) => `/blog/${s}`),
]);

const allLinks = CARE_JOURNEY_CLUSTERS.flatMap((c) => c.links);

describe("care journey link clusters", () => {
  it("has four themed clusters of five links", () => {
    expect(CARE_JOURNEY_CLUSTERS).toHaveLength(4);
    for (const cluster of CARE_JOURNEY_CLUSTERS) {
      expect(cluster.links).toHaveLength(5);
    }
    expect(allLinks).toHaveLength(20);
  });

  it("points only at live routes or published guides", () => {
    const bad = allLinks.filter((l) => !isResolvableClusterHref(l.to)).map((l) => l.to);
    expect(bad).toEqual([]);
  });

  it("never links to a legacy redirect stub", () => {
    const bad = allLinks.filter((l) => redirectSources.has(l.to.replace(/\/$/, ""))).map((l) => l.to);
    expect(bad).toEqual([]);
  });

  it("has no duplicate targets and no generic anchor text", () => {
    const targets = allLinks.map((l) => l.to);
    expect(new Set(targets).size).toBe(targets.length);
    const generic = /^(click here|read more|this article|learn more|here)$/i;
    expect(allLinks.filter((l) => generic.test(l.label.trim()))).toEqual([]);
  });
});
