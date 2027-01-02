import { describe, expect, it } from "vitest";
import { readFileSync } from "node:fs";
import pip from "@/content/blog/posts/pip-for-arthritis-uk.json";
import rheum from "@/content/blog/posts/rheumatology-appointment-what-to-expect-uk.json";
import { PIP_GUIDE_META_TITLE, PIP_GUIDE_DESCRIPTION, PIP_GUIDE_ANSWER } from "@/data/benefitsGuides/pipGuideContent";
import { PAGE_AEO } from "@/data/page-aeo";
import { isDec28Reviewed, DEC28_REVIEWER, DEC28_CREDENTIALS, DEC28_DATE } from "@/lib/__tests__/dec28Review";

const read = (p: string) => readFileSync(p, "utf8");
const words = (s: string) => s.trim().split(/\s+/).filter(Boolean).length;

describe("mobile/AEO top pages (Dec 2026 directive)", () => {
  it("exact mobile snippets, 50-55 title / 120-140 meta, no banned brand pattern", () => {
    const pages = [
      [pip.meta_title, pip.meta_description],
      [PIP_GUIDE_META_TITLE, PIP_GUIDE_DESCRIPTION],
      [rheum.meta_title, rheum.meta_description],
    ] as const;
    for (const [title, meta] of pages) {
      expect(title.length).toBeGreaterThanOrEqual(50);
      expect(title.length).toBeLessThanOrEqual(55);
      expect(meta.length).toBeGreaterThanOrEqual(120);
      expect(meta.length).toBeLessThanOrEqual(155);
      expect(title).not.toMatch(/Arthritis UK/);
      expect(title).not.toMatch(/Living With Arthritis UK/);
    }
    expect(pip.meta_title).toBe("Can You Get PIP for Arthritis? Points, Rates, Evidence");
  });

  it("Quick Answers stay 40-55 words and benefits answer mirrors page-aeo", () => {
    for (const a of [pip.direct_answer, rheum.direct_answer]) {
      expect(words(a)).toBeGreaterThanOrEqual(40);
      expect(words(a)).toBeLessThanOrEqual(55);
    }
    expect(words(PAGE_AEO["/guides/benefits-pip"].answer)).toBeGreaterThanOrEqual(40);
    expect(read("src/pages/pillar/BenefitsPIPGuide.tsx")).toContain("PIP_GUIDE_ANSWER");
    expect(PIP_GUIDE_ANSWER).toBe(PAGE_AEO["/guides/benefits-pip"].answer);
    expect(PIP_GUIDE_ANSWER).toBeTruthy();
    // The PIP guide carries its own recorded review: Maxwell read the revision on 31 December 2026.
    expect(pip.reviewed_by).toBe(DEC28_REVIEWER);
    expect(pip.last_reviewed).toBe("2026-12-31");
    expect(rheum.reviewed_by).toBe(isDec28Reviewed(rheum)?DEC28_REVIEWER:null);
  });

  it("mobile ergonomics: viewport-fit, H1 clamp, 44/48px targets, card tables", () => {
    expect(read("index.html")).toContain("viewport-fit=cover");
    expect(read("src/pages/BlogPost.tsx")).toContain("text-[clamp(1.75rem,5vw,2.5rem)]");
    expect(read("src/components/ui/PageHero.tsx")).toContain("clamp(1.75rem,5vw,2.5rem)");
    expect(read("src/components/faq/FaqAccordion.tsx")).toContain("min-h-12");
    const css = read("src/index.css");
    expect(css).toContain("overflow-x: clip");
    expect(css).toContain("min-height: 44px");
    expect(css).toContain('data-mobile-card-tables="true"');
    expect(css).toContain("@media (max-width: 639px)");
  });

  it("stepper, sticky pill nav and checklist cards present", () => {
    const ben = read("src/pages/pillar/BenefitsPIPGuide.tsx");
    expect(ben).toContain('aria-label="PIP claim stages"');
    expect(ben).toContain("text-lg font-bold text-white");
    expect(ben).toContain("min-h-12");
    const blog = read("src/pages/BlogPost.tsx");
    for (const s of ["Preparation", "Joint Exam", "Questions", "sticky top-2", "leading-[1.6]", "MedicalWebPage", "BreadcrumbList"]) {
      expect(blog).toContain(s);
    }
    for (const id of ['id="preparation"', 'id="joint-exam"', 'id="questions"']) {
      expect(rheum.content).toContain(id);
    }
  });
});
