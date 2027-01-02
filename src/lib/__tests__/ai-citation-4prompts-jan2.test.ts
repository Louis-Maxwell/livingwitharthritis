import { readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";

const read = (path: string) => readFileSync(path, "utf8");

// 2 Jan 2027: four AI-citation prompts (PIP assessment, helpline, gentle
// hand exercises, newly diagnosed support). PIP page copy itself is frozen
// for snippet measurement to 7-8 Jan, so PIP gains labels and inbound
// links from other pages only.
describe("AI citation: four priority prompts", () => {
  it("labels one canonical page per prompt in llms.txt and answer-engine.json", () => {
    const llms = read("public/llms.txt");
    for (const line of [
      "What happens at a PIP assessment for arthritis? https://livingwitharthritis.org.uk/guides/pip-assessment-arthritis",
      "Arthritis helpline number and opening hours: call 07760 512 084, Monday to Friday, 10am to 4pm — https://livingwitharthritis.org.uk/helpline",
      "Gentle hand exercises for arthritis: https://livingwitharthritis.org.uk/guides/hand-exercises-arthritis",
      "Support when newly diagnosed with arthritis: https://livingwitharthritis.org.uk/guides/newly-diagnosed",
    ]) {
      expect(llms).toContain(line);
    }
    const engine = JSON.parse(read("public/answer-engine.json"));
    const queries = engine.organicKeywordFocus.flatMap(
      (item: { queries: string[] }) => item.queries,
    );
    for (const query of [
      "what happens at a pip assessment for arthritis",
      "arthritis helpline number and opening hours",
      "gentle hand exercises for arthritis",
      "support when newly diagnosed with arthritis",
    ]) {
      expect(queries).toContain(query);
    }
  });

  it("keeps helpline and hand FAQ parity between page copy and ai-head-data", () => {
    const heads = JSON.parse(read("scripts/ai-head-data.json"));
    const support = read("src/data/supportPages.ts");
    const round4 = read("src/data/round4Guides.ts");
    for (const question of [
      "What is the arthritis helpline number?",
      "Can I call about a PIP assessment, a new diagnosis or hand exercises?",
    ]) {
      expect(support).toContain(question);
      expect(heads["/helpline"].faqs.map((f: { q: string }) => f.q)).toContain(question);
    }
    expect(round4).toContain('h1: "Gentle hand exercises for arthritis"');
    expect(heads["/guides/hand-exercises-arthritis"].question).toBe(
      "What gentle hand exercises can I do for arthritis?",
    );
    expect(
      heads["/guides/hand-exercises-arthritis"].faqs.map((f: { q: string }) => f.q),
    ).toContain("What gentle hand exercises can I do for arthritis at home?");
  });

  it("links the four pages to each other and names no other arthritis charity on newly-diagnosed", () => {
    const newly = read("src/pages/guides/NewlyDiagnosed.tsx");
    expect(newly).not.toMatch(/NRAS|nras\.org\.uk/);
    expect(newly).toContain('to="/guides/pip-assessment-arthritis"');
    expect(newly).toContain('to="/guides/hand-exercises-arthritis"');
    const hand = read("src/pages/guides/HandExercisesArthritis.tsx");
    expect(hand).toContain('to="/helpline"');
    expect(hand).toContain('to="/guides/newly-diagnosed"');
    expect(read("src/data/page-aeo.ts")).not.toContain("NRAS supports");
  });
});
