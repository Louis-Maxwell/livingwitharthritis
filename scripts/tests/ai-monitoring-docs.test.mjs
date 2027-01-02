import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { join, resolve } from "node:path";

const ROOT = resolve(".");
const read = (path) => readFileSync(join(ROOT, path), "utf8");

test("GA4 AI-referral doc names only the correct measurement ID", () => {
  const doc = read("docs/ga4-ai-referrals.md");
  const ids = [...doc.matchAll(/G-[A-Z0-9]+/g)].map((m) => m[0]);
  assert.ok(ids.length > 0);
  assert.deepEqual(new Set(ids), new Set(["G-ZLLSD3PXZ9"]));
  // Per-source split, direct-is-not-AI rule, supplied baseline labelled.
  assert.match(doc, /chatgpt\|openai\|perplexity\|gemini\|claude\|copilot/);
  assert.match(doc, /Direct traffic is not AI-assistant traffic/);
  assert.match(doc, /supplied, unverified/i);
  // Only canonical event names the site code emits.
  assert.match(doc, /`resource_download`/);
  assert.match(doc, /`helpline_engagement`/);
});

test("AI visibility benchmark doc and CSV agree on the schema", () => {
  const doc = read("docs/ai-visibility-benchmark.md");
  const csv = read("docs/ai-visibility-benchmark.csv");
  const header =
    "date,platform,prompt_id,mentioned,cited,cited_url,brand_exact,charity_number_shown,helpline_correct,notes";
  assert.equal(csv.trim(), header, "CSV starts header-only: no fabricated first run");
  assert.ok(doc.includes(header), "method doc quotes the exact CSV header");
  for (let id = 1; id <= 12; id += 1) {
    assert.match(doc, new RegExp(`\\| ${id} \\|`), `prompt_id ${id} documented`);
  }
  assert.match(doc, /1218461/);
  assert.match(doc, /not checked is never recorded/i);
  assert.match(doc, /Confirm the exact wording/);
});

test("mobile render doc is honest that CI gating is not wired yet", () => {
  const doc = read("docs/mobile-render-check.md");
  assert.match(doc, /not\*\* a gating CI step/);
  assert.match(doc, /never describe the gate as enforced/);
  assert.match(doc, /375×667, 390×844, 412×915/);
});
