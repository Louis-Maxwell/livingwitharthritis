/// <reference types="node" />
import { describe, expect, it } from "vitest";
import fs from "node:fs";
import path from "node:path";

// Perf/a11y guard (22 Dec 2026 audit): every rendered <img> reserves its
// aspect ratio (width+height, no CLS) and states loading/decoding intent,
// so browsers never guess priority for below-fold covers or LCP heroes.
function imgTags(source: string): string[] {
  const tags: string[] = [];
  let i = 0;
  while (true) {
    const start = source.indexOf("<img", i);
    if (start === -1) break;
    let depth = 0;
    let quote: string | null = null;
    let j = start;
    for (; j < source.length; j++) {
      const c = source[j];
      if (quote) {
        if (c === quote) quote = null;
      } else if (c === '"' || c === "'" || c === "`") quote = c;
      else if (c === "{") depth++;
      else if (c === "}") depth--;
      else if (c === ">" && depth === 0) break;
    }
    tags.push(source.slice(start, j + 1));
    i = j + 1;
  }
  return tags;
}

function tsxFiles(dir: string): string[] {
  return fs.readdirSync(dir, { withFileTypes: true }).flatMap((entry) => {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) return entry.name === "__tests__" ? [] : tsxFiles(full);
    return entry.name.endsWith(".tsx") && !entry.name.includes(".test.") ? [full] : [];
  });
}

describe("image attributes (CLS + loading intent)", () => {
  it("every <img> in src has width, height, loading and decoding", () => {
    const root = path.resolve(__dirname, "../..");
    const missing: string[] = [];
    let total = 0;
    for (const file of tsxFiles(root)) {
      const source = fs.readFileSync(file, "utf8");
      for (const tag of imgTags(source)) {
        total++;
        for (const attr of ["width=", "height=", "loading=", "decoding="]) {
          if (!tag.includes(attr)) {
            missing.push(`${path.relative(root, file)} missing ${attr}: ${tag.slice(0, 120)}`);
          }
        }
      }
    }
    expect(total).toBeGreaterThan(30);
    expect(missing).toEqual([]);
  });
});
