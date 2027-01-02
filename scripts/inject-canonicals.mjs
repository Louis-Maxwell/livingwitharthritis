import { buildArticleVisuals } from "../src/lib/articleImagePresentation.mjs";
import { APPROVED_HUB_HEADS, preferRenderedBody } from "./lib/approved-hubs.mjs";
// Post-build: emit per-route static HTML with the correct
// <meta property="og:url">, titles, descriptions, FAQ JSON-LD and
// unique article bodies so non-JS crawlers (Semrush, Bing, social
// previewers, GPTBot, OAI-SearchBot) see each sitemap URL as itself,
// not as the homepage shell. One self-referencing <link rel="canonical">
// is written per route.
//
// AI-VISIBILITY UPGRADE: for routes listed in scripts/ai-head-data.json,
// this script also rewrites the static <title>, meta description and
// og/twitter title+description, and injects per-route JSON-LD
// (MedicalWebPage/Article + BreadcrumbList + FAQPage) directly into the
// static HTML. This matters because most AI crawlers (GPTBot,
// OAI-SearchBot, ClaudeBot, PerplexityBot, Google-Extended, CCBot) do
// NOT execute JavaScript — react-helmet-async structured data is
// invisible to them. Baking it into the build output makes every key
// page fully legible and citable to answer engines with zero runtime cost.
//
// Reads routes from public/sitemap.xml (covers every page in the
// sitemap) plus the curated PRERENDER_ROUTES list as a fallback.
// Copies dist/index.html into dist/<route>/index.html with the head
// rewritten and a unique article body. Keeps a Puppeteer snapshot only
// when it already contains the full article; thin homepage shells are
// rebuilt so Google does not see a Soft 404. Existing full-article files
// still get a lightweight share-meta patch (title / description / og:image)
// from ai/blog/condition head-data — so regenerating blog-head-data.json
// and re-running this script refreshes crawler meta without a full vite build.

import { readFileSync, existsSync, mkdirSync } from "node:fs";
import { trimDescription } from "./route-head-fallback.mjs";
import { withReviewRecord } from "./lib/review-records.mjs";
import { patchEnglishAlternates } from "./lib/english-alternates.mjs";
import { aboutShareMeta, finalizeTechnicalHead } from './lib/technical-head.mjs';
import { canonicalPath, cleanJsonLd, fitSeoTitle, isHealthAdviceGuide } from '../src/lib/technicalSeo.mjs';
import { writeFileAtomicSync } from "./lib/atomic-write.mjs";
import { normalizeStaticMeta } from "./lib/meta-lengths.mjs";
import { articleJsonLd, ensureArticleJsonLd } from "./article-jsonld.mjs";
import { resolve, join, dirname } from "node:path";
import { fileURLToPath } from "node:url";
import { PRERENDER_ROUTES } from "./prerender-routes.mjs";
import { deriveHeadData } from "./route-head-fallback.mjs";
import {
  buildStaticArticleInner,
  embedArticleJson,
  stripDocumentBodyBloat,
  htmlHasFullArticle,
  replaceSeoFallback,
  stripToText,
} from "./static-article-html.mjs";
import { isRedirectedPath, rewriteRedirectedHrefs } from "./lib/internal-href.mjs";
import { topUpInternalLinks, uniqueInternalLinks, INTERNAL_LINK_TARGET, TOP_UP_CANDIDATES } from "./lib/internal-link-topup.mjs";
import { exactRedirectPathSet, CITY_HUBS, CITY_SLUGS } from "./seo-redirect-map.mjs";

import { PIP_DIARY_FAQS } from "../src/data/benefitsGuides/pipDiaryContent.ts";
import { PET_ARTICLES } from "../src/data/pets-arthritis.generated.ts";
import { getComparisonArticle } from "../src/data/comparison-content.ts";
import { OARA_COMPARISON_ROUTE, OARA_COMPARISON_SOURCES } from "../src/data/oaraComparisonSources.ts";
import { familyStaticContent } from "../src/data/familyStaticBodies.ts";
const PET_ARTICLE_TITLES = new Map(PET_ARTICLES.map(({ slug, title }) => [`/pets/${slug}`, title]));
const PRIORITY_PAGE_FAQS = JSON.parse(readFileSync(resolve("src/data/priorityPageFaqs.json"), "utf8"));
const TECHNICAL_PAGES = JSON.parse(readFileSync(resolve("src/data/priorityPageTechnical.json"), "utf8"));
const BASE = "https://livingwitharthritis.org.uk";
// Glossary routes with no written definition yet (66 at 26 Dec 2026) render
// a noindex placeholder in React, but had no static document, so a non-JS
// crawler saw the homepage shell (duplicate/soft-404). They get their own
// noindex static head below; no definition is invented for them.
const GLOSSARY_WRITTEN = new Set(
  [...readFileSync(resolve("src/data/glossary-content.ts"), "utf8")
    .matchAll(/^\s{2}"([a-z0-9-]+)":\s*\{/gm)].map((m) => m[1]),
);
const GLOSSARY_UNWRITTEN_ROUTES = [
  ...readFileSync(resolve("src/data/glossary-routes.generated.ts"), "utf8")
    .matchAll(/"(\/glossary\/[^"]+)"/g),
].map((m) => m[1]).filter((route) => !GLOSSARY_WRITTEN.has(route.replace("/glossary/", "")));
const GLOSSARY_UNWRITTEN = new Set(GLOSSARY_UNWRITTEN_ROUTES);
const DIST = resolve("dist");
const SRC = join(DIST, "index.html");
const AI_DATA_PATH = resolve("scripts/ai-head-data.json");
const BLOG_DATA_PATH = resolve("scripts/blog-head-data.json");
const CONDITION_DATA_PATH = resolve("scripts/condition-head-data.json");
const LIBRARY_DATA_PATH = resolve("scripts/library-head-data.json");
const HUB_GUIDE_DATA_PATH = resolve("scripts/hub-guide-head-data.json");
const INTERNATIONAL_LEXICON = JSON.parse(readFileSync(resolve("src/data/international-lexicon.json"), "utf8"));
const PRIORITY_ANSWERS = JSON.parse(readFileSync(resolve("src/data/priority-direct-answers.json"), "utf8"));
// slug -> hero file, the same map src/lib/articleImages.ts uses for the
// rendered cover. Used to preload the article LCP image from static HTML.
const BLOG_COVER_MAP = JSON.parse(readFileSync(resolve("src/data/blog-cover-map.generated.json"), "utf8"));
// Priority-page entity data (about codes / sameAs, reviewedBy, citations).
const GEO_PAGE_SCHEMA_PATH = resolve("src/data/geo-page-schema.json");

const articleImageMetadata = {
  altOverrides: JSON.parse(readFileSync(resolve("src/data/cover-alt-overrides.json"), "utf8")),
  credits: JSON.parse(readFileSync(resolve("src/data/cover-credits.generated.json"), "utf8")),
  reviewed: JSON.parse(readFileSync(resolve("src/data/blog-reviewed-images.json"), "utf8")),
};

const template = existsSync(SRC) ? readFileSync(SRC, "utf8") : "";

const readJson = (path) =>
  existsSync(path) ? JSON.parse(readFileSync(path, "utf8").replaceAll(
    "https://www.nhsinform.scot/waiting-times/outpatient-waiting-times/",
    "https://www.nhsinform.scot/care-support-and-rights/health-rights/access/nhs-scotland-waiting-times",
  )) : {};

// Vite build manifest (build.manifest in vite.config.ts). Used to preload a
// route's own chunk from its static HTML so it downloads alongside the entry
// bundle instead of only after the entry has run. Only the route chunk
// itself is preloaded: preloading its full static-import closure put 56
// modulepreload tags (~241 KB gzip) on every blog article, competing with
// the entry bundle and LCP image before paint. The route's dependencies
// still download in parallel via Vite's runtime preload helper when the
// router imports the route.
const VITE_MANIFEST = readJson(join(DIST, ".vite", "manifest.json"));
const BLOG_POST_ENTRY = "src/pages/BlogPost.tsx";
// One entry per high-traffic route template, not the transitive import graph.
const CRITICAL_ROUTE_ENTRIES = {
  "/arthritis": "src/pages/ApprovedArthritisHub.tsx",
  "/blog": "src/pages/BlogIndex.tsx",
  "/blog-hub": "src/pages/BlogHub.tsx",
  "/conditions/osteoarthritis": "src/pages/conditions/Osteoarthritis.tsx",
  "/exercises": "src/pages/ExerciseHub.tsx",
  "/guides": "src/pages/GuidesHub.tsx",
  "/guides/arthritis-pain-relief": "src/pages/guides/ArthritisPainRelief.tsx",
  "/health-tools": "src/pages/HealthTools.tsx",
  "/helpline": "src/pages/support/Helpline.tsx",
  "/library": "src/pages/Library.tsx",
  "/resource-centre": "src/pages/ResourceCentre.tsx",
  "/search": "src/pages/SearchPage.tsx",
  "/self-help": "src/pages/SelfHelpTool.tsx",
  "/symptoms": "src/pages/ApprovedArthritisHub.tsx",
};

/** The route's own chunk as a /assets/... URL (critical preload only). */
export function chunkPreloadUrls(manifest, entry) {
  const chunk = manifest[entry];
  return chunk?.file ? [`/${chunk.file}`] : [];
}

/** Adds modulepreload links for `urls` that the HTML does not already load. */
export function addModulePreloads(html, urls) {
  const missing = urls.filter((url) => !html.includes(`"${url}"`));
  if (missing.length === 0) return html;
  const links = missing.map((url) => `<link rel="modulepreload" crossorigin href="${url}">`).join("\n    ");
  return html.replace(/<\/head>/i, `    ${links}\n</head>`);
}

// Author/reviewer bio pages: real named heads built from the same reviewed
// records the React page renders, so E-E-A-T signals survive without JS.
function authorHeadData() {
  const records = readJson(resolve("src/data/medical-authors.json"));
  const out = {};
  for (const record of Object.values(records)) {
    if (!record?.slug || !record?.name) continue;
    const clean = (value) =>
      typeof value === "string" && !value.includes("[PLACEHOLDER") ? value : "";
    const credential = clean(record.credential);
    const bio = clean(record.bio);
    for (const prefix of ["authors", "reviewers"]) {
      const label = prefix === "reviewers" ? "Medical reviewer" : "Author";
      // /authors/x and /reviewers/x are separate URLs, so their head and
      // opening paragraph must differ — otherwise they read as duplicates.
      const role =
        prefix === "reviewers"
          ? `Medical reviewer profile`
          : `Author profile`;
      out[`/${prefix}/${record.slug}`] = {
        title: `${record.name} — ${label} | Living With Arthritis`,
        description: trimDescription(
          `${role}: ${record.name}, ${record.title}${credential ? ` (${credential})` : ""}. ${bio}`
            .replace(/\s+/g, " "),
        ),
        question: `${record.name} — ${label.toLowerCase()} profile`,
        answer: [
          prefix === "reviewers"
            ? `${record.name} medically reviews Living With Arthritis content as a ${record.title}${credential ? ` (${credential})` : ""}, supporting documented clinical review and source checks.`
            : `${record.name} writes Living With Arthritis guides as a ${record.title}${credential ? ` (${credential})` : ""}, drawing on day-to-day UK musculoskeletal practice.`,
          bio,
        ]
          .filter(Boolean)
          .join(" "),
        breadcrumb: `${record.name} (${label.toLowerCase()})`,
      };
    }

  }
  return out;
}

/**
 * Merge head-data layers PER ROUTE (later layers win field-by-field).
 *
 * Bug fixed here (Sep 2026): the layers used to be combined with a
 * top-level object spread, so a curated ai-head-data.json entry for a
 * blog route (title/description/question/answer only) replaced the whole
 * generated blog entry — dropping `article`, `faqs`, `updatedAt` and
 * `ogImage`. Those routes then shipped a ~40-word static fallback
 * (question + answer) instead of the full article body. Merging per route
 * keeps curated titles/answers while preserving the generated body.
 */
