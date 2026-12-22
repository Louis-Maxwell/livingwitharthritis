// Builds scripts/condition-head-data.json from the same reviewed copy
// ConditionSubpagePage.tsx renders. inject-canonicals.mjs bakes this into
// the first HTML response so /conditions/:slug/:subpage is not an empty
// SPA shell (the same Soft 404 pattern as blog posts).

import childSafety from "../src/data/childArthritisSafety.json";
import { childSafetyBodyHtml } from "./lib/child-safety.mjs";
import { writeFileSync } from "node:fs";
import { resolve } from "node:path";
import {
  conditionSubpages,
  isRetiredConditionSubpage,
  subpageSlugs,
  type SubpageSlug,
  type ConditionSubpages,
} from "../src/data/conditionSubpages";
import { conditionBySlug } from "../src/data/exerciseConditionRecommendations";
import { buildSubpageFaqs } from "../src/data/conditionSubpageFaqs";
import { revisedSinceReview } from "../src/lib/routeSchema.ts";
import { fitSeoDescription, fitSeoTitle } from "../src/lib/technicalSeo.mjs";
import {
  conditionSubpageTitleFor,
  conditionSubpageDescriptionFor,
} from "../src/data/conditionSubpageMeta";

const OUT = resolve("scripts/condition-head-data.json");

function esc(value: string): string {
  return String(value)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;");
}

function pageTitle(slug: string, name: string, subpage: SubpageSlug): string {
  return conditionSubpageTitleFor(slug, name, subpage);
}

function pageDescription(slug: string, name: string, subpage: SubpageSlug): string {
  return conditionSubpageDescriptionFor(slug, name, subpage);
}

function extraSectionsHtml(
  content: ConditionSubpages[SubpageSlug],
): string {
  const extras = "extraSections" in content ? content.extraSections : undefined;
  if (!extras?.length) return "";
  return extras
    .map((section) => {
      const paras = section.body
        .split("\n\n")
        .map((p) => p.trim())
        .filter(Boolean)
        .map((p) => `<p>${esc(p)}</p>`)
        .join("");
      const bullets = section.bullets?.length
        ? `<ul>${section.bullets.map((b) => `<li>${esc(b)}</li>`).join("")}</ul>`
        : "";
      const links = section.links?.length
        ? `<ul>${section.links
            .map((l) => `<li><a href="${esc(l.to)}">${esc(l.label)}</a></li>`)
            .join("")}</ul>`
        : "";
      return `<h2>${esc(section.heading)}</h2>${paras}${links}${bullets}`;
    })
    .join("");
}

function bodyHtml(
  name: string,
  subpage: SubpageSlug,
  content: ConditionSubpages[SubpageSlug],
): string {
  const extra = extraSectionsHtml(content);
  if (subpage === "symptoms" && "commonSymptoms" in content) {
    const table = content.table
      ? `<table><caption>${esc(content.table.caption)}</caption><thead><tr>${content.table.headers
          .map((h) => `<th scope="col">${esc(h)}</th>`)
          .join("")}</tr></thead><tbody>${content.table.rows
          .map(
            (row) =>
              `<tr>${row
                .map((cell, i) => (i === 0 ? `<th scope="row">${esc(cell)}</th>` : `<td>${esc(cell)}</td>`))
                .join("")}</tr>`,
          )
          .join("")}</tbody></table>`
      : "";
    return [
      `<p>${esc(content.intro)}</p>`,
      `<h2>${esc(content.symptomsHeading ?? `Common symptoms of ${name.toLowerCase()}`)}</h2>`,
      `<ul>${content.commonSymptoms.map((s) => `<li>${esc(s)}</li>`).join("")}</ul>`,
      table,
      `<h2>${esc(content.gpHeading ?? "When to see your GP")}</h2>`,
      `<p>${esc(content.whenToSeeGP)}</p>`,
      extra,
    ].join("");
  }
  if (subpage === "treatment" && "approaches" in content) {
    return [
      `<p>${esc(content.intro)}</p>`,
      `<h2>Treatment approaches</h2>`,
      content.approaches
        .map((a) => `<h3>${esc(a.name)}</h3><p>${esc(a.description)}</p>`)
        .join(""),
      extra,
    ].join("");
  }
  if (subpage === "exercises" && "keyBenefits" in content) {
    return [
      `<p>${esc(content.intro)}</p>`,
      `<h2>Key benefits</h2>`,
      `<ul>${content.keyBenefits.map((s) => `<li>${esc(s)}</li>`).join("")}</ul>`,
      extra,
    ].join("");
  }
  if (subpage === "diet" && "foodsToFavor" in content) {
    return [
      `<p>${esc(content.intro)}</p>`,
      `<h2>Foods to favour</h2>`,
      `<ul>${content.foodsToFavor.map((s) => `<li>${esc(s)}</li>`).join("")}</ul>`,
      `<h2>Foods to limit</h2>`,
      `<ul>${content.foodsToLimit.map((s) => `<li>${esc(s)}</li>`).join("")}</ul>`,
      extra,
    ].join("");
  }
  return `<p>${esc("intro" in content ? content.intro : "")}</p>${extra}`;
}

