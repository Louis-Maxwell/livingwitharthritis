import { readFileSync } from "node:fs";
import { resolve } from "node:path";
import { inlineReviewRecords } from "@/test/inlineReviewRecords";
import { describe, expect, it } from "vitest";

const pages = [
  "src/pages/pillar/BenefitsPIPGuide.tsx",
  "src/pages/supplements/SupplementsHub.tsx",
  "src/pages/supplements/Glucosamine.tsx",
  "src/pages/FAQ.tsx",
  "src/pages/SymptomChecker.tsx",
];

describe("Champions 26–30 gold pass", () => {
  it.each(pages)("%s includes a disclaimer, related navigation, accurate review status and citations", (rel) => {
    if (rel === "src/pages/supplements/Glucosamine.tsx") {
      const source = readFileSync(resolve(process.cwd(), rel), "utf8");
      const copy = JSON.parse(readFileSync(resolve(process.cwd(), "src/data/glucosamineApproved.json"), "utf8"));
      expect(source).toContain("guide.disclaimer");
      expect(copy.disclaimer).toContain("general information");
      expect(source).toContain("guide.links.map");
      expect(copy.links.length).toBeGreaterThan(0);
      expect(copy.links.every((link: { href: string }) => link.href.startsWith("/"))).toBe(true);
      // Louis Maxwell confirmed clinical review on 12 December 2026.
      expect(source).toContain('lastReviewed="2026-12-12"');
      expect(source).toContain("Louis Maxwell, Band 8 Advanced Physiotherapy Practitioner, HCPC PH128483");
      expect(copy.sourceNote).toContain("Clinically reviewed by Louis Maxwell");
      expect(source).toContain("guide.sources.map");
      expect(copy.sources.some((item: { url: string }) => item.url.includes("nice.org.uk/guidance/ng226"))).toBe(true);
      return;
    }
    const src = inlineReviewRecords(readFileSync(resolve(process.cwd(), rel), "utf8"));
    expect(src).toContain("EducationalDisclaimerBox");
    expect(src).toContain("TopicClusterNav");
    // An editorial revision awaiting clinical review must not inherit an old date.
    if (rel === "src/pages/SymptomChecker.tsx") {
      expect(src).toContain('reviewStatus="pending"');
      expect(src).not.toContain("lastReviewed=");
    } else if (rel === "src/pages/supplements/SupplementsHub.tsx") {
      expect(src).toContain('reviewStatus="pending"');
      expect(src).toContain("Earlier review dates do not attest to this revision.");
    } else {
      expect(src).toMatch(/2026-09-1[6]|2026-09-20|2026-09-21|2026-09-28|2026-10-23|2026-11-11|2026-12-25/);
    }
    expect(src).toContain("ArticleCitations");
    expect(src).toMatch(/ukCitations/);
  });
});
