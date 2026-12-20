/// <reference types="node" />
import { describe, expect, it } from "vitest";
import { headDataFor } from "../../../scripts/inject-canonicals.mjs";

// 20 Dec 2026 full site scan: 194 sitemap pages had no inbound internal
// links in raw HTML (exercise /for/ variants, /uk/ city services and
// standalone pages). These hubs must link them in the static layer.
type Head = { relatedLinks?: { path: string; title: string }[] };
const linkPaths = (route: string) =>
  ((headDataFor(route) as Head)?.relatedLinks ?? []).map((l) => l.path);

describe("orphan internal linking (static layer)", () => {
  it("exercises hub links every exercise condition variant", () => {
    const paths = linkPaths("/exercises");
    expect(paths).toContain("/exercises/knee/for/osteoarthritis");
    expect(paths.filter((p) => /^\/exercises\/[^/]+\/for\/[^/]+$/.test(p)).length)
      .toBeGreaterThanOrEqual(90);
  });

  it("city hub links its /uk/ service pages", () => {
    const paths = linkPaths("/arthritis-support/london");
    expect(paths).toContain("/uk/london/physiotherapy");
    expect(paths).toContain("/uk/london/waiting-list-help");
  });

  it("city hub document links its /uk/ service pages", async () => {
    const { buildCityHubHtml } = await import("../../../scripts/write-city-hub-html.mjs");
    const html = buildCityHubHtml({
      slug: "london",
      name: "London",
      region: "Greater London",
      description: "Find arthritis support in London.",
    });
    expect(html).toContain('href="/uk/london/physiotherapy"');
    expect(html).toContain('href="/uk/london/diet-support"');
    // Publisher/isPartOf @ids must resolve in the static document itself.
    expect(html).toContain('id="root-organization-jsonld"');
    expect(html).toContain('id="root-website-jsonld"');
    expect(html).toContain('"1218461"');
    expect(html).not.toContain("LocalBusiness");
  });

  it("site index links the standalone pages", () => {
    const paths = linkPaths("/site-index");
    for (const p of ["/ai", "/trusted-local-services", "/evidence-register", "/corrections-policy", "/magazine"]) {
      expect(paths).toContain(p);
    }
  });

  it("key hubs link the under-linked key pages", () => {
    const paths = linkPaths("/guides");
    for (const p of ["/conditions/arthritis-treatment", "/guides/uk-arthritis", "/tools/flare-plan-builder", "/donate"]) {
      expect(paths).toContain(p);
    }
  });
});
