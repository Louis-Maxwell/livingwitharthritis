import assert from "node:assert/strict";
import { mkdirSync, mkdtempSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { test } from "node:test";
import { SITE } from "../seo-redirect-map.mjs";
import { writeRedirectHtml } from "../write-redirect-html.mjs";

test("Greater Manchester gets the existing North West canonical without a robots restriction", () => {
  const dist = mkdtempSync(join(tmpdir(), "lwa-region-alias-"));
  const from = "/regions/greater-manchester";
  const to = "/regions/north-west";
  const destinationDir = join(dist, to);
  const destination = join(destinationDir, "index.html");
  try {
    const regionSource = readFileSync("src/pages/regions/RegionHub.tsx", "utf8");
    assert.match(regionSource, /"greater-manchester": "north-west"/);
    const sitemap = readFileSync("public/sitemap.xml", "utf8");
    assert.ok(!sitemap.includes(`<loc>${SITE}${from}</loc>`));
    assert.ok(sitemap.includes(`<loc>${SITE}${to}</loc>`));
    mkdirSync(destinationDir, { recursive: true });
    writeFileSync(destination, "unchanged destination");
    const { pairs } = writeRedirectHtml(dist);
    assert.deepEqual(pairs.filter((pair) => pair.from === from), [{ from, to }]);
    const alias = readFileSync(join(dist, from, "index.html"), "utf8");
    assert.ok(alias.includes(`<link rel="canonical" href="${SITE}${to}" />`));
    assert.ok(alias.includes(`<script>location.replace(${JSON.stringify(to)});</script>`));
    assert.ok(alias.includes(`<a href="${to}">${SITE}${to}</a>`));
    assert.doesNotMatch(alias, /<meta[^>]+(?:name="robots"|http-equiv="refresh")/i);
    assert.equal(readFileSync(destination, "utf8"), "unchanged destination");
    const unrelated = readFileSync(join(dist, "conditions/hip-arthritis/exercises/index.html"), "utf8");
    assert.match(unrelated, /<meta name="robots" content="noindex, follow"/);
  } finally {
    rmSync(dist, { recursive: true, force: true });
  }
});
