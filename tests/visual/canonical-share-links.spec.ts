import { expect, test } from "@playwright/test";

const SITE = "https://livingwitharthritis.org.uk";
const targets = [
  "/exercises/knee/for/gout",
  "/exercises/swimming-for-knee-arthritis",
  "/conditions/rheumatoid-arthritis/symptoms",
  "/uk/liverpool/physiotherapy",
  "/arthritis-support/liverpool",
  "/blog/why-is-sugar-unhealthy",
] as const;

for (const path of targets) {
  test(`shares the canonical URL on ${path}`, async ({ page }) => {
    const expected = SITE + path;
    await page.addInitScript(() => {
      Object.defineProperty(navigator, "clipboard", {
        configurable: true,
        value: { writeText: async (value: string) => document.documentElement.setAttribute("data-copied", value) },
      });
      Object.defineProperty(navigator, "share", {
        configurable: true,
        value: async ({ url }: { url: string }) => document.documentElement.setAttribute("data-shared", url),
      });
    });
    const response = await page.goto(path);
    expect(response?.status()).toBe(200);
    await expect(page.locator('link[rel="canonical"]').first()).toHaveAttribute("href", expected);
    const boxes = page.getByRole("textbox", { name: "Article URL", includeHidden: true });
    await expect(boxes.first()).toBeAttached();
    const ids = await boxes.evaluateAll((inputs) => inputs.map((input) => input.id));
    expect(ids.every(Boolean)).toBe(true);
    expect(new Set(ids).size).toBe(ids.length);
    for (const box of await boxes.all()) await expect(box).toHaveValue(expected);

    const widget = page.locator('section[aria-label="Share this article"], section[aria-label="Quick share"]').filter({ visible: true }).first();
    await expect(widget).toBeVisible();
    const cookie = page.getByRole("button", { name: "Essential Only" });
    if (await cookie.isVisible()) await cookie.click();
    await widget.getByRole("button", { name: "Copy link", exact: true }).click();
    await expect(page.locator("html")).toHaveAttribute("data-copied", expected);
    await widget.getByRole("button", { name: "Share", exact: true }).click();
    await expect(page.locator("html")).toHaveAttribute("data-shared", expected);
    for (const [network, key] of [["Facebook", "u"], ["LinkedIn", "url"], ["X", "url"], ["Pinterest", "url"]] as const) {
      const href = await widget.getByRole("link", { name: `Share on ${network}`, exact: true }).getAttribute("href");
      const shared = new URL(new URL(href!).searchParams.get(key)!);
expect(shared.origin + shared.pathname).toBe(expected);
expect(shared.searchParams.get("utm_medium")).toBe("social_share");
    }
    for (const [network, key] of [["WhatsApp", "text"], ["Bluesky", "text"], ["Email", "body"]] as const) {
      const href = await widget.getByRole("link", { name: `Share on ${network}`, exact: true }).getAttribute("href");
      expect(new URL(href!).searchParams.get(key)).toContain(expected);
    }
  });
}
