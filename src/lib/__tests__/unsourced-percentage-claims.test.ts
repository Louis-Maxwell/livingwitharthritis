/// <reference types="node" />
import { createHash } from "node:crypto";
import { readdirSync, readFileSync } from "node:fs";
import { resolve } from "node:path";
import { describe, expect, it } from "vitest";

const ROOT = resolve("src/content/blog/posts");
const PERCENT = /\d+(?:\.\d+)?\s*(?:%|per cent)/i;
const AUDITED = new Set(
  `mindfulness-for-arthritis-pain mindfulness-chronic-pain-arthritis-guide foot-and-ankle-arthritis-uk sarcopenia-muscle-loss-how-to-combat joint-replacement-surgery exercise-for-hip-arthritis mindfulness-arthritis-beginners knee-arthritis-exercises-uk cbt-chronic-pain-arthritis pip-fibromyalgia-uk-apply juvenile-arthritis-uk hip-replacement-arthritis-uk seasonal-affective-disorder-arthritis psoriatic-vs-rheumatoid-arthritis weight-management-arthritis-evidence hydrotherapy-arthritis-uk back-arthritis-exercises-uk early-signs-gout-big-toe best-diet-for-joint-pain-uk hobbies-arthritis-friendly-uk flexible-working-arthritis-pacing spinal-arthritis-back-pain-uk preventing-knee-osteoarthritis-uk understanding-frailty-older-adults bedtime-routine-arthritis-relief medication-management-travel-arthritis anxiety-arthritis-uk-guide disability-rights-workplace-arthritis standing-desk-arthritis-pros-cons packing-list-arthritis-traveller resistance-training-arthritis-longevity desk-setup-arthritis-uk-workers relationships-chronic-pain-arthritis early-arthritis-intervention-uk hotel-rooms-accessibility-arthritis circadian-rhythm-arthritis-inflammation fibromyalgia-flare-ups-without-medication knee-exercises-for-arthritis hip-pain-climbing-stairs-causes-relief arthritis-and-cycling-uk`.split(
    /\s+/,
  ),
);

function paragraphs(html: string, field: string) {
  return field === "content" ? html.split(/<\/p>|<\/li>|<\/h[1-6]>/i) : [html];
}

function unsourced(slug: string, fields: string[]) {
  const post = JSON.parse(readFileSync(resolve(ROOT, `${slug}.json`), "utf8")) as Record<string, string>;
  const hits: string[] = [];
  for (const field of fields) {
    const html = String(post[field] || "");
    for (const para of paragraphs(html, field)) {
      if (!PERCENT.test(para) || /<a\s|https?:\/\//i.test(para)) continue;
      hits.push(para.replace(/<[^>]+>/g, " ").replace(/\s+/g, " ").trim().slice(0, 160));
    }
  }
  return hits;
}

describe("percentage claims need a source link in the same paragraph", () => {
  const baseline = new Set(
    (JSON.parse(readFileSync(resolve("src/lib/__tests__/fixtures/unsourced-percentage-baseline.json"), "utf8")) as { hash: string }[]).map(
      (row) => row.hash,
    ),
  );

  it("clears the audited articles, including the withdrawn 20% CRP claim", () => {
    const diet = readFileSync(resolve(ROOT, "best-diet-for-joint-pain-uk.json"), "utf8");
    expect(diet).not.toMatch(/C-reactive protein \(CRP\) levels by 20%/);
    expect(diet).not.toMatch(/2024 meta-analysis/);
    for (const slug of AUDITED) {
      expect(unsourced(slug, ["content", "direct_answer", "excerpt", "meta_description"]), slug).toEqual([]);
    }
  });

  it("flags a new unsourced percentage that is not in the baseline", () => {
    const fresh: string[] = [];
    for (const file of readdirSync(ROOT)) {
      if (!file.endsWith(".json")) continue;
      const slug = file.replace(/\.json$/, "");
      const post = JSON.parse(readFileSync(resolve(ROOT, file), "utf8")) as { content?: string };
      for (const para of paragraphs(String(post.content || ""), "content")) {
        if (!PERCENT.test(para) || /<a\s|https?:\/\//i.test(para)) continue;
        const text = para.replace(/<[^>]+>/g, " ").replace(/\s+/g, " ").trim();
        const hash = createHash("sha256").update(`${slug}\n${text}`).digest("hex").slice(0, 16);
        if (!baseline.has(hash)) fresh.push(`${slug}: ${text.slice(0, 120)}`);
      }
    }
    expect(fresh).toEqual([]);
  });
});
