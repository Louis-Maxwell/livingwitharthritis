import PriorityTechnicalSchema from "@/components/seo/PriorityTechnicalSchema";
import { normaliseRouteSchemaEntries } from "@/lib/routeSchema";
import { useEffect } from "react";
import { Helmet } from "react-helmet-async";
import { useLocation } from "react-router-dom";
import { cleanJsonLd, cleanBrand, hreflangLangsFor } from '@/lib/technicalSeo.mjs';
import { enforceTitle, enforceDescription } from '@/lib/seoMeta';
import approvedSearchMetadata from '@/data/approvedSearchMetadataDec10.json';
import { ROUTE_TITLE_OVERRIDES } from '@/data/routeTitleOverrides';
import {
  SUPPORTED_LANGS,
  HREFLANG_CODES,
  TRANSLATED_BASE_PATHS,
  detectLangFromPath,
  stripLangPrefix,
  buildLangUrl,
} from "@/lib/translations";

const SITE_URL = "https://livingwitharthritis.org.uk";

/** Bing Webmaster Tools meta — set VITE_BING_SITE_VERIFICATION once Louis has the code. Never invent a token. */
function bingSiteVerification(): string | null {
  const raw = import.meta.env.VITE_BING_SITE_VERIFICATION as string | undefined;
  if (!raw) return null;
  const v = raw.trim();
  // Bing codes are typically alphanumeric; reject empties / obvious placeholders.
  if (!v || v.length < 8 || /^(TODO|REPLACE|YOUR_|XXX)/i.test(v)) return null;
  return v;
}

// index.html ships static <meta name="description">/og:title/og:description/
// twitter:title/twitter:description tags as a fallback for non-JS crawlers
// (see index.html's own comment). react-helmet-async has no awareness of
// those pre-existing tags — it only dedupes elements it manages itself
// (marked data-rh="true") — so once a page's <SeoHead> mounts, the real
// per-page tag is INSERTED alongside the static one rather than replacing
// it. Any consumer that reads the first matching tag in DOM order (the
// static one comes first) sees the generic homepage fallback instead of
// the page's real, unique description on every single route. This prunes
// the static duplicate the moment Helmet's own version appears, for
// JS-executing consumers only — the static tags are untouched for true
// non-JS crawlers, which never run this effect.
const MANAGED_META = [
  { attr: "name", value: "description" },
  // Static index.html ships an index,follow default; without pruning it the
  // first match wins and noindex routes (404, unknown author slugs) leak.
  { attr: "name", value: "robots" },

  { attr: "property", value: "og:title" },
  { attr: "property", value: "og:description" },
  { attr: "property", value: "og:type" },
  { attr: "property", value: "og:url" },
  { attr: "property", value: "og:site_name" },
  { attr: "property", value: "og:locale" },
  { attr: "property", value: "og:image" },
  { attr: "property", value: "og:image:secure_url" },
  { attr: "property", value: "og:image:width" },
  { attr: "property", value: "og:image:height" },
  { attr: "property", value: "og:image:alt" },
  { attr: "name", value: "twitter:card" },
  { attr: "name", value: "twitter:site" },
  { attr: "name", value: "twitter:creator" },
  { attr: "name", value: "twitter:title" },
  { attr: "name", value: "twitter:description" },
  { attr: "name", value: "twitter:image" },
  { attr: "name", value: "twitter:image:alt" },
] as const;


/**
 * A tag rendered by the app, either by Helmet's legacy dispatcher (data-rh) or
 * by react-helmet-async 3 on React 19, which renders native <meta>/<link>
 * that React hoists into <head> (those carry React's internal __react* keys).
 * Anything else came from the static index.html template and may be pruned.
 */
function isAppManaged(el: Element): boolean {
  if (el.hasAttribute("data-rh") || el.id === "priority-technical-page") return true;
  return Object.keys(el).some((key) => key.startsWith("__react"));
}

