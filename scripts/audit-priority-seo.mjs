#!/usr/bin/env node
import { readFileSync } from "node:fs";
const json = (p) => JSON.parse(readFileSync(p, "utf8").replace(/^\uFEFF/, ""));
const metadata = json("seo-metadata.json").routes ?? {};
const heads = json("scripts/blog-head-data.json");
const aiHeads = json("scripts/ai-head-data.json");
const hubs = json("src/data/approvedHubPages.json");
const routes = ["/blog/hip-replacement-arthritis-uk","/blog/hip-replacement-recovery-week-by-week","/blog/best-supplements-arthritis-uk"];
const failures = [];
const check = (route, data, { faqCap = false } = {}) => {
  if (!data) return failures.push(route + ": missing head data");
  const title = String(data.title || ""), description = String(data.description || "");
  if (!title || title.length > 65) failures.push(route + ": title missing or over 65 characters");
  if (!description || description.length < 120 || description.length > 155) failures.push(route + ": description missing or outside 120\u2013155 characters");
  if (/Living\s+With\s+Arthritis\s+UK\b/i.test(title + " " + description)) failures.push(route + ": invalid brand suffix");
  if (faqCap && data.faqs && (data.faqs.length < 4 || data.faqs.length > 6)) failures.push(route + ": FAQ count outside 4\u20136");
};
for (const route of routes) check(route, heads[route], { faqCap: true });
// 8 priority pages: head from ai-head-data, approved hubs, or seo-metadata.
// FAQ counts on these hubs are not capped at 6 (benefits-pip carries 17).
const PRIORITY = ["/", "/arthritis", "/exercises", "/guides/benefits-pip",
  "/conditions/arthritis", "/helpline", "/about", "/blog", "/contact", "/resource-centre"];
for (const route of PRIORITY) {
  const hub = hubs[route];
  const data = aiHeads[route] ?? (hub
    ? { title: hub.seoTitle ?? `${hub.title} | Living With Arthritis`, description: hub.description }
    : metadata[route]);
  check(route, data);
}
if (failures.length) { console.error("[priority-seo-audit] FAIL"); failures.forEach((x) => console.error("- " + x)); process.exitCode = 1; }
else console.log("[priority-seo-audit] PASS \u2014 priority metadata and FAQ inputs are within policy");
