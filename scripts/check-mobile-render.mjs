#!/usr/bin/env node
/**
 * Per-route mobile rendering + JS-error check for the prerendered build.
 *
 * The static gates (built-audit, prerender-meta, route-words, ...) verify
 * the HTML on disk. Nothing there loads a route in a mobile viewport, so
 * a page can pass every static gate and still ship a JS error, a blank
 * hydration, or horizontal overflow on a phone. This check closes that
 * gap by serving the already-built dist/ locally and loading each route
 * in headless Chromium (the same Puppeteer driver build:prerender uses;
 * no new dependency) at the three master-directive mobile viewports.
 *
 * Usage (after a prerendered build):
 *   npm run build:prerender
 *   npm run check:mobile-render                 # ~30 priority routes
 *   npm run check:mobile-render -- --full       # every sitemap route
 *   npm run check:mobile-render -- --routes=/,/helpline
 *   npm run check:mobile-render -- --report-only  # baseline, exit 0
 *
 * No silent skips: a missing dist/, a missing Puppeteer/Chromium, or an
 * expired allowlist entry is a hard failure (exit 2), never a green
 * "skipped" — the same rule scripts/prerender-availability.ts applies
 * to PRERENDER=1 builds. External requests are aborted, so the check
 * makes no network calls to production and needs no hosting credits.
 * See docs/mobile-render-check.md.
 */
import { createServer } from "node:http";
import { existsSync, mkdirSync, readFileSync } from "node:fs";
import { extname, join, resolve, sep } from "node:path";
import { fileURLToPath } from "node:url";

export const VIEWPORTS = [
  { name: "375x667", width: 375, height: 667 },
  { name: "390x844", width: 390, height: 844 },
  { name: "412x915", width: 412, height: 915 },
];

/**
 * PR tier: homepage, hubs, the citation-plan priority pages, and one
 * representative of each template (blog, guide, condition, library,
 * glossary, benefits, FAQ). Every route here must exist in the built
 * sitemap; scripts/tests/mobile-render.test.mjs enforces that against
 * public/sitemap.xml. PIP routes are only read by this check — no PIP
 * content is edited while the PIP snippet/opening is frozen.
 */
export const PRIORITY_ROUTES = [
  "/",
  "/arthritis",
  "/helpline",
  "/exercises",
  "/about",
  "/contact",
  "/blog",
  "/guides",
  "/library",
  "/faq",
  "/glossary",
  "/conditions/osteoarthritis",
  "/conditions/rheumatoid-arthritis",
  "/conditions/gout",
  "/glossary/joint-effusion",
  "/blog/turmeric-for-arthritis",
  "/blog/pain-clinic-older-frail-arthritis-uk",
  "/research/clinical-trials",
  "/guides/travel-with-arthritis",
  "/blog/anti-inflammatory-diet",
  "/blog/best-supplements-joint-pain",
  "/guides/newly-diagnosed",
  "/guides/knee-exercises-for-osteoarthritis",
  "/guides/benefits-pip",
  "/blog/guides-arthritis-benefits-financial-support",
  "/donate",
  "/supplements",
  "/resource-centre",
  "/ai-citations",
  "/accessibility",
];

const MIME = {
  ".html": "text/html; charset=utf-8",
  ".js": "text/javascript; charset=utf-8",
  ".mjs": "text/javascript; charset=utf-8",
  ".css": "text/css; charset=utf-8",
  ".json": "application/json; charset=utf-8",
  ".xml": "application/xml; charset=utf-8",
  ".txt": "text/plain; charset=utf-8",
  ".svg": "image/svg+xml",
  ".png": "image/png",
  ".jpg": "image/jpeg",
  ".jpeg": "image/jpeg",
  ".webp": "image/webp",
  ".avif": "image/avif",
  ".ico": "image/x-icon",
  ".woff": "font/woff",
  ".woff2": "font/woff2",
  ".pdf": "application/pdf",
};

