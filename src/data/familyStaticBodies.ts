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
