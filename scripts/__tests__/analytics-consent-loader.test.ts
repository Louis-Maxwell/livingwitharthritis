// @vitest-environment jsdom
import { readFileSync } from "node:fs";
import { resolve } from "node:path";
import { runInNewContext } from "node:vm";
import { execFileSync } from "node:child_process";
import { describe, expect, it } from "vitest";

const readableSource = readFileSync(resolve("public/security/analytics-consent.js"), "utf8");
const source = execFileSync(process.execPath, ["--input-type=module", "-e", 'import { transformSync } from "esbuild"; import { readFileSync } from "node:fs"; process.stdout.write(transformSync(readFileSync(0, "utf8"), { minify: true, target: "es2020", legalComments: "none" }).code);'], { input: readableSource, encoding: "utf8" });

// Execute the actual shipped loader with inert script nodes. No network, DOM
// navigation or analytics requests are possible in this harness.
function boot(initial: Record<string, string> = {}, storageThrows = false, href = "https://livingwitharthritis.org.uk/contact?email=private%40example.com#message") {
  const stored = { ...initial };
  const scripts: Array<Record<string, unknown>> = [];
  const listeners: Record<string, () => void> = {};
  const events: string[] = [];
  const history: Record<string, (...a: unknown[]) => void> = { pushState: () => {}, replaceState: () => {} };
  const win: Record<string, unknown> = {
    location: { href },
    history,
    addEventListener: (name: string, fn: () => void) => { listeners[name] = fn; },
    dispatchEvent: (event: { type: string }) => { events.push(event.type); },
  };
  const context = {
    window: win,
    localStorage: { getItem: (key: string) => {
      if (storageThrows) throw new Error("Storage unavailable");
      return stored[key] ?? null;
    } },
    document: {
      referrer: "https://example.org/private-path?email=private@example.com",
      head: { appendChild: (node: Record<string, unknown>) => scripts.push(node) },
      createElement: () => ({ setAttribute() {} }),
    },
    URL, Date, Event,
  };
  runInNewContext(source, context);
  const go = (url: string, method = "pushState") => { (win.location as { href: string }).href = url; history[method](); };
  const back = (url: string) => { (win.location as { href: string }).href = url; listeners["popstate"](); };
  return { stored, scripts, events, win, go, back, acceptEvent: () => listeners["cookie-consent-accepted"](), declineEvent: () => listeners["cookie-consent-declined"](), load: () => (win.__loadAnalytics as () => void)() };
}

function commands(app: ReturnType<typeof boot>) {
  return (app.win.dataLayer as IArguments[]).map((entry) => Array.from(entry) as unknown[]);
}

/** Google's gcs flag: G1 + ad_storage + analytics_storage (1 granted, 0 denied). */
function gcsFrom(queue: unknown[][]) {
  let ads = "denied";
  let analytics = "denied";
  for (const command of queue) {
    if (command[0] !== "consent" || (command[1] !== "default" && command[1] !== "update")) continue;
    const state = command[2] as { ad_storage?: string; analytics_storage?: string };
    if (state.ad_storage) ads = state.ad_storage;
    if (state.analytics_storage) analytics = state.analytics_storage;
  }
  return `G1${ads === "granted" ? "1" : "0"}${analytics === "granted" ? "1" : "0"}`;
}

