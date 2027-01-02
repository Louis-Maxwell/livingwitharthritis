import type { ReactNode } from "react";
import { Link } from "react-router-dom";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import SeoHead from "@/components/SeoHead";
import PageBreadcrumb from "@/components/ui/PageBreadcrumb";
import MedicalReviewBadge from "@/components/MedicalReviewBadge";
import { recordedRouteReview } from "@/lib/routeSchema";
import { Helmet } from "react-helmet-async";
import drafts from "@/data/approvedClinicalRewrites.json";
import { LOUIS_MAXWELL_REF } from "@/lib/louisMaxwell";
import HealthInformationDisclaimer from "@/components/seo/HealthInformationDisclaimer";

const slugify = (s: string) =>
  s
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/(^-|-$)/g, "");

const formatReviewDate = (iso: string) =>
  new Date(`${iso}T00:00:00`).toLocaleDateString("en-GB", {
    day: "numeric",
    month: "long",
    year: "numeric",
  });

type Faq = { q: string; a: string };

export default function ApprovedClinicalArticle({
  path,
  children,
  leading,
  schemaFaqs,
}: {
  path: keyof typeof drafts;
  children?: ReactNode;
  leading?: ReactNode;
  schemaFaqs?: readonly Faq[];
}) {
  const draft = drafts[path];
  // Only show a reviewer byline where the site's own review records
  // (src/data/reviewRecords.json) document a clinical review for this route.
  const reviewDate = recordedRouteReview(path);
  // Person entry for the named clinical reviewer in both schema nodes, only
  // where the review record documents a review for this route (same gate as
  // the visible MedicalReviewBadge below).
  const reviewSchema = reviewDate ? { reviewedBy: LOUIS_MAXWELL_REF, lastReviewed: reviewDate } : {};
  const explicitFaqs = (draft as { faqs?: Faq[] }).faqs ?? [];
  const headingFaqs = draft.sections
    .filter((section) => section.heading.trim().endsWith("?"))
    .map((section) => ({ q: section.heading, a: section.paragraphs.join(" ") }));
  const faqs = headingFaqs.length ? headingFaqs : explicitFaqs;
  // Routes with a dedicated visible FAQ can supply its exact questions.
  const faqSchema = schemaFaqs ?? faqs;
  const pageUrl = `https://livingwitharthritis.org.uk${path}`;
  return (
    <>
      <SeoHead title={draft.title} description={draft.sections[0].paragraphs[0]} path={path} type="article" />
      <Helmet>
        <script type="application/ld+json">
          {JSON.stringify({
            "@context": "https://schema.org",
            "@type": "MedicalWebPage",
            name: draft.title,
            url: pageUrl,
            inLanguage: "en-GB",
            dateModified: "2026-11-26",
            ...reviewSchema,
            author: { "@type": "Organization", name: "Living With Arthritis", url: "https://livingwitharthritis.org.uk" },
            publisher: { "@type": "Organization", name: "Living With Arthritis" },
          })}
        </script>
        <script type="application/ld+json">
          {JSON.stringify({
            "@context": "https://schema.org",
            "@type": "Article",
            headline: draft.title,
            description: draft.sections[0].paragraphs[0],
            url: pageUrl,
            inLanguage: "en-GB",
            dateModified: "2026-11-26",
            ...reviewSchema,
            author: { "@type": "Organization", name: "Living With Arthritis", url: "https://livingwitharthritis.org.uk" },
            publisher: { "@type": "Organization", name: "Living With Arthritis" },
          })}
        </script>
        {faqSchema.length > 0 && (
          <script type="application/ld+json">
            {JSON.stringify({
              "@context": "https://schema.org",
              "@type": "FAQPage",
              mainEntity: faqSchema.map((faq) => ({
                "@type": "Question",
                name: faq.q,
                acceptedAnswer: { "@type": "Answer", text: faq.a },
              })),
            })}
          </script>
        )}
      </Helmet>
      <Header />
      <PageBreadcrumb segments={[{ label: draft.title }]} />
      <main id="main-content">
        <article className="max-w-4xl mx-auto px-4 py-12">
          <h1 className="text-3xl md:text-5xl font-bold mb-6">{draft.title}</h1>
          <p className="text-sm text-muted-foreground mb-8">
            By Living With Arthritis · Editorial update: <time dateTime="2026-11-26">26 November 2026</time>. General information, not a diagnosis or personal treatment plan.
          </p>
          {reviewDate && (
            <MedicalReviewBadge
              reviewer="Louis Maxwell"
              title="Band 8 Advanced Physiotherapy Practitioner"
              credential="HCPC PH128483"
              date={formatReviewDate(reviewDate)}
            />
          )}
          {leading}
          {draft.sections.length >= 3 && (
            <nav aria-label="On this page" className="border rounded-lg p-5 bg-muted/20 mb-8">
              <h2 className="font-display text-xl font-bold mb-3">On this page</h2>
              <ul className="space-y-2 list-disc pl-5">
                {draft.sections.map((s) => (
                  <li key={s.heading}>
                    <a className="underline underline-offset-4 hover:no-underline" href={`#section-${slugify(s.heading)}`}>
                      {s.heading}
                    </a>
                  </li>
                ))}
                <li>
                  <a className="underline underline-offset-4 hover:no-underline" href="#sources">
                    Sources
                  </a>
                </li>
              </ul>
            </nav>
          )}
          {draft.sections.map((s) => {
            // Optional per-section extras. Only sections that supply them change;
            // every existing approved rewrite renders exactly as before.
            const extra = s as {
              bullets?: string[];
              paragraphsAfter?: string[];
              figure?: { src: string; alt: string; caption?: string };
            };
            return (
              <section key={s.heading} id={`section-${slugify(s.heading)}`} className="mb-8 scroll-mt-28">
                <h2 className="text-2xl font-bold mb-4">{s.heading}</h2>
                {s.paragraphs.map((text) => (
                  <p key={text} className="mb-4 leading-relaxed">
                    {text}
                  </p>
                ))}
                {extra.bullets && extra.bullets.length > 0 && (
                  <ul className="list-disc pl-6 mb-4 space-y-1 leading-relaxed">
                    {extra.bullets.map((item) => (
                      <li key={item}>{item}</li>
                    ))}
                  </ul>
                )}
                {extra.paragraphsAfter &&
                  extra.paragraphsAfter.map((text) => (
                    <p key={text} className="mb-4 leading-relaxed">
                      {text}
                    </p>
                  ))}
                {extra.figure && (
                  <figure className="my-6">
                    <img
                      src={extra.figure.src}
                      alt={extra.figure.alt}
                      loading="lazy"
                      decoding="async"
                      className="w-full rounded-lg"
                    />
                    {extra.figure.caption && (
                      <figcaption className="mt-2 text-sm text-muted-foreground">{extra.figure.caption}</figcaption>
                    )}
                  </figure>
                )}
              </section>
            );
          })}
          {explicitFaqs.length > 0 && headingFaqs.length === 0 && (
            <section id="faq" className="mb-8 scroll-mt-28">
              <h2 className="text-2xl font-bold mb-4">Common questions</h2>
              {faqs.map((faq) => (
                <div key={faq.q} className="mb-4">
                  <h3 className="text-xl font-semibold mb-2">{faq.q}</h3>
                  <p className="leading-relaxed">{faq.a}</p>
                </div>
              ))}
            </section>
          )}
          <section id="sources" className="mb-8 scroll-mt-28">
            <h2 className="text-2xl font-bold mb-4">Sources</h2>
            <ul className="list-disc pl-6">
              {draft.sources.map(([url, label]) => (
                <li key={url}>
                  <a href={url} target="_blank" rel="noopener noreferrer" className="underline">
                    {label}
                  </a>
                </li>
              ))}
            </ul>
          </section>
          <nav aria-label="Related arthritis guides" className="flex flex-col gap-3">
            <Link to="/conditions/arthritis" className="underline">
              Arthritis types and symptoms
            </Link>
            <Link to="/living-with-arthritis" className="underline">
              Practical help for daily life with arthritis
            </Link>
            <Link to="/guides/uk-arthritis" className="underline">
              Plan your next NHS appointment
            </Link>
            <Link to="/library" className="underline">
              Browse all guides
            </Link>
          </nav>
          {children}
        </article>
      <div className="container mx-auto px-5 md:px-10 max-w-3xl pb-8">
        <HealthInformationDisclaimer />
      </div>
    </main>
      <Footer />
    </>
  );
}
