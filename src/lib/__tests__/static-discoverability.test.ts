// @vitest-environment jsdom
import { readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";
import { rewriteHead } from "../../../scripts/inject-canonicals.mjs";

const home = readFileSync("index.html", "utf8");
const knee = readFileSync("public/resources/knee-joint-map.html", "utf8");
const scripts = (html: string) => [...html.matchAll(/<script[^>]*type="application\/ld\+json"[^>]*>([\s\S]*?)<\/script>/g)].map(m => JSON.parse(m[1]));

describe("static discovery parity", () => {
  it("gives the home crawler a real trail with the existing hydration id", () => {
    expect(home).toContain('id="ld-home-breadcrumb"');
    const trails = scripts(home).filter(s => s["@type"] === "BreadcrumbList");
    expect(trails).toHaveLength(1);
    expect(trails[0].itemListElement).toEqual([{ "@type": "ListItem", position: 1, name: "Home", item: "https://livingwitharthritis.org.uk/" }]);
    const injector = readFileSync("scripts/inject-canonicals.mjs", "utf8");
    expect(injector).toContain('route === "/" ? html : html.replace');
    expect(injector).toContain("ld-home-breadcrumb");
    const enrich = injector.slice(injector.indexOf("function enrichHead"));
    expect(enrich.indexOf("ld-home-breadcrumb")).toBeLessThan(enrich.indexOf("if (!d) return out"));
  });
  it("keeps a boundary when removing the root-only script", () => {
    const trail = '<script type="application/ld+json" id="ld-home-breadcrumb">{}</script>';
    const template = `<html><head><scr${trail}ipt id="boundary-probe"></script></head><body><div id="root"></div></body></html>`;
    const result = rewriteHead(template, "/about");
    expect(result).not.toContain("ld-home-breadcrumb");
    expect(result).toContain('<scr\nipt id="boundary-probe">');
    expect(result).not.toContain('<script id="boundary-probe">');
  });
  it("renders the correct professional title in static profile and directory output", () => {
    for (const route of ["/authors/maxwell", "/reviewers/maxwell", "/authors", "/reviewers", "/editorial-standards"]) {
      const html = rewriteHead(home, route);
      expect(html).toContain("Band 8 Advanced Physiotherapy Practitioner");
      expect(html).toContain("HCPC PH128483");
      expect(html).not.toMatch(/Band 8 Advanced Practice Physiotherapist/);
    }
  });
  it("gives the standalone knee resource one real two-level trail", () => {
    const trails = scripts(knee).filter(s => s["@type"] === "BreadcrumbList");
    expect(trails).toHaveLength(1);
    expect(trails[0].itemListElement.map((i: { position: number }) => i.position)).toEqual([1, 2]);
    expect(knee).toContain("Separate clinical review pending");
  });
  it("gives both standalone resources the root Organization and WebSite schema", () => {
    // These indexable standalone pages bypass the SPA/injector head, so they
    // must embed the same root payloads as index.html or they are the only
    // real pages missing Organization/WebSite structured data.
    const rootPayloads = scripts(home).filter(s =>
      s["@id"] === "https://livingwitharthritis.org.uk/#organization" ||
      s["@id"] === "https://livingwitharthritis.org.uk/#website");
    expect(rootPayloads).toHaveLength(2);
    for (const file of ["public/resources/knee-joint-map.html", "public/resources/ankle-exercise-programme.html"]) {
      const page = readFileSync(file, "utf8");
      const payloads = scripts(page).filter(s =>
        s["@id"] === "https://livingwitharthritis.org.uk/#organization" ||
        s["@id"] === "https://livingwitharthritis.org.uk/#website");
      expect(payloads, file).toEqual(rootPayloads);
      const webPage = scripts(page).find(s => s["@type"] === "WebPage");
      expect(webPage.isPartOf).toEqual({ "@id": "https://livingwitharthritis.org.uk/#website" });
      expect(webPage.publisher).toEqual({ "@id": "https://livingwitharthritis.org.uk/#organization" });
    }
  });
  it("uses linked primary guidance rather than unsupported strongest-diet claims", () => {
    expect(home).not.toContain("strongest evidence base for arthritis symptom relief");
    expect(home).toContain('href="https://www.nice.org.uk/guidance/ng226/chapter/Recommendations"');
    expect(home).toContain('href="https://www.nhs.uk/conditions/arthritis/"');
    expect(home).toContain("No single food or diet cures arthritis");
  });
});