const data: Record<
  string,
  {
    title: string;
    description: string;
    question: string;
    answer: string;
    breadcrumb: string;
    about: string;
    bodyHtml: string;
    faqs: { q: string; a: string }[];
    reviewStatus?: string;
    summaryReviewNote?: string;
    sources?: {name: string; url: string}[];
    keyTakeaways?: string[];
  }
> = {};

for (const [slug, pages] of Object.entries(conditionSubpages)) {
  const cond = conditionBySlug.get(slug);
  if (!cond) continue;
  for (const subpage of subpageSlugs) {
    // Consolidated into the parent page: no static head data, so the
    // redirect stub is what crawlers see for the retired URL.
    if (isRetiredConditionSubpage(slug, subpage)) continue;
    const sub = pages[subpage];
    const faqs = buildSubpageFaqs(cond.name, cond.shortName, subpage, slug);
    const route = `/conditions/${slug}/${subpage}`;
    data[route] = {
      // Fit to the live limits (title 60 / description 155) at source, so
      // normalizeStaticMeta downstream is a no-op for this layer.
      title: fitSeoTitle(
        `${pageTitle(slug, cond.name, subpage)} | Living With Arthritis`,
        { brand: false },
      ),
      description: fitSeoDescription(pageDescription(slug, cond.name, subpage)),
      question: sub.headline,
      answer: "quickAnswer" in sub && sub.quickAnswer ? sub.quickAnswer : sub.intro,
      breadcrumb: sub.headline,
      about: cond.name,
      bodyHtml: (slug === "juvenile-arthritis" ? childSafetyBodyHtml() : "") + bodyHtml(cond.name, subpage, sub),
      ...(slug === "juvenile-arthritis" ? {reviewStatus: "pending", summaryReviewNote: childSafety.pending, sources: childSafety.sources.map(s => ({name: s.label, url: s.url}))}
        : revisedSinceReview(route) ? {reviewStatus: "pending", summaryReviewNote: `Editorial safety update: ${revisedSinceReview(route)}. Awaiting separate clinical review. Earlier review dates do not attest to this revision.`}
        : {}),
      faqs: faqs.map((f) => ({ q: f.question, a: f.answer })),
      ...("keyTakeaways" in sub && (sub.keyTakeaways?.length ?? 0) >= 3
        ? { keyTakeaways: sub.keyTakeaways }
        : {}),
    };
  }
}

writeFileSync(OUT, `${JSON.stringify(data, null, 2)}\n`);
console.log(
  `[condition-head-data] wrote ${Object.keys(data).length} condition subpages -> ${OUT}`,
);
