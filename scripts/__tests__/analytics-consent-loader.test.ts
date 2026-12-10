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
  return { stored, scripts, events, win, go, back, acceptEvent: () => listeners["cookie-consent-accepted"](), load: () => (win.__loadAnalytics as () => void)() };
}

describe("shipped consent loader", () => {
  it("exposes one immutable configured target without loading analytics before consent", () => {
    const app = boot();
    expect(app.win.__LWA_GA4_ID__).toBe("G-ZLLSD3PXZ9");
    expect(Reflect.set(app.win, "__LWA_GA4_ID__", "G-UNVERIFIED")).toBe(false);
    expect(app.win.__LWA_GA4_ID__).toBe("G-ZLLSD3PXZ9");
    expect(app.scripts).toEqual([]);
    expect(app.win.gtag).toBeUndefined();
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
    expect(app.scripts).toHaveLength(0);
    expect(app.events).toHaveLength(0);
    expect(app.win.gtag).toBeUndefined();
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
    expect(app.scripts).toHaveLength(0);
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
    const queue = app.win.dataLayer as IArguments[];
    const config = Array.from(queue[1]);
    expect(config[0]).toBe("config");
    expect(config[2]).toEqual({ send_page_view: false, page_location: "https://livingwitharthritis.org.uk/contact", page_referrer: "https://example.org/" });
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
    const config = Array.from((app.win.dataLayer as IArguments[])[1]);
    expect(config[2]).toEqual({ send_page_view: false, page_location: `https://livingwitharthritis.org.uk${safePath}`, page_referrer: "https://example.org/" });
  });

  it("can load after an initially denied choice becomes accepted", () => {
    const app = boot({ lwa_cv3: JSON.stringify({ a: false }) });
    app.acceptEvent();
    expect(app.scripts).toHaveLength(0);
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
