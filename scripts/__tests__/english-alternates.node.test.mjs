import { test, expect } from "vitest";
import { patchEnglishAlternates } from "../lib/english-alternates.mjs";
const base = "https://livingwitharthritis.org.uk";
test("every single-URL page gets one cluster: en-GB plus x-default", () => {
  const html = patchEnglishAlternates('<head><link rel="canonical" href="keep"></head>', "/conditions/osteoarthritis/", base);
  for (const lang of ["en-GB", "x-default"]) expect(html).toContain(`hreflang="${lang}" href="${base}/conditions/osteoarthritis"`);
  for (const lang of ["en-US", "en-CA", "en-AU", "en-IN"]) expect(html).not.toContain(`hreflang="${lang}"`);
  expect(html).not.toContain('hreflang="en"');
  expect(html).toContain('rel="canonical" href="keep"');
});
test("replaces inherited English links, preserves real translations, avoids duplicates", () => {
  const input = `<head><link href="${base}/" hreflang="en-GB" rel="alternate"><link rel="alternate" hreflang="fr" href="${base}/fr"></head>`;
  const once = patchEnglishAlternates(input, "/", base);
  const twice = patchEnglishAlternates(once, "/", base);
  expect(twice.match(/hreflang="en-GB"/g)).toHaveLength(1);
  expect(twice.match(/hreflang="x-default"/g)).toHaveLength(1);
  expect(twice.match(/hreflang="en"/g)).toBeNull();
  expect(twice).toContain(`hreflang="fr" href="${base}/fr"`);
});
test("translated routes never receive fabricated English annotations", () => {
  for (const route of ["/es", "/fr/conditions/osteoarthritis", "/de", "/pt"]) expect(patchEnglishAlternates("<head></head>", route, base)).toBe("<head></head>");
});
