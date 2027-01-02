import { test, expect } from "@playwright/test";

// The router's catch-all mounts NotFound, which sets noindex. That must be the
// only way a page becomes noindex: a real route that picked it up would drop
// itself out of search. These are the routes a reader is most likely to land on.
const REAL_ROUTES = [
  "/",
  "/blog",
  "/blog/best-anti-inflammatory-foods-for-arthritis",
  "/conditions/osteoarthritis",
  "/guides/exercise",
  "/about",
  "/contact",
  "/donate",
  "/library",
];

const UNKNOWN_ROUTES = [
  "/blog/this-post-does-not-exist-xyz9",
  "/definitely-not-a-page-xyz9",
];

const robots = (page: import("@playwright/test").Page) =>
  page.locator('meta[name="robots"]').first().getAttribute("content");

test.describe("unknown routes are noindex, real routes are not", () => {
  for (const route of REAL_ROUTES) {
    test(`${route} stays indexable`, async ({ page }) => {
      await page.goto(route, { waitUntil: "domcontentloaded" });
      await expect(page.locator("h1").first()).toBeVisible();
      const content = (await robots(page)) ?? "";
      expect(content).toContain("index");
      expect(content).not.toContain("noindex");
    });
  }

  for (const route of UNKNOWN_ROUTES) {
    test(`${route} is noindex and shows the not-found page`, async ({ page }) => {
      await page.goto(route, { waitUntil: "domcontentloaded" });
      await expect(page.getByRole("heading", { name: /could not find that page/i })).toBeVisible();
      const content = (await robots(page)) ?? "";
      expect(content).toContain("noindex");
    });
  }
});
