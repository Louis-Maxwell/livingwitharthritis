import { execFileSync } from "node:child_process";
import { readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";
import { conditionBySlug, exerciseConditionIntro, jointSlugs } from "@/data/exerciseConditionRecommendations";
import { PAGE_AEO } from "@/data/page-aeo";
import { headDataFor } from "../../../scripts/inject-canonicals.mjs";

const route = "/guides/fall-prevention-older-adults";
const before = [
  "Strength and balance training (tai chi, Otago programme) cuts falls by around 30%.",
  "One in three adults over 65 falls each year — more for those with arthritis.",
  "Tai chi reduces falls by around 20% and is suitable for most older adults — see our tai chi for balance guide.",
  "Strengthening the quadriceps and glutes reduces knee pain more reliably than any non-surgical treatment. Combine with low-impact aerobic work for best results."
];
const approved = [
  "Strength and balance exercises can help older adults reduce their risk of falling. The benefits vary by the type of programme.",
  "NICE says around one in three people aged 65 and over falls at least once a year.",
  "Tai chi can help some older adults reduce their risk of falls. See our tai chi for balance guide.",
  "Tailored therapeutic exercise is a core treatment for knee osteoarthritis. It can include strengthening the muscles around the affected joint and general aerobic exercise suited to the person."
];
const read = (path: string) => readFileSync(path, "utf8");
const linkText = "tai chi for balance";
const taiChiMarkup = [
  '<Link to="/exercises/tai-chi-for-balance" className="text-primary underline">tai chi for balance</Link>',
  '<a href="/exercises/tai-chi-for-balance">tai chi for balance</a>',
];
const withPlainTaiChiLink = (body: string) => taiChiMarkup.reduce((text, link) => text.replace(link, linkText), body);

describe("Approved falls and knee exercise wording", () => {
  it("uses the approved falls wording in visible, static and discovery surfaces", () => {
    const visible = PAGE_AEO[route];
    const source = read("src/pages/guides/FallPreventionOlderAdults.tsx");
    const staticPage = headDataFor(route);
    const snapshot = JSON.parse(read("scripts/data/rendered-bodies.overrides.json"))[route];
    const digest = execFileSync(process.execPath, ["--input-type=module", "-e", `
      import { buildHeadDataSections, currentFeedEntries } from "./scripts/generate-llms-full.mjs";
      const route = process.argv[1];
      console.log(buildHeadDataSections(currentFeedEntries([route]), new Set([route])).join("\\n"));
    `, route], { encoding: "utf8" });
    expect(digest).toContain(approved[0]);
    expect(digest).not.toContain(before[0]);
    expect(visible.takeaways).toContain(approved[0]);
    for (const answer of [visible.answer, staticPage.answer]) {
      expect(answer).toContain(approved[0]);
      expect(answer).not.toContain(before[0]);
    }
    if (typeof staticPage.bodyHtml !== "string" || typeof snapshot !== "string") throw new Error("Missing falls route fallback body");
    for (const body of [source, staticPage.bodyHtml, snapshot].map(withPlainTaiChiLink)) {
      expect(body).toContain(approved[1]);
      expect(body).toContain(approved[2]);
      expect(body).not.toContain(before[1]);
      expect(body).not.toContain(before[2]);
      expect(body).toContain("Call 999 for a serious injury or emergency.");
    }
    expect(source).toContain('to="/exercises/tai-chi-for-balance"');
  });

  it("uses the approved knee exercise wording in the existing recommendation", () => {
    const knee = conditionBySlug.get("knee-arthritis")!;
    expect(exerciseConditionIntro("knee", knee)).toBe(approved[3]);
    expect(exerciseConditionIntro("knee", knee)).not.toContain(before[3]);
    for (const joint of jointSlugs.filter((j) => j !== "knee")) {
      expect(exerciseConditionIntro(joint, knee)).toBe(knee.whyMovementHelps);
    }
    expect(knee.modifications).toBe("Use a stationary bike with low resistance to start. Avoid deep knee flexion (squats below 90°) until quad strength improves.");
  });
});
