import { describe, it, expect } from "vitest";
import fs from "node:fs";
import { canonicalPath } from "../technicalSeo.mjs";
import { isDec28Reviewed, DEC28_REVIEWER, DEC28_CREDENTIALS, DEC28_DATE } from "@/lib/__tests__/dec28Review";
const read = (p: string) => JSON.parse(fs.readFileSync(p, "utf8"));
const manifest = read("docs/editorial-enhancement-2026-11-16.json");
describe("17 editorial enhancements", () => {
  it("keeps all 17 texts on canonical, indexable destinations with truthful review provenance", () => {
    expect(manifest.articles).toHaveLength(17);
    for (const entry of manifest.articles) {
      const path = entry.path || `/blog/${entry.slug}`;
      expect(canonicalPath(path)).toBe(path);
      if (entry.slug) {
        const post = read(`src/content/blog/posts/${entry.slug}.json`);
        expect(post.is_published).toBe(true);
        const attested = ["arthritis-symptoms-what-to-do-next", "morning-stiffness-with-arthritis"].includes(entry.slug);
        const reviewedDec2026 = post.last_reviewed === "2026-12-12";
        if (reviewedDec2026) {
          // Louis Maxwell clinically reviewed the replacement PDF versions on 12 Dec 2026.
          expect(post.reviewed_by).toBe("Louis Maxwell");
          expect(post.reviewer_credentials).toContain("PH128483");
        } else if (attested) {
          expect(post.editorial_review_note).toBeUndefined();
          expect(post.last_reviewed).toBe("2026-11-17");
          expect(post.reviewed_by).toBe("Louis Maxwell");
          expect(post.reviewer_credentials).toContain("PH128483");
          expect(post.content).toContain("clinically reviewed by Louis Maxwell on 17 November 2026");
          expect(post.content).toContain("6 February 2026");
        } else {
          expect((post.editorial_review_note||'').includes('not yet had a fresh clinical review')).toBe(!isDec28Reviewed(post));
          expect(post.last_reviewed).toBe(isDec28Reviewed(post)?DEC28_DATE:undefined);
          expect(post.reviewed_by).toBe(isDec28Reviewed(post)?DEC28_REVIEWER:null);
        }
        expect(post.content).toContain("Trusted UK sources");
        expect(post.content.length).toBeGreaterThan(5000);
      } else {
        const supplement = read("src/data/kneeEditorialEnhancement.json");
        expect(supplement.note).toContain("Clinically reviewed by Louis Maxwell on 28 December 2026");
        expect(supplement.note).not.toContain("not yet had a fresh clinical review");
        expect(supplement.html).toContain("What to avoid");
        expect(fs.readFileSync("src/pages/guides/KneeExercisesForOsteoarthritis.tsx", "utf8")).toContain("kneeEditorialEnhancement.html");
        expect(fs.readFileSync("scripts/inject-canonicals.mjs", "utf8")).toContain("knee-editorial-supplement");
      }
    }
  });
});
