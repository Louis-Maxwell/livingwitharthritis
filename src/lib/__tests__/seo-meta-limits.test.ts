import { readFileSync, readdirSync } from "node:fs";
import { resolve } from "node:path";
import { describe, expect, it } from "vitest";
import { fitSeoDescription, fitSeoTitle, shortenTitle, SEO_DESCRIPTION_MAX, SEO_TITLE_MAX, OWNER_APPROVED_EXACT_TITLE, isOwnerApprovedExactTitle } from "../technicalSeo.mjs";
// @ts-expect-error plain ESM build helper without types
import { normalizeStaticMeta } from "../../../scripts/lib/meta-lengths.mjs";

const HEAD_FILES = ["ai-head-data", "blog-head-data", "condition-head-data", "editorial-head-data", "hub-guide-head-data", "library-head-data"];
const entries = HEAD_FILES.flatMap((name) => Object.entries(JSON.parse(readFileSync(resolve(`scripts/${name}.json`), "utf8")) as Record<string, { title?: string; description?: string }>)
  .map(([route, data]) => ({ route, data })));

describe("search title and description limits", () => {
  it("fitSeoTitle keeps the brand only when it fits and never exceeds 65", () => {
    expect(fitSeoTitle("Knee Pain")).toBe("Knee Pain | Living With Arthritis");
    expect(fitSeoTitle("Tai Chi for Arthritis: Safe UK Beginner's Guide | Living With Arthritis")).toBe("Tai Chi for Arthritis: Safe UK Beginner's Guide");
    expect(fitSeoTitle("Living With Arthritis UK guide")).not.toMatch(/Living With Arthritis UK/);
    const long = "Asking for a GP home visit when arthritis and frailty keep you indoors (UK)";
    expect(fitSeoTitle(long).length).toBeLessThanOrEqual(SEO_TITLE_MAX);
  });

  it("keeps the owner-approved exact diabetes title verbatim, suffix included", () => {
    const exact = "Diabetes: Symptoms, Causes, Treatment & Prevention | Living With Arthritis";
    expect(OWNER_APPROVED_EXACT_TITLE).toBe(exact);
    expect(exact.length).toBeGreaterThan(SEO_TITLE_MAX);
    expect(fitSeoTitle(exact)).toBe(exact);
    // normalizeStaticMeta calls with brand:false; the suffix must survive.
    expect(fitSeoTitle(exact, { brand: false })).toBe(exact);
    expect(normalizeStaticMeta({ title: exact, description: "x" }).title).toBe(exact);
    const blog = JSON.parse(readFileSync(resolve("scripts/blog-head-data.json"), "utf8")) as Record<string, { title: string }>;
    expect(blog["/blog/diabetes-arthritis-frailty-feet-uk"].title).toBe(exact);
  });

  it("shortens at a clause break before falling back to an ellipsis", () => {
    expect(shortenTitle("Supporting a Partner With Arthritis: Practical and Emotional Strategies")).toBe("Supporting a Partner With Arthritis");
    expect(shortenTitle("Cycling for Arthritis: Benefits, Tips and Getting Started Again (UK)")).toBe("Cycling for Arthritis: Benefits, Tips and Getting Started Again");
    expect(shortenTitle("Morning stiffness and frailty: a slower start that still starts in the morning")).toBe("Morning stiffness and frailty");
  });

  it("drops a trailing parenthetical instead of cutting mid-parenthesis", () => {
    expect(shortenTitle("Arthritis Support Groups for Arthritis in London (Greater London) — Local UK Guide"))
      .toBe("Arthritis Support Groups for Arthritis in London");
    expect(shortenTitle("Physiotherapy for Arthritis in Newcastle upon Tyne (North East) — Local UK Guide"))
      .toBe("Physiotherapy for Arthritis in Newcastle upon Tyne");
  });

  it("ends descriptions on a complete sentence, never an ellipsis", () => {
    const out = fitSeoDescription("Keep a painful shoulder moving gently, but avoid movements that aggravate it. A pharmacist can advise on suitable pain relief. Arrange GP review if pain is worsening or has not started improving after two weeks.");
    expect(out).toBe("Keep a painful shoulder moving gently, but avoid movements that aggravate it. A pharmacist can advise on suitable pain relief.");
    const single = fitSeoDescription("An optional activity diary for arthritis and frailty: record symptoms and energy, discuss patterns with your care team and use a safe, individual pacing plan.");
    expect(single.length).toBeLessThanOrEqual(SEO_DESCRIPTION_MAX);
    expect(single.endsWith("…")).toBe(false);
    expect(single.endsWith(" and")).toBe(false);
  });

  it("caps descriptions at 155 on a word boundary", () => {
    const out = fitSeoDescription("word ".repeat(60));
    expect(out.length).toBeLessThanOrEqual(SEO_DESCRIPTION_MAX);
  });

  it("every static head entry fits once normalised, with no double brand", () => {
    const over: string[] = [];
    for (const { route, data } of entries) {
      if (!data?.title) continue;
      const out = normalizeStaticMeta(data);
      // Sole exemption: the owner-approved exact diabetes title (74 chars).
      if (out.title.length > SEO_TITLE_MAX && !isOwnerApprovedExactTitle(out.title)) over.push(`${route}: title ${out.title.length}`);
      if ((out.description || "").length > SEO_DESCRIPTION_MAX) over.push(`${route}: description ${out.description.length}`);
      if (/Living With Arthritis.*Living With Arthritis/.test(out.title)) over.push(`${route}: double brand`);
    }
    expect(over).toEqual([]);
    expect(entries.length).toBeGreaterThan(900);
  });

  it("no published blog search title is cut with an ellipsis", () => {
    const blog = JSON.parse(readFileSync(resolve("scripts/blog-head-data.json"), "utf8")) as Record<string, { title: string }>;
    const clipped = Object.entries(blog).filter(([, d]) => normalizeStaticMeta(d).title.endsWith("…")).map(([r]) => r);
    expect(clipped).toEqual([]);
    expect(readdirSync(resolve("src/content/blog/posts")).length).toBeGreaterThan(500);
  });
});

  it("never cuts a description mid-word, including the osteoarthritis stub", () => {
    const long = "Osteoarthritis affects the tissues of a joint and can cause pain, stiffness and difficulty with movement. It commonly affects knees, hips and hands. Treatment focuses on exercise, information and support.";
    const out = fitSeoDescription(long);
    expect(out.length).toBeLessThanOrEqual(SEO_DESCRIPTION_MAX);
    expect(out).not.toMatch(/Treatm$/);
    expect(out).not.toMatch(/Treatm…$/);
    expect(out.includes("Treatm")).toBe(false);
    const override = JSON.parse(readFileSync(resolve("scripts/clinical-head-overrides.json"), "utf8")) as Record<string, { description?: string }>;
    const oa = override["/conditions/osteoarthritis"]?.description || "";
    expect(oa.endsWith("Treatm")).toBe(false);
    expect(normalizeStaticMeta({ title: "Osteoarthritis", description: oa }).description).not.toMatch(/Treatm/);
    expect((normalizeStaticMeta({ title: "Osteoarthritis", description: oa }).description || "").length).toBeLessThanOrEqual(SEO_DESCRIPTION_MAX);
  });

  it("normalised head descriptions do not end mid-word at the 155-character cap", () => {
    const stubs = /\b(Treatm|Diagnos|Sympt|Exercis|Osteoarthr|offeri)$/;
    const mid: string[] = [];
    for (const { route, data } of entries) {
      const desc = normalizeStaticMeta(data).description || "";
      if (desc.endsWith("Treatm") || stubs.test(desc.trim())) mid.push(`${route}: ${desc.slice(-40)}`);
    }
    expect(mid).toEqual([]);
  });
