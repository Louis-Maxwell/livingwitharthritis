/// <reference types="node" />
import { readFileSync } from "node:fs";
import { resolve } from "node:path";
import { describe, expect, it } from "vitest";

// Crawlers and answer engines read the static captures and curated head
// answers, so they must not keep claims the live pages have dropped.
// The snapshot/head-data layer is generated or captured once and then baked
// into static HTML by scripts/inject-canonicals.mjs, so stale facts there
// (helpline hours, library counts, font/analytics wording) silently
// outlive the React copy they were captured from. Guard every sibling
// file that feeds that layer, not just rendered-bodies.json.
const SNAPSHOT_FILES = [
  "scripts/data/rendered-bodies.json",
  "scripts/data/rendered-bodies.overrides.json",
  "scripts/data/priority-rendered-bodies.json",
  "scripts/data/transparency-rendered-bodies.json",
  "scripts/data/privacy-risk-head.json",
  "scripts/data/blog-help-grids.json",
  "scripts/ai-head-data.json",
  "scripts/blog-head-data.json",
  "scripts/condition-head-data.json",
  "scripts/library-head-data.json",
  "scripts/hub-guide-head-data.json",
  "scripts/child-health-head-data.json",
  "scripts/editorial-head-data.json",
  "scripts/clinical-head-overrides.json",
  "scripts/pip-head-overrides.json",
  "scripts/nice-safety-overrides.json",
  "scripts/transparency-head-overrides.json",
  "scripts/route-head-curated.json",
  "public/llms.txt",
  "public/llms-full.txt",
];

// Pages whose copy is entirely our own service/editorial claims.
const OWN_COPY_FILES = [
  "src/pages/EditorialStandards.tsx",
  "src/pages/ExpertArticles.tsx",
  "src/pages/about/AICitations.tsx",
  "src/pages/about/AITransparency.tsx",
  "src/pages/about/EditorialClaimsPolicy.tsx",
  "src/pages/guides/FreeArthritisResourcesUK.tsx",
  "src/pages/ImpactStories.tsx",
  "src/pages/ClinicalGovernance.tsx",
  "src/pages/Partners.tsx",
  "src/pages/Press.tsx",
  "src/pages/HealthcareProfessionals.tsx",
  "src/pages/GuidesHub.tsx",
  "src/pages/Glossary.tsx",
  "public/humans.txt",
];

// 9-to-5 in any of the spellings the stale snapshot used or could drift to.
const NINE_TO_FIVE = String.raw`\b9(?::00)?\s*(?:am)?\s*(?:[–—-]|\bto\b)\s*(?:5(?::00)?\s*(?:pm)?|17:00)\b`;
// Our helpline is Monday to Friday, 10am to 4pm (owner-corrected
// 12 December 2026). Other organisations' 9–5 helpline hours are
// legitimate content (e.g. the UK helplines guide), so the global
// patterns are scoped to our own helpline context: "our helpline",
// the charity name, or our phone number next to the hours.
const OWN_HELPLINE = String.raw`(?:our helpline|Living With Arthritis(?:'s)? helpline|07760\s?512\s?084)`;

const BANNED: RegExp[] = [
  // Blanket review claims: review status is per page, from a recorded review.
  /all published guides (?:are|have been) (?:clinically )?reviewed/i,
  /these articles have been clinically reviewed/i,
  /every (?:health )?guide (?:on this site )?is clinically reviewed/i,
  /every guide reviewed by/i,
  /clinically reviewed, no sign-up/i,
  /trust our clinically-reviewed content/i,
  /YMYL content clinically reviewed(?! only)/i,
  /HCPC-registered clinicians/i,
  // Service claims the live pages no longer make. "Multidisciplinary team"
  // is only banned as our own service claim here: NICE guidance that adults
  // with rheumatoid arthritis should have access to one is legitimate
  // clinical content and appears in the head-data snapshots.
  /world-class services/i,
  /(?:our|world-class[^<>]{0,40}) multidisciplinary team/i,
  /multidisciplinary team (?:at|from) Living With Arthritis/i,
  /appointments available this week/i,
  /no waiting lists/i,
  // Unsourced statistics.
  /2M UK employees/i,
  /70% of consumers/i,
  // Brand is never suffixed with UK.
  /Living With Arthritis UK/,
  // Own-helpline hours drift (correct: Monday to Friday, 10am to 4pm).
  new RegExp(`${OWN_HELPLINE}[^<>]{0,160}?${NINE_TO_FIVE}`, "i"),
  new RegExp(`${NINE_TO_FIVE}[^<>]{0,160}?${OWN_HELPLINE}`, "i"),
  // Hard-coded library-scale guide/article counts go stale in snapshots
  // (the live pages compute them). Small category counts ("Showing 16 of
  // 16 articles") are not library totals and stay allowed.
  /\b\d{3,}\+?\s+(?:guides|articles)\b/i,
  // Fonts are self-hosted (@font-face in src/index.css); no Google Fonts
  // loading claim may reappear in privacy/transparency copy.
  /(?<!\b(?:not|never|no)\s+)(?:load|loaded|loading|served|provided|via|from|use|using)[^<>\n]{0,40}Google Fonts/i,
  /Google Fonts[^<>\n]{0,40}(?:load|serv|provid)/i,
  /fonts\.googleapis\.com/i,
  // Analytics wording the privacy copy no longer uses.
  /aggregated and anonymous/i,
];