/** Routes from a sitemap XML string, same-origin paths only, deduped. */
export function routesFromSitemap(xml) {
  const routes = [];
  const seen = new Set();
  for (const match of String(xml).matchAll(/<loc>([^<]+)<\/loc>/g)) {
    let path;
    try {
      path = new URL(match[1].trim()).pathname;
    } catch {
      continue;
    }
    if (/\.(pdf|xml|txt|json|png|jpe?g|webp|svg)$/i.test(path)) continue;
    if (!seen.has(path)) {
      seen.add(path);
      routes.push(path);
    }
  }
  return routes;
}

/**
 * Validate allowlist entries. Each entry is
 * { route, errorSubstring, reason, expires } with expires as YYYY-MM-DD.
 * Expired or malformed entries are errors, so a suppression cannot rot
 * silently past the date someone agreed to revisit it.
 */
export function validateAllowlist(entries, today = new Date().toISOString().slice(0, 10)) {
  const errors = [];
  if (!Array.isArray(entries)) return ["allowlist is not a JSON array"];
  entries.forEach((entry, i) => {
    const label = `allowlist[${i}]`;
    if (!entry || typeof entry !== "object") {
      errors.push(`${label}: not an object`);
      return;
    }
    for (const field of ["route", "errorSubstring", "reason", "expires"]) {
      if (typeof entry[field] !== "string" || !entry[field].trim()) {
        errors.push(`${label}: missing non-empty "${field}"`);
      }
    }
    if (typeof entry.expires === "string" && entry.expires.trim()) {
      if (!/^\d{4}-\d{2}-\d{2}$/.test(entry.expires)) {
        errors.push(`${label}: expires "${entry.expires}" is not YYYY-MM-DD`);
      } else if (entry.expires < today) {
        errors.push(`${label}: expired ${entry.expires} (route ${entry.route}) — fix the failure or renew with a new reason`);
      }
    }
  });
  return errors;
}

/** True when a failure line is covered by a (validated) allowlist entry. */
export function isAllowlisted(failure, entries) {
  return entries.some(
    (entry) =>
      (entry.route === "*" || entry.route === failure.route) &&
      failure.detail.includes(entry.errorSubstring),
  );
}

/**
 * Pure assertions over metrics measured in the page, so the rules are
 * unit-testable without a browser. Returns failure detail strings.
 */
export function evaluateMetrics(metrics) {
  const failures = [];
  if (metrics.visibleH1 !== 1) {
    failures.push(`expected exactly 1 visible <h1>, found ${metrics.visibleH1}`);
  }
  if (metrics.bodyTextLength < 50) {
    failures.push(`visible body text is ${metrics.bodyTextLength} chars (blank or failed hydration)`);
  }
  if (metrics.scrollWidth > metrics.clientWidth) {
    failures.push(`horizontal overflow: scrollWidth ${metrics.scrollWidth} > clientWidth ${metrics.clientWidth}`);
  }
  if (!(metrics.mainFontSize >= 16)) {
    failures.push(`main content font-size ${metrics.mainFontSize}px is below 16px`);
  }
  return failures;
}

/**
 * Resolve a request path to a file inside distDir, mirroring the
 * prerender layout (route/index.html, then route.html, then the exact
 * file). Returns null for anything outside distDir or not built.
 */
export function resolveDistFile(distDir, pathname) {
  let decoded;
  try {
    decoded = decodeURIComponent(pathname);
  } catch {
    return null;
  }
  const clean = decoded.replace(/^\/+/, "");
  const candidates = clean
    ? [join(distDir, clean), join(distDir, clean, "index.html"), join(distDir, `${clean}.html`)]
    : [join(distDir, "index.html")];
  const root = resolve(distDir);
  for (const candidate of candidates) {
    const full = resolve(candidate);
    if (full !== root && !full.startsWith(root + sep)) continue;
    if (existsSync(full) && extname(full)) return full;
  }
  return null;
}

