import { test } from "node:test";
import assert from "node:assert/strict";
import { mkdtempSync, mkdirSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join, resolve } from "node:path";
import {
  PRIORITY_ROUTES,
  VIEWPORTS,
  evaluateMetrics,
  isAllowlisted,
  resolveDistFile,
  routesFromSitemap,
  validateAllowlist,
} from "../check-mobile-render.mjs";

const ROOT = resolve(".");

test("viewports are the three master-directive mobile sizes", () => {
  assert.deepEqual(
    VIEWPORTS.map((v) => [v.width, v.height]),
    [
      [375, 667],
      [390, 844],
      [412, 915],
    ],
  );
});

test("every priority route exists in the committed sitemap", () => {
  const sitemap = readFileSync(join(ROOT, "public/sitemap.xml"), "utf8");
  const routes = new Set(routesFromSitemap(sitemap));
  assert.ok(PRIORITY_ROUTES.length >= 25 && PRIORITY_ROUTES.length <= 35);
  assert.equal(new Set(PRIORITY_ROUTES).size, PRIORITY_ROUTES.length, "no duplicate priority routes");
  for (const route of PRIORITY_ROUTES) assert.ok(routes.has(route), `${route} missing from sitemap`);
});

test("routesFromSitemap dedupes and drops non-page files", () => {
  const xml = `<urlset>
    <url><loc>https://livingwitharthritis.org.uk/</loc></url>
    <url><loc>https://livingwitharthritis.org.uk/helpline</loc></url>
    <url><loc>https://livingwitharthritis.org.uk/helpline</loc></url>
    <url><loc>https://livingwitharthritis.org.uk/downloads/guide.pdf</loc></url>
  </urlset>`;
  assert.deepEqual(routesFromSitemap(xml), ["/", "/helpline"]);
});

test("evaluateMetrics passes a healthy mobile render", () => {
  assert.deepEqual(
    evaluateMetrics({ visibleH1: 1, bodyTextLength: 4000, scrollWidth: 375, clientWidth: 375, mainFontSize: 16 }),
    [],
  );
});

test("evaluateMetrics names each broken assertion", () => {
  const failures = evaluateMetrics({
    visibleH1: 0,
    bodyTextLength: 3,
    scrollWidth: 450,
    clientWidth: 375,
    mainFontSize: 14,
  });
  assert.equal(failures.length, 4);
  assert.match(failures[0], /visible <h1>/);
  assert.match(failures[1], /blank or failed hydration/);
  assert.match(failures[2], /horizontal overflow/);
  assert.match(failures[3], /below 16px/);
});

test("allowlist validation rejects expired and malformed entries", () => {
  assert.deepEqual(validateAllowlist([], "2027-01-01"), []);
  const good = [{ route: "/x", errorSubstring: "boom", reason: "owned", expires: "2027-02-01" }];
  assert.deepEqual(validateAllowlist(good, "2027-01-01"), []);
  assert.match(validateAllowlist(good, "2027-03-01")[0], /expired/);
  assert.match(validateAllowlist([{ route: "/x" }], "2027-01-01")[0], /missing/);
  assert.match(
    validateAllowlist([{ route: "/x", errorSubstring: "b", reason: "r", expires: "soon" }], "2027-01-01")[0],
    /YYYY-MM-DD/,
  );
});

test("isAllowlisted matches route and substring only", () => {
  const entries = [{ route: "/helpline", errorSubstring: "console.error: known", reason: "r", expires: "2027-02-01" }];
  assert.equal(isAllowlisted({ route: "/helpline", detail: "console.error: known thing" }, entries), true);
  assert.equal(isAllowlisted({ route: "/about", detail: "console.error: known thing" }, entries), false);
  assert.equal(isAllowlisted({ route: "/helpline", detail: "pageerror: other" }, entries), false);
});

test("resolveDistFile mirrors prerender layout and refuses traversal", () => {
  const dist = mkdtempSync(join(tmpdir(), "lwa-dist-"));
  try {
    writeFileSync(join(dist, "index.html"), "home");
    mkdirSync(join(dist, "helpline"));
    writeFileSync(join(dist, "helpline", "index.html"), "helpline");
    writeFileSync(join(dist, "about.html"), "about");
    assert.equal(resolveDistFile(dist, "/"), join(dist, "index.html"));
    assert.equal(resolveDistFile(dist, "/helpline"), join(dist, "helpline", "index.html"));
    assert.equal(resolveDistFile(dist, "/about"), join(dist, "about.html"));
    assert.equal(resolveDistFile(dist, "/not-built"), null);
    assert.equal(resolveDistFile(dist, "/../package.json"), null);
    assert.equal(resolveDistFile(dist, "/%2e%2e/package.json"), null);
  } finally {
    rmSync(dist, { recursive: true, force: true });
  }
});

test("committed allowlist is valid today and the npm script is wired", () => {
  const allowlist = JSON.parse(readFileSync(join(ROOT, "scripts/mobile-render-allowlist.json"), "utf8"));
  assert.deepEqual(validateAllowlist(allowlist), []);
  const pkg = JSON.parse(readFileSync(join(ROOT, "package.json"), "utf8"));
  assert.equal(pkg.scripts["check:mobile-render"], "node scripts/check-mobile-render.mjs");
  // No new dependency: the check reuses the prerender Puppeteer driver.
  assert.ok(pkg.devDependencies.puppeteer, "puppeteer remains the driver");
});
