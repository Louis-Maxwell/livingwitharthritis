// Static first-response bodies for the three programmatic families that Google
// crawls but does not index: /exercises/:joint/for/:condition, /uk/:city/:service
// and /glossary/:term. Every sentence here comes from data the hydrated page
// already shows (exerciseConditionRecommendations, exerciseJointMatrix,
// exerciseSafety, city-services, city-pilot, glossary-content) plus fixed NHS
// and NICE guidance links. No new clinical claims, no invented local services
// and no new statistics are introduced by this module.
import {
  conditionBySlug,
  exerciseConditionIntro,
  jointLabel,
  jointSlugs,
  type ConditionEntry,
  type JointSlug,
} from "./exerciseConditionRecommendations.ts";
import { exerciseJointPages } from "./exerciseJointMatrix.ts";
import { EXERCISE_EMERGENCY_ADVICE, EXERCISE_ROUTINE_ADVICE, EXERCISE_URGENT_ADVICE } from "./exerciseSafety.ts";
import { CITY_SERVICE_SLUGS, getCityService, serviceLabel, type ServiceSlug } from "./city-services.ts";
import { GLOSSARY_CONTENT } from "./glossary-content.ts";
import { buildExerciseConditionFaqs, type KneeCopy } from "./exerciseConditionFaqs.ts";

export interface StaticFamilyContent {
  bodyHtml: string;
  sources?: Array<{ name: string; url: string }>;
  sourcesHeading?: string;
  relatedLinks?: Array<{ path: string; title: string }>;
}

const esc = (value: unknown) =>
  String(value ?? "")
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");

const NHS_JOINT_PAIN = { name: "NHS: joint pain", url: "https://www.nhs.uk/conditions/joint-pain/" };
const NICE_OA = { name: "NICE NG226: Osteoarthritis in over 16s", url: "https://www.nice.org.uk/guidance/ng226" };
const NICE_RA = { name: "NICE NG100: Rheumatoid arthritis in adults", url: "https://www.nice.org.uk/guidance/ng100" };
const NHS_SERVICES = { name: "NHS: find services near you", url: "https://www.nhs.uk/nhs-services/" };

const EXERCISE_LABELS: Record<string, string> = {
  swimming: "Swimming",
  yoga: "Yoga",
  cycling: "Cycling",
  walking: "Walking",
  "tai-chi": "Tai Chi",
  pilates: "Pilates",
  stretching: "Stretching",
  "strength-training": "Strength training",
};

const JOINT_INSTRUCTIONS = new Map(
  exerciseJointPages.map((page) => [page.slug, page.instructions ?? []]),
);

// PIF TICK criteria read at source on 27 December 2026:
// https://pifonline.org.uk/pif-tick/about-pif-tick/ (systems, training, need,
// evidence, involving users, health inequalities, transparency and legal,
// feedback, disseminating, impact). This module only adds what these pages can
// honestly carry: a documented-process signpost, plain-English definitions for
// jargon the page uses, a feedback and corrections route, and the already
// approved urgent-help wording. No review date, reviewer name, user-involvement
// claim or certification claim is added.
const PROCESS_LINKS = [
  { path: "/editorial-standards", title: "How we write and check our health information" },
  { path: "/sources", title: "Where our evidence comes from" },
  { path: "/reviewers", title: "Our editorial and review process" },
];

const FEEDBACK_BLOCK =
  "<h2>Tell us what you think</h2>" +
  "<p>If something on this page is wrong, unclear or out of date, please tell us. Email " +
  '<a href="mailto:info@livingwitharthritis.org.uk">info@livingwitharthritis.org.uk</a> or use our contact form. ' +
  "We publish how we handle corrections and complaints.</p>" +
  '<ul><li><a href="/contact">Contact us</a></li>' +
  '<li><a href="/corrections-policy">How we correct errors</a></li>' +
  '<li><a href="/complaints">Complaints</a></li></ul>';

function processBlock(): string {
  return (
    "<h2>How this page was made</h2>" +
    "<p>Living With Arthritis is a registered charity (no. 1218461). This page is general information, " +
    "not medical advice, and it does not replace advice from your own healthcare team.</p>" +
    `<ul>${PROCESS_LINKS.map((link) => `<li><a href="${esc(link.path)}">${esc(link.title)}</a></li>`).join("")}</ul>`
  );
}

