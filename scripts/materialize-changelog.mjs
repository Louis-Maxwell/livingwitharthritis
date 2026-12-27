// Materializes the 26-day changelog PDF from its committed base64 source.
// The PDF is stored as base64 text because the GitHub connector used for
// repository writes is UTF-8 text-only and corrupts binary content.
// Usage: node scripts/materialize-changelog.mjs
import { readFileSync, writeFileSync } from "node:fs";
import { createHash } from "node:crypto";
import { dirname, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const root = resolve(dirname(fileURLToPath(import.meta.url)), "..");
const source = resolve(root, "docs/changelog/Living-With-Arthritis_26-Day-Changelog_Dec-2026.pdf.b64");
const target = resolve(root, "docs/changelog/Living-With-Arthritis_26-Day-Changelog_Dec-2026.pdf");
const expectedSha256 = "2b4f9c7f28cea4ee7e5ff30829bf8cce21c72ee2a77485be1065bb34a6685447";

const bytes = Buffer.from(readFileSync(source, "utf8").replace(/\s/g, ""), "base64");
const sha = createHash("sha256").update(bytes).digest("hex");
if (sha !== expectedSha256) throw new Error(`SHA-256 mismatch: ${sha}`);
if (bytes.subarray(0, 4).toString() !== "%PDF") throw new Error("Decoded file is not a PDF");
writeFileSync(target, bytes);
console.log(`Wrote ${target} (${bytes.length} bytes, sha256 ${sha})`);
