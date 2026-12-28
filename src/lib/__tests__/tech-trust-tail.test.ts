/// <reference types="node" />
import { describe, expect, it } from "vitest";
import fs from "node:fs";
import path from "node:path";
import { buildArticleCover } from "@/lib/articleImagePresentation.mjs";
import { rewriteHead as rewriteHeadRaw } from "../../../scripts/inject-canonicals.mjs";

const rewriteHead = rewriteHeadRaw as (html: string, route: string) => string;
const root = path.resolve(__dirname, "../../..");
const read = (p: string) => fs.readFileSync(path.join(root, p), "utf8");

describe("technical/trust tail guards", () => {
  it("cover alt is never empty, even for camera-code filenames (Bing alt)", () => {
    expect(buildArticleCover("IMG_2041.webp").alt.length).toBeGreaterThan(0);
    expect(buildArticleCover("cover-knee-pain.webp").alt).toBe("Cover knee pain");
  });

  it("title-only head overrides still ship a non-empty meta description", () => {
    const html = rewriteHead(read("index.html"), "/blog/what-is-attendance-allowance");
    const desc = html.match(/<meta name="description" content="([^"]*)"/)?.[1] ?? "";
    expect(desc.length).toBeGreaterThan(40);
  }, 30000);

  it("no stray duplicate llms file is published", () => {
    expect(fs.existsSync(path.join(root, "public/llms (2).txt"))).toBe(false);
    expect(fs.existsSync(path.join(root, "public/llms.txt"))).toBe(true);
  });

  it("support/peer pages do not recommend other arthritis charities, independence kept", () => {
    const files = [
      "src/data/answerGuides.ts",
      "src/data/supportPages.ts",
      "src/data/round4Guides.ts",
      "src/pages/support/ConnectGroups.tsx",
      "src/pages/guides/ArthritisPeerSupport.tsx",
      "src/pages/support/Helpline.tsx",
    ];
    for (const f of files) {
      const src = read(f);
      expect(src, f).not.toMatch(/Arthritis Connect|JoinTogether|0800 5200 520|0800 298 7650/);
    }
    expect(read("src/data/supportPages.ts")).toContain("not part of any other arthritis organisation");
    expect(read("src/data/answerGuides.ts")).toContain("not part of any other arthritis organisation");
  });

  it("exercise videos respect prefers-reduced-motion", () => {
    const src = read("src/components/exercises/ExerciseVideo.tsx");
    expect(src).toContain("prefers-reduced-motion: reduce");
    expect(src).toContain("autoPlay={!reducedMotion}");
    expect(src).toContain("controls={reducedMotion}");
  });
});
