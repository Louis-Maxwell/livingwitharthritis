import { describe, expect, it } from "vitest";
import fs from "node:fs";
import routeNoindex from "@/data/route-noindex.json";

/**
 * Draft StubPage routes render `noindex, follow` client-side (StubPage
 * default). The prerendered head must agree: scripts/inject-canonicals.mjs
 * only emits the robots meta for routes in route-noindex.json (or NOINDEX
 * prefixes), so every non-indexable stub slug must be listed there or
 * Google sees an indexable static head (GSC flagged /events and
 * /volunteer indexable on 25 Dec 2026 despite the client noindex).
 */
describe("draft stub noindex parity", () => {
  it("lists every non-indexable StubPage slug in route-noindex.json", () => {
    const src = fs.readFileSync("src/pages/stubs/index.tsx", "utf8");
    const blocks = src.split(/<StubPage\b/).slice(1);
    expect(blocks.length).toBeGreaterThan(0);
    for (const block of blocks) {
      const slug = /slug="([^"]+)"/.exec(block)?.[1];
      expect(slug).toBeTruthy();
      // Props end at the first "/>" of the opening tag.
      const props = block.slice(0, block.indexOf("/>"));
      const indexable = /\bindexable\b/.test(props);
      const route = `/${slug}`;
      if (indexable) {
        expect(routeNoindex, `${route} is indexable but noindexed`).not.toContain(route);
      } else {
        expect(routeNoindex, `${route} draft stub missing from route-noindex.json`).toContain(route);
      }
    }
  });

  it("keeps /events and /volunteer out of the sitemap", () => {
    const sitemap = fs.readFileSync("public/sitemap.xml", "utf8");
    expect(sitemap).not.toContain("<loc>https://livingwitharthritis.org.uk/events</loc>");
    expect(sitemap).not.toContain("<loc>https://livingwitharthritis.org.uk/volunteer</loc>");
  });
});
