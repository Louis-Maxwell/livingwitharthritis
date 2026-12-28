import { readFileSync } from "node:fs";
import { createHash } from "node:crypto";
import { describe, expect, it } from "vitest";
import assets from "../../../scripts/data/printable-companions.json";
import { headDataFor } from "../../../scripts/inject-canonicals.mjs";
const expected = {
  "chair-exercise-guide.pdf": "f0816c74ebe8c09c4a178184373ea1109e61012c717936533f1e6bf936cbb4b2",
  "joint-friendly-eating-checklist.pdf": "bb94114c0277d810957bc4291ebbfab011410eda9a4b8fec8cc61c7c5d19904a"
} as const;
describe("illustrated printable downloads", () => {
  it.each(Object.entries(expected))("preserves the reviewed PDF bytes for %s", (name, sha) => {
    const bytes = Buffer.from(assets[name as keyof typeof assets], "base64");
    expect(bytes.subarray(0, 5).toString()).toBe("%PDF-");
    expect(createHash("sha256").update(bytes).digest("hex")).toBe(sha);
    const href = `/resources/${name}`;
    expect(readFileSync("src/pages/ResourceCentre.tsx", "utf8")).toContain(href);
    expect(headDataFor("/resource-centre").bodyHtml).toContain(href);
  });
});