export function mergeHeadLayers(...layers) {
  const out = {};
  for (const layer of layers) {
    if (!layer || typeof layer !== "object") continue;
    for (const [route, entry] of Object.entries(layer)) {
      if (!entry || typeof entry !== "object") continue;
      const prev = out[route];
      const merged = prev ? { ...prev } : {};
      for (const [key, value] of Object.entries(entry)) {
        // Never let an empty curated value wipe a generated one.
        if (value === undefined || value === null || value === "") continue;
        if (Array.isArray(value) && value.length === 0 && merged[key]) continue;
        merged[key] = value;
      }
      out[route] = merged;
    }
  }
  return out;
}


// Curated entries win over auto-generated blog/author entries; all of them
// win over the slug-derived fallback applied in headDataFor().
// Runtime AEO layer: src/data/page-aeo.ts is the question/answer/FAQ content
// that <AeoEnhancement> renders visibly on its routes, so it is layered last
// to keep the static crawler head byte-identical with what the page shows.
// Empty fields are omitted so richer build-side data (e.g. a page's own
// visible FAQ set mirrored in ai-head-data.json) is never wiped.
import { medicalEntityForRoute } from "../src/lib/routeSchema.ts";
import { PAGE_AEO } from "../src/data/page-aeo.ts";
import { OSTEOARTHRITIS_FAQS } from "../src/data/osteoarthritisFaqs.ts";
import { STANDALONE_ANSWER_CAPSULES } from "../src/data/standaloneAnswerCapsules.ts";
const STANDALONE_ANSWER_LAYER = Object.fromEntries(Object.entries(STANDALONE_ANSWER_CAPSULES).map(([route, answer]) => [route, { answer }]));
import { LIBRARY_ANSWER_CAPSULES } from "../src/data/libraryAnswerCapsules.ts";
const LIBRARY_ANSWER_LAYER = Object.fromEntries(Object.entries(LIBRARY_ANSWER_CAPSULES).map(([slug, answer]) => [`/library/${slug}`, { answer }]));
import { conditionSubpages, isRetiredConditionSubpage, subpageLabel, liveSubpageSlugsFor } from "../src/data/conditionSubpages.ts";
const CONDITION_ANSWER_LAYER = Object.fromEntries(Object.entries(conditionSubpages).flatMap(([condition, sections]) => Object.entries(sections).filter(([section]) => !isRetiredConditionSubpage(condition, section)).map(([section, data]) => [`/conditions/${condition}/${section}`, { answer: data.intro }])));
import { ROUTE_TITLE_OVERRIDES } from "../src/data/routeTitleOverrides.ts";
const EDITORIAL_TITLE_LAYER = Object.fromEntries(Object.entries(ROUTE_TITLE_OVERRIDES).map(([route, title]) => [route, { title }]));
import { exerciseJointPages } from "../src/data/exerciseJointMatrix.ts";
import { EXERCISE_URGENT_ADVICE, EXERCISE_EMERGENCY_ADVICE, EXERCISE_ROUTINE_ADVICE } from "../src/data/exerciseSafety.ts";
const EXERCISE_JOINT_BY_ROUTE = new Map(exerciseJointPages.map((page) => [`/exercises/${page.slug}`, page]));
const EXERCISE_ANSWER_LAYER = Object.fromEntries([...EXERCISE_JOINT_BY_ROUTE].map(([route, page]) => [route, { answer: page.intro }]));
const PAGE_AEO_LAYER = Object.fromEntries(
  Object.entries(PAGE_AEO).map(([route, page]) => [
    route,
    {
      ...(page.question ? { question: page.question } : {}),
      ...(page.answer ? { answer: page.answer } : {}),
      ...(Array.isArray(page.faqs) && page.faqs.length ? { faqs: page.faqs } : {}),
      // Key takeaways render visibly via <AeoEnhancement>; layer them too
      // so the static body carries the same box (static-article-html.mjs).
      ...(Array.isArray(page.takeaways) && page.takeaways.length >= 3 ? { keyTakeaways: page.takeaways } : {}),
      ...(page.takeawaysHeading ? { takeawaysHeading: page.takeawaysHeading } : {}),
    },
  ]),
);
const CHILD_HEAD_DATA = readJson(resolve("scripts/child-health-head-data.json"));
const CONDITION_HEAD_DATA = readJson(CONDITION_DATA_PATH);
const HUB_GUIDE_DATA = readJson(HUB_GUIDE_DATA_PATH);
const NICE_SAFETY = readJson(resolve("scripts/nice-safety-overrides.json"));
const AI_DATA = mergeHeadLayers(
  readJson(BLOG_DATA_PATH),
  readJson(CONDITION_DATA_PATH),
  readJson(LIBRARY_DATA_PATH),
  HUB_GUIDE_DATA,
  readJson(resolve("scripts/editorial-head-data.json")),
  authorHeadData(),
  readJson(resolve("scripts/route-head-curated.json")),
  readJson(AI_DATA_PATH),
  readJson(resolve("scripts/transparency-head-overrides.json")),
  PAGE_AEO_LAYER,
  EXERCISE_ANSWER_LAYER,
  CONDITION_ANSWER_LAYER,
  LIBRARY_ANSWER_LAYER,
  STANDALONE_ANSWER_LAYER,
  EDITORIAL_TITLE_LAYER,
  readJson(resolve("scripts/pip-head-overrides.json")),
  // Narrow source-checked clinical corrections override older seed answers.
  readJson(resolve("scripts/clinical-head-overrides.json")),
  // Source-checked glossary replacements must win over the older seed answers.
  // Restrict this to definitions carrying their explicit pending-review note.
  Object.fromEntries(Object.entries(readJson(resolve("scripts/editorial-head-data.json")))
    .filter(([route, entry]) => route.startsWith("/glossary/") && entry.summaryReviewNote)),
);

const BLOG_SLUGS_PATH = resolve("src/data/blog-slugs.generated.json");
const BLOG_SLUGS = new Set(
  existsSync(BLOG_SLUGS_PATH) ? readJson(BLOG_SLUGS_PATH) : [],
);
const STATIC_APP_ROUTES = new Set(appRoutes());

function blogArchiveHeadData() {
  const posts = readJson(resolve("src/content/blog/catalog.generated.json"));
  const guides = (Array.isArray(posts) ? posts : [])
    .filter((post) => BLOG_SLUGS.has(post.slug) && !isRedirectedPath(`/blog/${post.slug}`))
    .sort((a, b) => String(b.date || "").localeCompare(String(a.date || "")));
  return {
    title: "Arthritis blog archive — browse by date and topic | Living With Arthritis",
    description: "Browse the Living With Arthritis archive of published guides on exercise, joint pain, treatments, diet and everyday support.",
    question: "Browse all arthritis guides",
    answer: "Find published Living With Arthritis guides in date order. Each guide shows its own clinical-review status. Explore practical information on arthritis, exercise, diet, treatments and everyday support.",
    breadcrumb: "Blog archive",
    bodyHtml: `<p><a href="/blog">Explore guides by topic</a></p><ul>${guides.map((post) =>
      `<li><a href="/blog/${escAttr(post.slug)}">${escText(post.title)}</a>${post.date ? ` — ${escText(String(post.date).slice(0, 10))}` : ""}</li>`
    ).join("")}</ul>`,
    // Indexable collection (deliberate; see technical-seo.test.mjs), pruned
    // from the sitemap 24 Dec like the matrices: crawlable, not advertised.
    noindex: false,
  };
}

const APPROVED_KNEE_EXERCISE_COPY = readJson(resolve("src/data/approvedKneeExerciseCopy.json"));
const EX_COND_SRC = readFileSync(resolve("src/data/exerciseConditionRecommendations.ts"), "utf8");
const EX_COND_JOINT_LABELS = Object.fromEntries(
  [...(EX_COND_SRC.match(/export const jointLabel[^=]*=\s*\{([\s\S]*?)\};/)?.[1] ?? "").matchAll(/(\w+):\s*"([^"]+)"/g)].map((m) => [m[1], m[2]]),
);
const EX_COND_CONDITIONS = Object.fromEntries(
  [...EX_COND_SRC.matchAll(/^\s{4}slug:\s*"([^"]+)",\s*\n\s*name:\s*"([^"]+)"/gm)].map((m) => [m[1], m[2]]),
);

const NOT_FOUND_HEAD = {
  title: "Page Not Found (404) | Living With Arthritis",
  description:
    "The page you are looking for could not be found. Search Living With Arthritis or pick a popular guide instead.",
  question: "Page not found",
  answer:
    "This URL is not a published Living With Arthritis page. Use search or the guides hub to find educational arthritis and frailty information.",
  breadcrumb: "Page not found",
  noindex: true,
};

const BLOG_CATEGORY_META = readJson(resolve("src/data/blogCategoryMeta.json"));
const BLOG_CATEGORY_LABEL_TO_KEY = {
  "Pain & flares": "pain-flares",
  "Exercise & movement": "exercise",
  Conditions: "conditions",
  "Benefits, PIP & work": "benefits-work",
  "Diet & lifestyle": "diet-lifestyle",
  "Treatments & medicines": "treatments",
  "Surgery & recovery": "surgery-recovery",
  "Carers & family": "carers-family",
  "Mental health & fatigue": "mental-health-fatigue",
};

/** Crawlable category hub: intro + every guide in the category + ItemList. */
function blogCategoryHeadData(key) {
  const meta = BLOG_CATEGORY_META[key];
  if (!meta) return null;
  const posts = readJson(resolve("src/content/blog/catalog.generated.json"));
  const guides = (Array.isArray(posts) ? posts : []).filter(
    (post) => BLOG_SLUGS.has(post.slug) && !isRedirectedPath(`/blog/${post.slug}`)
      && BLOG_CATEGORY_LABEL_TO_KEY[post.category] === key,
  );
  const label = Object.entries(BLOG_CATEGORY_LABEL_TO_KEY).find(([, k]) => k === key)?.[0] ?? key;
  const others = Object.entries(BLOG_CATEGORY_LABEL_TO_KEY).filter(([, k]) => k !== key);
  return {
    title: `${meta.title} | Living With Arthritis`,
    description: meta.description,
    question: meta.title,
    answer: meta.description,
    breadcrumb: label,
    breadcrumbParent: { name: "Blog", item: "/blog" },
    itemList: guides.map((post) => ({ name: post.title, url: `/blog/${post.slug}` })),
    bodyHtml: `<p>${escText(meta.description)}</p><ul>${guides.map((post) =>
      `<li><a href="/blog/${escAttr(post.slug)}">${escText(post.title)}</a></li>`
    ).join("")}</ul><p>More topics: ${others.map(([l, k]) => `<a href="/blog/category/${k}">${escText(l)}</a>`).join(" · ")}</p>`,
    // Category archives are noindex,follow in React (BlogCategory) and were
    // pruned from the sitemap 24 Dec; the static head must agree or Google
    // sees an indexable first response for a duplicate listing.
    noindex: true,
  };
}

