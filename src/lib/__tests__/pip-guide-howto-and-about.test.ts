import { describe, it, expect } from "vitest";
import headData from "../../../scripts/ai-head-data.json";
import { buildPipGuideHead } from "@/data/benefitsGuides/pipGuideHead";
import {
  PIP_GUIDE_ANSWER,
  PIP_GUIDE_HTML,
  PIP_HOWTO_STEPS,
  PIP_ACTIVITY_ROWS,
} from "@/data/benefitsGuides/pipGuideContent";
import { PAGE_AEO } from "@/data/page-aeo";
import { headDataFor } from "../../../scripts/inject-canonicals.mjs";

const words = (s: string) => s.trim().split(/\s+/).length;
const data = headData as Record<string, Record<string, unknown>>;

describe("/guides/benefits-pip claim answer", () => {
  it("has a 40-52 word answer with the claim facts verified against GOV.UK", () => {
    expect(words(PIP_GUIDE_ANSWER)).toBeGreaterThanOrEqual(40);
    expect(words(PIP_GUIDE_ANSWER)).toBeLessThanOrEqual(52);
    for (const fact of ["Personal Independence Payment (PIP)", "How your disability affects you", "supporting documents", "daily living or mobility"]) {
      expect(PIP_GUIDE_ANSWER).toContain(fact);
    }
    expect(PAGE_AEO["/guides/benefits-pip"].answer).toBe(PIP_GUIDE_ANSWER);
  });

  it("renders every HowTo step visibly with an anchor, and the 12 activities", () => {
    expect(PIP_HOWTO_STEPS.length).toBeGreaterThanOrEqual(6);
    for (const s of PIP_HOWTO_STEPS) expect(PIP_GUIDE_HTML).toContain(`<li id="${s.id}">`);
    expect(PIP_ACTIVITY_ROWS).toHaveLength(12);
    expect(PIP_ACTIVITY_ROWS.filter((r) => r.part === "Mobility")).toHaveLength(2);
    expect(PIP_GUIDE_HTML).toContain("Official sources:");
    expect(PIP_GUIDE_HTML).not.toMatch(/checked on.*11 November 2026/i);
  });

  it("crawler head data is in sync with the page (run bun scripts/sync-pip-guide-head.ts)", () => {
    const expected = buildPipGuideHead();
    const actual = headDataFor("/guides/benefits-pip");
    for (const [k, v] of Object.entries(expected)) {
      if (k === "bodyHtml") expect(String(actual[k])).toContain(v);
      else expect(actual[k], k).toEqual(v);
    }
    expect((expected.faqs as unknown[]).length).toBeGreaterThanOrEqual(4);
  });
});

describe("/about free-offer answer", () => {
  it("states charity number, founder and what is free, in step with crawler data", () => {
    const aeo = PAGE_AEO["/about"];
    expect(words(aeo.answer)).toBeGreaterThanOrEqual(40);
    expect(words(aeo.answer)).toBeLessThanOrEqual(52);
    expect(aeo.answer).toContain("1218461");
    expect(aeo.answer).toContain("David Williams");
    expect(aeo.answer).not.toMatch(/Living With Arthritis\s*\(?UK/);
    expect((headDataFor("/about") as Record<string, unknown>).answer).toBe(aeo.answer);
    expect(data["/about"].faqs).toEqual((aeo.faqs ?? []).map((f) => ({ q: f.q, a: f.a })));
    const org = data["/about"].organization as Record<string, unknown>;
    expect((org.founder as { name: string }).name).toBe("David Williams");
    expect(org.employee).toMatchObject({
      jobTitle: ["Operations Director", "Band 8 Advanced Physiotherapy Practitioner"],
    });
  });
});