// On our own-copy pages any "multidisciplinary team" is our service claim.
const BANNED_OWN_COPY: RegExp[] = [/multidisciplinary team/i];

// Routes that describe only our own service: no 9–5 spelling at all in
// their snapshot/head entries, whatever words surround it. This catches a
// bare "Monday to Friday, 9am to 5pm" recapture of /helpline or /contact
// that the context-scoped patterns above would miss.
const OWN_SERVICE_ROUTES = ["/helpline", "/contact", "/about", "/privacy", "/services"];

// Known other-organisation 9–5 lines on those routes, stripped before the
// route check. Evidence: the /helpline snapshot's support table lists
// Citizens Advice Adviceline (England) 0800 144 8848, "usually Monday to
// Friday, 9am to 5pm" — their hours, not ours. Bounded to that line so a
// bare own-helpline 9–5 elsewhere on the page still fails.
const OTHER_ORG_HOURS_ALLOWLIST = [/Citizens Advice[\s\S]{0,300}?9am to 5pm/gi];

describe("static and curated copy stays honest", () => {
  for (const file of [...SNAPSHOT_FILES, ...OWN_COPY_FILES]) {
    it(`${file} has no unsupported claims`, () => {
      const text = readFileSync(resolve(process.cwd(), file), "utf8");
      for (const re of BANNED) expect(text, `${file} matches ${re}`).not.toMatch(re);
    });
  }

  for (const file of OWN_COPY_FILES) {
    it(`${file} makes no multidisciplinary-team service claim`, () => {
      const text = readFileSync(resolve(process.cwd(), file), "utf8");
      for (const re of BANNED_OWN_COPY) expect(text, `${file} matches ${re}`).not.toMatch(re);
    });
  }

  for (const file of SNAPSHOT_FILES.filter((f) => f.endsWith(".json"))) {
    it(`${file} own-service routes carry no 9-5 hours`, () => {
      const parsed: unknown = JSON.parse(readFileSync(resolve(process.cwd(), file), "utf8"));
      if (typeof parsed !== "object" || parsed === null) return; // e.g. blog-help-grids is one HTML string
      const data = parsed as Record<string, unknown>;
      const nineToFive = new RegExp(NINE_TO_FIVE, "i");
      for (const route of OWN_SERVICE_ROUTES) {
        if (!(route in data)) continue;
        let entry = JSON.stringify(data[route]);
        for (const allow of OTHER_ORG_HOURS_ALLOWLIST) entry = entry.replace(allow, "");
        expect(entry, `${file} ${route}`).not.toMatch(nineToFive);
      }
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

  // The scoping itself is part of the guard: legitimate other-organisation
  // hours and NICE team wording must keep passing, or the next editor will
  // delete the pattern instead of fixing the drift.
  it("patterns catch our drift but allow other organisations' facts", () => {
    const banned = (s: string) => BANNED.some((re) => re.test(s));
    expect(banned("Call our helpline, Monday to Friday, 9am–5pm.")).toBe(true);
    expect(banned("Living With Arthritis helpline: 9 to 5, weekdays.")).toBe(true);
    expect(banned("9:00–17:00 on 07760 512 084")).toBe(true);
    expect(banned("571 guides in one place")).toBe(true);
    expect(banned("606 Articles, evidence-based")).toBe(true);
    expect(banned("Fonts are loaded from Google Fonts.")).toBe(true);
    expect(banned("Analytics data is aggregated and anonymous.")).toBe(true);
    expect(banned("Our multidisciplinary team will see you.")).toBe(true);

    expect(banned("Arthritis UK helpline, Monday to Friday, 9am–5pm.")).toBe(false);
    expect(banned("NICE says adults should have access to a multidisciplinary team.")).toBe(false);
    expect(banned("Showing 16 of 16 articles")).toBe(false);
    expect(banned("Our helpline is open Monday to Friday, 10am to 4pm.")).toBe(false);
    expect(banned("We do not load Google Fonts; fonts are self-hosted.")).toBe(false);
  });
});
