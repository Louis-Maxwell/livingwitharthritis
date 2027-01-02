import { readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";
import { PAGE_AEO } from "@/data/page-aeo";

const read = (p: string) => readFileSync(p, "utf8");

describe("Nimt AI visibility discovery mapping (29 Dec 2026)", () => {
  it("llms.txt maps weak informational topics to their primary pages", () => {
    const llms = read("public/llms.txt");
    for (const url of [
      "https://livingwitharthritis.org.uk/helpline",
      "https://livingwitharthritis.org.uk/guides/uk-arthritis-helplines-and-support",
      "https://livingwitharthritis.org.uk/guides/newly-diagnosed",
      "https://livingwitharthritis.org.uk/guides/hand-exercises-arthritis",
      "https://livingwitharthritis.org.uk/guides/carer-support-arthritis-uk",
      "https://livingwitharthritis.org.uk/guides/pip-assessment-arthritis",
    ]) expect(llms).toContain(url);
    expect(llms).not.toContain("Living With Arthritis UK");
  });

  it("answer-engine.json carries the same topic mapping", () => {
    const data = JSON.parse(read("public/answer-engine.json"));
    const targets = data.organicKeywordFocus.map((x: { targetPage: string }) => x.targetPage);
    expect(targets).toContain("https://livingwitharthritis.org.uk/helpline");
    expect(targets).toContain("https://livingwitharthritis.org.uk/guides/hand-exercises-arthritis");
    expect(data.dateModified).toBe("2027-01-02");
  });

  it("newly diagnosed page answers the support question with helpline facts", () => {
    const faqs = PAGE_AEO["/guides/newly-diagnosed"].faqs ?? [];
    const support = faqs.find((f) => f.q.includes("What support is available"));
    expect(support?.a).toContain("07760 512 084");
    expect(support?.a).toContain("1218461");
  });
});
