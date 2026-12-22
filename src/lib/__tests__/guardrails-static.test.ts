/// <reference types="node" />
import { readFileSync, readdirSync, statSync } from "node:fs";
import { resolve, extname } from "node:path";
import { describe, expect, it } from "vitest";

// Site-wide guardrails Maxwell asked for (2 Dec 2026): every health page must
// stay free of cure claims, and the site chrome must keep medical-advice and
// urgent-care signposting. These tests scan the shipped copy, not intent.

const SRC = resolve(__dirname, "..", "..");

function collect(dir: string, out: string[] = []): string[] {
  for (const entry of readdirSync(dir)) {
    if (entry === "__tests__" || entry.startsWith(".")) continue;
    const full = resolve(dir, entry);
    if (statSync(full).isDirectory()) collect(full, out);
    else if ([".ts", ".tsx"].includes(extname(entry)) && !entry.endsWith(".test.ts") && !entry.endsWith(".test.tsx")) out.push(full);
  }
  return out;
}

const COPY_FILES = [
  ...collect(resolve(SRC, "pages")),
  ...collect(resolve(SRC, "components")),
  ...collect(resolve(SRC, "data")),
];

// A sentence is allowed to mention a cure only when it clearly rules one out.
const NEGATION = /\b(no|not|never|cannot|can't|don't|doesn't|won't|wouldn't|without|avoid|wary|unproven|miracle|nor|neither|instead of|rather than|promise[sd]? to)\b/i;
const CURE_WORD = /\bcure[sd]?\b|\bcuring\b|\bcure-all\b/i;
const TOPIC_WORD = /\b(arthritis|cartilage|joint pain|joints|osteoarthritis|rheumatoid|gout|lupus|fibromyalgia)\b/i;

function sentences(text: string): string[] {
  return text
    .replace(/\s+/g, " ")
    .split(/(?<=[.!?])\s+|\n/)
    .map((s) => s.trim())
    .filter(Boolean);
}

describe("site-wide guardrails", () => {
  it("no page copy claims a cure for arthritis or joint disease", () => {
    const offenders: string[] = [];
    for (const file of COPY_FILES) {
      const rel = file.replace(`${SRC}/`, "");
      for (const sentence of sentences(readFileSync(file, "utf8"))) {
        if (CURE_WORD.test(sentence) && TOPIC_WORD.test(sentence) && !NEGATION.test(sentence)) {
          offenders.push(`${rel}: ${sentence.slice(0, 140)}`);
        }
      }
    }
    expect(offenders).toEqual([]);
  });

  it("footer keeps medical-advice and urgent-care signposting", () => {
    const footer = readFileSync(resolve(SRC, "components", "Footer.tsx"), "utf8");
    expect(footer).toContain("Educational information only");
    expect(footer).toContain("NHS 111");
    expect(footer).toContain("call 999");
    expect(footer).toContain("/disclaimer");
  });

  it("condition pages keep urgent help, sources and the review box", () => {
    const template = readFileSync(resolve(SRC, "components", "conditions", "ConditionPageTemplate.tsx"), "utf8");
    expect(template).toContain("UrgentHelpAndSources");
    expect(template).toContain("EducationalDisclaimerBox");
  });

  it("helpline directory table is excluded from Weglot translation", () => {
    const helpline = readFileSync(resolve(SRC, "pages", "support", "Helpline.tsx"), "utf8");
    expect(helpline).toContain('<table data-wg-notranslate="true">');
  });

  it("guide chrome keeps the medical disclaimer strip", () => {
    const layout = readFileSync(resolve(SRC, "components", "layouts", "GuideLayout.tsx"), "utf8");
    expect(layout).toContain("MedicalDisclaimerStrip");
  });
});
