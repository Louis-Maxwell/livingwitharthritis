import technical from "../data/priorityPageTechnical.json" with { type: "json" };
import records from "../data/reviewRecords.json" with { type: "json" };
import libraryStatus from "../data/libraryReviewStatus.json" with { type: "json" };
import revisedSince from "../data/revisedSinceReview.json" with { type: "json" };
// Slug set only: importing the full conditionSubpages content (93KB) here
// pulled it into the entry bundle on every route for a membership check.
const CONDITION_SUBPAGE_SLUGS = new Set(["osteoarthritis","rheumatoid-arthritis","psoriatic-arthritis","gout","ankylosing-spondylitis","juvenile-arthritis","fibromyalgia","lupus","knee-arthritis","hand-arthritis","shoulder-arthritis","polymyalgia-rheumatica","reactive-arthritis","hip-arthritis","elbow-arthritis","foot-and-ankle-arthritis"]);

const BASE = "https://livingwitharthritis.org.uk";
const conditions: Record<string, [string, string?]> = {
  "arthritis": ["Arthritis", "https://www.nhs.uk/conditions/arthritis/"],
  "osteoarthritis": ["Osteoarthritis", "https://www.nhs.uk/conditions/osteoarthritis/"],
  "rheumatoid-arthritis": ["Rheumatoid arthritis", "https://www.nhs.uk/conditions/rheumatoid-arthritis/"],
  "psoriatic-arthritis": ["Psoriatic arthritis", "https://www.nhs.uk/conditions/psoriatic-arthritis/"],
  "ankylosing-spondylitis": ["Ankylosing spondylitis", "https://www.nhs.uk/conditions/ankylosing-spondylitis/"],
  "gout": ["Gout", "https://www.nhs.uk/conditions/gout/"],
  "lupus": ["Lupus", "https://www.nhs.uk/conditions/lupus/"],
  "polymyalgia-rheumatica": ["Polymyalgia rheumatica", "https://www.nhs.uk/conditions/polymyalgia-rheumatica/"],
  "reactive-arthritis": ["Reactive arthritis", "https://www.nhs.uk/conditions/reactive-arthritis/"],
  "fibromyalgia": ["Fibromyalgia", "https://www.nhs.uk/conditions/fibromyalgia/"],
};
const aliases: Record<string, string> = { polymyalgia: "polymyalgia-rheumatica", "what-is-gout": "gout", "gout-symptoms": "gout", "lupus-symptoms": "lupus" };

/** Stable medical-entity identities; external equivalence only where sourced. */
export function medicalEntityForRoute(route: string, fallback = "Arthritis information") {
  const parts = route.split("/").filter(Boolean);
  if (!["conditions", "library", "exercises"].includes(parts[0]) || !parts[1]) return undefined;
  const slug = aliases[parts[1]] || parts[1];
  const known = conditions[slug];
  return {
    "@type": parts[0] === "conditions" || known ? "MedicalCondition" : "MedicalEntity",
    "@id": `${BASE}${known ? `/conditions/${slug}` : `/${parts[0]}/${slug}`}#medical-entity`,
    name: known?.[0] || fallback,
    ...(known?.[1] ? { sameAs: [known[1]] } : {}),
  };
}

/** Revision date when a page changed after its review record (see revisedSinceReview.json). */
export function revisedSinceReview(route: string): string | undefined {
  for (const [key, date] of Object.entries(revisedSince as Record<string, string>)) {
    if (key.startsWith("_")) continue;
    if (key.endsWith("/*") ? route.startsWith(key.slice(0, -1)) : route === key) return date;
  }
  return undefined;
}

export function recordedRouteReview(route: string): string | undefined {
  if (revisedSinceReview(route)) return undefined;
  const direct = (records.pages as Record<string, string>)[route];
  if (direct) return direct;
  const m = /^\/conditions\/([^/]+)\/(symptoms|treatment|exercises|diet)$/.exec(route);
  if (m && CONDITION_SUBPAGE_SLUGS.has(m[1])) return records.conditionSubpage;
  const library = /^\/library\/([^/]+)$/.exec(route);
  if (library) {
    const entry = (libraryStatus as Record<string, { reviewStatus: string; lastReviewed?: string }>)[library[1]];
    return entry ? entry.reviewStatus === "reviewed" ? entry.lastReviewed : undefined : records.librarySitewide;
  }
  return undefined;
}

