#!/usr/bin/env node
/**
 * Fails when a published blog post points at a cover file that is missing from
 * the repo or is a tiny placeholder (the 46-byte 1x1 webp problem that made
 * cards and og:image render blank). Covers are generated offline with
 * scripts/generate-branded-covers.py and committed, so the build only has to
 * prove they are all present. No network, no image libraries needed.
 */
import { existsSync, readdirSync, readFileSync, statSync } from "node:fs";
import { join, resolve } from "node:path";

const ROOT = resolve(import.meta.dirname, "..");
const POSTS = join(ROOT, "src/content/blog/posts");
const COVER_DIRS = ["public/openverse", "public/blog", "public/images", "public"];
const MIN_BYTES = 1024;

const problems = [];
let checked = 0;
for (const file of readdirSync(POSTS).filter((f) => f.endsWith(".json"))) {
  const post = JSON.parse(readFileSync(join(POSTS, file), "utf8"));
  if (post.is_published === false) continue;
  const cover = post.cover;
  if (!cover) {
    problems.push(`${post.slug}: no cover set`);
    continue;
  }
  if (/^https?:\/\//.test(cover)) continue;
  checked += 1;
  const hit = COVER_DIRS.map((d) => join(ROOT, d, cover.replace(/^\//, ""))).find(existsSync);
  if (!hit) problems.push(`${post.slug}: cover file missing (${cover})`);
  else if (statSync(hit).size < MIN_BYTES) problems.push(`${post.slug}: cover is a placeholder (${cover}, ${statSync(hit).size} bytes)`);
}

if (problems.length) {
  console.error(`cover-integrity: ${problems.length} problem(s)\n` + problems.slice(0, 50).join("\n"));
  console.error("Fix: python3 scripts/generate-branded-covers.py <slug> ... then commit the new webp.");
  process.exit(1);
}
console.log(`cover-integrity: ${checked} local covers present`);