function baseHeadDataFor(route, override) {
  if (override) return override;
  if (route === "/blog/archive") return blogArchiveHeadData();
  const catMatch = /^\/blog\/category\/([^/]+)$/.exec(route);
  if (catMatch) {
    return BLOG_CATEGORY_META[catMatch[1]]
      ? blogCategoryHeadData(catMatch[1])
      : NOT_FOUND_HEAD;
  }
  // Soft-404: /blog/:slug not in the published catalog must not ship
  // homepage OG or a fabricated article title.
  const blogMatch = /^\/blog\/([^/]+)$/.exec(route);
  if (blogMatch && !STATIC_APP_ROUTES.has(route) && !BLOG_SLUGS.has(blogMatch[1])) {
    return NOT_FOUND_HEAD;
  }
  // Known city hubs: unique indexable heads (write-city-hub-html overwrites body).
  // Nested city×condition / unknown cities: Page not found (never homepage OG).
  const cityMatch = /^\/arthritis-support\/([^/]+)(?:\/([^/]+))?$/.exec(route);
  if (cityMatch) {
    const [, citySlug, nested] = cityMatch;
    if (nested) return NOT_FOUND_HEAD;
    if (CITY_SLUGS.has(citySlug)) {
      const city = CITY_HUBS.find((c) => c.slug === citySlug);
      if (city) {
        return {
          title: `Arthritis Support in ${city.name} | Living With Arthritis`,
          description: city.description,
          question: `Arthritis support in ${city.name}`,
          answer: city.description,
          breadcrumb: city.name,
          noindex: false,
        };
      }
    }
    return NOT_FOUND_HEAD;
  }
  // /exercises/:joint/for/:condition pages are real indexable content
  // (16 Dec 2026); heads mirror ExerciseConditionPage. Unknown combos keep
  // the not-found head.
  const exCondMatch = /^\/exercises\/([^/]+)\/for\/([^/]+)$/.exec(route);
  if (exCondMatch) {
    const exJoint = EX_COND_JOINT_LABELS[exCondMatch[1]];
    const exCond = EX_COND_CONDITIONS[exCondMatch[2]];
    if (!exJoint || !exCond) return NOT_FOUND_HEAD;
    const relatedCopy = exCondMatch[2] === "knee-arthritis"
      ? APPROVED_KNEE_EXERCISE_COPY.related?.[exCondMatch[1]]
      : undefined;
    if (relatedCopy) {
      return {
        title: relatedCopy.title,
        description: relatedCopy.intro,
        question: relatedCopy.title,
        answer: relatedCopy.intro,
        breadcrumb: relatedCopy.title,
        breadcrumbParent: { name: "Exercises", item: "/exercises" },
        noindex: false,
      };
    }
    return {
      // Brand only the egregiously short gout/lupus titles (<30 chars);
      // branding every matrix title would duplicate the knee OA guide.
      title: (() => { const t = `${exJoint} Exercises for ${exCond}`; return t.length < 30 ? fitSeoTitle(t) : t; })(),
      description: `Safe, physiotherapist-aligned ${exJoint.toLowerCase()} exercises for ${exCond.toLowerCase()}. Step-by-step instructions, benefits and modifications.`,
      question: `What ${exJoint.toLowerCase()} exercises help ${exCond.toLowerCase()}?`,
      answer: `Safe, physiotherapist-aligned ${exJoint.toLowerCase()} exercises for ${exCond.toLowerCase()}, with benefits and modifications.`,
      breadcrumb: `${exJoint} for ${exCond}`,
      breadcrumbParent: { name: "Exercises", item: "/exercises" },
      noindex: false,
    };
  }
  if (/^\/uk\//.test(route)) {
    return NOT_FOUND_HEAD;
  }
  if (GLOSSARY_UNWRITTEN.has(route)) {
    const label = route.replace("/glossary/", "").split("-")
      .map((w) => (w.length <= 3 ? w.toUpperCase() : w[0].toUpperCase() + w.slice(1))).join(" ");
    return {
      title: `${label} — Arthritis Glossary`,
      description: `${label}: this glossary term does not have a published definition yet. Browse the Living With Arthritis glossary for plain-English definitions.`,
      question: label,
      answer: "A plain-English definition for this term has not been published yet. Browse the glossary for published definitions, or ask your GP, rheumatology nurse or pharmacist to explain it for your situation.",
      breadcrumb: label,
      breadcrumbParent: { name: "Glossary", item: "/glossary" },
      bodyHtml: `<p>A plain-English definition for this term has not been published yet.</p><p><a href="/glossary">Browse the published glossary definitions</a></p>`,
      noindex: true,
    };
  }
  if (AI_DATA[route]) {
    // A title-only override layer must not ship an empty meta description
    // when the generated layer is absent: fill missing fields from the
    // slug-derived fallback (curated values always win).
    const entry = AI_DATA[route];
    if (entry.description && entry.question) return entry;
    const fallback = deriveHeadData(route);
    return fallback ? { ...fallback, ...entry, description: entry.description || fallback.description, question: entry.question || fallback.question, answer: entry.answer || fallback.answer, breadcrumb: entry.breadcrumb || fallback.breadcrumb } : entry;
  }
  return deriveHeadData(route);
}

// Expose the existing child pages on their own section landing pages in the
// first response. This mirrors a directory rather than injecting a global
// link list into every article, and makes no-JS navigation usable.
const SITEMAP_PATHS = existsSync(resolve('public/sitemap.xml'))
  ? [...readFileSync(resolve('public/sitemap.xml'), 'utf8').matchAll(/<url>[\s\S]*?<loc>([^<]+)<\/loc>[\s\S]*?<\/url>/g)]
      .map((m) => new URL(m[1]).pathname) : [];
// GSC 24 Dec 2026: templated matrices/category archives were pruned from
// the sitemap but stay live + prerendered; hub related-links must still
// discover them via the prerender inventory, not the sitemap alone.
const PRERENDER_PATHS = existsSync(resolve('src/data/prerender-routes.generated.json'))
  ? JSON.parse(readFileSync(resolve('src/data/prerender-routes.generated.json'), 'utf8')) : [];
const LINKABLE_PATHS = [...new Set([...SITEMAP_PATHS, ...PRERENDER_PATHS])];
// Rendered-body snapshots (scripts/snapshot-rendered-bodies.mjs): each page's
// own rendered content, used when its static data body is thin (soft-404 fix).
// Cross-market terminology blocks (src/data/page-aeo.ts synonyms, exported by
// scripts/generate-aeo-synonyms.ts in prebuild). Static <dl> so answer engines
// and no-JS readers see the regional equivalents without hydration.
const AEO_SYNONYMS = existsSync(resolve('scripts/aeo-synonyms.json'))
  ? JSON.parse(readFileSync(resolve('scripts/aeo-synonyms.json'), 'utf8')) : {};
