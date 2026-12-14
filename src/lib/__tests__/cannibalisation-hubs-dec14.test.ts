import { readFileSync } from "node:fs";
import { resolve } from "node:path";
import { describe, expect, it } from "vitest";
import pages from "@/data/approvedHubPages.json";
import { ROUTE_TITLE_OVERRIDES } from "@/data/routeTitleOverrides";
import { HOME_EXERCISES_PAGE } from "@/data/exerciseGuides";

/**
 * Cannibalisation consolidation approved 14 Dec 2026: one exercise primary
 * (/exercises, with /exercise-hub already 301ing there), distinct intents
 * for the safety guide and chair routines, and a daily-living title for
 * /living-with-arthritis so it stops competing for the brand query.
 */
describe("exercise hub and brand cannibalisation (14 Dec 2026)", () => {
  it("gives the exercise primary a by-joint title within 60 chars composed", () => {
    const hub = pages["/exercises"];
    expect(hub.title).toBe("Arthritis exercises by joint");
    expect(`${hub.title} | Living With Arthritis`.length).toBeLessThanOrEqual(60);
  });

  it("retitles /living-with-arthritis to daily-living intent, not the brand", () => {
    const hub = pages["/living-with-arthritis"];
    expect(hub.title).toBe("Daily living with arthritis");
    expect(`${hub.title} | Living With Arthritis`.length).toBeLessThanOrEqual(60);
    expect(hub.description).toContain("daily-living");
  });

  it("differentiates the safety guide and chair routines from the primary", () => {
    expect(ROUTE_TITLE_OVERRIDES["/guides/exercise"]).toBe(
      "Exercising safely with arthritis: flares & progression",
    );
    expect(ROUTE_TITLE_OVERRIDES["/guides/exercise"].length).toBeLessThanOrEqual(60);
    expect(HOME_EXERCISES_PAGE.title).toBe(
      "Chair exercises at home for arthritis: NHS routines",
    );
    expect(HOME_EXERCISES_PAGE.title.length).toBeLessThanOrEqual(60);
    const titles = new Set([
      pages["/exercises"].title,
      ROUTE_TITLE_OVERRIDES["/guides/exercise"],
      HOME_EXERCISES_PAGE.title,
    ]);
    expect(titles.size).toBe(3);
  });

  it("keeps the blog archive body catalog-generated, not snapshot-frozen", () => {
    const snapshot = JSON.parse(
      readFileSync(resolve("scripts/data/rendered-bodies.json"), "utf8"),
    ) as Record<string, string>;
    expect(snapshot["/blog/archive"]).toBeUndefined();
    const inject = readFileSync(resolve("scripts/inject-canonicals.mjs"), "utf8");
    expect(inject).toContain('delete RENDERED_BODIES["/blog/archive"]');
  });

  it("has no stale root .htaccess CSP competing with the live headers", () => {
    expect(() => readFileSync(resolve(".htaccess"), "utf8")).toThrow();
  });
});
