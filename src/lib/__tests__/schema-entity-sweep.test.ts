import { readdirSync, readFileSync } from "node:fs";
import { join } from "node:path";
import { describe, expect, it } from "vitest";

// Schema validation sweep guards (21 Dec 2026). The charity is a single
// NonprofitOrganization entity (#organization); page schema references it by @id.
// A nested MedicalOrganization publisher mints a second, conflicting entity,
// dateModified set to "today" claims a fresh edit on every render, and a
// Person named only "Maxwell" splits Louis Maxwell's identity from his
// stable #person node.
function sourceFiles(dir: string): string[] {
  return readdirSync(dir, { withFileTypes: true }).flatMap((entry) => {
    const path = join(dir, entry.name);
    if (entry.isDirectory()) return entry.name === "__tests__" ? [] : sourceFiles(path);
    return /\.(ts|tsx)$/.test(entry.name) && !/\.test\./.test(entry.name) ? [path] : [];
  });
}

const files = sourceFiles("src");
const read = (file: string) => readFileSync(file, "utf8");

describe("schema entity sweep", () => {
  it("emits no MedicalOrganization, MedicalBusiness or LocalBusiness schema", () => {
    const offenders = files.filter((file) =>
      /"@type":\s*"(MedicalOrganization|MedicalBusiness|LocalBusiness)"|'@type':\s*'(MedicalOrganization|MedicalBusiness|LocalBusiness)'/.test(read(file)),
    );
    expect(offenders).toEqual([]);
  });

  it("never claims dateModified is today", () => {
    const offenders = files.filter((file) =>
      /dateModified:\s*new Date\(\)/.test(read(file)),
    );
    expect(offenders).toEqual([]);
  });

  it("names Louis Maxwell in full in Person schema", () => {
    const offenders = files.filter((file) =>
      /name:\s*(["'])Maxwell\1/.test(read(file)),
    );
    expect(offenders).toEqual([]);
  });
});
