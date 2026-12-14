import { readFileSync } from "node:fs";
import { resolve } from "node:path";
import { describe, expect, it } from "vitest";

/**
 * AEO guardrails (Dec 2026): FAQPage schema must have matching visible
 * copy, and citation sets defined in ukCitations.ts must be rendered.
 * These pages previously emitted FAQ schema from arrays that were never
 * shown to readers, or defined citations that no page rendered.
 */
const read = (path: string) => readFileSync(resolve(process.cwd(), path), "utf8");

describe("visible FAQ copy matches FAQPage schema arrays", () => {
  const cases: [string, string][] = [
    ["src/pages/pillar/PainkillersNsaidsGuide.tsx", "NSAID_FAQS"],
    ["src/pages/pillar/SteroidsGuide.tsx", "STEROID_FAQS"],
    ["src/pages/guides/CanExerciseMakeOsteoarthritisWorse.tsx", "FAQS"],
  ];

  it.each(cases)("%s renders %s visibly as well as in schema", (file, arrayName) => {
    const source = read(file);
    expect(source).toContain(`faqs={${arrayName}}`);
    expect(source).toContain(`<ArticleFaqSection faqs={${arrayName}} />`);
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