/** Plain-English definitions for jargon the page uses, from the site glossary. */
function wordsExplained(terms: string[]): string {
  const unique = new Map<string, { label: string; short: string; slug: string }>();
  terms.forEach((slug) => {
    const entry = GLOSSARY_CONTENT[slug];
    if (entry && !unique.has(slug)) unique.set(slug, { label: entry.label, short: entry.short, slug });
  });
  if (!unique.size) return "";
  return (
    "<h2>Words explained</h2><dl>" +
    [...unique.values()]
      .map(
        (item) =>
          `<dt>${esc(item.label)}</dt><dd>${esc(item.short)} <a href="/glossary/${esc(item.slug)}">Read the full definition</a></dd>`,
      )
      .join("") +
    "</dl>"
  );
}

const CONDITION_TERMS: Record<string, string[]> = {
  osteoarthritis: ["cartilage", "osteophyte", "morning-stiffness"],
  "rheumatoid-arthritis": ["synovium", "dmard"],
  "psoriatic-arthritis": ["synovium", "dmard"],
  gout: ["uric-acid", "flare"],
  "ankylosing-spondylitis": ["synovium", "flare"],
  "juvenile-arthritis": ["synovium", "flare"],
  fibromyalgia: ["flare", "pain-scale"],
  lupus: ["flare", "synovium"],
  "knee-arthritis": ["cartilage", "crepitus"],
  "hand-arthritis": ["cartilage", "crepitus"],
  "shoulder-arthritis": ["cartilage", "flare"],
  "foot-and-ankle-arthritis": ["cartilage", "flare"],
  "elbow-arthritis": ["cartilage", "flare"],
  "hip-arthritis": ["cartilage", "flare"],
  "polymyalgia-rheumatica": ["flare", "corticosteroid"],
  "reactive-arthritis": ["flare", "synovium"],
};

function exerciseConditionContent(
  joint: JointSlug,
  cond: ConditionEntry,
  kneeCopy?: KneeCopy,
): StaticFamilyContent {
  const jointName = jointLabel[joint];
  const instructions = cond.safeExercises.flatMap((exercise) => {
    const steps = JOINT_INSTRUCTIONS.get(`${exercise}-for-${joint}-arthritis`) ?? [];
    if (!steps.length) return [];
    return [
      `<h3>${esc(EXERCISE_LABELS[exercise] ?? exercise)} for ${esc(jointName.toLowerCase())} arthritis</h3><ul>${steps
        .slice(0, 3)
        .map((step) => `<li><strong>${esc(step.name)}</strong> — ${esc(step.description)} (${esc(step.reps)})</li>`)
        .join("")}</ul>`,
    ];
  });
  const faqs = buildExerciseConditionFaqs(jointName, cond, kneeCopy);
  const bodyHtml = [
    `<h2>Why movement helps with ${esc(cond.name)}</h2><p>${esc(exerciseConditionIntro(joint, cond))}</p>`,
    `<h2>How to start safely</h2><p>${esc(cond.modifications)}</p>`,
    cond.warning ? `<blockquote data-callout="note"><p><strong>Note</strong></p><p>${esc(cond.warning)}</p></blockquote>` : "",
    `<h2>${esc(jointName)} exercises that suit ${esc(cond.name)}</h2>${instructions.join("")}`,
    `<h2>When to stop and get help</h2><p>${esc(EXERCISE_URGENT_ADVICE)}</p><p>${esc(EXERCISE_EMERGENCY_ADVICE)}</p><p>${esc(EXERCISE_ROUTINE_ADVICE)}</p>`,
    `<h2>Common questions</h2>${faqs.map((faq) => `<h3>${esc(faq.q)}</h3><p>${esc(faq.a)}</p>`).join("")}`,
    wordsExplained(["flare", ...(CONDITION_TERMS[cond.slug] ?? []), "physiotherapy-triage", "musculoskeletal"]),
    processBlock(),
    FEEDBACK_BLOCK,
  ]
    .filter(Boolean)
    .join("");
  return {
    bodyHtml,
    sources: [NHS_JOINT_PAIN, NICE_OA, NICE_RA],
    relatedLinks: [
      ...(cond.hasConditionPage ? [{ path: `/conditions/${cond.slug}`, title: `What is ${cond.name.toLowerCase()}?` }] : []),
      { path: "/exercises", title: "Arthritis exercises by joint" },
      { path: "/guides/arthritis-pain-relief", title: "How do I relieve arthritis pain?" },
    ],
  };
}

