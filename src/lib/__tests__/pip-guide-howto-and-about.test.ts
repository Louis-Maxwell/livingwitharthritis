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
import { PIP_START_HTML } from "@/data/benefitsGuides/pipStartContent";
import { headDataFor } from "../../../scripts/inject-canonicals.mjs";

const words = (s: string) => s.trim().split(/\s+/).length;
const data = headData as Record<string, Record<string, unknown>>;

describe("/guides/benefits-pip claim answer", () => {
  it("shows the reviewed quick answer, including the regional routes", () => {
    expect(words(PIP_GUIDE_ANSWER)).toBe(75);
    for (const fact of ["Personal Independence Payment (PIP)", "safely, well enough, repeatedly", "Adult Disability Payment", "Northern Ireland has its own PIP service"]) {
      expect(PIP_GUIDE_ANSWER).toContain(fact);
    }
    expect(PAGE_AEO["/guides/benefits-pip"].answer).toBe(PIP_GUIDE_ANSWER);
  });

  it("renders every HowTo step visibly with an anchor, and the 12 activities", () => {
    expect(PIP_HOWTO_STEPS.length).toBe(5);
    for (const s of PIP_HOWTO_STEPS) expect(PIP_GUIDE_HTML).toContain(`<li id="${s.id}">`);
    expect(PIP_ACTIVITY_ROWS).toHaveLength(12);
    expect(PIP_ACTIVITY_ROWS.filter((r) => r.part === "Mobility")).toHaveLength(2);
    expect(PIP_GUIDE_HTML).toContain("https://www.gov.uk/pip/how-to-claim");
    expect(PIP_GUIDE_HTML).not.toMatch(/checked on.*11 November 2026/i);
  });

  it("retains the published PIP entry points and links to the reviewed start page", () => {
    const head = headDataFor("/guides/benefits-pip");
    for (const id of ["eligibility", "points", "claim", "assessment", "challenge", "form", "decision", "free-help", "what-pip-unlocks", "benefits-pip-faq", "benefits-pip-faq-what-is-the-pip2-form", "step-8"]) {
      expect(head.bodyHtml).toContain(`id="${id}"`);
    }
    expect(head.bodyHtml).toContain("pip-guide-shoehorn.webp");
    expect(head.bodyHtml).toContain("/guides/pip-start");
    expect(PIP_START_HTML).toContain("pip-start-notebook.webp");
    expect(PIP_START_HTML).toContain("/guides/benefits-pip#claim");
    expect(PIP_START_HTML).toContain("/resources/pip-evidence-diary");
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
    expect((org.employee as { jobTitle: string }).jobTitle).toBe("Operations Director");
  });
});