function withSynonyms(route, data) {
  const rows = AEO_SYNONYMS[route];
  if (!data || !Array.isArray(rows) || !rows.length) return data;
  const items = rows
    .filter((row) => row?.term && row?.variants)
    .map((row) => `<dt>${escText(row.term)}</dt><dd>${escText(row.variants)}</dd>`);
  if (!items.length) return data;
  return { ...data, bodyHtml: `${data.bodyHtml || ''}<h2>Also known as</h2><dl>${items.join('')}</dl>` };
}
// rendered-bodies.overrides.json (small, per-route) is layered over the large
// committed snapshot so a few routes can be re-captured without rewriting it.
const RENDERED_BODIES = {
  ...(existsSync(resolve('scripts/data/rendered-bodies.json'))
    ? JSON.parse(readFileSync(resolve('scripts/data/rendered-bodies.json'), 'utf8')) : {}),
  ...(existsSync(resolve('scripts/data/rendered-bodies.overrides.json'))
    ? JSON.parse(readFileSync(resolve('scripts/data/rendered-bodies.overrides.json'), 'utf8')) : {}),
  ...JSON.parse(readFileSync(resolve('scripts/data/priority-rendered-bodies.json'), 'utf8')),
  ...readJson(resolve("scripts/data/transparency-rendered-bodies.json")),
};
// The blog archive body is generated from the live catalog in
// blogArchiveHeadData(); a rendered snapshot goes stale as posts publish
// (18 posts missing at 14 Dec 2026), so never let one override it.
delete RENDERED_BODIES["/blog/archive"];
// These independently rewritten articles must use their current authored bodies,
// never the longer historical rendered snapshot. (driving-with-arthritis-uk:
// the snapshot truncates the DVLA section mid-word, so its FAQ schema answer
// was not verbatim in the static body.)
for (const slug of ["best-walking-shoes-arthritis-uk", "ginger-root-natural-anti-inflammatory", "arthritis-and-diet-myths-uk", "gut-health-arthritis-connection", "arthritis-and-omega-3-fish-oil", "arthritis-and-weight-loss-uk", "turmeric-curcumin-arthritis-evidence", "vitamin-d-arthritis-uk", "driving-with-arthritis-uk"]) {
  delete RENDERED_BODIES[`/blog/${slug}`];
}
// Hubs whose React page renders child blocks that the approved JSON body does
// not carry (30 Dec 2026: /exercises adds "Exercises by joint and condition"
// and the back-condition notes built from exerciseConditionMerges.json). The
// captured snapshot is the only static body that matches what a reader sees,
// so for these routes it wins over the approved sections.
const PREFER_SNAPSHOT_BODY = new Set(["/exercises"]);
// Same counting rule as scripts/lib/route-words.mjs (the word gate).
const textWords = (html) => String(html || '').replace(/<[^>]+>/g, ' ').replace(/&[a-z#0-9]+;/gi, ' ').split(/\s+/).filter((w) => /[\p{L}\p{N}]/u.test(w)).length;
function withRenderedBody(route, data) {
  const rawCapture = RENDERED_BODIES[route];
  const conditionAnswer = CONDITION_ANSWER_LAYER[route]?.answer || LIBRARY_ANSWER_LAYER[route]?.answer || STANDALONE_ANSWER_LAYER[route]?.answer;
  const correctedCapture = rawCapture?.replace(/<strong>Last checked: 11 November 2026<\/strong> against/g, "<strong>Official sources:</strong>").replace('It is available on prescription and also over-the-counter (in lower doses) at pharmacies.', 'Naproxen is prescribed for arthritis. Some UK pharmacy products have limited indications: Naprosyn Pain Relief 250 mg is for short-term muscle and joint pain in adults aged 18 to 50, for no more than 3 days; period-pain products have separate eligibility rules. Ask a pharmacist which product is suitable, and do not use a pharmacy product as ongoing arthritis treatment without medical advice.');
  const captured = correctedCapture && conditionAnswer
    ? correctedCapture.replace(/<p>[\s\S]*?<\/p>/, `<p>${escText(conditionAnswer)}</p>`) : correctedCapture;
  const exercisePage = EXERCISE_JOINT_BY_ROUTE.get(route);
  // Keep the captured exercise body while replacing its stale opening copy
  // with the same answer now rendered by the React matrix page.
  const snap = captured && exercisePage
    ? captured.replace(/<p>[\s\S]*?<\/p>/, `<p>${escText(exercisePage.intro)}</p><blockquote data-callout="note"><p><strong>Note</strong></p><p>${escText(EXERCISE_URGENT_ADVICE)}</p><p>${escText(EXERCISE_EMERGENCY_ADVICE)}</p><p>${escText(EXERCISE_ROUTINE_ADVICE)} <a href="https://www.nhs.uk/conditions/joint-pain/">NHS joint-pain advice</a></p></blockquote>`)
      .replace("During an active flare — rest and let it settle first", "A hot, swollen joint or sudden severe joint pain needs urgent GP or NHS 111 advice, not routine exercise adaptation") : captured;
  if (!data || data.noindex) return data;
  let out = data;
  const preferSnapshot = PREFER_SNAPSHOT_BODY.has(route);
  if (snap && (preferSnapshot || !(textWords(data.bodyHtml) + textWords(data.answer) >= 300 && textWords(data.bodyHtml) >= textWords(snap)))) {
    out = { ...data, bodyHtml: unwrapUnknownLinks(snap) };
  }
  if (route === "/blog/vitamin-d-arthritis-uk") {
    const article = readJson(resolve("src/content/blog/posts/vitamin-d-arthritis-uk.json"));
    out = { ...out, title: article.meta_title || article.title, description: article.meta_description, answer: article.direct_answer, bodyHtml: article.content, dateModified: article.updated_at };
  }
  if (route === "/guides/knee-exercises-for-osteoarthritis") {
    const supplement = readJson(resolve("src/data/kneeEditorialEnhancement.json"));
    out = { ...out, bodyHtml: `${out.bodyHtml || ""}<section id="knee-editorial-supplement"><h2>${escText(supplement.title)}</h2><p>${escText(supplement.note)}</p>${supplement.html || ""}</section>` };
  }
  return withSynonyms(route, withHubSpotlight(route, withLinkedSummaries(route, withIntentLinks(route, out))));
}
// Strong hubs link to related guides Google had discovered but never crawled
// (src/data/hub-spotlight.json, also rendered by <HubSpotlight /> in React).
const HUB_SPOTLIGHT = existsSync(resolve('src/data/hub-spotlight.json'))
  ? JSON.parse(readFileSync(resolve('src/data/hub-spotlight.json'), 'utf8')) : {};
const RELATED_NAVIGATION = JSON.parse(readFileSync(resolve('src/data/relatedNavigationLinks.json'), 'utf8'));
const READER_JOURNEY = existsSync(resolve('src/data/readerJourneyLinks.json'))
  ? JSON.parse(readFileSync(resolve('src/data/readerJourneyLinks.json'), 'utf8')) : {};
function withIntentLinks(route, data) {
  const rows = RELATED_NAVIGATION[route] || READER_JOURNEY[route];
  if (!data || !Array.isArray(rows) || !rows.length) return data;
  return {
    ...data,
    relatedLinks: [...new Map([
      ...(data.relatedLinks || []),
      ...rows.filter((row) => row?.href && row?.title).map((row) => ({ path: row.href, title: row.title })),
    ].map((row) => [row.path, row])).values()],
  };
}
function withHubSpotlight(route, data) {
  const spot = HUB_SPOTLIGHT[route];
  if (!spot || !data) return data;
  const items = spot.links
    .filter((l) => SITEMAP_PATHS.includes(l.href))
    .map((l) => `<li><a href="${l.href}">${escText(l.title)}</a></li>`);
  if (!items.length) return data;
  return { ...data, bodyHtml: `${data.bodyHtml || ''}<h2>${escText(spot.heading)}</h2><ul>${items.join('')}</ul>` };
}
// Standalone resources are served directly, not rewritten as SPA route folders.
// PDFs remain downloads; the knee tool is an indexable supplemental page.
const STATIC_RESOURCES = new Set([
  "/resources/knee-joint-map.html",
  "/resources/gp-appointment-symptom-medication-tracker.pdf",
  "/resources/flare-up-daily-log.pdf",
  "/resources/chair-exercise-guide.pdf",
  "/resources/joint-friendly-eating-checklist.pdf",
]);
// Keep known sitemap pages and the explicit published resources; others become text.
function unwrapUnknownLinks(html) {
  return String(html).replace(/<a href="(\/[^"#?]*)[^"]*">([\s\S]*?)<\/a>/g, (all, path, inner) =>
    (SITEMAP_PATHS.includes(path.replace(/\/$/, '') || '/') || STATIC_RESOURCES.has(path)) ? all : inner);
}
// Still-thin pages (interactive tools, contact screens): describe the pages
// they already link to, using each target's own meta description.
function withLinkedSummaries(route, data) {
  if (!data) return data;
  // Count the authored article as well as bodyHtml. A full guide is not a
  // thin shell, even when bodyHtml is empty and the answer box is short.
  const have = textWords(data.bodyHtml) + textWords(data.article?.content);
  if (have >= 300) return data;
  // Every blog URL shares the /blog/ prefix. Using that as a sibling list
  // repeated the same intimacy and carer guides on unrelated articles.
  const section = `/${String(route || "").split("/").filter(Boolean)[0] || ""}`;
  const siblingPrefix = section && section !== "/blog" ? `${section}/` : "";
  const paths = [
    ...[...String(data.bodyHtml || '').matchAll(/href="(\/[^"#?]*)"/g)].map((m) => m[1]),
    ...[...String(data.article?.content || '').matchAll(/href="(\/[^"#?]*)"/g)].map((m) => m[1]),
    ...(data.relatedLinks || []).map((l) => l.path),
    ...(siblingPrefix ? SITEMAP_PATHS.filter((p) => p !== route && p.startsWith(siblingPrefix)) : []),
    '/guides/newly-diagnosed', '/conditions/osteoarthritis', '/conditions/rheumatoid-arthritis', '/exercises', '/guides/diet', '/guides/benefits-pip', '/helpline', '/arthritis-waiting-list-help', '/living-with-arthritis', '/guides/arthritis-pain-relief',
  ];
  const items = [];
  let words = have;
  for (const path of [...new Set(paths)]) {
    if (words >= 310) break;
    if (path === route || !SITEMAP_PATHS.includes(path)) continue;
    const t = baseHeadDataFor(path);
    if (!t || t.noindex || !t.description) continue;
    const title = String(t.breadcrumb || t.question || t.title || path).split(' | ')[0];
    const li = `<li><a href="${path}">${escText(title)}</a> — ${escText(t.description)}</li>`;
    items.push(li); words += textWords(li);
  }
  if (!items.length) return data;
  return { ...data, bodyHtml: `${data.bodyHtml || ''}<h2>Where to go next</h2><ul>${items.join('')}</ul>` };
}
export { withRenderedBody };
const BLOG_PEER_HEADS = readJson(BLOG_DATA_PATH);
function withBlogPeers(route, data) {
  if (!data || !route.startsWith('/blog/')) return data;
  const generated = BLOG_PEER_HEADS[route]?.relatedLinks || [];
  return { ...data, relatedLinks: [...new Map([...(data.relatedLinks || []), ...generated].map(link => [link.path, link])).values()] };
}

function routeOgFile(route) {
  const slug = String(route || "").replace(/^\/+|\/+$/g, "").replace(/\//g, "-");
  if (!slug) return null;
  const file = resolve(`public/og/${slug}.png`);
  return existsSync(file) ? `${BASE}/og/${slug}.png` : null;
}

function withRouteOgImage(route, data) {
  if (!data || data.ogImage) return data;
  const ogImage = routeOgFile(route);
  return ogImage ? { ...data, ogImage } : data;
}

// Hub routes skip withRenderedBody (their head data comes from the approved
// JSON), so a hub whose React page renders extra blocks kept a static body
// that did not match the page. For the routes in PREFER_SNAPSHOT_BODY the
// captured rendered body is the faithful one.
function withHubRenderedBody(route, data) {
  const next = preferRenderedBody(route, data, RENDERED_BODIES, PREFER_SNAPSHOT_BODY);
  return next === data ? data : { ...next, bodyHtml: unwrapUnknownLinks(next.bodyHtml) };
}

function headDataForRaw(route, override) {
  const cardiac = readJson(resolve("src/data/cardiacBookletRelease.json"));
  if (route === cardiac.path) {
    const pdfUrl = `${BASE}${cardiac.pdfPath}`;
    return {
      title: cardiac.title, description: cardiac.description, question: "Cardiac rehab booklet",
      answer: cardiac.intro, updatedAt: "2026-12-10", medical: false,
      breadcrumb: "Cardiac rehab booklet", breadcrumbParent: {name: "Resources", item: "/resource-centre"},
      bodyHtml: `<p><strong>Check first.</strong> ${escText(cardiac.safety)}</p><p><a href="${escAttr(cardiac.pdfPath)}">${escText(cardiac.download)}</a></p><p>${escText(cardiac.downloadNote)}</p><h2>What is inside</h2><ul>${cardiac.contents.map(item => `<li>${escText(item)}</li>`).join("")}</ul>`,
      faqs: cardiac.faq,
      digitalDocument: { "@type": "DigitalDocument", "@id": `${pdfUrl}#document`, name: "Cardiac-friendly exercise booklet", description: cardiac.description, inLanguage: "en-GB", encodingFormat: "application/pdf", url: pdfUrl, publisher: { "@type": "Organization", name: "Living With Arthritis", url: BASE } },
    };
  }

  if (APPROVED_HUB_HEADS[route]) return augmentRelatedLinks(route, withHubRenderedBody(route, APPROVED_HUB_HEADS[route]));
  if (route === "/privacy") return readJson(resolve("scripts/data/privacy-risk-head.json"))[route];
  let data = withReviewRecord(route, headDataForInner(route, override));
  if (route === "/blog" && data) {
    const movedGrids = readJson(resolve("scripts/data/blog-help-grids.json"));
    data = { ...data, bodyHtml: `${data.bodyHtml || ""}${movedGrids}` };
  }
  if (data && TECHNICAL_PAGES[route]) {
    const technical = TECHNICAL_PAGES[route];
    data = {...data, title:technical.title, updatedAt:technical.updatedAt, ...(route === "/resources/pip-evidence-diary" ? {faqs:PIP_DIARY_FAQS.map(f=>({q:f.question,a:f.answer}))} : PRIORITY_PAGE_FAQS[route] ? {faqs:PRIORITY_PAGE_FAQS[route]} : {})};
    if (route !== "/guides/exercise") { delete data.reviewedBy; delete data.lastReviewed; delete data.reviewLine; }
  }
  const priority = PRIORITY_ANSWERS[route];
  if (priority && data) {
    const { reviewedBy: _reviewer, reviewerCredentials: _credentials, lastReviewed: _reviewed, reviewLine: _line, ...editorial } = data;
    data = { ...editorial, question: priority.question, answer: priority.answer, internationalTerms: INTERNATIONAL_LEXICON.filter(term => term.term !== "Paracetamol" || route.includes("arthritis")), summaryReviewNote: "Source-based educational summary. This updated summary is awaiting a separate clinical review.", sources: [...(data.sources || []), ...priority.sources] };
  }
  if (route === "/guides/knee-exercises-for-osteoarthritis" && data) {
    const { reviewedBy: _reviewer, reviewerCredentials: _credentials, lastReviewed: _reviewed, reviewLine: _line, ...editorial } = data;
    return editorial;
  }
  if (route === "/services" && data) {
    const nav = readJson(resolve("src/data/reelResourceNavigationDec10.json"));
    const link = ({ title, path }) => `<a href="${escAttr(path)}">${escText(title)}</a>`;
    const resources = nav.resources.map(({ title, description, path }) => `<h3>${link({ title, path })}</h3><p>${escText(description)}</p>`).join("");
    const faqs = nav.faqs.map(({ title, description, path }) => `<h3>${escText(title)}</h3><p>${link({ title: description, path })}</p>`).join("");
    // Retain pre-existing links to reading, without carrying the unverified
    // helpline listing or duplicating the exercises and PIP resource cards.
    const previous = String(data.bodyHtml || "");
    const resourcesStart = previous.indexOf("<h2>Where to go next</h2>");
    const related = resourcesStart === -1 ? [] : [...previous.slice(resourcesStart).matchAll(/<li>([\s\S]*?)<\/li>/g)]
      .map(([, item]) => item)
      .filter((item) => !/^<a href="\/(?:helpline|exercises|guides\/benefits-pip)"/.test(item));
    const previousBody = related.length ? `<section><h2>Where to go next</h2><ul>${related.map((item) => `<li>${item}</li>`).join("")}</ul></section>` : "";
    data = {
      ...data,
      description: "Arthritis information, educational resources and support services. Contact Living With Arthritis about suitability and current availability.",
      answer: "Explore arthritis information and support. Contact us to check which service is suitable and its current availability.",
      bodyHtml: `<section><h2>${escText(nav.heading)}</h2><p>${escText(nav.intro)}</p>${resources}</section><section><h2>${escText(nav.faqHeading)}</h2>${faqs}</section>${previousBody}`,
    };
  }
  // A newly source-checked guide must not inherit older captured text, seed
  // answers or clinical-review metadata. Use its generated data as the final
  // authority for this pending revision, including FAQs and visible sources.
  const pendingGuide = CHILD_HEAD_DATA[route] || (route.startsWith("/conditions/juvenile-arthritis/") ? CONDITION_HEAD_DATA[route] : undefined) || HUB_GUIDE_DATA[route];
  if (pendingGuide?.reviewStatus === "pending" && data) {
    const { reviewedBy: _reviewer, reviewerCredentials: _credentials, lastReviewed: _reviewed, reviewLine: _line, ...editorial } = data;
    return withBlogPeers(route, { ...editorial, ...pendingGuide });
  }
  if (route === "/conditions/arthritis" && data) {
    const flagship = readJson(resolve("src/data/arthritisFlagshipApproved.json"));
    const { reviewedBy: _reviewer, reviewerCredentials: _credentials, lastReviewed: _reviewed, reviewLine: _line, ...editorial } = data;
    const paragraphs = (items) => items.map(p => p.startsWith("- ") ? `<ul>${p.split("\n").map(item => `<li>${escText(item.slice(2))}</li>`).join("")}</ul>` : `<p>${escText(p)}</p>`).join("");
    return { ...editorial, title: flagship.title, description: flagship.description, question: flagship.h1, answer: flagship.answer, summaryReviewNote: flagship.note, bodyHtml: flagship.sections.map(s => `<section><h2>${escText(s.heading)}</h2>${paragraphs(s.paragraphs)}</section>`).join(""), faqs: flagship.faqs, sources: flagship.sources, updatedAt: "2026-11-26", relatedLinks: flagship.links };
  }
  if (route === "/conditions/arthritis-treatment") {
    // Clinically reviewed by Louis Maxwell 12 Dec 2026. Same approved JSON
    // the React page renders, so static and runtime wording cannot drift.
    const treatment = readJson(resolve("src/data/arthritisTreatmentApproved.json"));
    const inline = (text) => escText(text)
      .replace(/\*\*([^*]+)\*\*/g, "<strong>$1</strong>")
      .replace(/\[([^\]]+)\]\((\/[^)]+)\)/g, (m, label, href) => `<a href="${escAttr(href)}">${label}</a>`)
      .replace(/\[([^\]]+)\]\((https?:[^)]+)\)/g, (m, label, href) => `<a href="${escAttr(href)}" target="_blank" rel="noopener noreferrer">${label}</a>`);
    const paragraphs = (items) => items.map(p => p.startsWith("- ") ? `<ul>${p.split("\n").map(item => `<li>${inline(item.slice(2))}</li>`).join("")}</ul>` : `<p>${inline(p)}</p>`).join("");
    const { reviewedBy: _r, reviewerCredentials: _c, lastReviewed: _l, reviewLine: _rl, ...editorial } = data || {};
    return { ...editorial, title: treatment.title, description: treatment.description, question: treatment.h1, answer: treatment.answer, summaryReviewNote: treatment.note, bodyHtml: treatment.sections.map(s => `<section><h2>${escText(s.heading)}</h2>${paragraphs(s.paragraphs)}</section>`).join(""), faqs: treatment.faqs, sources: treatment.sources, updatedAt: "2026-12-12", lastReviewed: "2026-12-12", reviewedBy: "Louis Maxwell", about: "Arthritis", breadcrumb: "Arthritis treatment", breadcrumbParent: { name: "Conditions", item: "/conditions/arthritis" }, ogImage: `${BASE}/og/conditions-arthritis.png`, relatedLinks: treatment.links };
  }
  const approved = readJson(resolve("scripts/clinical-head-overrides.json"))[route];
  if (readJson(resolve("src/data/approvedClinicalRewrites.json"))[route] && approved?.bodyHtml && data) {
    const { reviewedBy: _reviewer, reviewerCredentials: _credentials, lastReviewed: _reviewed, reviewLine: _line, ...editorial } = data;
    return withBlogPeers(route, { ...editorial, ...approved });
  }
  const safety = NICE_SAFETY[route];
  if (safety && data) {
    const { reviewedBy: _reviewer, reviewerCredentials: _credentials, lastReviewed: _reviewed, reviewLine: _line, ...editorial } = data;
    return withBlogPeers(route, route === "/supplements/glucosamine" ? withReviewRecord(route, { ...editorial, ...safety }) : { ...editorial, ...safety });
  }
  return withBlogPeers(route, data);
}
const KNEE_EXERCISE_COPY = readJson(resolve("src/data/approvedKneeExerciseCopy.json"));
const CITY_PILOT_DATA = readJson(resolve("src/data/city-pilot.json"));
/**
 * Programmatic families (/exercises/:joint/for/:condition, /glossary/:term)
 * shipped only an answer capsule plus a link list in their
 * first response, so crawlers saw a thin shell while readers saw a full page.
 * Add the same data-driven body the React page renders. Idempotent: the block
 * is only added when the route's own body does not already carry it.
 */
function withFamilyStaticBody(route, data) {
  if (!data || data.noindex) return data;
  const family = familyStaticContent(route, { kneeCopy: KNEE_EXERCISE_COPY, cityPilot: CITY_PILOT_DATA });
  if (!family) return data;
  const body = String(data.bodyHtml || "");
  const marker = family.bodyHtml.slice(0, 60);
  const sources = [...(data.sources || [])];
  for (const source of family.sources || []) {
    if (!sources.some((existing) => existing.url === source.url)) sources.push(source);
  }
  const relatedLinks = [...(data.relatedLinks || []), ...(family.relatedLinks || [])];
  return {
    ...data,
    bodyHtml: body.includes(marker) ? body : `${body}${family.bodyHtml}`,
    ...(sources.length ? { sources } : {}),
    ...(relatedLinks.length ? { relatedLinks } : {}),
  };
}

/**
 * Condition sub-pages (/conditions/:condition/:section) shipped their answer
 * capsule but no crawlable links to their siblings or the parent guide, so a
 * JS-off crawl saw a dead end: lupus/exercises served 30 KB with zero
 * /conditions/lupus links while gout and knee served twelve. Add the same
 * "More on <condition>" links the React page renders.
 */
const CONDITION_SUBPAGE_RE = /^\/conditions\/([a-z0-9-]+)\/(symptoms|treatment|exercises|diet)$/;

function conditionLabelFromSlug(slug) {
  const words = slug.split("-");
  const label = words.join(" ");
  return label.charAt(0).toUpperCase() + label.slice(1);
}

function withConditionSubpageLinks(route, data) {
  if (!data || data.noindex) return data;
  const match = CONDITION_SUBPAGE_RE.exec(route);
  if (!match) return data;
  const [, condition, section] = match;
  if (isRetiredConditionSubpage(condition, section)) return data;
  const label = conditionLabelFromSlug(condition);
  const siblings = liveSubpageSlugsFor(condition)
    .filter((slug) => slug !== section)
    .map((slug) => ({
      path: `/conditions/${condition}/${slug}`,
      title: `${label} ${subpageLabel[slug].toLowerCase()}`,
    }));
  const parent = { path: `/conditions/${condition}`, title: `Full ${label} guide` };
  const relatedLinks = [...new Map(
    [...(data.relatedLinks || []), ...siblings, parent].map((link) => [link.path, link]),
  ).values()];
  return { ...data, relatedLinks };
}

function headDataFor(route, override) {
  let data = headDataForRaw(route, override);
  if (route === OARA_COMPARISON_ROUTE && data && !data.noindex) {
    // The captured comparison contains the shared review/update labels and two
    // identical openings. Keep the first introduction and remove the repeat.
    const { updatedAt: _unverifiedUpdate, ...article } = data;
    const opening = `<p>${escText(getComparisonArticle(route).intro)}</p>`;
    let bodyHtml = String(data.bodyHtml || "")
      .replace("<p>Last reviewed 11 July 2026</p>", "")
      .replace(/(<\/p>) Updated 11 July 2026 (?=<h2>Frequently asked questions<\/h2>)/, "$1 ");
    const first = bodyHtml.indexOf(opening);
    const second = first < 0 ? -1 : bodyHtml.indexOf(opening, first + opening.length);
    if (second >= 0) bodyHtml = bodyHtml.slice(0, second) + bodyHtml.slice(second + opening.length);
    data = { ...article, bodyHtml, sources: OARA_COMPARISON_SOURCES, sourcesHeading: "Sources and guidance" };
  }
  const withFaqs = route === "/conditions/osteoarthritis" && data && !data.faqs?.length
    ? { ...data, faqs: OSTEOARTHRITIS_FAQS }
    : data;
  return withRouteOgImage(route, withConditionSubpageLinks(route, withFamilyStaticBody(route, withFaqs)));
}
// Key pages that were under-linked in raw HTML at the 20 Dec 2026 full
// site scan (flare-plan-builder 8 inbound, uk-arthritis guide 13,
// arthritis-treatment 19, donate 18). Descriptive anchors only; no new
// clinical claims.
const KEY_PAGE_LINKS = [
  { path: '/conditions/arthritis-treatment', title: 'Arthritis treatment: exercise, medicines and surgery' },
  { path: '/guides/uk-arthritis', title: 'Arthritis care in the UK: your next steps' },
  { path: '/tools/flare-plan-builder', title: 'Build your arthritis flare plan' },
  { path: '/donate', title: 'Donate to Living With Arthritis' },
];
const KEY_LINK_HUBS = new Set([
  '/', '/guides', '/exercises', '/living-with-arthritis', '/arthritis-flare-ups',
  '/conditions/osteoarthritis', '/conditions/rheumatoid-arthritis',
]);
// Standalone pages with no parent route; orphaned in raw HTML at the
// 20 Dec 2026 scan, so the site index (and About) link them explicitly.
// Striking-distance pages with very few inbound links in raw HTML at the
// 20 Dec 2026 sweep (hip treatment 1, shoulder pain relief 3, cold-weather
// FAQ 1; arthritis pain relief 474, PIP 280 and lupus 57 need no help).
// Linked only from hubs where the topic is genuinely relevant.
const STRIKING_LINKS = {
  '/guides/arthritis-pain-relief': [
    { path: '/conditions/hip-arthritis/treatment', title: 'Hip arthritis treatment: NHS options and self-care' },
    { path: '/guides/shoulder-pain-relief', title: 'Shoulder pain relief: safe self-care and GP advice' },
    { path: '/faq/arthritis-and-cold-weather', title: 'Why arthritis can feel worse in cold weather' },
  ],
  '/library/hip-pain': [
    { path: '/conditions/hip-arthritis/treatment', title: 'Hip arthritis treatment: NHS options and self-care' },
  ],
  '/library/shoulder-pain': [
    { path: '/guides/shoulder-pain-relief', title: 'Shoulder pain relief: safe self-care and GP advice' },
  ],
  '/conditions/shoulder-arthritis': [
    { path: '/guides/shoulder-pain-relief', title: 'Shoulder pain relief: safe self-care and GP advice' },
  ],
  '/guides/travel-with-arthritis': [
    { path: '/faq/arthritis-and-cold-weather', title: 'Why arthritis can feel worse in cold weather' },
  ],
};
const SITE_INDEX_LINKS = [
  { path: '/regions/north-west', title: 'North West Region' },
  { path: '/arthritis-support/liverpool', title: 'Arthritis Support in Liverpool' },
  { path: '/conditions/rheumatoid-arthritis/symptoms', title: 'Rheumatoid Arthritis – Symptoms' },
];
const SINGLETON_LINKS = [
  { path: '/ai', title: 'AI Systems Hub' },
  { path: '/trusted-local-services', title: 'Trusted local services' },
  { path: '/evidence-register', title: 'Evidence Register: NHS, NICE and research sources' },
  { path: '/corrections-policy', title: 'Corrections policy' },
  { path: '/magazine', title: 'Monthly Magazine' },
];

function headDataForInner(route, override) {

  const data = withRenderedBody(route, baseHeadDataFor(route, override));
  if (override || !data || data.noindex || route.startsWith('/blog/')) return data;
  return augmentRelatedLinks(route, data);
}

function augmentRelatedLinks(route, data) {
  if (!data || data.noindex) return data;
  const children = LINKABLE_PATHS.filter((path) =>
    (route !== '/' && path.startsWith(`${route}/`) && !path.slice(route.length + 1).includes('/')) ||
    (route === '/guides' && /^\/(conditions|tools|myths|daily-tips)\/[^/]+$/.test(path)) ||
    (route === '/about' && /^\/campaigns\/[^/]+$/.test(path)) ||
    // Exercise condition variants have no /exercises/<joint> hub route, so
    // the exercises hub is their parent in the static link graph.
    (route === '/exercises' && /^\/exercises\/[^/]+\/for\/[^/]+$/.test(path)));
  const extra = [
    ...(KEY_LINK_HUBS.has(route) ? KEY_PAGE_LINKS : []),
    ...(route === '/site-index' || route === '/about' ? SINGLETON_LINKS : []),
    ...(route === '/site-index' ? SITE_INDEX_LINKS : []),
    ...(STRIKING_LINKS[route] || []),
  ].filter((link) => link.path !== route && SITEMAP_PATHS.includes(link.path));
  // Approved-hub heads use {href,label}; the static renderer expects
  // {path,title}, so normalise before merging or those links never render.
  const existing = (data.relatedLinks || []).map((link) => ({
    path: link.path || link.href,
    title: link.title || link.label,
  })).filter((link) => link.path && link.title);
  if (!children.length && !extra.length) return { ...data, relatedLinks: existing };
  const links = [...existing, ...extra, ...children.map((path) => {
    const child = baseHeadDataFor(path);
    return { path, title: child.breadcrumb || child.question || child.title };
  })];
  return { ...data, relatedLinks: [...new Map(links.map((link) => [link.path, link])).values()] };
}

/** Exported for soft-404 unit tests. */
export { headDataFor, NOT_FOUND_HEAD };

export function applyNoindexMeta(html) {
  let out = String(html).replace(/[ \t]*<meta\s+name=["']robots["'][^>]*>\s*\n?/gi, "");
  return out.replace(
    /<\/head>/i,
    `  <meta name="robots" content="noindex, follow" />\n</head>`,
  );
}



// App-only screens: real 200 pages (the SPA needs them) but never indexable.
// They still get a unique static title/description so no URL on the domain
// serves the homepage head.
const NOINDEX_PREFIXES = [
  // Machine-translated locale landing pages (no reviewed translations yet).
  "/es",
  "/fr",
  "/de",
  "/pt",
  "/search",
  "/.lovable",
  "/account",
  "/admin",
  "/auth",
  "/buddy",
  "/callback",
  "/checkout",
  "/dashboard",
  "/debug",
  "/donation-result",
  "/unsubscribe",
];

const BLOG_NOINDEX = new Set(
  existsSync(resolve("src/data/blog-noindex.json")) ? JSON.parse(readFileSync(resolve("src/data/blog-noindex.json"), "utf8")) : [],
);

const ROUTE_NOINDEX = new Set(
  existsSync(resolve("src/data/route-noindex.json")) ? JSON.parse(readFileSync(resolve("src/data/route-noindex.json"), "utf8")) : [],
);

export function isNoindexRoute(route) {
  if (ROUTE_NOINDEX.has(route)) return true;
  if (/^\/blog\/category\/[^/]+$/.test(route)) return true;
  if (GLOSSARY_UNWRITTEN.has(route)) return true;
  const blog = /^\/blog\/([^/]+)$/.exec(route);
  if (blog && BLOG_NOINDEX.has(blog[1])) return true;
  return NOINDEX_PREFIXES.some((p) => route === p || route.startsWith(`${p}/`));
}

// Static (non-parameterised) routes declared in the router. Without these,
// hosting falls back to the SPA shell and the URL inherits the homepage
// title, description and body — Semrush's duplicate title/description/content
// findings were almost entirely these routes.
function appRoutes() {
  const appPath = resolve("src/App.tsx");
  if (!existsSync(appPath)) return [];
  const src = readFileSync(appPath, "utf8");
  return [...src.matchAll(/<Route\s+path="([^"]+)"/g)]
    .map((m) => m[1])
    .filter((p) => p.startsWith("/") && p !== "/" && !p.includes(":") && !p.includes("*"));
}

export function collectRoutes() {
  const set = new Set(PRERENDER_ROUTES);
  const sitemapPath = resolve("public/sitemap.xml");
  if (existsSync(sitemapPath)) {
    const xml = readFileSync(sitemapPath, "utf8");
    for (const m of xml.matchAll(/<loc>([^<]+)<\/loc>/g)) {
      const u = m[1].trim();
      const path = u.replace(/^https?:\/\/[^/]+/, "") || "/";
      set.add(path);
    }
  }
  for (const p of appRoutes()) set.add(p);
  for (const p of GLOSSARY_UNWRITTEN_ROUTES) set.add(p);
  // Prefix landing screens that the router mounts via nested/wildcard routes.
  for (const p of NOINDEX_PREFIXES) if (p !== "/.lovable") set.add(p);
  set.delete("/");
  const redirectSources = exactRedirectPathSet();
  // Never bake article HTML onto a URL that must 301 / noindex away.
  // write-redirect-html.mjs owns those paths.
  return [...set].filter(
    (p) => p.startsWith("/") && !p.includes("*") && !redirectSources.has(p),
  );
}


// ---------- AI head enrichment helpers ----------

function escAttr(s) {
  return String(s)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

function escText(s) {
  return String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
}

/**
 * Lightweight share-preview refresh: update title / description / og+twitter
 * image on an existing per-route HTML file without rebuilding the body or
 * re-injecting JSON-LD. Used when a Puppeteer snapshot (or prior inject) already
 * has a full article — so regenerating blog-head-data.json + re-running this
 * script can fix crawler meta without a full vite build.
 */
export function patchShareMeta(html, d) {
  if (!d) return html;
  d = normalizeStaticMeta(d);
  let out = html;
  if (d.title) {
    out = out.replace(/<title>[^<]*<\/title>/i, `<title>${escText(d.title)}</title>`);
    out = out.replace(
      /<meta\s+property="og:title"\s+content="[^"]*"\s*\/?>/i,
      `<meta property="og:title" content="${escAttr(d.title)}" />`,
    );
    out = out.replace(
      /<meta\s+name="twitter:title"\s+content="[^"]*"\s*\/?>/i,
      `<meta name="twitter:title" content="${escAttr(d.title)}" />`,
    );
  }
  if (d.description) {
    out = out.replace(
      /<meta\s+name="description"\s+content="[^"]*"\s*\/?>/i,
      `<meta name="description" content="${escAttr(d.description)}" />`,
    );
    out = out.replace(
      /<meta\s+property="og:description"\s+content="[^"]*"\s*\/?>/i,
      `<meta property="og:description" content="${escAttr(d.description)}" />`,
    );
    out = out.replace(
      /<meta\s+name="twitter:description"\s+content="[^"]*"\s*\/?>/i,
      `<meta name="twitter:description" content="${escAttr(d.description)}" />`,
    );
  }
  if (d.ogImage) {
    // Prerendered templates can carry a homepage secure image. Keep the
    // optional HTTPS image URL consistent with the route's actual cover.
    out = out.replace(/<meta\b[^>]*property=["']og:image:secure_url["'][^>]*>\s*/gi, "");
    if (d.ogImage.startsWith("https://")) {
      out = out.replace(/<\/head>/i, `<meta property="og:image:secure_url" content="${escAttr(d.ogImage)}" />\n</head>`);
    }
    out = out.replace(
      /<meta\s+property="og:image"\s+content="[^"]*"\s*\/?>/i,
      `<meta property="og:image" content="${escAttr(d.ogImage)}" />`,
    );
    out = out.replace(
      /<meta\s+name="twitter:image"\s+content="[^"]*"\s*\/?>/i,
      `<meta name="twitter:image" content="${escAttr(d.ogImage)}" />`,
    );
  }
  return d.article?.slug ? ensureArticleJsonLd(out, `${BASE}/blog/${d.article.slug}`, d) : out;
}

// JSON.stringify drops undefined object properties automatically, but we
// also strip empty arrays for cleanliness.
function compact(obj) {
  return JSON.parse(
    JSON.stringify(obj, (_k, v) => (Array.isArray(v) && v.length === 0 ? undefined : v)),
  );
}

// Health /guides routes that are medical information pages (MedicalWebPage).
// Benefits, admin and pet guides deliberately stay WebPage.
export const MEDICAL_GUIDE_ROUTES = new Set([
  "/guides/hip-exercises-for-osteoarthritis",
  "/guides/frailty-management-hub",
  "/guides/sarcopenia-muscle-loss",
  "/guides/preventative-msk-health",
  "/guides/bone-density-osteoporosis",
  "/guides/fall-prevention-older-adults",
  "/guides/musculoskeletal-health",
  "/guides/uk-arthritis",
  "/guides/exercise",
  "/guides/arthritis-pain-relief",
  "/guides/understanding-pain",
  "/guides/can-exercise-make-osteoarthritis-worse",
  "/guides/shoulder-pain-relief",
  "/guides/knee-replacement-surgery",
  "/guides/steroids-for-arthritis",
  "/guides/azathioprine-for-arthritis",
  "/guides/febuxostat-for-gout",
  "/guides/painkillers-and-nsaids",
  "/guides/newly-diagnosed",
  "/guides/febuxostat-vs-allopurinol",
  "/guides/paracetamol-vs-ibuprofen-for-arthritis",
  "/guides/topical-nsaid-vs-oral-nsaid-arthritis",
  "/guides/physiotherapy-vs-surgery-knee-arthritis",
  "/guides/swimming-vs-walking-arthritis",
  "/guides/yoga-vs-pilates-arthritis",
  "/guides/glucosamine-vs-turmeric-arthritis",
  "/guides/heat-vs-cold-arthritis-pain",
  "/guides/walking-stick-vs-crutch-arthritis",
  "/guides/rollator-vs-walking-frame",
  "/guides/dmards-vs-biologics",
  "/guides/steroid-injection-vs-hyaluronic-acid",
  "/guides/gout-vs-pseudogout",
  "/guides/osteoarthritis-vs-rheumatoid-arthritis",
  "/guides/arthritis-vs-fibromyalgia",
  "/guides/tendonitis-vs-arthritis",
  "/guides/bursitis-vs-arthritis",
  "/guides/sciatica-vs-hip-arthritis",
  "/guides/wet-vs-dry-heat-therapy",
  "/guides/resistance-bands-vs-weights",
  "/guides/mediterranean-diet-vs-anti-inflammatory-diet",
  "/guides/magnesium-vs-vitamin-d",
  "/guides/chair-yoga-vs-tai-chi",
  "/guides/meditation-vs-cbt-arthritis-pain",
  "/guides/cold-plunge-vs-warm-bath-arthritis",
  "/guides/collagen-vs-glucosamine",
]);
const GEO_PAGE_SCHEMA = (() => {
  const raw = existsSync(GEO_PAGE_SCHEMA_PATH) ? JSON.parse(readFileSync(GEO_PAGE_SCHEMA_PATH, "utf8")) : {};
  delete raw._comment;
  return raw;
})();
export { GEO_PAGE_SCHEMA };

// These FAQ entries cover employment rights or benefits, not medical advice.
const NON_MEDICAL_FAQ_ROUTES = new Set([
  "/faq/arthritis-employment-rights-uk",
  "/faq/arthritis-disability-benefits-uk",
  "/faq/is-arthritis-a-disability",
  "/faq/what-benefits-can-you-get-for-arthritis",
]);

export function buildJsonLd(route, url, d) {
  const graphs = [];
  const article = d.article;
  const geo = GEO_PAGE_SCHEMA[route] || {};
  const medical = !NON_MEDICAL_FAQ_ROUTES.has(route) && (Boolean(article) || geo.medical === true || Boolean(d.condition) || Boolean(d.reviewedBy)
    || isHealthAdviceGuide(route)
    || /^\/(conditions|library|exercises|diet|supplements|faq)(\/|$)/.test(route)
    || MEDICAL_GUIDE_ROUTES.has(route));
  // Louis Maxwell is the only registered clinician: one stable Person node
  // (same @id as src/lib/louisMaxwell.ts) with his HCPC registration.
  const person = (name) => name && !/placeholder/i.test(name)
    ? /louis.*maxwell|^maxwell$/i.test(name)
      ? { "@type": "Person", "@id": `${BASE}/authors/maxwell#person`, name: "Louis Maxwell",
          jobTitle: "Band 8 Advanced Physiotherapy Practitioner", url: `${BASE}/authors/maxwell`,
          identifier: { "@type": "PropertyValue", propertyID: "HCPC", value: "PH128483" },
          hasCredential: {
            "@type": "EducationalOccupationalCredential",
            credentialCategory: "Professional registration",
            name: "HCPC registered physiotherapist (PH128483)",
            recognizedBy: { "@type": "Organization", name: "Health and Care Professions Council", url: "https://www.hcpc-uk.org/" },
          } }
      : { "@type": "Organization", name }
    : undefined;
  const author = person(article?.author);
  const reviewer = article?.editorial_review_note ? undefined : person(article?.reviewed_by);
  const citations = (article?.citations || []).filter((c) => /^https?:\/\//i.test(c.url) && c.label)
    .map((c) => ({ "@type": "CreativeWork", name: c.label, url: c.url }));
  // Non-article guides: reviewer only when the page itself states the review.
  // src/data/geo-page-schema.json (priority pages) wins; otherwise the head
  // data's own reviewedBy / condition (verified ICD-10 + sameAs) / sources.
  const pageReviewer = article ? undefined
    : geo.reviewedBy === "maxwell" ? person("Louis Maxwell") : person(d.reviewedBy);
  const pageCitations = (article ? (geo.about ? citations : [])
    : (Array.isArray(geo.citations) ? geo.citations : Array.isArray(d.sources) ? d.sources : []))
    .filter((c) => /^https?:\/\//i.test(c.url) && (c.name || c.label))
    .map((c) => ({ "@type": "CreativeWork", name: c.name || c.label, url: c.url }));
  const conditionNode = d.condition ? {
    "@type": "MedicalCondition",
    name: d.condition.name,
    ...(Array.isArray(d.condition.icd10) && d.condition.icd10.length ? {
      code: d.condition.icd10.map((c) => ({ "@type": "MedicalCode", codeValue: c, codingSystem: "ICD-10" })),
    } : {}),
    ...(Array.isArray(d.condition.sameAs) && d.condition.sameAs.length ? { sameAs: d.condition.sameAs } : {}),
  } : undefined;

  // 1) MedicalWebPage — the page entity itself, tied to the sitewide
  //    Organization/WebSite nodes already present in the static head.
  graphs.push({
    "@context": "https://schema.org",
    "@type": d.pageType || (medical ? "MedicalWebPage" : "WebPage"),
    "@id": `${url}#webpage`,
    url,
    name: d.title,
    headline: article?.title || d.question || d.title,
    description: route === "/blog/pip-for-arthritis-uk"
      ? "Revised on 18 November 2026 after an editorial source check. Not a fresh specialist welfare-rights or qualified clinical review."
      : d.description,
    inLanguage: "en-GB",
    isPartOf: { "@id": `${BASE}/#website` },
    about: geo.about ? geo.about
      : medicalEntityForRoute(route, d.condition?.name || d.about || d.question || d.title) || (article ? { "@type": "MedicalCondition", name: "Arthritis" }
      : conditionNode ? conditionNode
      // Medical guides/FAQ/supplement/diet pages without a mapped condition
      // still name their topic (from the page's own title/question) rather
      // than shipping a MedicalWebPage with no about entity at all.
      : medical ? { "@type": "Thing", name: String(d.about || d.question || d.title || "Arthritis").replace(/\s*\|\s*Living With Arthritis$/i, "") }
      : d.about ? { "@type": "Thing", name: d.about } : undefined),
    dateModified: geo.dateModified || d.updatedAt,
    publisher: { "@id": `${BASE}/#organization` },
    ...(medical ? { audience: { "@type": "MedicalAudience", audienceType: "Patient" } } : {}),
    ...(article ? { mainEntity: { "@id": `${url}#article` }, author, reviewedBy: reviewer,
      ...(reviewer && article.last_reviewed ? { lastReviewed: article.last_reviewed } : {}) } : {}),
    ...(pageReviewer ? { reviewedBy: pageReviewer, ...((geo.lastReviewed || d.lastReviewed) ? { lastReviewed: geo.lastReviewed || d.lastReviewed } : {}) } : {}),
    ...(pageCitations.length ? { citation: pageCitations } : {}),
    ...(d.organization ? { mainEntity: { "@id": d.organization["@id"] } } : {}),
    ...((d.pageType === "AboutPage" || canonicalPath(route) === "/about") ? (() => {
      const share = aboutShareMeta(BASE);
      const img = { "@type": "ImageObject", url: share.ogImage, width: share.ogImageWidth, height: share.ogImageHeight };
      return { image: img, primaryImageOfPage: img };
    })() : {}),
    speakable: d.answer
      ? { "@type": "SpeakableSpecification", cssSelector: ["h1", ".answer-box"] }
      : undefined,
  });
  if (article) graphs.push({
    "@context": "https://schema.org", "@type": "Article", "@id": `${url}#article`,
    headline: article.title, description: route === "/blog/pip-for-arthritis-uk"
      ? "Revised on 18 November 2026 after an editorial source check. Not a fresh specialist welfare-rights or qualified clinical review."
      : d.description, image: d.ogImage,
    datePublished: article.date, dateModified: article.updated_at || article.date,
    author, reviewedBy: reviewer, publisher: { "@id": `${BASE}/#organization` },
    mainEntityOfPage: { "@id": `${url}#webpage` }, inLanguage: "en-GB",
    isAccessibleForFree: true, articleSection: article.category,
    wordCount: stripToText(article.content).split(/\s+/).filter(Boolean).length,
    ...(citations.length ? { citation: citations } : {}),
  });
  if (d.definedTerm) graphs.push({
    "@context": "https://schema.org", "@type": "DefinedTerm", "@id": `${url}#term`,
    name: d.definedTerm.name, description: d.definedTerm.description, url,
    inDefinedTermSet: `${BASE}/glossary`,
  });

  // 2) BreadcrumbList — Home → current page (always-valid two-level trail).
  graphs.push({
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    "@id": `${url}#breadcrumb`,
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: `${BASE}/` },
      ...(article ? [{ "@type": "ListItem", position: 2, name: "Blog", item: `${BASE}/blog` }] : []),
      ...(!article && d.breadcrumbParent ? [{ "@type": "ListItem", position: 2, name: d.breadcrumbParent.name, item: `${BASE}${d.breadcrumbParent.item}` }] : []),
      { "@type": "ListItem", position: article || d.breadcrumbParent ? 3 : 2, name: article?.title || d.breadcrumb || d.about || d.title, item: url },
    ],
  });
  if (Array.isArray(d.itemList) && d.itemList.length > 0) {
    graphs.push({
      "@context": "https://schema.org",
      "@type": "ItemList",
      "@id": `${url}#itemlist`,
      name: d.question || d.title,
      numberOfItems: d.itemList.length,
      itemListElement: d.itemList.map((it, i) => ({ "@type": "ListItem", position: i + 1, url: `${BASE}${it.url}`, name: it.name })),
    });
  }

  // The About page points mainEntity at the sitewide Organization. Emit only
  // the page-specific offer catalog so a second NGO node is not created.
  if (d.organization?.hasOfferCatalog) {
    graphs.push({ "@context": "https://schema.org", ...d.organization.hasOfferCatalog });
  }

  if (d.digitalDocument) graphs.push({ "@context": "https://schema.org", ...d.digitalDocument });

  // HowTo — only for routes whose head data carries a howTo that mirrors
  // visible numbered steps on the page (e.g. the knee exercise routine).
  if (d.howTo && Array.isArray(d.howTo.steps) && d.howTo.steps.length > 0) {
    graphs.push({
      "@context": "https://schema.org",
      "@type": "HowTo",
      "@id": `${url}#howto`,
      name: d.howTo.name,
      description: d.howTo.description,
      totalTime: d.howTo.totalTime,
      supply: (d.howTo.supply || []).map((name) => ({ "@type": "HowToSupply", name })),
      step: d.howTo.steps.map((st, i) => ({
        "@type": "HowToStep",
        position: i + 1,
        name: st.name,
        text: st.text,
        url: `${url}#${st.id || `ex-${i + 1}`}`,
      })),
    });
  }

  // 3) FAQPage — the primary Q&A plus any configured FAQs. This is the
  //    highest-value block for answer engines: it hands them a quotable,
  //    attributed question/answer pair per page.
  // FAQPage is emitted ONLY when the page also renders the same visible
  // Q&A copy (d.faqs drives the visible FAQ section below), per Google's
  // structured-data policy. A lone question/answer pair is expressed as the
  // MedicalWebPage headline/speakable instead.
  const qaPairs = Array.isArray(d.faqs) ? [...d.faqs] : [];
  if (qaPairs.length > 0) {
    graphs.push({
      "@context": "https://schema.org",
      "@type": "FAQPage",
      "@id": `${url}#faq`,
      mainEntity: qaPairs.map((f) => ({
        "@type": "Question",
        name: f.q,
        acceptedAnswer: { "@type": "Answer", text: f.a },
      })),
    });
  }

  return graphs
    .map(
      (g) =>
        `  <script type="application/ld+json" data-static-route-schema>${JSON.stringify(cleanJsonLd(compact(g))).replace(/</g, "\\u003c")}</script>`,
    )
    .join("\n");
}

function slimRootSchema(html, route) {
  if (route === "/") return html;
  return html.replace(/<script\b[^>]*id=["']root-(organization|website)-jsonld["'][^>]*>([\s\S]*?)<\/script>/gi, (m, kind, body) => {
    try {
      const node = JSON.parse(body);
      const keep = kind === "organization"
        ? ["@context","@type","@id","name","url","logo","identifier","telephone","email","sameAs"]
        : ["@context","@type","@id","name","url","publisher","inLanguage"];
      const slim = Object.fromEntries(Object.entries(node).filter(([k]) => keep.includes(k)));
      return m.replace(body, JSON.stringify(slim).replace(/</g, "\\u003c"));
    } catch { return m; }
  });
}

// Twenty internal links on every page (Maxwell, 1 Jan 2027): the React
// footer renders the care-journey block, but static HTML has no footer, so
// top up only pages below twenty unique internal links with relevant
// same-section siblings first, then the care-journey pool. No duplicates,
// no self-links; pages already at/above twenty are untouched.
const SIBLING_CANDIDATE_CACHE = new Map();
function siblingCandidates(section) {
  if (!SIBLING_CANDIDATE_CACHE.has(section)) {
    SIBLING_CANDIDATE_CACHE.set(section, SITEMAP_PATHS
      .filter((p) => section && p.startsWith(`/${section}/`) && !/\.(?:pdf|html)$/i.test(p))
      .slice(0, 400)
      .map((path) => {
        const head = baseHeadDataFor(path);
        const label = String(head?.breadcrumb || head?.question || head?.title || "").split(" | ")[0].trim();
        return label ? { path, title: label } : null;
      })
      .filter(Boolean));
  }
  return SIBLING_CANDIDATE_CACHE.get(section);
}
function withInternalLinkTopUp(html, route, title) {
  if (uniqueInternalLinks(html).size >= INTERNAL_LINK_TARGET) return html;
  const section = route.split("/").filter(Boolean)[0] || "";
  return topUpInternalLinks(html, { route, title, candidates: [...siblingCandidates(section), ...TOP_UP_CANDIDATES] });
}

function enrichHead(html, route, url, override) {
  // Strip the root-only trail even when a route has no curated metadata.
  // Preserve a token boundary rather than joining surrounding HTML fragments.
  let out = slimRootSchema(route === "/" ? html : html.replace(/<script\b[^>]*id=["']ld-home-breadcrumb["'][^>]*>[\s\S]*?<\/script>\s*/gi, "\n"), route);
  const d = normalizeStaticMeta(headDataFor(route, override), PET_ARTICLE_TITLES.get(route));
  if (d && !d.path) d.path = route;
  if (!d) return out;

  if (d.title) {
    out = out.replace(/<title>[^<]*<\/title>/i, `<title>${escText(d.title)}</title>`);
    out = out.replace(
      /<meta\s+property="og:title"\s+content="[^"]*"\s*\/?>/i,
      `<meta property="og:title" content="${escAttr(d.title)}" />`,
    );
    out = out.replace(
      /<meta\s+name="twitter:title"\s+content="[^"]*"\s*\/?>/i,
      `<meta name="twitter:title" content="${escAttr(d.title)}" />`,
    );
  }

  if (d.description) {
    out = out.replace(
      /<meta\s+name="description"\s+content="[^"]*"\s*\/?>/i,
      `<meta name="description" content="${escAttr(d.description)}" />`,
    );
    out = out.replace(
      /<meta\s+property="og:description"\s+content="[^"]*"\s*\/?>/i,
      `<meta property="og:description" content="${escAttr(d.description)}" />`,
    );
    out = out.replace(
      /<meta\s+name="twitter:description"\s+content="[^"]*"\s*\/?>/i,
      `<meta name="twitter:description" content="${escAttr(d.description)}" />`,
    );
  }

  // Per-route OG image (build-time satori output) when it exists.
  if (d.ogImage) {
    // Prerendered templates can carry a homepage secure image. Keep the
    // optional HTTPS image URL consistent with the route's actual cover.
    out = out.replace(/<meta\b[^>]*property=["']og:image:secure_url["'][^>]*>\s*/gi, "");
    if (d.ogImage.startsWith("https://")) {
      out = out.replace(/<\/head>/i, `<meta property="og:image:secure_url" content="${escAttr(d.ogImage)}" />\n</head>`);
    }
    out = out.replace(
      /<meta\s+property="og:image"\s+content="[^"]*"\s*\/?>/i,
      `<meta property="og:image" content="${escAttr(d.ogImage)}" />`,
    );
    out = out.replace(
      /<meta\s+name="twitter:image"\s+content="[^"]*"\s*\/?>/i,
      `<meta name="twitter:image" content="${escAttr(d.ogImage)}" />`,
    );
  }

  // Inject per-route JSON-LD just before </head>, after the sitewide
  // Organization/WebSite blocks (which stay untouched).
  out = out.replace(/<\/head>/i, `${buildJsonLd(route, url, d)}\n</head>`);

  // Unique visible article for non-JS readers. Replaces the entire
  // homepage #seo-fallback (not just the first H1) so Google cannot
  // treat the URL as an empty SPA shell or a homepage duplicate.
  // Keep unique article HTML for crawlers, but clip it so JS visitors never
  // see a wall of unstyled text before React paints the designed page.
  // PetArticle uses the registered guide title; keep its lead question in
  // the existing FAQ instead of using it as the static article's title.
  // Blog articles now paint their static body as the first paint instead of
  // waiting for React: the block is marked data-visible so index.html stops
  // clipping it, and createRoot clears #root once React commits.
  // The PIP guide keeps its bespoke welfare-rights caveat on the React page only,
  // so it stays clipped until that wording is settled.
  // SEMrush low text-to-HTML: clipped fallback text does not count as visible
  // text, so paint the static body as first paint on every route (React
  // clears it on commit). PIP guide stays clipped (bespoke caveat). 
  const staticBodyVisible = !(d.article && d.article.slug === "pip-for-arthritis-uk") && route !== "/guides/benefits-pip";
  out = replaceSeoFallback(out, buildStaticArticleInner(d, PET_ARTICLE_TITLES.get(route)), {
    visible: staticBodyVisible,
    route,
  });
  if (!d.noindex) out = withInternalLinkTopUp(out, route, d.title || d.question || "");
  // The duplicate static body can put every lazy image near the viewport.
  // Let the visible React page discover its own images instead. Keep the
  // static images, alt text and captions available when scripting is
  // disabled. Applies to any route whose static body carries lazy images,
  // not only blog articles.
  if (/<img\b[^>]*loading="lazy"/i.test(out)) {
    out = out.replace(/<\/head>/i, `<style id="static-blog-image-scheduling">@media (scripting: enabled){#static-main-content .static-article img[loading="lazy"]{display:none!important}}</style>\n</head>`);
  }
  // Lean first response for crawlers/LLMs on every route: drop decorative
  // SVG icons, comments and stray JSON from <body>. JSON-LD lives in
  // <head>, and the #static-article-data hydration payload is kept (it
  // avoids a second network request before the article can paint).
  out = stripDocumentBodyBloat(out);
  if (d.article) {
    out = embedArticleJson(out, {
      ...d.article,
      visuals: buildArticleVisuals(d.article.cover, d.article.slug, articleImageMetadata),
    });
  }

  // Discover the requested route and its dependencies in the first response,
  // avoiding the entry -> route -> dependency waterfall on mobile networks.
  // Article hero is the LCP element on blog pages, but React only paints the
  // <img> after boot, so the browser discovers the file late (entry -> route
  // -> render -> fetch). Preloading it here starts the fetch with the initial
  // HTML, in parallel with the scripts. fetchpriority=high mirrors the
  // React-rendered image. Map key is the slug, the same source as
  // articleImages.ts, so the preloaded file is always the rendered cover.
  if (d.article) {
    const coverSlug = route.split("/").filter(Boolean).pop();
    const coverFile = coverSlug ? BLOG_COVER_MAP[coverSlug] : undefined;
    if (coverFile && !out.includes('rel="preload" as="image"')) {
      out = out.replace(/<\/head>/i, `    <link rel="preload" as="image" href="/openverse/w800/${coverFile}" imagesrcset="/openverse/w800/${coverFile} 800w, /openverse/${coverFile} 1280w" imagesizes="(min-width: 800px) 760px, 100vw" fetchpriority="high">\n</head>`);
    }
  }
  const routeEntry = d.article ? BLOG_POST_ENTRY : CRITICAL_ROUTE_ENTRIES[route];
  if (routeEntry) out = addModulePreloads(out, chunkPreloadUrls(VITE_MANIFEST, routeEntry));
  return out;
}

