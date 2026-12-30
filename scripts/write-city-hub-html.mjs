#!/usr/bin/env node
/**
 * Post-build: write a unique indexable document at each real city hub
 * (`/arthritis-support/{slug}`) so Lovable's SPA fallback cannot serve
 * the homepage title/OG on those URLs.
 *
 * Known city hubs are index,follow and listed in the sitemap. Unknown
 * cities are not written — generate-404.mjs / host 404 owns junk slugs.
 * City×condition URLs 301 to the city hub (see seo-redirect-map.mjs).
 */
import { mkdirSync, writeFileSync, existsSync, readFileSync } from "node:fs";
import { dirname, join, resolve } from "node:path";
import { fileURLToPath } from "node:url";
import { CITY_HUBS, SITE } from "./seo-redirect-map.mjs";

// Near-duplicate city templates Google never crawled: noindex,follow and out of the sitemap.
const ROUTE_NOINDEX = new Set(JSON.parse(readFileSync(resolve("src/data/route-noindex.json"), "utf8")));
const CITY_PILOT = JSON.parse(readFileSync(resolve("src/data/city-pilot.json"), "utf8"));
import { normalizeStaticMeta } from "./lib/meta-lengths.mjs";
import { finalizeTechnicalHead } from './lib/technical-head.mjs';
import { patchEnglishAlternates } from './lib/english-alternates.mjs';

// Each hub's own rendered content (scripts/snapshot-rendered-bodies.mjs).
const RENDERED_BODIES_FILE = resolve("scripts/data/rendered-bodies.json");
const RENDERED_BODIES = existsSync(RENDERED_BODIES_FILE)
  ? JSON.parse(readFileSync(RENDERED_BODIES_FILE, "utf8")) : {};
// Keep city templates aligned with the referral-information destination.
for (const route of Object.keys(RENDERED_BODIES)) {
  RENDERED_BODIES[route] = RENDERED_BODIES[route].replace(/<a href="\/tools\/waiting-time">[\s\S]*?<\/a>/g, '<a href="/tools/waiting-time"><p>Referral information</p><h3>Rheumatology referral information</h3><p>Check your referral and find out who to contact while you wait.</p></a>');
}

// The four /uk/:city/:service pages were merged into their city hubs on
// 29 Dec 2026 (Google crawled all 99 and indexed none). Their content now
// ships inside the hub document, flattened to JSON by
// scripts/generate-city-service-sections.ts so plain node can render it.
const CITY_SERVICE_SECTIONS_FILE = resolve("scripts/data/city-service-sections.json");
const CITY_SERVICE_SECTIONS = existsSync(CITY_SERVICE_SECTIONS_FILE)
  ? JSON.parse(readFileSync(CITY_SERVICE_SECTIONS_FILE, "utf8")) : {};

function cityServiceSectionsHtml(city) {
  const sections = CITY_SERVICE_SECTIONS[city.slug];
  if (!sections) return "";
  const blocks = Object.entries(sections).map(([service, s]) => {
    const tips = s.tips.map((t) => `<li>${escapeHtml(t)}</li>`).join("");
    return `<section id="city-service-${escapeHtml(service)}">` +
      `<h3>${escapeHtml(s.label)} in ${escapeHtml(city.name)}</h3>` +
      `<p>${escapeHtml(s.summary)}</p>` +
      `<ul>${tips}</ul>` +
      `<p><a href="${escapeHtml(s.ctaPath)}">${escapeHtml(s.ctaLabel)}</a></p>` +
      `</section>`;
  }).join("\n        ");
  return `<section><h2>Arthritis services and support in ${escapeHtml(city.name)}</h2>` +
    `<p>Four routes cover most of what people in ${escapeHtml(city.name)} ask us about. Each section names the local services to ask for and links to the national guide that explains it in full.</p>` +
    `\n        ${blocks}</section>`;
}

const DIST = resolve("dist");

const DISCLAIMER =
  "Educational information for people in the UK living with arthritis — not a diagnosis or personal medical advice. Check medicines and exercises with your GP, pharmacist or rheumatology team.";