function cityServiceContent(
  citySlug: string,
  serviceSlug: ServiceSlug,
  cityPilot: Record<string, CityPilotShape> = {},
): StaticFamilyContent | null {
  const data = getCityService(citySlug, serviceSlug);
  if (!data) return null;
  const { city, service, content } = data;
  const pilot = cityPilot[city.slug];
  // The city-service templates name specific local services and private price
  // ranges that have not all been verified, so the crawler-first body states
  // only what is sourced: the checked pilot content for the five cities that
  // have it, plus generic practical steps. The named list stays on the hydrated
  // page for the editorial check that is still outstanding.
  const localGuidance = pilot
    ? `<p>For what this site lists for ${esc(city.name)}, see <a href="/arthritis-support/${esc(city.slug)}">arthritis support in ${esc(city.name)}</a>. Services, referral routes and costs change, so confirm current details with the provider or your GP surgery.</p>`
    : `<p>Services, referral routes and costs change, and this page does not list individual local providers. Ask your GP surgery or the local ${esc(city.localTrust)} rheumatology service what is currently available in ${esc(city.name)}, or see <a href="/arthritis-support/${esc(city.slug)}">arthritis support in ${esc(city.name)}</a>.</p>`;
  const bodyHtml = [
    `<p>${esc(content.intro)}</p>`,
    `<h2>Practical steps</h2><ul>${content.tips.map((tip) => `<li>${esc(tip)}</li>`).join("")}</ul>`,
    `<p>${esc(content.localStats)}</p>`,
    pilot
      ? `<h2>${esc(pilot.heading)}</h2>${pilot.paragraphs.map((para) => `<p>${esc(para)}</p>`).join("")}<p>${esc(pilot.referralNote)}</p>`
      : "",
    localGuidance,
    `<h2>When to get help</h2><p>${esc(EXERCISE_URGENT_ADVICE)}</p><p>${esc(EXERCISE_EMERGENCY_ADVICE)}</p>`,
    wordsExplained(["physiotherapy-triage", "musculoskeletal", "self-referral", "flare"]),
    processBlock(),
    FEEDBACK_BLOCK,
  ]
    .filter(Boolean)
    .join("");
  const siblingServices = (Object.keys(serviceLabel) as ServiceSlug[])
    .filter((s) => s !== service)
    .slice(0, 3)
    .map((s) => ({ path: `/uk/${city.slug}/${s}`, title: `${serviceLabel[s]} for arthritis in ${city.name}` }));
  return {
    bodyHtml,
    sources: pilot?.sources?.length ? pilot.sources : [NHS_SERVICES],
    relatedLinks: [{ path: `/arthritis-support/${city.slug}`, title: `Arthritis support in ${city.name}` }, ...siblingServices],
  };
}

function glossaryContent(slug: string): StaticFamilyContent | null {
  const entry = GLOSSARY_CONTENT[slug];
  if (!entry) return null;
  const related = (entry.related ?? [])
    .filter((term) => term !== slug && GLOSSARY_CONTENT[term])
    .map((term) => ({ path: `/glossary/${term}`, title: GLOSSARY_CONTENT[term].label }));
  const guides = (entry.guideLinks ?? []).map((link) => ({ path: link.path, title: link.label }));
  if (!related.length && !guides.length) return null;
  const bodyHtml = [
    related.length
      ? `<h2>Related terms</h2><ul>${related.map((link) => `<li><a href="${esc(link.path)}">${esc(link.title)}</a></li>`).join("")}</ul>`
      : "",
    guides.length
      ? `<h2>Where to read more</h2><ul>${guides.map((link) => `<li><a href="${esc(link.path)}">${esc(link.title)}</a></li>`).join("")}</ul>`
      : "",
    `<p><a href="/glossary">All arthritis terms, A to Z</a></p>`,
    processBlock(),
    FEEDBACK_BLOCK,
  ]
    .filter(Boolean)
    .join("");
  return { bodyHtml };
}

/** Returns the extra static body for a programmatic family route, or null. */
export interface CityPilotShape {
  checkedAt: string;
  heading: string;
  paragraphs: string[];
  referralNote: string;
  sources: Array<{ name: string; url: string }>;
}

export interface FamilyOptions {
  kneeCopy?: KneeCopy;
  /** src/data/city-pilot.json, read by the build script so Node never imports JSON. */
  cityPilot?: Record<string, CityPilotShape>;
}

export function familyStaticContent(
  route: string,
  options: FamilyOptions = {},
): StaticFamilyContent | null {
  const exercise = /^\/exercises\/([^/]+)\/for\/([^/]+)$/.exec(route);
  if (exercise) {
    const joint = exercise[1] as JointSlug;
    const cond = conditionBySlug.get(exercise[2]);
    if (!jointSlugs.includes(joint) || !cond) return null;
    return exerciseConditionContent(joint, cond, options.kneeCopy);
  }
  const city = /^\/uk\/([^/]+)\/([^/]+)$/.exec(route);
  if (city && CITY_SERVICE_SLUGS.includes(city[1])) {
    return cityServiceContent(city[1], city[2] as ServiceSlug, options.cityPilot);
  }
  const glossary = /^\/glossary\/([^/]+)$/.exec(route);
  if (glossary) return glossaryContent(glossary[1]);
  return null;
}
