import { describe, expect, it } from "vitest";
import { readFileSync } from "node:fs";

// The 14 guides rewritten from the author's PDFs on 31 December 2026 arrived
// with sentences split across list items and stray paragraphs, so a reader saw
// fragments like "reach behind." or "difficult." standing alone under safety
// advice. The pure splits were rejoined on 31 December: the same words in the
// same order, moved back into the bullet or paragraph they belong to.
//
// A few passages cannot be repaired by moving text: words are missing or out of
// order. Those are listed below as awaiting the author's wording approval, so a
// change to any of them shows up here instead of slipping through.
const SLUGS = [
  "remote-gp-apps-arthritis-frailty-uk",
  "community-strength-classes-frail-oa-uk",
  "soft-foods-jaw-arthritis-frailty-uk",
  "podiatry-footcare-arthritis-frailty-uk",
  "short-breaks-accessible-arthritis-frailty-uk",
  "orthotics-insoles-arthritis-frailty-uk",
  "shoulder-osteoarthritis-frailty-washing-dressing-uk",
  "longevity-habits-arthritis-patients",
  "tai-chi-balance-arthritis-frailty-uk",
  "pmr-frailty-morning-stiffness-uk",
  "prehabilitation-frail-arthritis-before-surgery-uk",
  "knee-oa-frailty-stairs-banisters-uk",
  "hospital-stay-arthritis-frailty-what-to-pack-uk",
  "speech-swallowing-meals-arthritis-frailty-uk",
];

/** Paragraphs still awaiting the author's wording, per slug. */
const AWAITING_APPROVAL = {
  "remote-gp-apps-arthritis-frailty-uk": ["else-family-carer-access/give-someone-access-health-services/"],
  "shoulder-osteoarthritis-frailty-washing-dressing-uk": [
    "helpful aids, bathroom safety and support.",
    "personal care.",
    "professional support is needed.",
    "sitting for tasks, using a long-handled sponge, keeping toiletries close, choosing loose front-fastening clothes and using dressing aids. An occupational therapist can advise on suitable equipment and home adaptations.",
  ],
  "tai-chi-balance-arthritis-frailty-uk": [
    "associated with some higher-impact activities.",
    "more aware of their body position.",
  ],
};

const load = (slug) => JSON.parse(readFileSync(`src/content/blog/posts/${slug}.json`, "utf8"));
const paragraphs = (html) =>
  [...html.matchAll(/<p[^>]*>([\s\S]*?)<\/p>/gi)]
    .map((m) => m[1].replace(/<[^>]+>/g, " ").replace(/\s+/g, " ").trim())
    .filter(Boolean);

describe("rejoined sentences in the rewritten frailty guides", () => {
  for (const slug of SLUGS) {
    const allowed = new Set(AWAITING_APPROVAL[slug] ?? []);

    it(`${slug} has no paragraph that starts mid-sentence`, () => {
      const startsLower = paragraphs(load(slug).content)
        .filter((text) => /^[a-z]/.test(text))
        .filter((text) => !allowed.has(text));
      expect(startsLower).toEqual([]);
    });

    it(`${slug} has no bare fragment paragraph`, () => {
      const fragments = paragraphs(load(slug).content)
        .filter((text) => text.split(" ").length <= 3 && !text.endsWith(":"))
        .filter((text) => !allowed.has(text));
      expect(fragments).toEqual([]);
    });
  }

  it("keeps the awaiting-approval list limited to the three known passages", () => {
    expect(Object.keys(AWAITING_APPROVAL).sort()).toEqual([
      "remote-gp-apps-arthritis-frailty-uk",
      "shoulder-osteoarthritis-frailty-washing-dressing-uk",
      "tai-chi-balance-arthritis-frailty-uk",
    ]);
  });
});
