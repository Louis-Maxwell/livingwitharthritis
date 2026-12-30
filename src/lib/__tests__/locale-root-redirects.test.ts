import { describe, expect, it } from "vitest";
import { resolveSeoRedirect } from "@/lib/seoRedirects";

describe("bare locale roots", () => {
  it("301s the four locale roots to the English homepage", () => {
    for (const root of ["/de", "/fr", "/es", "/pt"]) {
      expect(resolveSeoRedirect(root)).toBe("/");
      expect(resolveSeoRedirect(`${root}/`)).toBe("/");
    }
  });

  it("keeps deeper locale paths on their own exact redirects", () => {
    expect(resolveSeoRedirect("/de/glossary/methotrexate")).toBe("/glossary/methotrexate");
  });
});
