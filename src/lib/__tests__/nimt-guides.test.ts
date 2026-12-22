/// <reference types="node" />
import { readFileSync } from "node:fs";
import { fitSeoDescription } from "../technicalSeo.mjs";
import { resolve } from "node:path";
import { describe, expect, it } from "vitest";
import { NIMT_GUIDES } from "@/data/nimtGuides";

const read = (p: string) => readFileSync(resolve(process.cwd(), p), "utf8");
const head = JSON.parse(read("scripts/ai-head-data.json")) as Record<string, Record<string, unknown>>;
const words = (s: string) => s.split(/\s+/).filter(Boolean).length;
const OFFICIAL = /^https:\/\/www\.(nhs\.uk|england\.nhs\.uk|nice\.org\.uk|gov\.uk|mygov\.scot|nidirect\.gov\.uk)\//;
const HELPLINE_ORGS = /^https:\/\/(www\.)?(arthritis-uk\.org|nras\.org\.uk|carersuk\.org|ageuk\.org\.uk|citizensadvice\.org\.uk)\//;

describe("AI-search plan guides (29 Nov 2026)", () => {
  it("static head matches the visible answer and FAQ, with the recorded review", () => {
    const records = JSON.parse(read("src/data/reviewRecords.json")) as { pages: Record<string, string> };
    for (const page of NIMT_GUIDES) {
      const h = head[page.path];
      expect(h?.answer, page.path).toBe(page.answer);
      expect(h?.description).toBe(fitSeoDescription(page.description));
      expect(h?.faqs).toEqual(page.faqs.map((f) => ({ q: f.question, a: f.answer })));
      expect(records.pages[page.path], page.path).toBe("2026-11-29");
      expect(h?.reviewedBy).toBe("Louis Maxwell");
      expect(h?.lastReviewed).toBe("2026-11-29");
    }
  });

  it("opens with a short direct answer and cites only official sources", () => {
    for (const page of NIMT_GUIDES) {
      expect(words(page.answer), page.path).toBeGreaterThanOrEqual(30);
      expect(words(page.answer), page.path).toBeLessThanOrEqual(60);
      expect(page.sources.length).toBeGreaterThanOrEqual(2);
      // The helplines comparison lists services, not health facts, so it cites each organisation's own contact page.
      const allowed = page.path === "/guides/uk-arthritis-helplines-and-support" ? HELPLINE_ORGS : OFFICIAL;
      for (const s of page.sources) expect(s.url).toMatch(allowed);
    }
  });

  it("has no placeholders and follows naming rules", () => {
    const all = JSON.stringify(NIMT_GUIDES);
    expect(all).not.toMatch(/Living With Arthritis UK|\[(HOURS|verify|Confirm|CONFIRM)\]|pending clinical review|\bAI\b/);
    for (const page of NIMT_GUIDES) expect(page.title).not.toMatch(/Arthritis UK$/);
  });

  it("is indexable: routed, prerendered, in the sitemap and llms.txt", () => {
    const app = read("src/App.tsx");
    const prerender = read("scripts/prerender-routes.mjs");
    const sitemap = read("public/sitemap.xml");
    const llms = read("public/llms-full.txt");
    for (const page of NIMT_GUIDES) {
      expect(app).toContain(`path="${page.path}"`);
      expect(prerender).toContain(`"${page.path}"`);
      expect(sitemap).toContain(`<loc>https://livingwitharthritis.org.uk${page.path}</loc>`);
      expect(llms).toContain(`https://livingwitharthritis.org.uk${page.path}`);
    }
  });

  it("links the PIP assessment guide both ways with the PIP guide", () => {
    expect(read("src/pages/pillar/BenefitsPIPGuide.tsx")).toContain('to="/guides/pip-assessment-arthritis"');
    expect(read("src/pages/guides/PipAssessmentArthritis.tsx")).toContain('to="/guides/benefits-pip"');
  });

  it("links the helplines comparison and carers hub from their parent pages", () => {
    expect(read("src/pages/support/Helpline.tsx")).toContain('to="/guides/uk-arthritis-helplines-and-support"');
    expect(read("src/pages/guides/UkArthritisHelplines.tsx")).toContain('to="/helpline"');
    expect(read("src/pages/support/CaringForSomeoneWithArthritis.tsx")).toContain('to="/guides/carer-support-arthritis-uk"');
    expect(read("src/pages/guides/CarerSupportArthritis.tsx")).toContain('to="/guides/caring-for-someone-with-arthritis"');
    expect(read("src/pages/guides/FreeArthritisResourcesUK.tsx")).toContain('to="/guides/uk-arthritis-helplines-and-support"');
  });
});