function startStaticServer(distDir) {
  const server = createServer((req, res) => {
    const url = new URL(req.url || "/", "http://127.0.0.1");
    const file = resolveDistFile(distDir, url.pathname);
    if (!file) {
      const notFound = join(distDir, "404.html");
      res.writeHead(404, { "Content-Type": MIME[".html"] });
      res.end(existsSync(notFound) ? readFileSync(notFound) : "Not found");
      return;
    }
    res.writeHead(200, { "Content-Type": MIME[extname(file).toLowerCase()] || "application/octet-stream" });
    res.end(readFileSync(file));
  });
  return new Promise((done) => {
    server.listen(0, "127.0.0.1", () => done({ server, origin: `http://127.0.0.1:${server.address().port}` }));
  });
}

async function loadPuppeteer() {
  let puppeteer;
  try {
    puppeteer = (await import("puppeteer")).default;
  } catch {
    throw new Error("puppeteer is not installed. Run npm ci first; this check never skips silently.");
  }
  const executable = process.env.PUPPETEER_EXECUTABLE_PATH || puppeteer.executablePath();
  if (!executable || !existsSync(executable)) {
    throw new Error(
      "Chromium binary not found. Install the Puppeteer browser or set PUPPETEER_EXECUTABLE_PATH " +
        "to an existing executable. No mobile-render check was run.",
    );
  }
  return { puppeteer, executable };
}

const MEASURE = () => {
  const visible = (el) => {
    const style = getComputedStyle(el);
    return style.display !== "none" && style.visibility !== "hidden" && el.getClientRects().length > 0;
  };
  const main = document.querySelector("main#main-content") || document.querySelector("main") || document.body;
  return {
    visibleH1: [...document.querySelectorAll("h1")].filter(visible).length,
    bodyTextLength: (document.body?.innerText || "").trim().length,
    scrollWidth: document.documentElement.scrollWidth,
    clientWidth: document.documentElement.clientWidth,
    mainFontSize: parseFloat(getComputedStyle(main).fontSize) || 0,
  };
};

async function checkRoute(browser, origin, route, viewport, screenshotDir, screenshotBudget) {
  const failures = [];
  const page = await browser.newPage();
  try {
    await page.setViewport({ width: viewport.width, height: viewport.height, isMobile: true, hasTouch: true });
    page.on("pageerror", (err) => failures.push(`pageerror: ${err.message}`));
    page.on("console", (msg) => {
      if (msg.type() !== "error") return;
      const url = msg.location()?.url || "";
      // Resource-load noise from aborted external requests is not a
      // same-origin failure; everything else counts.
      if (url && !url.startsWith(origin)) return;
      // "Failed to load resource" duplicates the response handler
      // below, which already fails same-origin document/JS/CSS >= 400.
      // Counting it here would also fail on a missing favicon/image,
      // which this check does not gate on.
      if (msg.text().startsWith("Failed to load resource")) return;
      failures.push(`console.error: ${msg.text()}`);
    });
    page.on("response", (response) => {
      const type = response.request().resourceType();
      if (!["document", "script", "stylesheet"].includes(type)) return;
      if (!response.url().startsWith(origin)) return;
      if (response.status() >= 400) failures.push(`HTTP ${response.status()} for ${type} ${new URL(response.url()).pathname}`);
    });
    await page.setRequestInterception(true);
    page.on("request", (request) => {
      if (request.url().startsWith(origin) || request.url().startsWith("data:")) request.continue().catch(() => {});
      else request.abort().catch(() => {});
    });
    const response = await page.goto(`${origin}${route}`, { waitUntil: "networkidle2", timeout: 30000 });
    if (response && response.status() >= 400) failures.push(`document HTTP ${response.status()}`);
    await new Promise((r) => setTimeout(r, 500));
    failures.push(...evaluateMetrics(await page.evaluate(MEASURE)));
    if (failures.length && screenshotBudget.remaining > 0) {
      screenshotBudget.remaining -= 1;
      mkdirSync(screenshotDir, { recursive: true });
      const name = `${route.replace(/[^a-z0-9]+/gi, "_") || "root"}-${viewport.name}.png`;
      await page.screenshot({ path: join(screenshotDir, name) }).catch(() => {});
    }
  } catch (err) {
    failures.push(`navigation failed: ${err.message}`);
  } finally {
    await page.close().catch(() => {});
  }
  return failures.map((detail) => ({ route, viewport: viewport.name, detail }));
}