type Node = Record<string, unknown>;
/** Keep one page and one FAQ node after hydration, with recorded review only. */
export function normaliseRouteSchemaEntries(entries: unknown[], route: string, preferred: boolean[] = []): unknown[] {
  const technicalMeta = (technical as Record<string, {title:string;updatedAt:string}>)[route];
  const normaliseMedical = Boolean(technicalMeta) || /^\/(conditions|library|exercises)(\/|$)/.test(route) || route === "/guides/benefits-pip";
  const review = recordedRouteReview(route);
  let pageSeen = false;
  let faqSeen = false;
  let breadcrumbSeen = false;
  const articleIds = new Set<string>();
  const visit = (value: unknown): unknown => {
    if (Array.isArray(value)) return value.map(visit).filter(x => x !== null);
    if (!value || typeof value !== "object") return value;
    const node = { ...value } as Node;
    const types = [node["@type"]].flat();
    if (types.includes("BreadcrumbList")) {
      if (breadcrumbSeen) return null;
      breadcrumbSeen = true;
    }
    // One FAQPage and one page entity per route on every route, not only
    // medical-normalised ones: static FAQ/page blocks also survive into
    // hydration on blog, guide, diet and supplement routes, where the app
    // emits its own copy. Review/date rewriting below stays medical-only.
    // Static and app Article blocks for one post share the #article @id;
    // keep the app-owned copy. Distinct @ids (article lists) are untouched.
    if (types.some(t => ["Article", "BlogPosting", "NewsArticle"].includes(String(t))) && typeof node["@id"] === "string") {
      if (articleIds.has(node["@id"])) return null;
      articleIds.add(node["@id"]);
    }
    if (types.includes("FAQPage")) {
      if (faqSeen) return null;
      faqSeen = true;
    }
    if (types.some(t => ["WebPage", "MedicalWebPage", "AboutPage"].includes(String(t)))) {
      if (pageSeen) return null;
      pageSeen = true;
      if (!normaliseMedical) {
        if (Array.isArray(node["@graph"])) node["@graph"] = visit(node["@graph"]);
        return node;
      }
      node["@id"] = `${BASE}${route}#webpage`;
      node.url = `${BASE}${route}`;
      node["@type"] = ["/guides/benefits-pip", "/resources/pip-evidence-diary"].includes(route) ? "WebPage" : "MedicalWebPage";
      if (technicalMeta) { node.name = technicalMeta.title; node.dateModified = technicalMeta.updatedAt; delete node.datePublished; }
      const entity = medicalEntityForRoute(route, String((node.about as Node)?.name || node.headline || node.name || "Arthritis information"));
      if (entity) node.about = { ...((node.about && typeof node.about === "object" && !Array.isArray(node.about)) ? node.about as Node : {}), ...entity };
      delete node.reviewedBy;
      delete node.lastReviewed;
      if (review) {
        node.reviewedBy = { "@type": "Person", "@id": `${BASE}/authors/maxwell#person`, name: "Louis Maxwell", jobTitle: "Band 8 Advanced Physiotherapy Practitioner", identifier: "HCPC PH128483" };
        node.lastReviewed = review;
      }
    }
    if (Array.isArray(node["@graph"])) node["@graph"] = visit(node["@graph"]);
    return node;
  };
  // Prefer app-owned nodes: static nodes may be removed by Helmet after this pass.
  // Keep output indices stable so each result is written to its original script.
  const output: unknown[] = new Array(entries.length);
  entries.map((value, index) => ({ value, index }))
    .sort((a, b) => Number(Boolean(preferred[b.index])) - Number(Boolean(preferred[a.index])))
    .forEach(({ value, index }) => { output[index] = visit(value); });
  return output;
}
