import { expect, test } from "@playwright/test";

// Exercise the real built page and its CSP, not a string-only approximation.
// Vendor responses are stubbed so CI sends no visitor events to analytics.
for (const choice of ["fresh", "declined", "accepted"] as const) {
  test(`homepage has no browser errors with analytics ${choice}`, async ({ page }) => {
    const errors: string[] = [];
    const analyticsScripts: string[] = [];
    let ingestionRequests = 0;
    page.on("pageerror", error => errors.push(error.message));
    page.on("console", message => {
      if (["error", "warning"].includes(message.type())) errors.push(message.text());
    });
    await page.addInitScript(choice => {
      if (choice !== "fresh") {
        localStorage.setItem("cookie-consent", choice);
        localStorage.setItem("lwa_cv3", JSON.stringify({ a: choice === "accepted", p: false, m: false }));
      }
    }, choice);
    await page.route("https://www.googletagmanager.com/**", async route => {
      analyticsScripts.push(route.request().url());
      await route.fulfill({ contentType: "application/javascript", body: "/* GA stub, no telemetry */" });
    });
    await page.route("https://app.evarist.ai/script.js", async route => {
      analyticsScripts.push(route.request().url());
      await route.fulfill({
        contentType: "application/javascript",
        body: `fetch('https://in.shopiens.ai/?v=test&site=11C6BZx6hg&source=shopiens', {
          method: 'POST', mode: 'cors', credentials: 'omit',
          headers: { 'Content-Type': 'text/plain' }, body: '{}'
        }).then(function () { window.__testIngestionDone = true; });`,
      });
    });
    await page.route("https://tracker.searchableanalytics.com/**", async route => {
      analyticsScripts.push(route.request().url());
      await route.fulfill({ contentType: "application/javascript", body: "/* Searchable stub, no telemetry */" });
    });
    await page.route("https://in.shopiens.ai/**", async route => {
      ingestionRequests++;
      await route.fulfill({ status: 204, headers: { "Access-Control-Allow-Origin": "*" } });
    });
    // Keep any router telemetry in the test process as well.
    await page.route(/^https:\/\/(?:[a-z0-9-]+\.)?google-analytics\.com\//, route => route.fulfill({ status: 204 }));
    await page.goto("/");
    await expect(page.locator("#main-content")).toBeVisible();
    if (choice === "accepted") {
      await expect.poll(() => ingestionRequests).toBe(1);
      await page.waitForFunction(() => (window as Window & { __testIngestionDone?: boolean }).__testIngestionDone === true);
      expect(analyticsScripts).toHaveLength(3);
    } else {
      // Consent Mode loads gtag on every page so the cookieless ping can be sent.
      // Optional vendors stay unloaded until analytics storage is granted.
      await page.waitForLoadState("load");
      expect(analyticsScripts).toEqual(["https://www.googletagmanager.com/gtag/js?id=G-ZLLSD3PXZ9"]);
      expect(ingestionRequests).toBe(0);
    }
    expect(errors).toEqual([]);
  });
}