// ---------- head rewrite (og:url + self-referencing canonical; keep AEO injection) ----------

export function rewriteHead(html, route, dataOverride) {
  route = canonicalPath(route);
  const url = `${BASE}${route}`;
  // Replace homepage og:url with route-specific og:url.
  let out = html.replace(
    /<meta\s+property="og:url"\s+content="[^"]*"\s*\/?>/i,
    `<meta property="og:url" content="${url}" />`,
  );
  // Exactly one self-referencing canonical per route: drop the inherited
  // homepage canonical, then insert this URL's own.
  out = out.replace(/[ \t]*<link\s+rel="canonical"[^>]*>\s*\n?/gi, "");
  out = out.replace(
    /<\/head>/i,
    `  <link rel="canonical" href="${url}" />\n</head>`,
  );
  // App-only screens + soft-404 stubs keep unique heads but must stay out of the index.
  const headMeta = headDataFor(route, dataOverride);
  if (isNoindexRoute(route) || headMeta?.noindex) {
    out = applyNoindexMeta(out);
  }
  // Also update twitter:url if present.
  out = out.replace(
    /<meta\s+name="twitter:url"\s+content="[^"]*"\s*\/?>/i,
    `<meta name="twitter:url" content="${url}" />`,
  );

  // Static language signals must match the English catch-all in SeoDefaults.
  if (!isNoindexRoute(route) && !headMeta?.noindex) {
    out = patchEnglishAlternates(out, route, BASE);
  }

  // AI-visibility enrichment (title, description, JSON-LD) for curated routes.
  // This printable route needs the same table regions and scoped stylesheet
  // before React loads, including when JavaScript is disabled.
  let staticOverride = dataOverride;
  if (route === "/resources/flare-action-plan" && headMeta?.bodyHtml) {
    let tableNumber = 0;
    const body = headMeta.bodyHtml.replace(/<table\b[^>]*>[\s\S]*?<\/table>/gi, (table) => {
      tableNumber += 1;
      const label = tableNumber === 1 ? "Scrollable data table" : `Scrollable data table ${tableNumber}`;
      return `<div class="table-scroll" tabindex="0" role="region" aria-label="${label}">${table}</div>`;
    });
    staticOverride = { ...headMeta, bodyHtml: `<div class="flare-plan-static flare-plan-content prose prose-neutral max-w-none">${body}</div>` };
    const css = readFileSync(resolve("src/pages/resources/FlareActionPlan.css"), "utf8");
    out = out.replace(/<\/head>/i, `<style id="flare-plan-static-layout">${css}</style>\n</head>`);
  }
  out = enrichHead(out, route, url, staticOverride);
  return finalizeTechnicalHead(out, route, normalizeStaticMeta(headMeta), BASE);
}

