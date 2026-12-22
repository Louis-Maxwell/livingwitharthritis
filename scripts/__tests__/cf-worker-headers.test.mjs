import { beforeEach, describe, expect, it, vi } from "vitest";

const html = "<!doctype html><title>Home</title>";

beforeEach(() => {
  vi.stubGlobal("fetch", vi.fn(async () => new Response(html, {
    status: 200,
    headers: { "content-type": "text/html", "cache-control": "public, max-age=31536000" },
  })));
});

describe("Cloudflare edge security headers", () => {
  it("copies the _headers policy and the feed cache rules", async () => {
    const worker = await import("../../cloudflare/worker.js");
    const home = await worker.default.fetch(new Request("https://livingwitharthritis.org.uk/about"));
    const csp = home.headers.get("content-security-policy") || "";
    expect(home.headers.get("x-frame-options")).toBe("DENY");
    expect(csp).toContain("frame-ancestors 'none'");
    expect(csp).not.toMatch(/script-src[^;]*unsafe-inline/);
    expect(home.headers.get("strict-transport-security")).toContain("max-age=63072000");
    expect(home.headers.get("cross-origin-opener-policy")).toBe("same-origin");
    expect(home.headers.get("cross-origin-resource-policy")).toBe("same-origin");
    expect(home.headers.get("permissions-policy")).toContain("camera=()");
    expect(home.headers.get("cache-control")).toBe("no-cache");

    const sitemap = await worker.default.fetch(new Request("https://livingwitharthritis.org.uk/sitemap.xml"));
    expect(sitemap.headers.get("cache-control")).toBe("public, max-age=86400");
    expect(sitemap.headers.get("x-frame-options")).toBe("DENY");

    const robots = await worker.default.fetch(new Request("https://livingwitharthritis.org.uk/robots.txt"));
    expect(robots.headers.get("cache-control")).toBe("public, max-age=86400");
    expect(robots.headers.get("content-type")).toContain("text/plain");

    const asset = await worker.default.fetch(new Request("https://livingwitharthritis.org.uk/assets/app.js"));
    expect(asset.headers.get("x-frame-options")).toBe("DENY");
    expect(asset.headers.get("cache-control")).toBe("public, max-age=31536000");
  });
});
