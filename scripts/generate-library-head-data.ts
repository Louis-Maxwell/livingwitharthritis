import { correctLibraryCopy } from "../src/data/libraryCopyCorrections";
// Builds scripts/library-head-data.json from reviewed library topics
// (src/data/healthTopics.ts) plus unique SEO overlays. inject-canonicals.mjs
// bakes this into the first HTML response so /library/:slug is not a
// "Library — slug" teaser (the Soft 404 pattern GSC rejected on 12 Sep 2026).

import { LIBRARY_ANSWER_CAPSULES } from "../src/data/libraryAnswerCapsules";
import { writeFileSync } from "node:fs";
import { resolve } from "node:path";
import { fileURLToPath } from "node:url";
import { healthTopics, type HealthTopicSection } from "../src/data/healthTopics";
import { getLibraryTopicSeo, type ExtraSection } from "../src/data/libraryTopicSeo";
import { exactRedirectPathSet } from "./seo-redirect-map.mjs";
import { LIBRARY_META_DESCRIPTIONS } from "../src/data/libraryMetaDescriptions";
import { fitSeoDescription, fitSeoTitle } from "../src/lib/technicalSeo.mjs";

const OUT = resolve("scripts/library-head-data.json");

function esc(value: string): string {
  return String(value)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;");
}

function sectionHtml(section: HealthTopicSection | ExtraSection): string {
  const paras = section.body
    ? section.body
        .split("\n\n")
        .map((p) => p.trim())
        .filter(Boolean)
        .map((p) => `<p>${esc(correctLibraryCopy(p))}</p>`)
        .join("")
    : "";
  const table = section.table
    ? `<table>${section.table.caption ? `<caption>${esc(section.table.caption)}</caption>` : ""}<thead><tr>${section.table.headers
        .map((h) => `<th>${esc(h)}</th>`)
        .join("")}</tr></thead><tbody>${section.table.rows
        .map((row) => `<tr>${row.map((cell, i) => (i === 0 ? `<th>${esc(cell)}</th>` : `<td>${esc(cell)}</td>`)).join("")}</tr>`)
        .join("")}</tbody></table>`
    : "";
  const bullets =
    section.bullets && section.bullets.length > 0
      ? `<ul>${section.bullets.map((b) => `<li>${esc(b)}</li>`).join("")}</ul>`
      : "";
  const afterBullets = "afterBullets" in section && section.afterBullets
    ? `<p>${esc(section.afterBullets)}</p>`
    : "";
  return `<h2>${esc(section.heading)}</h2>${paras}${table}${bullets}${afterBullets}`;
}

export function buildLibraryHeadData() {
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
      faqs?: { q: string; a: string }[];
    }
  > = {};

  const seen = new Set<string>();
  for (const topic of healthTopics) {
    if (seen.has(topic.slug)) continue;
    seen.add(topic.slug);
    const route = `/library/${topic.slug}`;
    if (exactRedirectPathSet().has(route)) continue;

    const seo = getLibraryTopicSeo(topic.slug);
    const heading = seo?.h1 ?? topic.title;
    const title = fitSeoTitle(
      seo?.title ?? `${topic.title} | Living With Arthritis`,
      { brand: false },
    );
    const description = fitSeoDescription(
      seo?.description ||
        LIBRARY_META_DESCRIPTIONS[topic.slug] ||
        topic.subtitle ||
        `${topic.title} — plain-English information from Living With Arthritis.`,
    );
    const extra = seo?.extraSections ?? [];
    // Mirror the visible FAQ section LibraryTopic.tsx renders from the same
    // seo.faqs, so FAQPage schema answers are verbatim in the static body
    // even when a section heading repeats a FAQ question.
    const faqHtml =
      seo?.faqs && seo.faqs.length > 0
        ? `<h2>Frequently asked questions</h2>${seo.faqs
            .map((f) => `<h3>${esc(f.q)}</h3><p>${esc(f.a)}</p>`)
            .join("")}`
        : "";
    const hipPainSources =
      topic.slug === "hip-pain"
        ? `<h2>Sources and references</h2><ul><li><a href="https://www.nhs.uk/symptoms/hip-pain/">NHS: Hip pain in adults</a>. "There are lots of possible causes of hip pain. It might be caused by a sudden injury or a longer-lasting problem such as arthritis." The NHS advises seeing a GP if "hip pain is stopping you doing normal activities or affecting your sleep". Page last reviewed 20 November 2025.</li><li><a href="https://www.nhs.uk/conditions/bursitis/">NHS: Bursitis</a>. "Bursitis can affect any joint, but it's most common in the shoulders, hips, elbows or knees."</li><li><a href="https://www.nhs.uk/conditions/osteoarthritis/">NHS: Osteoarthritis</a>. "Almost any joint can be affected by osteoarthritis, but the condition most often causes problems in the knees, hips and small joints of the hands."</li><li><a href="https://www.nice.org.uk/guidance/ng226/chapter/Recommendations">NICE NG226: Osteoarthritis in over 16s</a>. "the core treatments for the condition are therapeutic exercise and weight management (if appropriate), along with information and support."</li></ul>`
        : "";
    const sourcesHtml = seo?.sources?.length
      ? `<h2>Official sources</h2><ul>${seo.sources.map(({ name, url }) =>
          `<li><a href="${esc(url).replace(/"/g, "&quot;")}">${esc(name)}</a></li>`).join("")}</ul>`
      : "";
    const bodyHtml =
      [...topic.sections, ...extra].map(sectionHtml).join("") + hipPainSources + faqHtml + sourcesHtml;

    data[route] = {
      title,
      description,
      question: heading,
      answer: LIBRARY_ANSWER_CAPSULES[topic.slug],
      breadcrumb: topic.title,
      about: topic.title,
      bodyHtml,
      ...(seo?.faqs && seo.faqs.length > 0 ? { faqs: seo.faqs } : {}),
    };
  }
  return data;
}

function isDirectRun() {
  const entry = process.argv[1];
  if (!entry) return false;
  try {
    return fileURLToPath(import.meta.url) === resolve(entry);
  } catch {
    return /generate-library-head-data\.ts$/.test(entry);
  }
}

if (isDirectRun()) {
  const data = buildLibraryHeadData();
  writeFileSync(OUT, `${JSON.stringify(data, null, 2)}\n`);
  console.log(
    `[library-head-data] wrote ${Object.keys(data).length} library topics -> ${OUT}`,
  );
                    }