function pruneStaticMetaDuplicates() {
  const route = window.location.pathname.replace(/\/$/, "") || "/";
  const approved = (approvedSearchMetadata as Record<string, { title: string; description: string }>)[route];
  const editorialTitle = approved?.title ?? ROUTE_TITLE_OVERRIDES[route];
  const safeTitle = enforceTitle(editorialTitle || document.title, { includeSiteName: false });
  if (safeTitle !== document.title) document.title = safeTitle;
  const scripts = [...document.querySelectorAll('script[type="application/ld+json"]')];
  const parsed = scripts.map(node => {
    try { return cleanJsonLd(JSON.parse(node.textContent || '{}')); }
    catch { return undefined; }
  });
  const normalised = normaliseRouteSchemaEntries(parsed, route, scripts.map(isAppManaged));
  scripts.forEach((node, index) => {
    if (parsed[index] === undefined) return;
    // A null entry is a duplicate page/FAQ/breadcrumb/article node dropped
    // by normaliseRouteSchemaEntries. Remove its script outright: leaving
    // an empty {} ld+json block ships an invalid structured-data item.
    if (normalised[index] === null) { node.remove(); return; }
    const json = JSON.stringify(normalised[index] || {});
    if (node.textContent !== json) node.textContent = json;
  });
  for (const node of document.head.querySelectorAll('meta[content]')) {
    const raw = node.getAttribute('content') || '';
    const label = node.getAttribute('name') || node.getAttribute('property');
    const isTitle = label === 'og:title' || label === 'twitter:title';
    const isDescription = label === 'description' || label === 'og:description' || label === 'twitter:description';
    const safe = isTitle && editorialTitle ? editorialTitle : isDescription ? approved?.description ?? enforceDescription(raw, route) : cleanBrand(raw);
    if (raw !== safe) node.setAttribute('content', safe);
  }
  const languageLinks = Array.from(document.head.querySelectorAll('link[hreflang]'));
  for (const node of languageLinks) {
    if (location.search || (!isAppManaged(node) && languageLinks.some(isAppManaged))) node.remove();
  }
  for (const { attr, value } of MANAGED_META) {
    const matches = document.head.querySelectorAll(`meta[${attr}="${value}"]`);
    if (matches.length < 2) continue;
    const hasHelmetVersion = Array.from(matches).some(isAppManaged);
    if (!hasHelmetVersion) continue;
    for (const el of Array.from(matches)) {
      if (!isAppManaged(el)) el.remove();
    }
  }

  // A page may only override og:image. Remove the template's secure URL
  // as well, otherwise social readers can prefer the homepage image.
  const managedImage = Array.from(
    document.head.querySelectorAll('meta[property="og:image"]'),
  ).find(isAppManaged);
  if (managedImage) {
    for (const el of document.head.querySelectorAll('meta[property="og:image:secure_url"]')) {
      if (isAppManaged(el)) continue;
      if (el.getAttribute("content") !== managedImage.getAttribute("content")) el.remove();
    }
  }

  // Exactly one self-referencing <link rel="canonical"> per page. Helmet
  // does not dedupe <link> by rel, so once <SeoHead> mounts its canonical
  // (data-rh="true") the static one from index.html must go, or the page
  // ships two canonicals.
  const canonicals = Array.from(
    document.head.querySelectorAll('link[rel="canonical"]'),
  );
  if (canonicals.length > 1 && canonicals.some(isAppManaged)) {
    for (const el of canonicals) {
      if (!isAppManaged(el)) el.remove();
    }
  }
}

/**
 * Global hreflang emitter. Translated routes get a full language cluster.
 * Every other route gets one self-referencing pair, en-GB plus x-default:
 * a page that exists at a single URL must not declare regional variants of
 * itself, which Google treats as a conflict. Canonical <link> tags are
 * emitted by <SeoHead>.
 */
