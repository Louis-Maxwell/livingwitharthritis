// @vitest-environment jsdom
import { readFileSync } from "node:fs";
import { resolve } from "node:path";
import { describe, expect, it } from "vitest";
import { NEWSLETTER_FORMSUBMIT_URL } from "@/lib/backendSubmit";

const root = resolve(__dirname, "../../..");
const indexHtml = readFileSync(resolve(root, "index.html"), "utf8");
const headers = readFileSync(resolve(root, "public/_headers"), "utf8");

const metaCsp = indexHtml.match(/<meta http-equiv="Content-Security-Policy" content="([^"]+)"/)?.[1] ?? "";
const headerCsp = headers.match(/^\s*Content-Security-Policy: (.+)$/m)?.[1]?.trim() ?? "";

function directives(policy: string): Map<string, string[]> {
  return new Map(
    policy
      .split(";")
      .map((part) => part.trim().split(/\s+/))
      .filter((tokens) => tokens[0])
      .map(([name, ...values]) => [name, values]),
  );
}

function allows(policy: Map<string, string[]>, directive: string, url: string): boolean {
  const { protocol, host } = new URL(url);
  return (policy.get(directive) ?? []).some((source) => {
    if (source === `${protocol}//${host}`) return true;
    const wildcard = source.match(/^https:\/\/\*\.(.+)$/);
    return Boolean(wildcard && host.endsWith(`.${wildcard[1]}`));
  });
}

