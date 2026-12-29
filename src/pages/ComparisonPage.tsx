import ApprovedClinicalArticle from "@/components/ApprovedClinicalArticle";
import SupplementSafetyGuide from "@/components/seo/SupplementSafetyGuide";
import { Helmet } from "react-helmet-async";
import { lazyWithRetry } from "@/lib/chunkRecovery";
import { Link, useLocation, Navigate } from "react-router-dom";
import { Suspense, useMemo } from "react";
import { ChevronLeft, Scale, ArrowRight, CheckCircle2 } from "lucide-react";
import Header from "@/components/Header";
import SeoHead from "@/components/SeoHead";
import AeoEnhancement from "@/components/seo/AeoEnhancement";
import { COMPARISON_ROUTES } from "@/data/comparison-routes.generated";
import { getComparisonArticle, getComparisonEvidence, COMPARISON_META_DESCRIPTIONS } from "@/data/comparison-content";
import { OARA_COMPARISON_ROUTE, OARA_COMPARISON_SOURCES } from "@/data/oaraComparisonSources";
import { TOPICAL_NSAID_COMPARISON_COPY } from "@/data/topicalNsaidComparisonCopy";
import { enforceTitle, enforceDescription } from "@/lib/seoMeta";
import relatedComparisons from "@/data/relatedNavigationLinks.json";

const Footer = lazyWithRetry(() => import("@/components/Footer"));

const LAST_REVIEWED_ISO = "2026-07-11";
const LAST_REVIEWED_LABEL = new Date(LAST_REVIEWED_ISO).toLocaleDateString("en-GB", {
  day: "numeric",
  month: "long",
  year: "numeric",
});

const prettify = (slug: string) =>
  slug
    .split("-")
    .map((w) => (w.length <= 3 && w !== "vs" ? w.toUpperCase() : w[0].toUpperCase() + w.slice(1)))
    .join(" ")
    .replace(/\bVs\b/g, "vs");

/** Split "a-vs-b-for-context" into { a, b, context }. */
function parseComparison(slug: string): { a: string; b: string; context?: string } | null {
  const m = slug.match(/^(.+?)-vs-(.+)$/);
  if (!m) return null;
  const a = m[1];
  const rest = m[2];
  const forMatch = rest.match(/^(.+?)-for-(.+)$/);
  if (forMatch) return { a, b: forMatch[1], context: forMatch[2] };
  return { a, b: rest };
}

/**
 * Renders any of the auto-generated `/guides/*-vs-*` comparison routes.
 * Uses long-form COMPARISON_CONTENT when available, with a lightweight
 * fallback for slugs not yet fleshed out.
 */
