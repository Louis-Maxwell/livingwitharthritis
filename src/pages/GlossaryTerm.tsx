import { Helmet } from "react-helmet-async";
import ReviewBlock from "@/components/ReviewBlock";
import { lazyWithRetry } from "@/lib/chunkRecovery";
import { Link, useParams, Navigate } from "react-router-dom";
import { Suspense } from "react";
import { ChevronLeft, BookOpen } from "lucide-react";
import Header from "@/components/Header";
import AeoEnhancement from "@/components/seo/AeoEnhancement";
import { GLOSSARY_ROUTES } from "@/data/glossary-routes.generated";
import { getGlossaryEntry, GLOSSARY_CONTENT } from "@/data/glossary-content";
import SeoHead from "@/components/SeoHead";
import relatedNavigation from "@/data/relatedNavigationLinks.json";
import CareJourneyLinks from "@/components/seo/CareJourneyLinks";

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
    .map((w) => (w.length <= 3 ? w.toUpperCase() : w[0].toUpperCase() + w.slice(1)))
    .join(" ");

/**
 * /glossary/:term — Individual glossary entry.
 *
 * Uses GLOSSARY_CONTENT for real, evidence-based definitions where available,
 * with a lightweight editorial fallback for terms not yet fleshed out.
 */
export default function GlossaryTerm() {
  const { term } = useParams<{ term: string }>();
  const slug = term ?? "";
  const href = `/glossary/${slug}`;
  if (!slug || !GLOSSARY_ROUTES.includes(href)) {
    return <Navigate to="/glossary" replace />;
  }

  const entry = getGlossaryEntry(slug);
  const updatedIso = entry?.editorialUpdatedAt ?? LAST_REVIEWED_ISO;
  const updatedLabel = entry?.editorialUpdatedAt
    ? new Date(`${entry.editorialUpdatedAt}T12:00:00Z`).toLocaleDateString("en-GB", { day: "numeric", month: "long", year: "numeric", timeZone: "UTC" })
    : LAST_REVIEWED_LABEL;
  const label = entry?.label ?? prettify(slug);
  const description =
    entry?.short?.trim() ||
    `${label}: a plain-English definition of this arthritis or rheumatology term for UK patients.`;

  const relatedSlugs =
    entry?.related?.filter((s) => GLOSSARY_CONTENT[s]) ??
    GLOSSARY_ROUTES.filter((r) => r !== "/glossary" && r !== href && GLOSSARY_CONTENT[r.replace("/glossary/", "")])
      .slice(0, 6)
      .map((r) => r.replace("/glossary/", ""));

  const relatedByPath = relatedNavigation as Record<string, { href: string; title: string }[]>;
  const related = [...new Map([
    ...relatedSlugs.map((s) => ({ href: `/glossary/${s}`, label: GLOSSARY_CONTENT[s]?.label ?? prettify(s) })),
    ...(relatedByPath[href] || []).map((row) => ({ href: row.href, label: row.title })),
  ].map((row) => [row.href, row])).values()];

  return (
    <>
      <SeoHead
        title={`${label} — Arthritis Glossary`}
        description={description}
        path={href}
        noindex={!entry}
      />
      <Helmet>
        <script type="application/ld+json">{JSON.stringify({
          "@context": "https://schema.org",
          "@type": "DefinedTerm",
          "@id": `https://livingwitharthritis.org.uk${href}#term`,
          "name": label,
          "description": entry?.short ?? description,
          "inDefinedTermSet": {
            "@type": "DefinedTermSet",
            "@id": "https://livingwitharthritis.org.uk/glossary#termset",
            "url": "https://livingwitharthritis.org.uk/glossary",
            "name": "Arthritis & Musculoskeletal Glossary",
          },
          "url": `https://livingwitharthritis.org.uk${href}`,
          "inLanguage": "en-GB",
        })}</script>
      </Helmet>

      <Header />
      <main id="main-content" role="main" tabIndex={-1} className="bg-white">
        <article className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <Link
            to="/glossary"
            className="inline-flex items-center gap-1 text-sm text-primary font-semibold mb-6 hover:underline"
          >
            <ChevronLeft className="w-4 h-4" aria-hidden="true" /> Back to glossary
          </Link>

          <div className="flex items-center gap-3 mb-4">
            <span className="w-10 h-10 rounded-xl bg-primary/10 flex items-center justify-center">
              <BookOpen className="w-5 h-5 text-primary" aria-hidden="true" />
            </span>
            <span className="text-xs font-bold uppercase tracking-[0.15em] text-muted-foreground">
              Glossary term
            </span>
          </div>
          <h1 className="text-3xl md:text-4xl font-bold mb-4">{label}</h1>
          <ReviewBlock className="text-sm text-muted-foreground mb-4" />
          <AeoEnhancement
            route={href}
            question={`What is ${label}?`}
            answer={entry?.short ?? description}
            updatedAt={updatedIso}
          />
          <p className="text-xs text-muted-foreground mb-6">
            Page updated{" "}
            <time dateTime={updatedIso} className="font-medium text-foreground/80">
              {updatedLabel}
            </time>
          </p>

          {entry?.reviewNote && <p className="text-sm text-muted-foreground mb-6">{entry.reviewNote}</p>}

          {entry ? (
            <>
              <p className="text-lg text-foreground/80 mb-6 font-medium">{entry.short}</p>
              <div className="prose prose-slate max-w-none mb-10">
                <p className="text-base leading-relaxed">{entry.body}</p>
                {entry.context && (
                  <>
                    <h2 className="text-xl font-bold mt-8 mb-3">Where you may see this term</h2>
                    <p className="text-base leading-relaxed">{entry.context}</p>
                  </>
                )}
                {!!entry.guideLinks?.length && (
                  <>
                    <h2 className="text-xl font-bold mt-8 mb-3">Related guides</h2>
                    <ul className="list-disc pl-5 space-y-2">
                      {entry.guideLinks.map((link) => (
                        <li key={link.path}><Link className="underline underline-offset-4" to={link.path}>{link.label}</Link></li>
                      ))}
                    </ul>
                  </>
                )}
              </div>
            </>
          ) : (
            <p className="text-lg text-muted-foreground mb-6">
              A plain-English definition for UK arthritis patients. This term is part
              of our growing glossary of rheumatology and musculoskeletal vocabulary.
              A fuller definition is being written by our clinical team.
            </p>
          )}

          <section className="rounded-2xl border border-border p-6 bg-muted/60 mb-10">
            <h2 className="text-lg font-bold mb-2">Talk to your team</h2>
            <p className="text-sm text-muted-foreground">
              This page is general information, not medical advice. If you've seen{" "}
              <strong>{label}</strong> mentioned in a UK healthcare letter or clinic and want it
              explained for your situation, ask your GP, rheumatology nurse or pharmacist.
            </p>
          </section>

          {!!entry?.sources?.length && (
            <section aria-label="Sources and references" className="mb-10">
              <h2 className="text-xl font-bold mb-4">Sources and references</h2>
              <ul className="list-disc pl-5 space-y-2">
                {entry.sources.map((source) => <li key={source.url}><a className="underline underline-offset-4" href={source.url} target="_blank" rel="noopener noreferrer">{source.name}</a></li>)}
              </ul>
            </section>
          )}

          {related.length > 0 && (
            <>
              <h2 className="text-xl font-bold mb-4">Related terms</h2>
              <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {related.map((r) => (
                  <li key={r.href}>
                    <Link
                      to={r.href}
                      className="flex items-center gap-2 p-3 rounded-xl border border-border hover:border-primary hover:bg-primary/5 transition-colors"
                    >
                      <BookOpen className="w-4 h-4 text-primary shrink-0" aria-hidden="true" />
                      <span className="text-sm font-semibold">{r.label}</span>
                    </Link>
                  </li>
                ))}
              </ul>
            </>
          )}
        </article>
              {entry && <CareJourneyLinks />}
</main>
      <Suspense fallback={<div className="h-80 bg-secondary" aria-hidden="true" />}>
        <Footer />
      </Suspense>
    </>
  );
      }