export default function SeoDefaults() {
  const { pathname, search } = useLocation();

  const cleanPath = pathname.replace(/\/{2,}/g, "/");
  const path = cleanPath !== "/" && cleanPath.endsWith("/")
    ? cleanPath.slice(0, -1)
    : cleanPath;
  const currentLang = detectLangFromPath(path);
  const basePath = stripLangPrefix(path);
  // A /es|/fr|/de|/pt URL with no translated route serves the English page,
  // so it must not be indexed alongside the English URL.
  const untranslatedLangPath = basePath !== path && !TRANSLATED_BASE_PATHS.includes(basePath);
  const pagePath = untranslatedLangPath ? basePath : path;
  const pageUrl = `${SITE_URL}${pagePath === "/" ? "/" : pagePath}`;
  // Full hreflang cluster only when a translated route genuinely exists
  // (see TRANSLATED_BASE_PATHS). Other routes get the classified English
  // cluster from hreflangLangsFor (see the hreflang effect below).
  const hasTranslations = TRANSLATED_BASE_PATHS.includes(basePath);
  const bingVerify = bingSiteVerification();

  useEffect(() => {
    pruneStaticMetaDuplicates();
    const observer = new MutationObserver(pruneStaticMetaDuplicates);
    observer.observe(document.head, { childList: true, subtree: true });
    return () => observer.disconnect();
  }, []);

  // Hreflang links are injected into <head> imperatively. Two mechanisms
  // were tried and both fail for a cluster: react-helmet-async 2.x dedupes
  // <link> tags by rel (last primary attribute wins), so every
  // rel="alternate" collapses to a single tag no matter the prop order or
  // key; and plain JSX <link> elements are NOT hoisted to <head> by React
  // 19 for rel="alternate" — they stay in the body, where crawlers ignore
  // them for hreflang. DOM insertion is the only runtime mechanism that
  // lands a full cluster in <head>. The cluster matches the static patch
  // (scripts/lib/english-alternates.mjs) via the shared classifier in
  // technicalSeo.mjs, so runtime and static HTML cannot drift; translated
  // routes get the full language cluster plus the classified English
  // regional variants. The prune observer above only removes
  // non-app-managed hreflang links when an app-managed one exists — none
  // does now, so these survive.
  useEffect(() => {
    if (search) return;
    // Translated routes get the language cluster; the classified English
    // cluster adds only en-GB and x-default, which the language cluster
    // already covers, so nothing extra is repeated for them.
    const englishLangs = hreflangLangsFor(basePath);
    const entries = hasTranslations
      ? [
          ...SUPPORTED_LANGS.map((lang) => ({
            lang: HREFLANG_CODES[lang],
            href: `${SITE_URL}${buildLangUrl(lang, basePath)}`,
          })),
          { lang: "x-default", href: `${SITE_URL}${basePath}` },
          ...englishLangs
            .filter((lang) => !["en-GB", "es", "fr", "de", "pt", "x-default"].includes(lang))
            .map((lang) => ({ lang, href: `${SITE_URL}${basePath}` })),
        ]
      : englishLangs.map((lang) => ({ lang, href: pageUrl }));
    const nodes = entries.map(({ lang, href }) => {
      const el = document.createElement("link");
      el.setAttribute("rel", "alternate");
      el.setAttribute("hreflang", lang);
      el.setAttribute("href", href);
      document.head.appendChild(el);
      return el;
    });
    return () => {
      for (const el of nodes) el.remove();
    };
  }, [search, hasTranslations, basePath, pageUrl]);

  return (
    <>
    <PriorityTechnicalSchema />
    <Helmet>
      {untranslatedLangPath && <meta name="robots" content="noindex,follow" />}
      {bingVerify && (
        <meta name="msvalidate.01" content={bingVerify} />
      )}
      <meta name="twitter:site" content="@ArthritisOrgHQHQ" />
      <meta name="twitter:creator" content="@ArthritisOrgHQHQ" />
      {/* Exactly one self-referencing canonical per page. Emitted here so
          every route gets one, including pages that use raw Helmet rather
          than <SeoHead />. The static index.html canonical is pruned above
          once this one mounts. */}
      <link rel="canonical" key="canonical" href={pageUrl} />
      <html lang={HREFLANG_CODES[currentLang]} />
    </Helmet>
    </>
  );
}