describe("shipped consent loader", () => {
  it("exposes one immutable configured target and loads cookieless GA before a choice", () => {
    const app = boot();
    expect(app.win.__LWA_GA4_ID__).toBe("G-ZLLSD3PXZ9");
    expect(Reflect.set(app.win, "__LWA_GA4_ID__", "G-UNVERIFIED")).toBe(false);
    expect(app.win.__LWA_GA4_ID__).toBe("G-ZLLSD3PXZ9");
    expect(app.scripts.map((script) => script.src)).toEqual(["https://www.googletagmanager.com/gtag/js?id=G-ZLLSD3PXZ9"]);
    const queue = commands(app);
    expect(queue[0]).toEqual(["consent", "default", {
      ad_storage: "denied",
      ad_user_data: "denied",
      ad_personalization: "denied",
      analytics_storage: "denied",
      wait_for_update: 500,
      url_passthrough: false,
      ads_data_redaction: true,
    }]);
    const configAt = queue.findIndex((command) => command[0] === "config");
    const defaultAt = queue.findIndex((command) => command[0] === "consent" && command[1] === "default");
    expect(defaultAt).toBeGreaterThanOrEqual(0);
    expect(configAt).toBeGreaterThan(defaultAt);
    expect(gcsFrom(queue)).toBe("G100");
  });
  it.each([
    {},
    { "cookie-consent": "declined" },
    { lwa_cv3: JSON.stringify({ a: false }) },
    { lwa_cv3: JSON.stringify({ a: false }), "cookie-consent": "accepted" },
    { lwa_cv3: "invalid-json", "cookie-consent": "accepted" },
    { lwa_cv3: "null", "cookie-consent": "accepted" },
    { lwa_cv3: JSON.stringify({ a: "true" }), "cookie-consent": "accepted" },
  ])("never loads optional scripts without valid consent: %j", (stored) => {
    const app = boot(stored);
    app.acceptEvent();
    app.load();
    expect(app.scripts.map((script) => script.src)).toEqual(["https://www.googletagmanager.com/gtag/js?id=G-ZLLSD3PXZ9"]);
    expect(app.events).toHaveLength(0);
    expect(gcsFrom(commands(app))).toBe("G100");
  });

  it("sets the Clarity consent signal (ads denied) before the tag, only after consent", () => {
    const denied = boot({ lwa_cv3: JSON.stringify({ a: false }) });
    denied.acceptEvent();
    expect(denied.win.clarity).toBeUndefined();
    const app = boot({ lwa_cv3: JSON.stringify({ a: true }) }, false, "https://livingwitharthritis.org.uk/blog/example-post");
    const q = (app.win.clarity as { q: IArguments[] }).q;
    expect(Array.from(q[0])).toEqual(["consentv2", { ad_Storage: "denied", analytics_Storage: "granted" }]);
    expect(app.scripts.some((s) => s.src === "https://www.clarity.ms/tag/zqk4l8tjvm")).toBe(true);
  });

  it("fails closed when storage is unavailable", () => {
    const app = boot({}, true);
    app.acceptEvent();
    expect(app.scripts.map((script) => script.src)).toEqual(["https://www.googletagmanager.com/gtag/js?id=G-ZLLSD3PXZ9"]);
    expect(gcsFrom(commands(app))).toBe("G100");
  });

  it.each([
    { "cookie-consent": "accepted" },
    { lwa_cv3: JSON.stringify({ a: true }), "cookie-consent": "declined" },
  ])("loads once for a valid saved choice: %j", (stored) => {
    const app = boot(stored);
    app.acceptEvent();
    app.load();
    expect(app.scripts).toHaveLength(3);
    expect(app.scripts.some((s) => String(s.src).includes("clarity.ms"))).toBe(false);
    expect(app.events).toEqual(["analytics-ready"]);
    const queue = commands(app);
    const config = queue.find((command) => command[0] === "config");
    expect(config?.[2]).toEqual({ send_page_view: false, page_location: "https://livingwitharthritis.org.uk/contact", page_referrer: "https://example.org/" });
    expect(queue.findIndex((command) => command[0] === "consent" && command[1] === "default")).toBeLessThan(queue.findIndex((command) => command[0] === "config"));
  });

  it("reapplies Accept All before config so the first hit is gcs=G111", () => {
    const app = boot({ lwa_cv3: JSON.stringify({ a: true, p: true, m: true }) });
    const queue = commands(app);
    const update = queue.find((command) => command[0] === "consent" && command[1] === "update");
    expect(update?.[2]).toEqual({
      analytics_storage: "granted",
      ad_storage: "granted",
      ad_user_data: "granted",
      ad_personalization: "granted",
    });
    expect(queue.findIndex((command) => command[1] === "update")).toBeLessThan(queue.findIndex((command) => command[0] === "config"));
    expect(gcsFrom(queue)).toBe("G111");
  });

  it.each([
    ["/contact/+447700900123", "/"],
    ["/contact/%2B44%207700%20900123", "/"],
    ["/contact/test@example.invalid", "/"],
    ["/contact/test%40example.invalid", "/"],
    ["/contact/%E0%A4%A", "/"],
    ["/@LivingWithArthritis", "/@LivingWithArthritis"],
    ["/blog/pip-for-arthritis-uk", "/blog/pip-for-arthritis-uk"],
  ])("keeps bootstrap contact identifiers out of page_location: %s", (path, safePath) => {
    const app = boot({ lwa_cv3: JSON.stringify({ a: true }) }, false, `https://livingwitharthritis.org.uk${path}?q=private#private`);
    const config = commands(app).find((command) => command[0] === "config")!;
    expect(config[2]).toEqual({ send_page_view: false, page_location: `https://livingwitharthritis.org.uk${safePath}`, page_referrer: "https://example.org/" });
  });

  it("honours a customised analytics-off, marketing-on choice instead of overriding it to all-denied", () => {
    const app = boot();
    // Banner stores the customised choice, then dispatches "declined"
    // because analytics is off.
    app.stored.lwa_cv3 = JSON.stringify({ a: false, p: false, m: true });
    app.stored["cookie-consent"] = "declined";
    app.declineEvent();
    expect(gcsFrom(commands(app))).toBe("G110");
    const update = commands(app).filter((command) => command[1] === "update").at(-1);
    expect(update?.[2]).toEqual({
      analytics_storage: "denied",
      ad_storage: "granted",
      ad_user_data: "granted",
      ad_personalization: "granted",
    });
    // Analytics off still means no optional scripts.
    expect(app.scripts.map((script) => script.src)).toEqual(["https://www.googletagmanager.com/gtag/js?id=G-ZLLSD3PXZ9"]);
  });
  it("honours customised analytics-on, marketing-off (G101) and Essential Only (G100)", () => {
    const analyticsOnly = boot();
    analyticsOnly.stored.lwa_cv3 = JSON.stringify({ a: true, p: false, m: false });
    analyticsOnly.acceptEvent();
    expect(gcsFrom(commands(analyticsOnly))).toBe("G101");
    const essential = boot();
    essential.stored.lwa_cv3 = JSON.stringify({ a: false, p: false, m: false });
    essential.declineEvent();
    expect(gcsFrom(commands(essential))).toBe("G100");
  });
  it("can load after an initially denied choice becomes accepted", () => {
    const app = boot({ lwa_cv3: JSON.stringify({ a: false }) });
    app.acceptEvent();
    expect(app.scripts).toHaveLength(1);
    app.stored.lwa_cv3 = JSON.stringify({ a: true });
    app.acceptEvent();
    app.acceptEvent();
    expect(app.scripts).toHaveLength(3);
    expect(app.events).toEqual(["analytics-ready"]);
  });
});

