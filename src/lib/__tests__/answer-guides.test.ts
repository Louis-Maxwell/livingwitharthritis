/// <reference types="node" />
import { readFileSync } from "node:fs";
import { fitSeoDescription } from "../technicalSeo.mjs";
import { resolve } from "node:path";
import { describe, expect, it } from "vitest";
import { ANSWER_GUIDES, NEWLY_DIAGNOSED_SUPPORT_FAQ } from "@/data/answerGuides";

const read = (p: string) => readFileSync(resolve(process.cwd(), p), "utf8");
const head = JSON.parse(read("scripts/ai-head-data.json")) as Record<string, { faqs?: { q: string; a: string }[]; answer?: string; description?: string; sources?: { url: string }[] }>;
const words = (s: string) => s.split(/\s+/).filter(Boolean).length;
const PAGE_FILES = ["WhatCausesJointPain", "CanArthritisBePrevented", "NewlyDiagnosedRheumatoidArthritis"].map((f) => read(`src/pages/guides/${f}.tsx`));

describe("answer-first guides for unbranded questions (29 Nov 2026)", () => {
  it("static head matches the visible answer and FAQ exactly (run bun scripts/sync-support-head.ts)", () => {
    for (const page of ANSWER_GUIDES) {
      expect(head[page.path]?.answer, page.path).toBe(page.answer);
      expect(head[page.path]?.description).toBe(fitSeoDescription(page.description));
      expect(head[page.path]?.faqs).toEqual(page.faqs.map((f) => ({ q: f.question, a: f.answer })));
    }
    expect(head["/guides/newly-diagnosed"].faqs?.[0]).toEqual({ q: NEWLY_DIAGNOSED_SUPPORT_FAQ.question, a: NEWLY_DIAGNOSED_SUPPORT_FAQ.answer });
    expect(JSON.stringify(head["/guides/newly-diagnosed"])).not.toMatch(/â/);
  });

  it("opens with a 40-60 word direct answer and cites only NHS or NICE pages", () => {
    for (const page of ANSWER_GUIDES) {
      expect(words(page.answer), page.path).toBeGreaterThanOrEqual(40);
      expect(words(page.answer), page.path).toBeLessThanOrEqual(60);
      expect(page.sources.length).toBeGreaterThanOrEqual(3);
      for (const s of page.sources) expect(s.url).toMatch(/^https:\/\/www\.(nhs\.uk|nice\.org\.uk)\//);
    }
  });

  it("makes no unconfirmed claims and follows naming rules", () => {
    const all = JSON.stringify(ANSWER_GUIDES) + JSON.stringify(NEWLY_DIAGNOSED_SUPPORT_FAQ) + PAGE_FILES.join(" ") + read("src/pages/guides/AnswerGuideShell.tsx");
    expect(all).not.toMatch(/Living With Arthritis UK|First Contact Practitioner|\bAI\b|\bbot\b|\d+\s?%|\[CONFIRM/);
    expect(all).not.toMatch(/Medically reviewed/);
  });

  it("states the recorded clinical review consistently (29 Nov 2026)", () => {
    const records = JSON.parse(read("src/data/reviewRecords.json")) as { pages: Record<string, string> };
    const shell = read("src/pages/guides/AnswerGuideShell.tsx");
    expect(shell).toContain("Clinically reviewed by Louis Maxwell, Band 8 Advanced Physiotherapy Practitioner (HCPC PH128483), on");
    expect(shell).toContain("<PublisherLine />");
    for (const page of ANSWER_GUIDES) {
      expect(records.pages[page.path], page.path).toBe("2026-11-29");
      expect(page.updatedAt).toBe("2026-11-29");
      const h = head[page.path] as Record<string, unknown>;
      expect(h.reviewedBy).toBe("Louis Maxwell");
      expect(h.lastReviewed).toBe("2026-11-29");
      expect(h.updatedAt).toBe("2026-11-29");
    }
  });

  it("is indexable: routed, prerendered, in the sitemap, llms.txt and linked from the homepage", () => {
    const app = read("src/App.tsx");
    const prerender = read("scripts/prerender-routes.mjs");
    const sitemap = read("public/sitemap.xml");
    const llms = read("public/llms-full.txt");
    for (const page of ANSWER_GUIDES) {
      expect(app).toContain(`path="${page.path}"`);
      expect(prerender).toContain(`"${page.path}"`);
      expect(sitemap).toContain(`<loc>https://livingwitharthritis.org.uk${page.path}</loc>`);
      expect(llms).toContain(`https://livingwitharthritis.org.uk${page.path}`);
    }
    const jobs = read("src/components/landing/homeJobs.ts");
    expect(jobs).toContain('href: "/guides/newly-diagnosed-rheumatoid-arthritis"');
    expect(jobs).toContain('href: "/guides/what-causes-joint-pain"');
  });
});
