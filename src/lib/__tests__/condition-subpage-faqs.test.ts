import { describe, it, expect } from "vitest";
import { buildSubpageFaqs } from "@/data/conditionSubpageFaqs";
import {
  conditionSubpages,
  subpageSlugs,
  isRetiredConditionSubpage,
  liveSubpageSlugsFor,
} from "@/data/conditionSubpages";
import { conditionBySlug } from "@/data/exerciseConditionRecommendations";

// Diet-subpages decision pack Option A (approved 14 Dec 2026): the
// name-swapped generated FAQ fallback is retired. Only hand-written sets
// (and the juvenile child set) may render FAQs / FAQPage schema.
const HAND_WRITTEN = new Set([
  "lupus/symptoms",
  "lupus/exercises",
  "polymyalgia-rheumatica/symptoms",
  "reactive-arthritis/symptoms",
  "reactive-arthritis/diet",
  "ankylosing-spondylitis/treatment",
  "ankylosing-spondylitis/diet",
]);

describe("condition subpage FAQs", () => {
  it("never generates name-swapped FAQs", () => {
    for (const slug of Object.keys(conditionSubpages)) {
      const cond = conditionBySlug.get(slug);
      if (!cond) continue;
      for (const sub of subpageSlugs) {
        const faqs = buildSubpageFaqs(cond.name, cond.shortName, sub, slug);
        const key = `${slug}/${sub}`;
        if (slug === "juvenile-arthritis" || HAND_WRITTEN.has(key)) {
          expect(faqs.length, key).toBeGreaterThan(0);
        } else {
          expect(faqs, key).toEqual([]);
        }
        // The retired generic diet claim must not survive anywhere.
        expect(JSON.stringify(faqs)).not.toMatch(
          /has been shown to reduce joint pain and inflammatory markers in/,
        );
      }
    }
  });

  it("keeps consolidated subpages out of live navigation", () => {
    expect(isRetiredConditionSubpage("elbow-arthritis", "exercises")).toBe(true);
    expect(isRetiredConditionSubpage("elbow-arthritis", "diet")).toBe(true);
    expect(isRetiredConditionSubpage("polymyalgia-rheumatica", "diet")).toBe(true);
    expect(liveSubpageSlugsFor("elbow-arthritis")).toEqual(["symptoms", "treatment"]);
    expect(liveSubpageSlugsFor("polymyalgia-rheumatica")).toEqual([
      "symptoms",
      "treatment",
      "exercises",
    ]);
    const liveTotal = Object.keys(conditionSubpages).reduce(
      (n, slug) => n + liveSubpageSlugsFor(slug).length,
      0,
    );
    expect(liveTotal).toBe(61);
  });
});
