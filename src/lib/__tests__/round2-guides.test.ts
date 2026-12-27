/// <reference types="node" />
import { readFileSync } from "node:fs";
import { fitSeoDescription } from "../technicalSeo.mjs";
import { resolve } from "node:path";
import { describe, expect, it } from "vitest";
import { ROUND2_GUIDES } from "@/data/round2Guides";

const read = (p: string) => readFileSync(resolve(process.cwd(), p), "utf8");
const head = JSON.parse(read("scripts/ai-head-data.json")) as Record<string, Record<string, unknown>>;
const words = (s: string) => s.split(/\s+/).filter(Boolean).length;
const OFFICIAL = /^https:\/\/www\.(nhs\.uk|england\.nhs\.uk|nice\.org\.uk|gov\.uk|mygov\.scot|nidirect\.gov\.uk)\//;
const COMPARED_ORGS = /^https:\/\/(www\.)?(citizensadvice\.org\.uk|arthritis-uk\.org|turn2us\.org\.uk|disabilityrightsuk\.org)\//;

describe("Round-2 guides from Searchable and NIMT gaps (1 Dec 2026)", () => {
  it("static head matches the visible answer and FAQ, and claims only a recorded review", () => {
    const records = JSON.parse(read("src/data/reviewRecords.json")) as { pages: Record<string, string> };
    for (const page of ROUND2_GUIDES) {
      const h = head[page.path];
      expect(h?.answer, page.path).toBe(page.answer);
      expect(h?.description).toBe(fitSeoDescription(page.description));
      expect(h?.faqs).toEqual(page.faqs.map((f) => ({ q: f.question, a: f.answer })));
      // No clinical-review record for these guides: Louis has not reviewed
      // them yet, so neither the records nor the static head may claim one.
      expect(page.updatedAt).toBe("2026-12-01");
      if (records.pages[page.path]) {
        expect(records.pages[page.path], page.path).toBe("2026-12-27");
      } else {
        expect(h?.reviewedBy).toBeUndefined();
        expect(h?.reviewerCredentials).toBeUndefined();
        expect(h?.lastReviewed).toBeUndefined();
      }
    }
  });

  it("opens with a short direct answer and cites only expected sources", () => {
    for (const page of ROUND2_GUIDES) {
      expect(words(page.answer), page.path).toBeGreaterThanOrEqual(30);
      expect(words(page.answer), page.path).toBeLessThanOrEqual(60);
      expect(page.sources.length).toBeGreaterThanOrEqual(2);
      // The PIP comparison lists guidance services, so it also cites each
      // compared organisation's own site; the self-management guide cites
      // official sources only.
      for (const s of page.sources) {
        const ok = OFFICIAL.test(s.url) || (page.path === "/guides/pip-resources-compared" && COMPARED_ORGS.test(s.url));
        expect(ok, `${page.path} source ${s.url}`).toBe(true);
      }
    }
  });

  it("has no placeholders and follows naming rules", () => {
    const all = JSON.stringify(ROUND2_GUIDES);
    expect(all).not.toMatch(/Living With Arthritis UK|\[(HOURS|verify|Confirm|CONFIRM)\]|pending clinical review|\bAI\b/);
    for (const page of ROUND2_GUIDES) expect(page.title).not.toMatch(/Arthritis UK$/);
  });

  it("is indexable: routed, prerendered, in the sitemap and llms.txt", () => {
    const app = read("src/App.tsx");
    const prerender = read("scripts/prerender-routes.mjs");
    const sitemap = read("public/sitemap.xml");
    const llms = read("public/llms-full.txt");
    for (const page of ROUND2_GUIDES) {
      expect(app).toContain(`path="${page.path}"`);
      expect(prerender).toContain(`"${page.path}"`);
      expect(sitemap).toContain(`<loc>https://livingwitharthritis.org.uk${page.path}</loc>`);
      expect(llms).toContain(`https://livingwitharthritis.org.uk${page.path}`);
    }
  });

  it("links the PIP comparison guide both ways with the PIP pillar and assessment guides", () => {
    expect(read("src/pages/pillar/BenefitsPIPGuide.tsx")).toContain('to="/guides/pip-resources-compared"');
    expect(read("src/pages/guides/PipAssessmentArthritis.tsx")).toContain('to="/guides/pip-resources-compared"');
    const page = read("src/pages/guides/PipResourcesCompared.tsx");
    expect(page).toContain('to="/guides/benefits-pip"');
    expect(page).toContain('to="/guides/pip-assessment-arthritis"');
    expect(page).toContain('to="/resources/pip-evidence-diary"');
  });

  it("links the self-management guide both ways with the daily living hub", () => {
    const page = read("src/pages/guides/SelfManagementArthritis.tsx");
    expect(page).toContain('to="/living-with-arthritis"');
    const hubs = JSON.parse(read("src/data/approvedHubPages.json")) as Record<string, { sections: { links?: { href: string }[] }[] }>;
    const hrefs = hubs["/living-with-arthritis"].sections.flatMap((s) => (s.links ?? []).map((l) => l.href));
    expect(hrefs).toContain("/guides/self-management-arthritis");
  });
});