function isDirectRun() {
  const entry = process.argv[1];
  if (!entry) return false;
  try {
    return fileURLToPath(import.meta.url) === resolve(entry);
  } catch {
    return /inject-canonicals\.mjs$/.test(entry);
  }
}

function writeRouteFiles() {
  if (!template) {
    console.warn("[inject-canonicals] dist/index.html missing — skipping");
    return;
  }
  // collectRoutes excludes the root: enrich its English signals separately.
  const rootData = {
    title: 'Living With Arthritis | Advice, Exercises & Support',
    description: 'Living With Arthritis offers free arthritis advice, exercises, pain and flare help, PIP guidance and a helpline. Registered charity 1218461.',
  };
  let rootHtml = finalizeTechnicalHead(patchEnglishAlternates(template, "/", BASE), '/', rootData, BASE);
  // Root is excluded from collectRoutes, so it never received the static
  // WebPage/FAQPage blocks other routes get from buildJsonLd. Add them from
  // the same head data (HOMEPAGE_FAQS via page-aeo) without duplicating the
  // template's home breadcrumb or the sitewide Organization/WebSite nodes.
  const rootHead = headDataFor("/");
  if (rootHead?.faqs?.length && !rootHtml.includes(`${BASE}/#faq`)) {
    const rootGraphs = [
      {
        "@context": "https://schema.org", "@type": "WebPage", "@id": `${BASE}/#webpage`,
        url: `${BASE}/`, name: rootData.title, description: rootData.description,
        inLanguage: "en-GB", isPartOf: { "@id": `${BASE}/#website` },
        publisher: { "@id": `${BASE}/#organization` },
      },
      {
        "@context": "https://schema.org", "@type": "FAQPage", "@id": `${BASE}/#faq`,
        mainEntity: rootHead.faqs.map((f) => ({
          "@type": "Question", name: f.q,
          acceptedAnswer: { "@type": "Answer", text: f.a },
        })),
      },
    ];
    const rootScripts = rootGraphs
      .map((g) => `  <script type="application/ld+json" data-static-route-schema>${JSON.stringify(g).replace(/</g, "\\u003c")}</script>`)
      .join("\n");
    rootHtml = rootHtml.replace(/<\/head>/i, `${rootScripts}\n</head>`);
  }
  writeFileAtomicSync(SRC, rootHtml);
  const routes = collectRoutes();
  let written = 0;
  let skipped = 0;
  let rebuilt = 0;
  let enriched = 0;
  let headPatched = 0;

  for (const route of routes) {
    // Sitemap entries may include downloadable assets; keep them as files.
    if (STATIC_RESOURCES.has(route) || /\.(?:pdf|mp4|mov|webm|png|jpe?g|svg|xml|txt)$/i.test(route)) continue;
    const dir = join(DIST, route.replace(/^\//, ""));
    const file = join(dir, "index.html");
    const data = headDataFor(route);
    if (existsSync(file)) {
      const existing = readFileSync(file, "utf8");
      // Keep a successful Puppeteer snapshot. Rebuild thin shells that
      // still look like the homepage or only have a short answer teaser.
      // Still refresh title / description / og:image from head-data so
      // social crawlers pick up cover images after blog-head-data regen.
      const hasSupportDiscovery = !data?.article?.slug || existing.includes('aria-label="Arthritis support and guides"');
      if (!existing.includes('data-static-route-schema') && htmlHasFullArticle(existing, data) && hasSupportDiscovery) {
        // Never keep a snapshot head as-is: without curated head data the
        // slug-derived fallback still finalises a per-route title/og set,
        // so inherited homepage og tags cannot survive on a subpage.
        const effectiveData = data ?? deriveHeadData(route);
        let patched = effectiveData ? finalizeTechnicalHead(patchShareMeta(existing, effectiveData), route, normalizeStaticMeta(effectiveData), BASE) : existing;
        if (!isNoindexRoute(route) && !data?.noindex) {
          patched = patchEnglishAlternates(patched, route, BASE);
        }
        if (isNoindexRoute(route) || data?.noindex) {
          patched = applyNoindexMeta(patched);
        }
        patched = rewriteRedirectedHrefs(patched);
        if (!isNoindexRoute(route) && !data?.noindex) patched = withInternalLinkTopUp(patched, route, data?.title || "");
        if (patched !== existing) {
          writeFileAtomicSync(file, patched);
          headPatched++;
        }
        skipped++;
        continue;
      }
      rebuilt++;
    }
    mkdirSync(dirname(file), { recursive: true });
    writeFileAtomicSync(file, rewriteRedirectedHrefs(rewriteHead(template, route)));
    written++;
    if (data) enriched++;
  }

  console.log(
    `[inject-canonicals] wrote ${written} per-route HTML files (skipped ${skipped} existing, head-patched ${headPatched}, rebuilt ${rebuilt} thin snapshots, ${enriched} AI-enriched with static JSON-LD)`,
  );
}

if (isDirectRun()) {
  writeRouteFiles();
                  }