function StandardComparisonPage() {
  const location = useLocation();
  const path = location.pathname;
  const slug = path.replace(/^\/guides\//, "");
  const parsed = useMemo(() => parseComparison(slug), [slug]);

  if (!COMPARISON_ROUTES.includes(path) || !parsed) {
    return <Navigate to="/library" replace />;
  }

  const article = getComparisonArticle(path);
  const evidence = getComparisonEvidence(path);
  const isOara = path === OARA_COMPARISON_ROUTE;
  const revisionDate = article?.editorialUpdatedAt ?? evidence?.updated ?? (isOara ? undefined : LAST_REVIEWED_ISO);
  const revisionLabel = revisionDate ? new Date(revisionDate).toLocaleDateString("en-GB", { day: "numeric", month: "long", year: "numeric" }) : undefined;
  const isEditorialUpdate = Boolean(article?.editorialUpdatedAt);
  // Pages whose content is the evidence blocks added on 29 December 2026 have not
  // had a clinical review, so they show the date the content changed, not a review date.
  const isEvidencePage = Boolean(evidence) && !article;
  const a = article?.optionA.name ?? prettify(parsed.a);
  const b = article?.optionB.name ?? prettify(parsed.b);
  const context = parsed.context ? prettify(parsed.context) : undefined;
  const title = article?.title ?? (context ? `${a} vs ${b} for ${context}` : `${a} vs ${b}`);
  const approvedAnswer = path === "/guides/topical-nsaid-vs-oral-nsaid-arthritis" ? TOPICAL_NSAID_COMPARISON_COPY : undefined;
  const metaDescription =
    approvedAnswer?.description ??
    article?.metaDescription ??
    COMPARISON_META_DESCRIPTIONS[path] ??
    `${title}: an evidence-informed side-by-side comparison for UK arthritis patients, covering effectiveness, safety and cost.`;

  const relatedByPath = relatedComparisons as Record<string, { href: string; title: string }[]>;
  const others = relatedByPath[path] ?? COMPARISON_ROUTES.filter((r) => r !== path).slice(0, 6).map((href) => ({ href, title: getComparisonArticle(href)?.title ?? prettify(href.replace(/^\/guides\//, "")) }));

  const canonicalUrl = `https://livingwitharthritis.org.uk${path}`;
  const medicalWebPageLd = {
    "@context": "https://schema.org",
    "@type": "MedicalWebPage",
    name: title,
    headline: title,
    description: metaDescription,
    url: canonicalUrl,
    inLanguage: "en-GB",
    about: [
      { "@type": "MedicalTherapy", name: a },
      { "@type": "MedicalTherapy", name: b },
    ],
    audience: { "@type": "MedicalAudience", audienceType: "Patient", geographicArea: { "@type": "Country", name: "United Kingdom" } },
    publisher: { "@id": "https://livingwitharthritis.org.uk/#organization" },
    dateModified: revisionDate,
  };

  const fullTitle = enforceTitle(
    path === "/guides/mediterranean-diet-vs-anti-inflammatory-diet" || /\bcompared\b/i.test(title)
      ? title
      : `${title} — Compared`,
    { route: path },
  );
  const safeDesc = enforceDescription(metaDescription, path);
  const aeoQuestion = approvedAnswer?.question ?? article?.question ?? (path === "/guides/dmards-vs-biologics"
    ? "How do DMARDs and biologics differ for rheumatoid arthritis?"
    : `How do ${a} and ${b} compare${context ? ` for ${context.toLowerCase()}` : ""}?`);
  const aeoAnswer = approvedAnswer?.answer ?? article?.answer ?? article?.intro ?? metaDescription;
  const aeoFaqs = approvedAnswer?.faqs ?? article?.faqs ?? article?.takeaways?.slice(0, 4).map((t, i) => ({
    q: `Key point ${i + 1}: ${a} vs ${b}`,
    a: t,
  }));

  return (
    <>
      <SeoHead
        title={fullTitle}
        description={safeDesc}
        path={path}
        type="article"
        includeSiteName={false}
      />
      <Helmet>
        <script type="application/ld+json">{JSON.stringify(medicalWebPageLd)}</script>
      </Helmet>

      <Header />
      <main id="main-content" role="main" tabIndex={-1} className="bg-white">
        <article className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <Link
            to="/library"
            className="inline-flex items-center gap-1 text-sm text-primary font-semibold mb-6 hover:underline"
          >
            <ChevronLeft className="w-4 h-4" aria-hidden="true" /> All guides
          </Link>

          <div className="flex items-center gap-3 mb-4">
            <span className="w-10 h-10 rounded-xl bg-primary/10 flex items-center justify-center">
              <Scale className="w-5 h-5 text-primary" aria-hidden="true" />
            </span>
            <span className="text-xs font-bold uppercase tracking-[0.15em] text-muted-foreground">
              Compared, side-by-side
            </span>
          </div>
          <h1 className="text-3xl md:text-5xl font-bold tracking-tight mb-4">{article?.h1 ?? title}</h1>
          <AeoEnhancement
            route={path}
            question={aeoQuestion}
            answer={aeoAnswer}
            faqs={aeoFaqs}
            hideVisibleFaqs={path === "/guides/mediterranean-diet-vs-anti-inflammatory-diet"}
            updatedAt={revisionDate}
          />
          {revisionDate && <p className="text-xs text-muted-foreground mb-4">
            {isEvidencePage ? "Updated " : isEditorialUpdate ? "Editorial update " : "Last reviewed "}
            <time dateTime={revisionDate} className="font-medium text-foreground/80">
              {isEvidencePage || isEditorialUpdate ? revisionLabel : LAST_REVIEWED_LABEL}
            </time>
            {isEditorialUpdate && ". Earlier review dates do not attest to this revision."}
          </p>}
          {!isOara && <p className="text-lg text-muted-foreground mb-10">
            {article?.intro ??
              `A plain-English comparison of ${a} and ${b}${context ? ` for ${context}` : ""}, written for UK arthritis patients. We cover what each option actually is, how effective it tends to be, common side-effects, UK healthcare availability and typical cost.`}
          </p>}
          {path === "/guides/mediterranean-diet-vs-anti-inflammatory-diet" && (
            <p className="mb-10">
              Read our <Link to="/diet/mediterranean-diet-for-arthritis">Mediterranean diet for arthritis</Link> guide for a practical UK eating pattern.
            </p>
          )}

          <div className="grid md:grid-cols-2 gap-6 mb-12">
            {(article ? [article.optionA, article.optionB] : [
              { name: a } as const,
              { name: b } as const,
            ]).map((opt, optIndex) => (
              <section
                key={opt.name}
                className="rounded-2xl border border-border bg-white shadow-sm p-6"
              >
                <h2 className="text-2xl font-bold mb-3">{opt.name}</h2>
                {"howItWorks" in opt ? (
                  <ul className="text-sm space-y-2">
                    <li><strong>How it works:</strong> {opt.howItWorks}</li>
                    <li><strong>{isEditorialUpdate ? "Who might choose it:" : "Best for:"}</strong> {opt.bestFor}</li>
                    <li><strong>{isEditorialUpdate ? "Things to consider:" : "Common side-effects:"}</strong> {opt.sideEffects}</li>
                    <li><strong>{isEditorialUpdate ? "UK guidance:" : "UK healthcare availability:"}</strong> {opt.nhs}</li>
                    <li><strong>{isEditorialUpdate ? "Cost:" : "Typical UK cost:"}</strong> {opt.cost}</li>
                  </ul>
                ) : evidence?.options[optIndex] ? (
                  <div className="space-y-3">
                    {evidence.options[optIndex].paragraphs.map((paragraph, i) => (
                      <p key={i} className="text-base leading-relaxed text-foreground/90">
                        {paragraph}
                      </p>
                    ))}
                  </div>
                ) : (
                  <p className="text-sm text-muted-foreground">
                    Detailed evidence for {opt.name} is being written by our clinical
                    team — see the summary sections below for now.
                  </p>
                )}
              </section>
            ))}
          </div>

          {article && (
            <>
              <section className="mb-12">
                <h2 className="text-2xl font-bold mb-4">At a glance</h2>
                <div className="overflow-x-auto rounded-2xl border border-border" tabIndex={0} role="region" aria-label="Comparison table">
                  <table className="w-full text-sm">
                    <thead className="bg-secondary/20">
                      <tr>
                        <th scope="col" className="text-left p-3 font-bold"> </th>
                        <th scope="col" className="text-left p-3 font-bold">{article.optionA.name}</th>
                        <th scope="col" className="text-left p-3 font-bold">{article.optionB.name}</th>
                      </tr>
                    </thead>
                    <tbody>
                      {article.table.map((row) => (
                        <tr key={row.label} className="border-t border-border">
                          <td className="p-3 font-semibold">{row.label}</td>
                          <td className="p-3">{row.a}</td>
                          <td className="p-3">{row.b}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </section>

              {article.sections.map((s) => (
                <section key={s.heading} className="mb-10">
                  <h2 className="text-2xl font-bold mb-3">{s.heading}</h2>
                  {s.paragraphs.map((p, i) => (
                    <p key={i} className="text-base leading-relaxed mb-3 text-foreground/90">
                      {p}
                    </p>
                  ))}
                </section>
              ))}

              {path === "/guides/mediterranean-diet-vs-anti-inflammatory-diet" && article.faqs && article.faqs.length > 0 && (
                <section className="mb-12">
                  <h2 className="text-2xl font-bold mb-4">Frequently asked questions</h2>
                  <div className="space-y-4">
                    {article.faqs.map((f) => (
                      <div key={f.q}>
                        <h3 className="font-semibold mb-2">{f.q}</h3>
                        <p className="text-base leading-relaxed text-foreground/90">{f.a}</p>
                      </div>
                    ))}
                  </div>
                </section>
              )}

              {path === "/guides/mediterranean-diet-vs-anti-inflammatory-diet" && (
                <section className="mb-12">
                  <h2 className="text-2xl font-bold mb-4">Related diet guides</h2>
                  <ul className="list-disc pl-6 space-y-2">
                    <li><Link className="text-primary underline" to="/diet/mediterranean-diet-for-arthritis">Mediterranean-style eating for arthritis</Link></li>
                    <li><Link className="text-primary underline" to="/blog/anti-inflammatory-diet">Anti-inflammatory diet article</Link></li>
                    <li><Link className="text-primary underline" to="/blog/anti-inflammatory-shopping-list-for-arthritis-uk">Anti-inflammatory shopping list</Link></li>
                  </ul>
                </section>
              )}

              <section className="mb-12 rounded-2xl border border-border p-6 bg-primary/5">
                <h2 className="text-xl font-bold mb-4">Key takeaways</h2>
                <ul className="space-y-2">
                  {article.takeaways.map((t) => (
                    <li key={t} className="flex items-start gap-2 text-sm">
                      <CheckCircle2 className="w-4 h-4 text-primary shrink-0 mt-0.5" aria-hidden="true" />
                      <span>{t}</span>
                    </li>
                  ))}
                </ul>
              </section>
            </>
          )}

          {isOara && (
            <section aria-labelledby="oara-sources" className="mb-12">
              <h2 id="oara-sources" className="text-xl font-bold mb-4">Sources and guidance</h2>
              <ul className="list-disc space-y-2 pl-6">
                {OARA_COMPARISON_SOURCES.map(({ name, url }) => (
                  <li key={url}><a href={url} className="text-primary underline underline-offset-2">{name}</a></li>
                ))}
              </ul>
            </section>
          )}

          <section className="rounded-2xl border border-border p-6 bg-secondary/20 mb-12">
            <h2 className="text-lg font-bold mb-2">Talk to your clinician</h2>
            <p className="text-sm text-muted-foreground">
              {article?.disclaimer ?? <>This is general information, not medical advice. Discuss {a} and {b} with your GP, rheumatology team or pharmacist before starting, stopping or switching treatment.</>}
            </p>
          </section>

          <h2 className="text-xl font-bold mb-4">
            {path === "/guides/pip-vs-attendance-allowance" ? "Related guides" : "Other comparisons"}
          </h2>
          <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {others.map(({ href: r, title: label }) => {
              return (
                <li key={r}>
                  <Link
                    to={r}
                    className="flex items-center justify-between gap-2 p-3 rounded-xl border border-border hover:border-primary hover:bg-primary/5 transition-colors"
                  >
                    <span className="text-sm font-semibold">{label}</span>
                    <ArrowRight className="w-4 h-4 text-primary shrink-0" aria-hidden="true" />
                  </Link>
                </li>
              );
            })}
          </ul>
        </article>
      </main>
      <Suspense fallback={<div className="h-80 bg-secondary" aria-hidden="true" />}>
        <Footer />
      </Suspense>
    </>
  );
}

export default function ComparisonPage() {
  const { pathname } = useLocation();
  if (pathname === "/guides/dmards-vs-biologics") return <ApprovedClinicalArticle path="/guides/dmards-vs-biologics" />;
  if (pathname === "/guides/collagen-vs-glucosamine") return <SupplementSafetyGuide slug="collagen-vs-glucosamine" />;
  if (pathname === "/guides/glucosamine-vs-turmeric-arthritis") return <SupplementSafetyGuide slug="glucosamine-vs-turmeric-arthritis" />;
  return <StandardComparisonPage />;
}
