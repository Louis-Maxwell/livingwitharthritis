/// <reference types="node" />
import { readdirSync, readFileSync } from "node:fs";
import { resolve } from "node:path";
import { describe, expect, it } from "vitest";
import { isDec28Reviewed, REPLACED_DEC31 } from "@/lib/__tests__/dec28Review";

/**
 * M2 trust sweep (12 Oct 2026): no page may claim review by an unnamed
 * "Clinical Review Board" / "Clinical Advisory Panel", and /expert-articles
 * may not imply authorship by clinicians we cannot name and verify.
 */
const postsDir = resolve(process.cwd(), "src/content/blog/posts");
const UNNAMED_PANEL = /Clinical (Review|Advisory) (Board|Panel)/i;

const approved26Nov = new Set(["manage-arthritis-pain-flare-ups-night", "cold-weather-arthritis-uk-winter", "arthritis-flare-early-warning-signs", "heat-or-ice-for-arthritis", "expert-qa-exercising-through-a-flare-up", "glucosamine-vs-collagen"]);
const note26Nov = (slug: string) => slug === "glucosamine-vs-collagen" ? "Editorial source update, 26 November 2026. This revised article is awaiting Louis Maxwell's final clinical review. No independent clinical review is claimed." : "Editorial source update, 26 November 2026. No new independent clinical review is claimed.";

type Post = { slug: string; reviewStatus?: string; content: string };

describe("M2 trust sweep — unnamed reviewer labels", () => {
  const files = readdirSync(postsDir).filter((f) => f.endsWith(".json"));

  it("no blog post claims an unnamed clinical review board or panel", () => {
    const offenders = files.filter((f) => UNNAMED_PANEL.test(readFileSync(resolve(postsDir, f), "utf8")));
    expect(offenders).toEqual([]);
  });

  it("published guides retain explicit review provenance without inheriting sign-off", () => {
    const posts = files.map(
      (f) => JSON.parse(readFileSync(resolve(postsDir, f), "utf8")) as Post & { is_published?: boolean; reviewed_by?: string | null; reviewer_credentials?: string | null; last_reviewed?: string; editorial_review_note?: string },
    );
    for (const p of posts) {
      expect(p.reviewStatus, p.slug).toBeUndefined();
      expect(p.content, p.slug).not.toMatch(/pending clinical review/i);
      if (p.is_published) {
        if (REPLACED_DEC31.has(p.slug)) {
          // The 31 December review credit was withdrawn on 31 December 2026
          // (he had not confirmed reading them), so these carry no reviewer and
          // no review date; only the replacement note remains.
          expect(p.reviewed_by, p.slug).toBeNull();
          expect(p.reviewer_credentials, p.slug).toBeNull();
          expect(p.last_reviewed, p.slug).toBeUndefined();
          expect(p.editorial_review_note, p.slug).toBe('Full article text replaced on 31 December 2026 with the long-form guide supplied by the author.');
          continue;
        }
        if (p.editorial_review_note && isDec28Reviewed(p)) { expect(p.reviewed_by, p.slug).toBe('Louis Maxwell'); expect(p.reviewer_credentials, p.slug).toBe('Band 8 Advanced Physiotherapy Practitioner, HCPC PH128483'); expect(p.last_reviewed, p.slug).toBe('2026-12-28'); expect(p.editorial_review_note, p.slug).not.toMatch(/awaiting|not (?:yet )?had a fresh/i); } else if (p.editorial_review_note) { expect(p.reviewed_by, p.slug).toBeNull(); if (p.slug === 'arthritis-hows-life-living-with-arthritis') expect(p.editorial_review_note).toBe('Publication wording approved by Louis Maxwell on 26 November 2026. This records approval of the draft, not independent clinical review.'); else if (new Set(['arthritis-fatigue-explained', 'menopause-hrt-and-joint-pain', 'swimming-for-arthritis', 'arthritis-and-work-uk', 'cold-weather-arthritis-uk-winter', 'arthritis-flare-early-warning-signs', 'arthritis-pain-relief-natural', 'mediterranean-diet-arthritis-14-day-plan']).has(p.slug)) expect(p.editorial_review_note).toBe("Editorial source update. This revised article awaits Louis Maxwell's clinical review. No independent clinical review is claimed."); else if (approved26Nov.has(p.slug)) expect(p.editorial_review_note).toBe(note26Nov(p.slug)); else if (p.slug === 'lwa-archive-gout-causes-symptoms-and-treatment') expect(p.editorial_review_note).toBe('Editorial source check completed on 10 December 2026. Independent clinical review has not been done.'); else if (p.slug === 'best-supplements-joint-pain') expect(p.editorial_review_note).toMatch(/Author self-review by Louis Maxwell/); else expect(p.editorial_review_note).toMatch(/not (?:yet )?had a fresh (?:independent benefits or legal |clinical |specialist welfare-rights or qualified clinical )review/); expect(p.reviewer_credentials, p.slug).toBeNull(); expect(p.last_reviewed, p.slug).toBeUndefined(); }
        else expect(p.reviewed_by, p.slug).toBe("Louis Maxwell");
      }
    }
  });
});

describe("M2 trust sweep — /expert-articles", () => {
  const page = readFileSync(resolve(process.cwd(), "src/pages/ExpertArticles.tsx"), "utf8");

  it("does not claim unnamed consultant, dietitian or psychologist authors", () => {
    expect(page).not.toMatch(UNNAMED_PANEL);
    expect(page).not.toMatch(/Consultant Rheumatologist|Registered Dietitian|Clinical Psychologist/);
    expect(page).not.toMatch(/MBBS, MRCP|DClinPsy|BPS Chartered/);
    expect(page).not.toMatch(/In my clinical practice|I recommend/);
  });

  it("states the real authorship, review status and charity details", () => {
    expect(page).toMatch(/Living With Arthritis editorial team/);
    expect(page).toMatch(/only articles that name a reviewer and a review date have a recorded clinical review/);
    expect(page).not.toMatch(/pending clinical review/i);
    expect(page).toMatch(/1218461/);
    expect(page).toMatch(/PH128483/);
    expect(page).toMatch(/\/about\/editorial-claims-policy/);
    expect(page).not.toMatch(/Oswestry|SY11 1GA|George Dingley|CW1 3FJ/);
  });
});

describe("clinical review transparency", () => {
  const header = readFileSync(resolve(process.cwd(), "src/components/Header.tsx"), "utf8");
  const standards = readFileSync(resolve(process.cwd(), "src/pages/EditorialStandards.tsx"), "utf8");

  it("does not imply the whole website is reviewed every day", () => {
    expect(header).not.toMatch(/reviews and updates this website daily/i);
    expect(header).toMatch(/Clinical review status and review dates are shown on each guide/);
  });

  it("distinguishes content update dates from completed clinical review", () => {
    expect(standards).toMatch(/Clinical review is carried out by Louis Maxwell[\s\S]*HCPC PH128483/);
    expect(standards).toMatch(/An update date[\s\S]*is not a clinical review date/);
    expect(standards).not.toMatch(/Pending clinical review/);
  });
});
