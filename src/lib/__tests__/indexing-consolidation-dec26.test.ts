import fs from "node:fs";
import { describe, expect, it } from "vitest";
import routeNoindex from "@/data/route-noindex.json";
import { GLOSSARY_CONTENT } from "@/data/glossary-content";
import { GLOSSARY_ROUTES } from "@/data/glossary-routes.generated";
import {
  collectRoutes,
  isNoindexRoute,
  rewriteHead,
} from "../../../scripts/inject-canonicals.mjs";
import { exactRedirectPathSet } from "../../../scripts/seo-redirect-map.mjs";

/**
 * Batch A indexing consolidation (26 Dec 2026).
 *
 * Duplicate listings and placeholder pages stay live and crawlable
 * (noindex, follow) so internal links still discover the real guides,
 * but the static first response, the React head and the sitemap must
 * all agree they are not indexable. City hubs and the city×service /
 * exercise×condition matrices are deliberately untouched: Louis
 * reversed their noindex on 16 Dec 2026 ("index all real pages").
 */
const TEMPLATE =
  '<html><head><title>Home</title></head><body><div id="root"><div id="seo-fallback"><main><h1>Home</h1></main></div></div></body></html>';

const unwrittenGlossary = GLOSSARY_ROUTES.filter(
  (route) => route !== "/glossary" && !GLOSSARY_CONTENT[route.replace("/glossary/", "")],
);

describe("indexing consolidation: duplicate listings", () => {
  it("noindexes daily-tips intro variants, not the overview or archive", () => {
    // The archive is a deliberately indexable collection
    // (scripts/tests/technical-seo.test.mjs), sitemap-pruned like the
    // matrices; category archives are the noindex listings.
    expect(routeNoindex).not.toContain("/blog/archive");
    expect(routeNoindex).toContain("/daily-tips/daily-living");
    expect(routeNoindex).toContain("/daily-tips/health-tips");
    expect(routeNoindex).not.toContain("/daily-tips/overview");
    expect(isNoindexRoute("/blog/archive")).toBe(false);
    expect(isNoindexRoute("/blog/category/exercise")).toBe(true);
    expect(isNoindexRoute("/daily-tips/daily-living")).toBe(true);
    expect(isNoindexRoute("/daily-tips/health-tips")).toBe(true);
    expect(isNoindexRoute("/daily-tips/overview")).toBe(false);
  });

  it("keeps archive, categories and daily-tips variants out of the sitemap", () => {
    const sitemap = fs.readFileSync("public/sitemap.xml", "utf8");
    expect(sitemap).not.toContain("/blog/archive</loc>");
    expect(sitemap).not.toMatch(/\/blog\/category\/[^/<]+<\/loc>/);
    expect(sitemap).not.toContain("/daily-tips/daily-living</loc>");
    expect(sitemap).not.toContain("/daily-tips/health-tips</loc>");
    expect(sitemap).toContain("/daily-tips/overview</loc>");
    // City hubs stay advertised (16 Dec 2026 index-all decision).
    expect(sitemap).toContain("/arthritis-support/london</loc>");
  });

  it("serves noindex in the static first response for listings, matching React", () => {
    for (const route of ["/blog/category/exercise", "/daily-tips/health-tips"]) {
      const html = rewriteHead(TEMPLATE, route);
      expect(html, route).toContain('name="robots" content="noindex, follow"');
      expect(html, route).toContain(
        `rel="canonical" href="https://livingwitharthritis.org.uk${route}"`,
      );
    }
    const daily = fs.readFileSync("src/pages/DailyTipDetail.tsx", "utf8");
    expect(daily).toContain("slug === 'daily-living' || slug === 'health-tips'");
    expect(daily).toContain('content="noindex, follow"');
  });
});

describe("indexing consolidation: unwritten glossary terms", () => {
  it("gives every unwritten term its own noindex static document", () => {
    expect(unwrittenGlossary.length).toBeGreaterThan(0);
    const routes = collectRoutes();
    for (const route of unwrittenGlossary) {
      expect(routes, route).toContain(route);
      expect(isNoindexRoute(route), route).toBe(true);
    }
    const html = rewriteHead(TEMPLATE, "/glossary/pip");
    expect(html).toContain('name="robots" content="noindex, follow"');
    expect(html).toContain('href="/glossary"');
    expect(html).not.toContain("fuller definition is being written");
  });

  it("keeps written glossary terms indexable and in the sitemap", () => {
    const sitemap = fs.readFileSync("public/sitemap.xml", "utf8");
    for (const slug of Object.keys(GLOSSARY_CONTENT)) {
      expect(isNoindexRoute(`/glossary/${slug}`), slug).toBe(false);
      expect(sitemap, slug).toContain(`/glossary/${slug}</loc>`);
    }
    for (const route of unwrittenGlossary) {
      expect(sitemap, route).not.toContain(`${route}</loc>`);
    }
  });
});

describe("indexing consolidation: redirected blog slugs", () => {
  it("never advertises redirected slugs in RSS or the search index", () => {
    const redirectSources = exactRedirectPathSet();
    for (const slug of [
      "what-is-arthritis",
      "lwa-archive-what-is-arthritis",
      "arthritis-treatment-hub",
      "knee-arthritis-exercises-uk",
      "lwa-archive-gout-causes-symptoms-and-treatment",
    ]) {
      expect(redirectSources.has(`/blog/${slug}`), slug).toBe(true);
    }
    for (const script of ["scripts/generate-rss.mjs", "scripts/generate-search-index.mjs"]) {
      const source = fs.readFileSync(script, "utf8");
      expect(source, script).toContain("exactRedirectPathSet");
      expect(source, script).toContain("redirectSources.has(`/blog/${");
    }
  });
});
