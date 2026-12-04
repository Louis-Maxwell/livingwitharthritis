/// <reference types="node" />
import { readFileSync } from "node:fs";
import { resolve } from "node:path";
import { describe, expect, it } from "vitest";

// Crawlers and answer engines read the static captures and curated head
// answers, so they must not keep claims the live pages have dropped.
const FILES = [
  "scripts/data/rendered-bodies.json",
  "scripts/route-head-curated.json",
  "src/pages/EditorialStandards.tsx",
  "src/pages/ExpertArticles.tsx",
  "src/pages/about/AICitations.tsx",
  "src/pages/about/AITransparency.tsx",
  "src/pages/about/EditorialClaimsPolicy.tsx",
  "src/pages/guides/FreeArthritisResourcesUK.tsx",
  "src/pages/ImpactStories.tsx",
];

const BANNED: RegExp[] = [
  // Blanket review claims: review status is per page, from a recorded review.
  /all published guides (?:are|have been) (?:clinically )?reviewed/i,
  /these articles have been clinically reviewed/i,
  /HCPC-registered clinicians/i,
  // Service claims the live pages no longer make.
  /world-class services/i,
  /multidisciplinary team/i,
  /appointments available this week/i,
  /no waiting lists/i,
  // Unsourced statistics.
  /2M UK employees/i,
  /70% of consumers/i,
  // Brand is never suffixed with UK.
  /Living With Arthritis UK/,
];

describe("static and curated copy stays honest", () => {
  for (const file of FILES) {
    it(`${file} has no unsupported claims`, () => {
      const text = readFileSync(resolve(process.cwd(), file), "utf8");
      for (const re of BANNED) expect(text, `${file} matches ${re}`).not.toMatch(re);
    });
  }

  it("no curated title repeats the brand", () => {
    const curated = JSON.parse(readFileSync(resolve(process.cwd(), "scripts/route-head-curated.json"), "utf8")) as Record<string, { title?: string }>;
    for (const [route, entry] of Object.entries(curated)) {
      const count = (entry.title ?? "").toLowerCase().split("living with arthritis").length - 1;
      if (route === "/living-with-arthritis") continue; // topic phrase, not the brand
      expect(count, `${route}: ${entry.title}`).toBeLessThanOrEqual(1);
    }
  });
});
