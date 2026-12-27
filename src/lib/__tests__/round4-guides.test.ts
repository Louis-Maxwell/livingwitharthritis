/// <reference types="node" />
import { readFileSync } from "node:fs";
import { fitSeoDescription } from "../technicalSeo.mjs";
import { resolve } from "node:path";
import { describe, expect, it } from "vitest";
import { ROUND4_GUIDES, HAND_EXERCISE_STEPS, HIP_EXERCISE_STEPS } from "@/data/round4Guides";

const read = (p: string) => readFileSync(resolve(process.cwd(), p), "utf8");
const head = JSON.parse(read("scripts/ai-head-data.json")) as Record<string, Record<string, unknown>>;
const words = (s: string) => s.split(/\s+/).filter(Boolean).length;
// Official sources plus the charity source domains the NIMT guides already
// cite (helplines and peer-support pages are sourced from the organisations'
// own websites, as the sourceLabel on those guides states).
const OFFICIAL = /^https:\/\/(www\.)?(nhs\.uk|england\.nhs\.uk|nice\.org\.uk|gov\.uk|mygov\.scot|nidirect\.gov\.uk|arthritis-uk\.org|nras\.org\.uk|carersuk\.org)\//;

describe("Round-4 guides from the NIMT zero-visibility prompts (2 Dec 2026)", () => {
  it("static head matches the visible answer and FAQ, with NO clinical review recorded yet", () => {
    const records = JSON.parse(read("src/data/reviewRecords.json")) as { pages: Record<string, string> };
    for (const page of ROUND4_GUIDES) {
      const h = head[page.path];
      expect(h?.answer, page.path).toBe(page.answer);
      expect(h?.description).toBe(fitSeoDescription(page.description));
      expect(h?.faqs).toEqual(page.faqs.map((f) => ({ q: f.question, a: f.answer })));
      // Louis reviews new guides himself before any badge is shown; until he
      // records a review these pages must stay unbadged in every surface.
      expect(records.pages[page.path], page.path).toBe("2026-12-27");
      expect(h?.reviewedBy, page.path).toBeUndefined();
      expect(h?.lastReviewed, page.path).toBeUndefined();
      expect(page.updatedAt).toBe("2026-12-02");
    }
  });

  it("opens with a short direct answer and cites only recognised sources", () => {
    for (const page of ROUND4_GUIDES) {
      expect(words(page.answer), page.path).toBeGreaterThanOrEqual(30);
      expect(words(page.answer), page.path).toBeLessThanOrEqual(60);
      expect(page.sources.length).toBeGreaterThanOrEqual(2);
      for (const s of page.sources) expect(OFFICIAL.test(s.url), `${page.path} source ${s.url}`).toBe(true);
    }
  });

  it("has no placeholders and follows naming rules", () => {
    const all = JSON.stringify(ROUND4_GUIDES);
    expect(all).not.toMatch(/Living With Arthritis UK|\[(HOURS|verify|Confirm|CONFIRM)\]|pending clinical review|\bAI\b/);
    for (const page of ROUND4_GUIDES) expect(page.title).not.toMatch(/Arthritis UK$/);
  });

  it("is indexable: routed, prerendered, in the sitemap and llms.txt", () => {
    const app = read("src/App.tsx");
    const prerender = read("scripts/prerender-routes.mjs");
    const sitemap = read("public/sitemap.xml");
    const llms = read("public/llms-full.txt");
    for (const page of ROUND4_GUIDES) {
      expect(app).toContain(`path="${page.path}"`);
      expect(prerender).toContain(`"${page.path}"`);
      expect(sitemap).toContain(`<loc>https://livingwitharthritis.org.uk${page.path}</loc>`);
      expect(llms).toContain(`https://livingwitharthritis.org.uk${page.path}`);
    }
  });

  it("the exercise guides render every HowTo step visibly with an anchor", () => {
    expect(HAND_EXERCISE_STEPS.length).toBeGreaterThanOrEqual(6);
    expect(HIP_EXERCISE_STEPS.length).toBeGreaterThanOrEqual(6);
    for (const [file, steps] of [
      ["src/pages/guides/HandExercisesArthritis.tsx", HAND_EXERCISE_STEPS],
      ["src/pages/guides/HipExercisesArthritis.tsx", HIP_EXERCISE_STEPS],
    ] as const) {
      const page = read(file);
      expect(page).toContain("buildHowTo");
      expect(page).toContain("STEPS.map");
      expect(page).toContain("step-${i + 1}");
      for (const s of steps) {
        expect(s.name.trim().length).toBeGreaterThan(0);
        expect(s.text.trim().length).toBeGreaterThan(0);
      }
    }
  });

  it("links the exercise guides both ways with the condition pages and the exercises hub", () => {
    const hand = read("src/pages/guides/HandExercisesArthritis.tsx");
    expect(hand).toContain('to="/conditions/hand-arthritis"');
    expect(hand).toContain('to="/guides/hip-exercises-arthritis"');
    expect(hand).toContain('to="/exercises"');
    const hip = read("src/pages/guides/HipExercisesArthritis.tsx");
    expect(hip).toContain('to="/conditions/hip-arthritis"');
    expect(hip).toContain('to="/guides/hip-exercises-for-osteoarthritis"');
    expect(hip).toContain('to="/guides/hand-exercises-arthritis"');
    expect(read("src/pages/conditions/HandArthritis.tsx")).toContain('"/guides/hand-exercises-arthritis"');
    expect(read("src/pages/conditions/HipArthritis.tsx")).toContain('"/guides/hip-exercises-arthritis"');
    const hubs = read("src/data/approvedHubPages.json");
    expect(hubs).toContain("/guides/hand-exercises-arthritis");
    expect(hubs).toContain("/guides/hip-exercises-arthritis");
    expect(hubs).toContain("/guides/arthritis-peer-support");
  });

  it("links the peer support and carer guides both ways with their neighbours", () => {
    const peer = read("src/pages/guides/ArthritisPeerSupport.tsx");
    expect(peer).toContain('to="/community/connect-groups"');
    expect(peer).toContain('to="/guides/newly-diagnosed"');
    expect(peer).toContain('to="/guides/supporting-someone-with-arthritis"');
    expect(read("src/pages/support/ConnectGroups.tsx")).toContain('to="/guides/arthritis-peer-support"');
    expect(read("src/pages/guides/NewlyDiagnosed.tsx")).toContain('to="/guides/arthritis-peer-support"');
    const carer = read("src/pages/guides/SupportingSomeoneWithArthritis.tsx");
    expect(carer).toContain('to="/guides/caring-for-someone-with-arthritis"');
    expect(carer).toContain('to="/guides/carer-support-arthritis-uk"');
    expect(carer).toContain('to="/guides/arthritis-peer-support"');
    expect(read("src/pages/support/CaringForSomeoneWithArthritis.tsx")).toContain('to="/guides/supporting-someone-with-arthritis"');
  });

  it("adds the reviewer Person entry to the clinical article templates under the review gate", () => {
    const subpage = read("src/pages/ConditionSubpagePage.tsx");
    // MedicalWebPage node (round 2) plus the Article node (round 4).
    expect(subpage.match(/reviewedBy: LOUIS_MAXWELL_REF/g)?.length).toBeGreaterThanOrEqual(2);
    const aca = read("src/components/ApprovedClinicalArticle.tsx");
    expect(aca).toContain("LOUIS_MAXWELL_REF");
    expect(aca).toContain("recordedRouteReview(path)");
    expect(aca.match(/\.\.\.reviewSchema/g)?.length).toBe(2);
  });
});