function escapeHtml(s) {
  return String(s)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

function assetTagsFromIndex(indexHtml) {
  return [
    ...indexHtml.matchAll(/<link[^>]+rel=["']stylesheet["'][^>]*>/gi),
    ...indexHtml.matchAll(/<link[^>]+rel=["']modulepreload["'][^>]*>/gi),
    ...indexHtml.matchAll(/<script[^>]+type=["']module["'][^>]*><\/script>/gi),
  ]
    .map((m) => `    ${m[0]}`)
    .join("\n");
}

// Snapshot bodies predate the pilot: drop unsourced population figures and the
// uniform review date so static HTML cannot contradict the React page.
function sanitizeCityBody(html, slug) {
  let out = html.replace(/<(\/?)h1\b/gi, "<$1h2");
  out = out.replace(/<p[^>]*>\s*Population:[^<]*<\/p>/gi, "");
  out = out.replace(/<p[^>]*>\s*Last reviewed[\s\S]*?<\/p>/gi, "");
  if (CITY_PILOT[slug]) {
    // Pilot pages get verified content below; drop snapshot local-resource
    // lists and generic trust links that may name unverified services.
    out = out.replace(/<section[^>]*>[\s\S]*?Local Resources in[\s\S]*?<\/section>/i, "");
  }
  return out;
}

function pilotSectionHtml(slug) {
  const pilot = CITY_PILOT[slug];
  if (!pilot) return "";
  const paras = pilot.paragraphs.map((t) => `<p>${escapeHtml(t)}</p>`).join("\n        ");
  const sources = pilot.sources.map((src) =>
    `<li><a href="${escapeHtml(src.url)}" target="_blank" rel="noopener noreferrer">${escapeHtml(src.name)}</a></li>`).join("");
  return `<section><h2>${escapeHtml(pilot.heading)}</h2>${paras}` +
    `<p><strong>Referral route:</strong> ${escapeHtml(pilot.referralNote)}</p>` +
    `<p>Local service details checked against these sources on <time datetime="${pilot.checkedAt}">${pilot.checkedAt}</time>.</p>` +
    `<ul>${sources}</ul></section>`;
}

/** Root Organization/WebSite scripts from index.html, so the city hub's
 * publisher/isPartOf @id references resolve for non-JS crawlers instead of
 * dangling. Same id'd static copies every other route ships. */
export function rootSchemaScripts(indexHtml) {
  const source = indexHtml ?? readFileSync(resolve("index.html"), "utf8");
  return [...source.matchAll(/<script id="root-(?:organization|website)-jsonld"[^>]*>[\s\S]*?<\/script>/g)]
    .map((m) => `    ${m[0]}`)
    .join("\n");
}

export function buildCityHubHtml(city, assetTags = "", rootSchema = rootSchemaScripts()) {
  const { title, description } = normalizeStaticMeta({
    title: `Arthritis Support in ${city.name} | Living With Arthritis`,
    description: city.description ||
      `Arthritis support information for people in ${city.name} from Living With Arthritis, a national UK charity.`,
  });
  const path = `/arthritis-support/${city.slug}`;
  const abs = `${SITE}${path}`;
  const regionBit = city.region ? ` (${escapeHtml(city.region)})` : "";
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "WebPage",
    name: `Arthritis Support in ${city.name}`,
    description,
    url: abs,
    isPartOf: { "@id": `${SITE}/#website` },
    about: {
      "@type": "Place",
      name: city.name,
      ...(city.region ? { containedInPlace: { "@type": "AdministrativeArea", name: city.region } } : {}),
    },
    publisher: { "@id": `${SITE}/#organization` },
    inLanguage: "en-GB",
  };
  const breadcrumbs = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: `${SITE}/` },
      { "@type": "ListItem", position: 2, name: "Arthritis support", item: `${SITE}/arthritis-support` },
      { "@type": "ListItem", position: 3, name: city.name, item: abs },
    ],
  };
  const html = `<!DOCTYPE html>
<html lang="en-GB">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <title>${escapeHtml(title)}</title>
    <meta name="description" content="${escapeHtml(description)}" />
    <meta name="robots" content="${ROUTE_NOINDEX.has(`/arthritis-support/${city.slug}`) ? "noindex, follow" : "index, follow"}" />
    <link rel="canonical" href="${abs}" />
    <meta property="og:title" content="${escapeHtml(`Arthritis Support in ${city.name}`)}" />
    <meta property="og:description" content="${escapeHtml(description)}" />
    <meta property="og:url" content="${abs}" />
    <meta property="og:type" content="website" />
    <meta property="og:site_name" content="Living With Arthritis" />
    <meta property="og:locale" content="en_GB" />
    <meta property="og:image" content="https://livingwitharthritis.org.uk/og/landing-share.png" />
    <meta property="og:image:width" content="1200" />
    <meta property="og:image:height" content="630" />
    <meta property="og:image:alt" content="${escapeHtml(`Arthritis support in ${city.name} from Living With Arthritis`)}" />
    <meta name="twitter:card" content="summary_large_image" />
    <meta name="twitter:image" content="https://livingwitharthritis.org.uk/og/landing-share.png" />
    <meta name="twitter:title" content="${escapeHtml(`Arthritis Support in ${city.name}`)}" />
    <meta name="twitter:description" content="${escapeHtml(description)}" />
${rootSchema}
    <script type="application/ld+json">${JSON.stringify(jsonLd)}</script>
    <script type="application/ld+json">${JSON.stringify(breadcrumbs)}</script>
    <link rel="icon" type="image/svg+xml" href="/favicon.svg" />
${assetTags}
  
  </head>
  <body>
    <a href="#main-content">Skip to main content</a>
    <div id="root">
      <main id="main-content" role="main" tabindex="-1" style="max-width:42rem;margin:0 auto;padding:4rem 1.5rem;font-family:Inter,system-ui,sans-serif;">
        <h1>Arthritis Support in ${escapeHtml(city.name)}</h1>
        ${sanitizeCityBody(RENDERED_BODIES[`/arthritis-support/${city.slug}`] || `<p>${escapeHtml(description)}</p>`, city.slug)}
        ${pilotSectionHtml(city.slug)}
        ${cityServiceSectionsHtml(city)}
        <p>Living With Arthritis is a <strong>UK national charity</strong> offering free educational guides for people in ${escapeHtml(city.name)}${regionBit} and across the country. We do not run a local clinic list on this page — use the hubs below for evidence-based information, then speak with your GP or rheumatology team about local care.</p>
        <ul>
          <li><a href="/exercises">Exercise hub</a> — joint-friendly movement guides</li>
          <li><a href="/conditions/rheumatoid-arthritis">Rheumatoid arthritis</a></li>
          <li><a href="/conditions/osteoarthritis">Osteoarthritis</a></li>
          <li><a href="/guides/benefits-pip">PIP &amp; benefits guidance</a></li>
          <li><a href="/arthritis-support">All city support hubs</a></li>
          <li><a href="/contact">Contact the charity</a></li>
        </ul>
        <p role="note">${escapeHtml(DISCLAIMER)} <a href="/disclaimer">Full medical disclaimer</a>.</p>
      </main>
    </div>
  </body>
</html>
`;
  return finalizeTechnicalHead(patchEnglishAlternates(html, path, SITE),
    path, { title, description }, SITE);
}

export function writeCityHubHtml(distDir = DIST) {
  const indexPath = join(distDir, "index.html");
  const assetTags = existsSync(indexPath)
    ? assetTagsFromIndex(readFileSync(indexPath, "utf8"))
    : "";
  let written = 0;
  for (const city of CITY_HUBS) {
    const file = join(distDir, "arthritis-support", city.slug, "index.html");
    mkdirSync(dirname(file), { recursive: true });
    writeFileSync(file, buildCityHubHtml(city, assetTags));
    written++;
  }
  return { written };
}

function isDirectRun() {
  const entry = process.argv[1];
  if (!entry) return false;
  try {
    return fileURLToPath(import.meta.url) === resolve(entry);
  } catch {
    return /write-city-hub-html\.mjs$/.test(entry);
  }
}

if (isDirectRun()) {
  if (!existsSync(join(DIST, "index.html"))) {
    console.warn("[city-hub-html] dist/index.html missing — skipping");
    process.exit(0);
  }
  const { written } = writeCityHubHtml();
  console.log(`[city-hub-html] wrote ${written} unique indexable city hub documents under dist/`);
}
