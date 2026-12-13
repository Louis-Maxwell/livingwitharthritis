// @ts-expect-error Build-only exact identity materialisation.
import { neutralMirrorIdentity } from '../../../scripts/materialize-neutral-identity.mjs';
import { fitSeoDescription } from "../technicalSeo.mjs";
/// <reference types="node" />
import { readFileSync } from "node:fs";
import { resolve } from "node:path";
import { describe, expect, it } from "vitest";
import { SUPPORT_PAGES, HELPLINE_PAGE, CONNECT_GROUPS_PAGE } from "@/data/supportPages";
import { FREE_RESOURCES_FAQS } from "@/data/freeResourcesFaqs";
import { PAGE_AEO } from "@/data/page-aeo";

const read = (p: string) => readFileSync(resolve(process.cwd(), p), "utf8");
const head = JSON.parse(neutralMirrorIdentity(read("scripts/ai-head-data.json"))) as Record<string, { faqs?: { q: string; a: string }[]; answer?: string; description?: string }>;

describe("support pages (helpline, Connect Groups, carers)", () => {
  it("static head FAQ matches the visible FAQ exactly (run bun scripts/sync-support-head.ts)", () => {
    for (const page of SUPPORT_PAGES) {
      expect(head[page.path]?.faqs, page.path).toEqual(page.faqs.map((f) => ({ q: f.question, a: f.answer })));
      expect(head[page.path]?.answer).toBe(page.answer);
      expect(head[page.path]?.description).toBe(fitSeoDescription(page.description));
    }
    expect(head["/guides/free-arthritis-resources-uk"].faqs).toEqual(FREE_RESOURCES_FAQS.map((f) => ({ q: f.question, a: f.answer })));
    expect(PAGE_AEO["/guides/free-arthritis-resources-uk"].faqs).toBeUndefined();
  });

  it("makes no unconfirmed service claims", () => {
    const all = SUPPORT_PAGES.map((p) => [p.answer, p.description, ...p.faqs.flatMap((f) => [f.question, f.answer])].join(" ")).join(" ")
      + read("src/pages/support/Helpline.tsx") + read("src/pages/support/ConnectGroups.tsx") + read("src/pages/support/CaringForSomeoneWithArthritis.tsx");
    expect(all).not.toMatch(/drop-in|training pack|trained (volunteer|facilitator|people)|chatbot|\bAI\b|\bbot\b|\[CONFIRM/i);
    expect(all).not.toMatch(/Living With Arthritis UK/);
    expect(HELPLINE_PAGE.answer).toContain("07760 512 084");
    // Owner-corrected on 12 December 2026.
    expect(HELPLINE_PAGE.answer).toContain("Monday to Friday, 10am to 4pm");
    expect(CONNECT_GROUPS_PAGE.answer).toContain("up to 30 people");
    expect(CONNECT_GROUPS_PAGE.answer).toContain("physiotherapist");
    expect(all).not.toMatch(/\[(HOURS|verify|Confirm)\]/i);
    expect(CONNECT_GROUPS_PAGE.faqs.map((f) => f.question)).not.toContain("Can I start my own group?");
  });

  it("is indexable: routed, prerendered, in the sitemap list and llms.txt", () => {
    const app = read("src/App.tsx");
    const prerender = read("scripts/prerender-routes.mjs");
    const sitemapScript = read("scripts/generate-sitemap.ts");
    const llms = read("public/llms-full.txt");
    for (const page of SUPPORT_PAGES) {
      expect(app).toContain(`path="${page.path}"`);
      expect(prerender).toContain(`"${page.path}"`);
      expect(sitemapScript).not.toMatch(new RegExp(`^\\s*"${page.path}",`, "m"));
      expect(llms).toContain(`https://livingwitharthritis.org.uk${page.path}`);
    }
    expect(read("src/components/landing/homeJobs.ts")).toContain('href: "/guides/caring-for-someone-with-arthritis"');
  });
});
