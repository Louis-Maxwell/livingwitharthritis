/// <reference types="node" />
import { readFileSync } from "node:fs";
import { resolve } from "node:path";
import { describe, expect, it } from "vitest";
import { PAGE_AEO } from "@/data/page-aeo";

const read = (p: string) => readFileSync(resolve(process.cwd(), p), "utf8");

describe("visibility pass 28 Nov: newly diagnosed and comparison", () => {
  it("gives newly diagnosed readers first steps and the NG100 timing", () => {
    const nd = PAGE_AEO["/guides/newly-diagnosed"];
    expect(nd.answer).toContain("diagnosis letter");
    expect(nd.answer).toContain("NICE NG100");
    expect(nd.answer).toContain("3 months");
    expect(nd.answer).toMatch(/Do not stop prescribed medicines without advice/);
  });

  it("compares free UK support with sources and a check date", () => {
    const src = read("src/pages/guides/FreeArthritisResourcesUK.tsx");
    for (const name of ["Arthritis UK", "NRAS", "Arthritis Action", "NHS", "Living With Arthritis (registered charity 1218461)"]) {
      expect(src).toContain(name);
    }
    expect(src).toContain("28 November 2026");
    expect(src).not.toMatch(/Living With Arthritis UK/);
  });
});
