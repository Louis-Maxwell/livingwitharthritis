import { readFileSync } from "node:fs";
import { resolve } from "node:path";
import { describe, expect, it } from "vitest";

/** Withdraw these three FAQ sets pending clinical review.
 * Preserve the pages, other structured data and unrelated citation checks.
 */
const read = (path: string) => readFileSync(resolve(process.cwd(), path), "utf8");

describe("FAQ visibility pending clinical review", () => {
  const cases: [string, string][] = [
    ["src/pages/pillar/PainkillersNsaidsGuide.tsx", "NSAID_FAQS"],
    ["src/pages/pillar/SteroidsGuide.tsx", "STEROID_FAQS"],
    ["src/pages/guides/CanExerciseMakeOsteoarthritisWorse.tsx", "FAQS"],
  ];

  it.each(cases)("%s suppresses the visible and FAQPage versions of %s", (file, arrayName) => {
    const source = read(file);
    expect(source).not.toContain(arrayName);
    expect(source).not.toMatch(/\bfaqs=/);
    expect(source).toContain("<PageSchema");
    expect(source).toContain("medical={{");
    expect(source).not.toContain("ArticleFaqSection");
  });
});

describe("defined citation sets are rendered", () => {
  const cases: [string, string][] = [
    ["src/pages/conditions/ShoulderArthritis.tsx", "CITATIONS_SHOULDER"],
    ["src/pages/WaitingListHelp.tsx", "CITATIONS_WAITING_LIST"],
  ];

  it.each(cases)("%s renders %s", (file, setName) => {
    expect(read(file)).toContain(`<ArticleCitations citations={${setName}} />`);
  });
});
