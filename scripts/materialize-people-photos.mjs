import { createHash } from "node:crypto";
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const data = JSON.parse(readFileSync(join(root, "scripts/data/people-photos.json"), "utf8"));
const outDir = join(root, "public/images/people");
mkdirSync(outDir, { recursive: true });
for (const [name, entry] of Object.entries(data)) {
  if (!/^[a-z0-9-]+\.webp$/.test(name)) throw new Error(`Bad filename ${name}`);
  const bytes = Buffer.from(entry.base64, "base64");
  if (bytes.subarray(0,4).toString() !== "RIFF" || bytes.subarray(8,12).toString() !== "WEBP") throw new Error(`Not WebP ${name}`);
  const sha = createHash("sha256").update(bytes).digest("hex");
  if (sha !== entry.sha256) throw new Error(`SHA mismatch ${name}`);
  writeFileSync(join(outDir, name), bytes);
}
console.log(`materialized ${Object.keys(data).length} people photos`);