export async function runMobileRender({ distDir = "dist", routes, allowlist, reportOnly = false, log = console.log }) {
  if (!existsSync(join(distDir, "index.html"))) {
    throw new Error(`${distDir}/index.html not found. Run npm run build:prerender first; this check never skips silently.`);
  }
  const allowlistErrors = validateAllowlist(allowlist);
  if (allowlistErrors.length) throw new Error(allowlistErrors.join("\n"));

  const { puppeteer, executable } = await loadPuppeteer();
  const { server, origin } = await startStaticServer(distDir);
  const screenshotDir = join(".preflight-reports", "mobile-render");
  const screenshotBudget = { remaining: 20 };
  const all = [];
  let browser;
  try {
    browser = await puppeteer.launch({
      executablePath: executable,
      headless: true,
      args: ["--no-sandbox", "--disable-dev-shm-usage"],
    });
    for (const route of routes) {
      for (const viewport of VIEWPORTS) {
        all.push(...(await checkRoute(browser, origin, route, viewport, screenshotDir, screenshotBudget)));
      }
    }
  } finally {
    await browser?.close().catch(() => {});
    server.close();
  }

  const active = all.filter((f) => !isAllowlisted(f, allowlist));
  const suppressed = all.length - active.length;
  for (const f of active) log(`${f.route} ${f.viewport} ${f.detail}`);
  log(
    `[mobile-render] ${routes.length} routes x ${VIEWPORTS.length} viewports = ${routes.length * VIEWPORTS.length} loads; ` +
      `${active.length} failures, ${suppressed} allowlisted${reportOnly ? " (report-only)" : ""}`,
  );
  return { failures: active, suppressed, loads: routes.length * VIEWPORTS.length };
}

function parseArgs(argv) {
  const args = { distDir: "dist", full: false, reportOnly: false, routes: null, limit: null };
  for (const arg of argv) {
    if (arg === "--full") args.full = true;
    else if (arg === "--report-only") args.reportOnly = true;
    else if (arg.startsWith("--dist=")) args.distDir = arg.slice("--dist=".length);
    else if (arg.startsWith("--routes=")) args.routes = arg.slice("--routes=".length).split(",").filter(Boolean);
    else if (arg.startsWith("--limit=")) args.limit = Number(arg.slice("--limit=".length));
    else throw new Error(`unknown argument: ${arg}`);
  }
  return args;
}

async function main() {
  const args = parseArgs(process.argv.slice(2));
  let routes = args.routes;
  if (!routes && args.full) {
    const sitemapPath = existsSync(join(args.distDir, "sitemap.xml"))
      ? join(args.distDir, "sitemap.xml")
      : join("public", "sitemap.xml");
    routes = routesFromSitemap(readFileSync(sitemapPath, "utf8"));
  }
  if (!routes) routes = PRIORITY_ROUTES;
  if (args.limit) routes = routes.slice(0, args.limit);
  const allowlist = JSON.parse(readFileSync(new URL("./mobile-render-allowlist.json", import.meta.url), "utf8"));
  const { failures } = await runMobileRender({ distDir: args.distDir, routes, allowlist, reportOnly: args.reportOnly });
  if (failures.length && !args.reportOnly) process.exit(1);
}

if (process.argv[1] && resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  main().catch((err) => {
    console.error(`[mobile-render] ${err.message}`);
    process.exit(2);
  });
}
