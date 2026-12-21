/// <reference types="node" />
import { readdirSync, readFileSync, statSync } from "node:fs";
import { join, resolve } from "node:path";
import { describe, expect, it } from "vitest";
import { isVerifiedMaxwellReviewer } from "@/lib/blog/review";

/** Legacy review metadata must not attest to later editorial revisions. */
const root = process.cwd();
const PENDING = /pending clinical review/i;
const CREDS = "Band 8 Advanced Physiotherapy Practitioner, HCPC PH128483, CSP member";

const walk = (dir: string, out: string[] = []): string[] => {
  for (const name of readdirSync(dir)) {
    const full = join(dir, name);
    if (statSync(full).isDirectory()) {
      if (name === "__tests__" || name === "node_modules") continue;
      walk(full, out);
    } else if (/\.(ts|tsx|js|mjs|json|txt|md|xml|html)$/.test(name) && !/\.test\.(ts|tsx)$/.test(name)) {
      out.push(full);
    }
  }
  return out;
};

const approved26Nov = new Set(["manage-arthritis-pain-flare-ups-night", "cold-weather-arthritis-uk-winter", "arthritis-flare-early-warning-signs", "heat-or-ice-for-arthritis", "expert-qa-exercising-through-a-flare-up", "glucosamine-vs-collagen"]);
// Replaced 20 December 2026 with versions clinically reviewed by Louis
// Maxwell (Band 8 Advanced Physiotherapy Practitioner, HCPC PH128483);
// their editorial note records that review, so they carry the named
// reviewer instead of the pending-correction null pin.
const reviewed20Dec = new Set(["arthritis-exercise-programme", "care-home-life-arthritis-pain-frailty-uk", "diabetes-arthritis-frailty-feet-uk", "falls-clinic-arthritis-what-to-expect-uk", "giant-cell-arteritis-headache-warning-signs", "hip-oa-frailty-getting-into-car-uk"]);
const note26Nov = (slug: string) => slug === "glucosamine-vs-collagen" ? "Editorial source update, 26 November 2026. This revised article is awaiting Louis Maxwell's final clinical review. No independent clinical review is claimed." : "Editorial source update, 26 November 2026. No new independent clinical review is claimed.";

type Post = { slug: string; is_published?: boolean; reviewed_by?: string | null; reviewer_credentials?: string | null; reviewStatus?: string; review_status?: string; editorial_review_note?: string };

const postsDir = resolve(root, "src/content/blog/posts");
const allPublished = readdirSync(postsDir)
  .filter((f) => f.endsWith(".json"))
  .map((f) => JSON.parse(readFileSync(join(postsDir, f), "utf8")) as Post)
  .filter((p) => p.is_published !== false);
const published = allPublished.filter((p) => !p.editorial_review_note);

