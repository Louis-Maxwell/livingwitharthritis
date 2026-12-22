import { describe, expect, it } from "vitest";
import { GLOSSARY_CONTENT } from "@/data/glossary-content";
import { GLOSSARY_ROUTES } from "@/data/glossary-routes.generated";

describe("glossary enrichment", () => {
  it("sources and contextualises all 44 written terms without a review claim", () => {
    const entries = Object.entries(GLOSSARY_CONTENT);
    expect(entries).toHaveLength(44);
    for (const [slug, entry] of entries) {
      expect(GLOSSARY_ROUTES).toContain(`/glossary/${slug}`);
      expect(entry.sources?.length, slug).toBeGreaterThan(0);
      expect(entry.context?.length, slug).toBeGreaterThan(40);
      expect(entry.guideLinks?.length, slug).toBeGreaterThan(0);
      for (const link of entry.guideLinks || []) {
        expect(link.path.startsWith("/")).toBe(true);
        expect(link.label.length).toBeGreaterThan(3);
      }
      expect(entry.reviewNote).toContain("not yet had an independent clinical review");
      expect(entry.reviewNote).not.toMatch(/clinically reviewed/i);
    }
  });

  it("keeps unwritten terms unwritten (noindex fallback)", () => {
    const written = new Set(Object.keys(GLOSSARY_CONTENT));
    const unwritten = GLOSSARY_ROUTES.filter(
      (r) => r.startsWith("/glossary/") && !written.has(r.replace("/glossary/", "")),
    );
    expect(unwritten.length).toBeGreaterThan(0);
  });
});
