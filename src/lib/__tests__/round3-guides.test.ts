/// <reference types="node" />
import { readFileSync } from "node:fs";
import { fitSeoDescription } from "../technicalSeo.mjs";
import { resolve } from "node:path";
import { describe, expect, it } from "vitest";
import { ROUND3_GUIDES, RHEUMATOLOGY_PREP_STEPS } from "@/data/round3Guides";

const read = (p: string) => readFileSync(resolve(process.cwd(), p), "utf8");
const head = JSON.parse(read("scripts/ai-head-data.json")) as Record<string, Record<string, unknown>>;
const words = (s: string) => s.split(/\s+/).filter(Boolean).length;
const OFFICIAL = /^https:\/\/(www\.)?(nhs\.uk|england\.nhs\.uk|nice\.org\.uk|gov\.uk|mygov\.scot|nidirect\.gov\.uk)\//;

describe("Round-3 guides from the Searchable diagnosis gap (1 Dec 2026)", () => {
  it("static head matches the visible answer and FAQ, with NO clinical review recorded yet", () => {
    const records = JSON.parse(read("src/data/reviewRecords.json")) as { pages: Record<string, string> };
    for (const page of ROUND3_GUIDES) {
      const h = head[page.path];
      expect(h?.answer, page.path).toBe(page.answer);
      expect(h?.description).toBe(fitSeoDescription(page.description));
      expect(h?.faqs).toEqual(page.faqs.map((f) => ({ q: f.question, a: f.answer })));
      // Louis reviews new guides himself before any badge is shown; until he
      // records a review these pages must stay unbadged in every surface.
      expect(records.pages[page.path], page.path).toBe("2026-12-27");
      expect(h?.reviewedBy, page.path).toBeUndefined();
      expect(h?.lastReviewed, page.path).toBeUndefined();
      expect(page.updatedAt).toBe("2026-12-01");
    }
  });

  it("opens with a short direct answer and cites only official sources", () => {
    for (const page of ROUND3_GUIDES) {
      expect(words(page.answer), page.path).toBeGreaterThanOrEqual(30);
      expect(words(page.answer), page.path).toBeLessThanOrEqual(60);
      expect(page.sources.length).toBeGreaterThanOrEqual(2);
      for (const s of page.sources) expect(OFFICIAL.test(s.url), `${page.path} source ${s.url}`).toBe(true);
    }
  });

  it("has no placeholders and follows naming rules", () => {
    const all = JSON.stringify(ROUND3_GUIDES);
    expect(all).not.toMatch(/Living With Arthritis UK|\[(HOURS|verify|Confirm|CONFIRM)\]|pending clinical review|\bAI\b/);
    for (const page of ROUND3_GUIDES) expect(page.title).not.toMatch(/Arthritis UK$/);
  });

  it("is indexable: routed, prerendered, in the sitemap and llms.txt", () => {
    const app = read("src/App.tsx");
    const prerender = read("scripts/prerender-routes.mjs");
    const sitemap = read("public/sitemap.xml");
    const llms = read("public/llms-full.txt");
    for (const page of ROUND3_GUIDES) {
      expect(app).toContain(`path="${page.path}"`);
      expect(prerender).toContain(`"${page.path}"`);
      expect(sitemap).toContain(`<loc>https://livingwitharthritis.org.uk${page.path}</loc>`);
      expect(llms).toContain(`https://livingwitharthritis.org.uk${page.path}`);
    }
  });

  it("the rheumatology guide renders every HowTo step visibly with an anchor", () => {
    expect(RHEUMATOLOGY_PREP_STEPS.length).toBeGreaterThanOrEqual(6);
    const page = read("src/pages/guides/FirstRheumatologyAppointment.tsx");
    expect(page).toContain("buildHowTo");
    expect(page).toContain("RHEUMATOLOGY_PREP_STEPS.map");
    expect(page).toContain("step-${i + 1}");
    for (const s of RHEUMATOLOGY_PREP_STEPS) {
      expect(s.name.trim().length).toBeGreaterThan(0);
      expect(s.text.trim().length).toBeGreaterThan(0);
    }
  });

  it("links the two new guides both ways with each other and the newly diagnosed guide", () => {
    const diagnosis = read("src/pages/guides/ArthritisDiagnosisGuide.tsx");
    expect(diagnosis).toContain('to="/guides/first-rheumatology-appointment"');
    expect(diagnosis).toContain('to="/guides/newly-diagnosed"');
    const rheumatology = read("src/pages/guides/FirstRheumatologyAppointment.tsx");
    expect(rheumatology).toContain('to="/guides/arthritis-diagnosis-guide"');
    expect(rheumatology).toContain('to="/guides/newly-diagnosed"');
    const newly = read("src/pages/guides/NewlyDiagnosed.tsx");
    expect(newly).toContain('to="/guides/arthritis-diagnosis-guide"');
    expect(newly).toContain('to="/guides/first-rheumatology-appointment"');
  });

  it("links the diagnosis guide both ways with condition pages and the joint-pain guide", () => {
    const diagnosis = read("src/pages/guides/ArthritisDiagnosisGuide.tsx");
    expect(diagnosis).toContain('to="/conditions/osteoarthritis"');
    expect(diagnosis).toContain('to="/conditions/rheumatoid-arthritis"');
    expect(diagnosis).toContain('to="/conditions/gout"');
    expect(read("src/pages/guides/WhatCausesJointPain.tsx")).toContain('to="/guides/arthritis-diagnosis-guide"');
    expect(read("src/pages/conditions/Osteoarthritis.tsx")).toContain('to="/guides/arthritis-diagnosis-guide"');
    const ra = read("src/pages/conditions/RheumatoidArthritis.tsx");
    expect(ra).toContain('"/guides/arthritis-diagnosis-guide"');
    expect(ra).toContain('"/guides/first-rheumatology-appointment"');
  });
});
