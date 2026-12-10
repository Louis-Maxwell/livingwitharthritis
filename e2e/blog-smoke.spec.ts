import { test, expect } from "@playwright/test";
import blogCatalog from "../src/content/blog/catalog.generated.json" with { type: "json" };

const FRAILTY_SLUG =
  (blogCatalog as Array<{ slug: string }>).find((a) => a.slug.includes("frailty"))?.slug ??
  "knee-osteoarthritis-frailty-staying-steady-home-uk";

const ROUTES = [
  "/blog",
  "/blog/vitamin-d-arthritis-uk",
  `/blog/${FRAILTY_SLUG}`,
];

test.describe("Blog smoke (must fail CI)", () => {
  test("Blogs links to both illustrated guides at their existing URLs", async ({ page }) => {
    await page.goto("/blog", { waitUntil: "domcontentloaded" });
    const guides = page.getByRole("navigation", { name: "Popular practical guides" });
    for (const [name, href, cover] of [
      [/Gout and Living With Arthritis/i, "/blog/lwa-archive-gout-causes-symptoms-and-treatment", "/openverse/gout-flare-big-toe-illustration.png"],
      [/What Is Glucosamine/i, "/supplements/glucosamine", "/images/glucosamine-capsule-knee-joint-illustration.png"],
    ] as const) {
      const link = guides.getByRole("link", { name });
      await expect(link).toHaveAttribute("href", href);
      await expect(link.locator("img")).toHaveAttribute("src", cover);
    }
  });

  for (const route of ROUTES) {
    test(`${route} shows an h1 and does not crash`, async ({ page }) => {
      const errors: string[] = [];
      page.on("pageerror", (err) => errors.push(String(err)));

      const response = await page.goto(route, { waitUntil: "domcontentloaded" });
      expect(response?.ok() || response?.status() === 304).toBeTruthy();

      await expect(page.locator("h1").first()).toBeVisible({ timeout: 15000 });
      const h1 = (await page.locator("h1").first().textContent()) ?? "";
      expect(h1.trim().length).toBeGreaterThan(3);
      expect(errors, errors.join("\n")).toEqual([]);
    });
  }
});
