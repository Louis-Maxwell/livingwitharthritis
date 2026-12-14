import { readFileSync } from "node:fs";
import { dirname, resolve } from "node:path";
import { fileURLToPath } from "node:url";
import { describe, expect, it } from "vitest";

import { MEDICAL_DISCLAIMER_SHORT } from "@/lib/medicalDisclaimer";
import { htmlToPlainText } from "@/lib/sanitize";

const here = dirname(fileURLToPath(import.meta.url));
const hero = readFileSync(resolve(here, "../OAHero.tsx"), "utf8");
const html = readFileSync(resolve(here, "../../../../index.html"), "utf8");

const compact = (value: string) => value.replace(/\s+/g, " ");

// The homepage paints this paragraph from index.html before React loads.
// If the visible sentence drifts, the boot shell and the real hero disagree
// and the handoff shifts.
const LCP_SENTENCE =
  "Stiff mornings, cancelled plans, the feeling that nobody quite gets it. Find practical help with pain, exercise, benefits and everyday life — written for UK readers.";

describe("homepage boot hero", () => {
  it("keeps the LCP sentence in both the HTML shell and OAHero", () => {
    expect(compact(hero)).toContain(LCP_SENTENCE);
    expect(compact(html)).toContain(LCP_SENTENCE);
  });

  it("keeps the current headline and accessible help actions in both shells", () => {
    for (const source of [compact(hero), compact(html)]) {
      expect(source).toContain("Living With Arthritis — practical advice, support and evidence-based guidance for people living with arthritis and frailty.");
      expect(source).toContain("home-practical-hero");
      expect(source).toContain("/guides/arthritis-pain-relief");
      expect(source).toContain("Find help for my situation");

    }
  });

  it("keeps the exact shared safety warning in both shells", () => {
    expect(hero).toContain("{MEDICAL_DISCLAIMER_SHORT}");
    expect(htmlToPlainText(html)).toContain(MEDICAL_DISCLAIMER_SHORT);
    expect(MEDICAL_DISCLAIMER_SHORT).toContain("Call 999 for a life-threatening emergency");
  });

  it("uses exact brand red and readable ink without reverting the current content or help routes", () => {
    for (const source of [hero, html]) {
      expect(source).toContain("home-practical-hero band-red");
      expect(source).toContain("hero-help-primary");
      expect(source).toContain("hero-help-secondary");
      expect(source).not.toContain("home-practical-hero bg-white");
    }
    const css = readFileSync(resolve(here, "../../../index.css"), "utf8");
    expect(css).toContain("--primary: 356.18644 97.52066% 47.45098%;");
    expect(css).toContain("--primary-foreground: 0 0% 0%;");
    expect(css).toContain(".home-practical-hero .hero-help-primary { background: #fff; color: #000; }");
    expect(css).toContain(".home-practical-hero.band-red a:focus-visible { outline-color: hsl(var(--primary-foreground)); }");
  });

  it("does not preload the hero photo ahead of the entry scripts", () => {
    expect(html).not.toContain("as=\"image\"");
    expect(html).not.toContain("hero-friends-");
  });

  it("leaves the hero photo at automatic priority so it does not outrank the LCP sentence", () => {
    expect(hero).not.toMatch(/fetchpriority\s*=/);
  });
});