describe("Content-Security-Policy", () => {
  const meta = directives(metaCsp);

  it("is identical in index.html and public/_headers (headers add only frame-ancestors)", () => {
    expect(metaCsp).not.toBe("");
    expect(headerCsp).toBe(`${metaCsp}; frame-ancestors 'none'`);
  });

  it("allows every third party the site actually calls", () => {
    expect(allows(meta, "connect-src", NEWSLETTER_FORMSUBMIT_URL)).toBe(true);
    expect(allows(meta, "script-src", "https://www.googletagmanager.com/gtag/js?id=G-ZLLSD3PXZ9")).toBe(true);
    expect(allows(meta, "script-src", "https://app.evarist.ai/script.js")).toBe(true);
    expect(allows(meta, "script-src", "https://cdn.weglot.com/weglot.min.js")).toBe(true);
    // Weglot injects its switcher stylesheet from the same CDN; blocking it
    // leaves the switcher unstyled and logs a CSP console error + DevTools issue.
    expect(allows(meta, "style-src", "https://cdn.weglot.com/weglot.min.css?v=11")).toBe(true);
    expect(allows(meta, "script-src", "https://www.clarity.ms/tag/zqk4l8tjvm")).toBe(true);
    expect(allows(meta, "script-src", "https://scripts.clarity.ms/0.8/clarity.js")).toBe(true);
    expect(allows(meta, "connect-src", "https://k.clarity.ms/collect")).toBe(true);
    expect(allows(meta, "connect-src", "https://api.weglot.com/translate")).toBe(true);
    expect(allows(meta, "connect-src", "https://region1.google-analytics.com/g/collect")).toBe(true);
    expect(allows(meta, "frame-src", "https://www.google.com/maps/embed?pb=x")).toBe(true);
  });

  it("allows the renamed Evarist ingestion host without broadening script or unrelated origin access", () => {
    for (const policy of [meta, directives(headerCsp)]) {
      expect(allows(policy, "connect-src", "https://in.shopiens.ai/?site=11C6BZx6hg")).toBe(true);
      expect(allows(policy, "connect-src", "https://other.shopiens.ai/")).toBe(false);
      expect(allows(policy, "connect-src", "https://in.shopiens.ai.evil.test/")).toBe(false);
      expect(allows(policy, "script-src", "https://in.shopiens.ai/script.js")).toBe(false);
    }
  });

  it("allows the consent-gated privacy player but no YouTube scripts or connections in the parent", () => {
    for (const policy of [meta, directives(headerCsp)]) {
      expect(allows(policy, "frame-src", "https://www.youtube-nocookie.com/embed/i5scWVhB-ZY")).toBe(true);
      expect(allows(policy, "frame-src", "https://www.youtube.com/embed/i5scWVhB-ZY")).toBe(false);
      expect(allows(policy, "script-src", "https://www.youtube.com/iframe_api")).toBe(false);
    }
  });

  it("requires hardened baseline directives and disallows unsafe eval", () => {
    for (const policy of [meta, directives(headerCsp)]) {
      expect(policy.get("default-src")).toEqual(["'self'"]);
      expect(policy.get("base-uri")).toEqual(["'self'"]);
      expect(policy.get("object-src")).toEqual(["'none'"]);
      expect(policy.has("upgrade-insecure-requests")).toBe(true);
      expect((policy.get("script-src") ?? []).join(" ")).not.toContain("unsafe-eval");
    }
    expect(headers).toMatch(/^\s*X-Frame-Options: DENY$/m);
    expect(headers).toMatch(/^\s*X-Content-Type-Options: nosniff$/m);
    expect(headers).toMatch(/^\s*Referrer-Policy: strict-origin-when-cross-origin$/m);
    expect(headers).toMatch(/^\s*Permissions-Policy: camera=\(\), microphone=\(\), geolocation=\(\), payment=\(\)$/m);
    expect(directives(headerCsp).get("frame-ancestors")).toEqual(["'none'"]);
  });
  it("permits only external executable scripts while leaving JSON-LD as data", () => {
    for (const policy of [meta, directives(headerCsp)]) {
      const sources = policy.get("script-src") ?? [];
      expect(sources).toContain("'self'");
      expect(sources).not.toContain("'unsafe-inline'");
      expect(sources).not.toContain("'unsafe-eval'");
    }
    expect(headers).toMatch(/^\s*X-Frame-Options: DENY$/m);
    const parsedIndex = new DOMParser().parseFromString(indexHtml, "text/html");
    const scripts = [...parsedIndex.querySelectorAll("script")].map((element) => ({
      attrs: [...element.attributes].map(({ name, value }) => `${name}="${value}"`).join(" "),
      body: element.textContent ?? "",
    }));
    const inlineData = scripts.filter(({ attrs, body }) =>
      body.trim() && /type=["']application\/ld\+json["']/i.test(attrs),
    );
    expect(inlineData.length).toBeGreaterThanOrEqual(2);
    for (const { attrs, body } of scripts) {
      if (body.trim()) {
        expect(attrs).toMatch(/type=["']application\/ld\+json["']/i);
        expect(() => JSON.parse(body)).not.toThrow();
      } else if (attrs.includes("src=")) {
        expect(attrs).toMatch(/src=["']\/(?:security\/|src\/)/i);
      }
    }
    const classicSources = scripts.filter(({ attrs }) => /src=["']\/security\//.test(attrs));
    expect(classicSources).toHaveLength(5);
    for (const { attrs } of classicSources) {
      const scriptPath = attrs.match(/src=["'](\/security\/[^"']+)/)?.[1];
      expect(scriptPath).toBeTruthy();
      expect(readFileSync(resolve(root, "public" + scriptPath), "utf8").length).toBeGreaterThan(0);
    }
    expect(indexHtml.indexOf('src="/security/analytics-consent.js"')).toBeLessThan(indexHtml.indexOf('src="/src/main.tsx"'));
    const prerender = readFileSync(resolve(root, "scripts/prerender-routes.mjs"), "utf8");
    const inject = readFileSync(resolve(root, "scripts/inject-canonicals.mjs"), "utf8");
    expect(prerender).not.toContain('unsafe-inline');
    expect(inject).toContain('type="application/ld+json"');
    expect(inject).not.toMatch(/<script\s*>/i);
    expect(indexHtml).toContain('id="root-organization-jsonld" type="application/ld+json"');
  });

  it("does not allow unused vendors, eval or plugins", () => {
    expect(metaCsp).not.toMatch(/unsafe-eval|stripe|paypal|resend|lovable/i);
    expect(meta.get("object-src")).toEqual(["'none'"]);
  });
});
