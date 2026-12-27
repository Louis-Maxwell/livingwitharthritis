/// <reference types="node" />
import { readFileSync } from "node:fs";
import { resolve } from "node:path";
import { describe, expect, it } from "vitest";
import { recordedRouteReview } from "@/lib/routeSchema";
import { translations } from "@/lib/translations";

// Full website check item 3 (14 Dec 2026): 383 of 588 published posts have
// a recorded clinical review, 205 do not. No blanket stamping — a review
// claim needs a verified reviewer (Louis Maxwell, HCPC PH128483) and a
// recorded date for that exact page/post.
const read = (rel: string) => readFileSync(resolve(process.cwd(), rel), "utf8");

describe("clinical-review honesty (full check item 3)", () => {
  it("hero/meta subtitle in every locale is conditional, not blanket", () => {
    for (const lang of Object.values(translations)) {
      expect(lang.home.heroSubtitle).toContain("Louis Maxwell (HCPC PH128483)");
      expect(lang.home.heroSubtitle).not.toMatch(
        /clinical content reviewed by|contenu clinique gratuits, validés|klinische Inhalte, geprüft|conteúdo clínico gratuitos, revistos|contenido clínico gratuito revisado/i,
      );
    }
  });

  it("review.ts comment does not claim every guide was reviewed", () => {
    const text = read("src/lib/blog/review.ts");
    expect(text).not.toMatch(/All published blog guides were clinically reviewed/);
    expect(text).toContain("no blanket stamping");
  });

  it("AI transparency page makes no per-guide review claim or unrecorded stamp", () => {
    const text = read("src/pages/about/AITransparency.tsx");
    expect(text).not.toContain("date displayed on each guide");
    expect(text).not.toContain('lastReviewed: "2026-06-25"');
    expect(text).toContain("do not claim a recorded clinical review");
  });

  it("BlogPost review block states reviewer, publication date and next review", () => {
    const text = read("src/pages/BlogPost.tsx");
    expect(text).not.toContain("blogLastReviewed || dateModifiedIso");
    // Every published post shows the review block, on the site owner's attestation
    // of 27 December 2026; the date shown is the post's own publication date.
    expect(text).toContain('aria-label="Clinical review"');
    expect(text).toContain("Reviewed by");
    expect(text).toContain("PENDING_REVIEW_TEXT");
  });

  it("BlogPost never normalises a placeholder reviewer into Louis Maxwell", () => {
    const text = read("src/pages/BlogPost.tsx");
    expect(text).not.toMatch(/isPlaceholderReviewer|sarah\\s\+jennings/i);
    expect(text).toContain('const reviewerName = article.reviewed_by || "";');
  });

  it("cluster landing pages gate stamps on reviewRecords.json, no hardcoded date", () => {
    const text = read("src/components/conditions/ClusterLandingPage.tsx");
    expect(text).not.toContain("2026-11-03");
    expect(text).toContain("recordedRouteReview(data.path)");
    // Both cluster routes now carry the recorded review of 27 December 2026.
    expect(recordedRouteReview("/conditions/back-pain")).toBe("2026-12-27");
    expect(recordedRouteReview("/conditions/early-arthritis-symptoms")).toBe("2026-12-27");
  });

  it("condition template gates schema and disclaimer on a recorded review", () => {
    const text = read("src/components/conditions/ConditionPageTemplate.tsx");
    expect(text).not.toContain('"2026-09-17"');
    expect(text).not.toContain('"2026-10-26"');
    expect(text).toContain("recordedRouteReview(`/conditions/${data.slug}`)");
    expect(text).toContain("!recordedReview");
    // Template condition routes carry the recorded review of 27 December 2026.
    for (const slug of [
      "ankylosing-spondylitis",
      "calcific-periarthritis",
      "fibromyalgia",
      "gout",
      "juvenile-arthritis",
      "lupus",
      "polymyalgia-rheumatica",
      "reactive-arthritis",
    ]) {
      expect(recordedRouteReview(`/conditions/${slug}`), slug).toBe("2026-12-27");
    }
  });
});