describe("Clarity route allowlist", () => {
  const consent = { lwa_cv3: JSON.stringify({ a: true }) };
  const base = "https://livingwitharthritis.org.uk";
  const hasClarity = (app: ReturnType<typeof boot>) => app.scripts.some((s) => String(s.src).includes("clarity.ms"));
  it.each(["/", "/conditions/gout", "/guides/benefits-pip", "/blog/some-post", "/library/tens-machine", "/diet/foods-to-avoid-with-arthritis", "/exercises/tai-chi-for-arthritis", "/supplements/turmeric", "/faq/some-question", "/privacy", "/blog/x?utm_source=whatsapp&utm_medium=share"])("loads on %s", (path) => {
    expect(hasClarity(boot(consent, false, base + path))).toBe(true);
  });
  it.each(["/chat", "/symptom-checker", "/self-assessment", "/self-help", "/health-tools", "/resources/pip-evidence-diary", "/resources/symptom-flare-tracker", "/search?q=my%20knee", "/contact", "/donate", "/donation-result/success?session=abc", "/unsubscribe?email=a%40b.c", "/tools/waiting-time", "/conditions/juvenile-arthritis", "/blog/juvenile-arthritis-guide", "/unknown-page", "/guides/x?name=private", "/blog/x#note", "/conditions/"])("never loads on %s", (path) => {
    expect(hasClarity(boot(consent, false, base + path))).toBe(false);
  });
  it("stops after client-side navigation into an excluded route and stays off", () => {
    const app = boot(consent, false, base + "/conditions/gout");
    expect(hasClarity(app)).toBe(true);
    const calls: unknown[][] = [];
    (app.win as { clarity: (...a: unknown[]) => void }).clarity = (...a: unknown[]) => { calls.push(a); };
    app.go(base + "/chat");
    expect(calls).toEqual([["stop"]]);
    app.go(base + "/blog/some-post");
    app.back(base + "/guides/diet");
    expect(calls).toEqual([["stop"]]);
  });
  it("does not start Clarity when first navigation from an excluded landing goes to an allowed page after stop-free start", () => {
    const app = boot(consent, false, base + "/chat");
    expect(hasClarity(app)).toBe(false);
    app.go(base + "/blog/some-post");
    expect(hasClarity(app)).toBe(true);
    app.go(base + "/search?q=x", "replaceState");
    expect((app.win.clarity as unknown)).toBeDefined();
  });
});
