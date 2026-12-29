import { describe, expect, it } from "vitest";
import { hreflangLangsFor, patchEnglishAlternates } from "../lib/english-alternates.mjs";

const html = (head: string) => `<html><head>${head}</head><body></body></html>`;

describe("hreflang cluster classification", () => {
  it("gives every single-URL page one cluster: en-GB plus x-default", () => {
    // A page that exists at one URL cannot declare several regional variants
    // of itself; Google treats that as a conflict, so the cluster is en-GB
    // plus x-default for universal clinical sections as well as UK pages.
    for (const route of ["/conditions/osteoarthritis", "/exercises/knee-exercises", "/diet/anti-inflammatory-diet", "/supplements/glucosamine", "/treatments", "/library"]) {
      expect(hreflangLangsFor(route), route).toEqual(["en-GB", "x-default"]);
    }
  });

  it("keeps UK benefits guides strictly en-GB", () => {
    expect(hreflangLangsFor("/guides/benefits-pip")).toEqual(["en-GB", "x-default"]);
    expect(hreflangLangsFor("/guides/blue-badge-vs-disability-parking")).toEqual(["en-GB", "x-default"]);
  });

  it("gives health-advice guides the same single cluster", () => {
    expect(hreflangLangsFor("/guides/osteoarthritis")).toEqual(["en-GB", "x-default"]);
  });

  it("keeps benefits blog posts en-GB and clinical blog posts universal", () => {
    expect(hreflangLangsFor("/blog/pip-for-arthritis-uk")).toEqual(["en-GB", "x-default"]);
    expect(hreflangLangsFor("/blog/swimming-exercises-hip-osteoarthritis")).toEqual(["en-GB", "x-default"]);
  });

  it("leaves utility and translated pages on the generic cluster or untouched", () => {
    expect(hreflangLangsFor("/")).toEqual(["en-GB", "x-default"]);
    expect(hreflangLangsFor("/about")).toEqual(["en-GB", "x-default"]);
    const es = html('<link rel="alternate" hreflang="es" href="https://x.test/es/a" />');
    expect(patchEnglishAlternates(es, "/es/a", "https://x.test")).toBe(es);
  });
});

describe("patchEnglishAlternates", () => {
  it("writes the single cluster once for universal routes", () => {
    const out = patchEnglishAlternates(html(""), "/conditions/osteoarthritis", "https://livingwitharthritis.org.uk");
    for (const lang of ["en-GB", "x-default"]) {
      expect(out.match(new RegExp(`hreflang="${lang}"`, "g"))?.length, lang).toBe(1);
    }
    expect(out).not.toContain('hreflang="en"');
    expect(out).not.toContain('hreflang="en-US"');
    const again = patchEnglishAlternates(out, "/conditions/osteoarthritis", "https://livingwitharthritis.org.uk");
    expect(again.match(/hreflang="en-GB"/g)?.length).toBe(1);
  });

  it("replaces a stale generic cluster with en-GB-only on UK benefits pages", () => {
    const seeded = html('<link rel="alternate" hreflang="en" href="https://livingwitharthritis.org.uk/guides/benefits-pip" />\n  <link rel="alternate" hreflang="en-US" href="https://livingwitharthritis.org.uk/guides/benefits-pip" />');
    const out = patchEnglishAlternates(seeded, "/guides/benefits-pip", "https://livingwitharthritis.org.uk");
    expect(out).not.toContain('hreflang="en-US"');
    expect(out.match(/hreflang="en-GB"/g)?.length).toBe(1);
    expect(out.match(/hreflang="x-default"/g)?.length).toBe(1);
  });
});