describe("Review labelling gate (27 Oct 2026)", () => {
  it('no app source, content or public crawler file says "pending clinical review"', () => {
    const files = [
      ...walk(resolve(root, "src")),
      ...readdirSync(resolve(root, "public"))
        .filter((f) => /\.(txt|xml|json)$/.test(f))
        .map((f) => resolve(root, "public", f)),
      ...readdirSync(resolve(root, "public/.well-known")).map((f) => resolve(root, "public/.well-known", f)),
    ];
    const hits = files.filter((f) => PENDING.test(readFileSync(f, "utf8")));
    expect(hits.map((f) => f.replace(root + "/", ""))).toEqual([]);
  });

  it("unrevised guides retain their stored reviewer metadata; revised guides carry explicit review notes", () => {
    expect(allPublished.length).toBeGreaterThan(500);
    expect(published.length).toBeGreaterThan(0);
    const reviewed21Dec = new Set(['best-supplements-joint-pain', 'talking-therapies-pain-older-arthritis-uk', 'tens-machines-arthritis-uk']);
    for (const p of allPublished.filter((p) => p.editorial_review_note)) {
      if (reviewed21Dec.has(p.slug)) {
        expect(p.reviewed_by, p.slug).toBe('Louis Maxwell');
        expect(p.reviewer_credentials, p.slug).toContain('PH128483');
        expect(p.editorial_review_note, p.slug).toContain('Clinically reviewed by Louis Maxwell');
        expect(p.editorial_review_note, p.slug).toContain('21 December 2026');
        continue;
      }
      if (reviewed20Dec.has(p.slug)) { expect(p.reviewed_by, p.slug).toBe("Louis Maxwell"); expect(p.reviewer_credentials, p.slug).toMatch(/PH128483/); expect(p.editorial_review_note, p.slug).toContain("Clinically reviewed by Louis Maxwell"); expect(p.editorial_review_note, p.slug).toContain("20 December 2026"); continue; }
      expect(p.reviewed_by, p.slug).toBeNull();
      expect(p.reviewer_credentials, p.slug).toBeNull();
      if (p.slug === 'arthritis-hows-life-living-with-arthritis') expect(p.editorial_review_note).toBe('Publication wording approved by Louis Maxwell on 26 November 2026. This records approval of the draft, not independent clinical review.'); else if (new Set(['arthritis-fatigue-explained', 'menopause-hrt-and-joint-pain', 'swimming-for-arthritis', 'arthritis-and-work-uk', 'cold-weather-arthritis-uk-winter', 'arthritis-flare-early-warning-signs', 'arthritis-pain-relief-natural', 'mediterranean-diet-arthritis-14-day-plan']).has(p.slug)) expect(p.editorial_review_note).toBe("Editorial source update. This revised article awaits Louis Maxwell's clinical review. No independent clinical review is claimed."); else if (approved26Nov.has(p.slug)) expect(p.editorial_review_note).toBe(note26Nov(p.slug)); else if (p.slug === 'lwa-archive-gout-causes-symptoms-and-treatment') expect(p.editorial_review_note).toBe('Editorial source check completed on 10 December 2026. Independent clinical review has not been done.'); else expect(p.editorial_review_note, p.slug).toMatch(/not (yet )?had a fresh/);
    }
    const bad = published.filter(
      (p) =>
        p.reviewed_by !== "Louis Maxwell" ||
        !/PH128483/.test(p.reviewer_credentials || "") ||
        p.reviewStatus === "pending" ||
        p.review_status === "pending",
    );
    expect(bad.map((p) => p.slug)).toEqual([]);
  });

  it('the badge check matches the stored name "Louis Maxwell" (old bug compared against "Maxwell")', () => {
    expect(isVerifiedMaxwellReviewer("Louis Maxwell", CREDS)).toBe(true);
    expect(isVerifiedMaxwellReviewer("  louis   maxwell ", CREDS)).toBe(true);
    expect(isVerifiedMaxwellReviewer("Louis Maxwell", "First Contact Practitioner")).toBe(false);
    expect(isVerifiedMaxwellReviewer("Editorial team", CREDS)).toBe(false);
    for (const p of published) {
      expect(isVerifiedMaxwellReviewer(p.reviewed_by, p.reviewer_credentials), p.slug).toBe(true);
    }
  });

  it("the article page derives the badge from isVerifiedMaxwellReviewer with the full name, never an exact \"Maxwell\" compare", () => {
    const page = readFileSync(resolve(root, "src/pages/BlogPost.tsx"), "utf8");
    // Reviewer identity is taken exactly as recorded; a placeholder
    // reviewer is never normalised into the verified clinician
    // (full check item 3, 14 Dec 2026).
    expect(page).toMatch(/const reviewerName = article\.reviewed_by \|\| "";/);
    expect(page).not.toMatch(/isPlaceholderReviewer/);
    expect(page).toMatch(/const hasVerifiedReviewer = isVerifiedMaxwellReviewer\(reviewerName, reviewerCreds\) && !editorialReviewNote/);
    expect(page).not.toMatch(/===\s*["']Maxwell["']/);
    expect(page).not.toMatch(/isPendingReview/);
  });
});
