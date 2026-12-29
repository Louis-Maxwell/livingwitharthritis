import keyword25 from "@/data/libraryKeyword25.json";
import ReviewBlock from "@/components/ReviewBlock";
import { correctLibraryCopy } from "@/data/libraryCopyCorrections";
import { LIBRARY_ANSWER_CAPSULES } from "@/data/libraryAnswerCapsules";
import { useEffect, useMemo, type ReactNode } from "react";
import { Link, useParams, Navigate } from "react-router-dom";
import { Helmet } from "react-helmet-async";
import routeNoindex from "@/data/route-noindex.json";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { Badge } from "@/components/ui/badge";
import PageBreadcrumb from "@/components/ui/PageBreadcrumb";
import { Button } from "@/components/ui/button";
import { AlertTriangle, ArrowRight } from "lucide-react";
import { getHealthTopic, healthTopics } from "@/data/healthTopics";
import { getLibraryTopicSeo, getLibraryPillarRelated } from "@/data/libraryTopicSeo";
import EducationalDisclaimerBox from "@/components/seo/EducationalDisclaimerBox";
import TopicClusterNav from "@/components/seo/TopicClusterNav";
import { LIBRARY_META_DESCRIPTIONS } from "@/data/libraryMetaDescriptions";
import {
  DEFAULT_LIBRARY_LAST_REVIEWED,
  LIBRARY_PENDING_REVIEW_TEXT,
  getLibraryLastReviewed,
  getLibraryReviewStatus,
} from "@/data/libraryReview";

function TopicList({ heading, children }: { heading: string; children: ReactNode }) {
  const actionable = /treat|manag|self.?care|prevent|when to|seek|support|exercise|what you can do|living with/i.test(heading);
  return actionable ? (
    <blockquote data-callout="note" className="border-l-4 border-primary pl-5">
      <p className="font-semibold mb-3">Note</p>
      {children}
    </blockquote>
  ) : <>{children}</>;
}

const LibraryTopic = () => {
  const { slug = "" } = useParams<{ slug: string }>();
  const topic = useMemo(() => getHealthTopic(slug), [slug]);
  const seo = useMemo(() => getLibraryTopicSeo(slug), [slug]);

  useEffect(() => {
    if (!topic) return;
    const id = "library-topic-jsonld";
    const faqId = "library-topic-faq-jsonld";
    document.getElementById(id)?.remove();
    document.getElementById(faqId)?.remove();
    const script = document.createElement("script");
    script.type = "application/ld+json";
    script.id = id;
    script.text = JSON.stringify({
      "@context": "https://schema.org",
      "@type": "MedicalWebPage",
      name: seo?.h1 || topic.title,
      description:
        seo?.description ||
        LIBRARY_META_DESCRIPTIONS[topic.slug] ||
        topic.subtitle ||
        topic.sections[0]?.body?.slice(0, 160),
      url: `https://livingwitharthritis.org.uk/library/${topic.slug}`,
      inLanguage: "en-GB",
      about: { "@type": "MedicalCondition", name: topic.title },
      publisher: {
        "@type": "Organization",
        name: "Living With Arthritis",
      },
      isPartOf: {
        "@type": "CollectionPage",
        name: "Health Library",
        url: "https://livingwitharthritis.org.uk/library",
      },
    });
    document.head.appendChild(script);
    if (seo?.faqs && seo.faqs.length > 0) {
      const faqScript = document.createElement("script");
      faqScript.type = "application/ld+json";
      faqScript.id = faqId;
      faqScript.text = JSON.stringify({
        "@context": "https://schema.org",
        "@type": "FAQPage",
        mainEntity: seo.faqs.map((f) => ({
          "@type": "Question",
          name: f.q,
          acceptedAnswer: { "@type": "Answer", text: f.a },
        })),
      });
      document.head.appendChild(faqScript);
    }
    return () => {
      document.getElementById(id)?.remove();
      document.getElementById(faqId)?.remove();
    };
  }, [topic, seo]);

  if (!topic) return <Navigate to="/library" replace />;

  const related = healthTopics
    .filter((t) => t.category === topic.category && t.slug !== topic.slug)
    .slice(0, 6);
  const pillarRelated = getLibraryPillarRelated(topic.slug, topic.category);
  const path = `/library/${topic.slug}`;
  const title = seo?.title ?? `${topic.title} | Living With Arthritis`;
  const description =
    seo?.description ||
    LIBRARY_META_DESCRIPTIONS[topic.slug] ||
    topic.subtitle ||
    `${topic.title} — plain-English information from Living With Arthritis.`;
  const heading = seo?.h1 ?? topic.title;
  const revision = keyword25[topic.slug as keyof typeof keyword25];

  return (
    <>
      <Helmet>
        <title>{title}</title>
        <meta name="description" content={description} />
        {routeNoindex.includes(`/library/${topic.slug}`) && <meta name="robots" content="noindex,follow" />}
        <meta property="og:title" content={title} />
        <meta property="og:description" content={description} />
        <meta property="og:type" content="article" />
        <meta property="og:url" content={`https://livingwitharthritis.org.uk/library/${topic.slug}`} />
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content={title} />
        <meta name="twitter:description" content={description} />
      </Helmet>

      <Header />

      <main id="main-content" className="min-h-dvh bg-background text-foreground">
        <PageBreadcrumb
          segments={[
            { label: "Library", href: "/library" },
            { label: topic.title },
          ]}
        />
        <article className="container mx-auto px-6 sm:px-8 lg:px-16 max-w-3xl py-16">
          <Badge variant="secondary" className="mb-4">
            {topic.category}
          </Badge>
          <h1 className="font-serif text-4xl md:text-5xl font-bold mb-3">
            {heading}
          </h1>
          <ReviewBlock className="text-sm text-muted-foreground mb-4" />
          {(LIBRARY_ANSWER_CAPSULES[topic.slug] || seo?.description || topic.subtitle) && (
            <p className="answer-box text-lg text-muted-foreground mb-10">
              {LIBRARY_ANSWER_CAPSULES[topic.slug] || seo?.description || topic.subtitle}
            </p>
          )}

          {revision && <p className="mb-8 text-sm">Editorial update: 25 November 2026. The title and opening summary were updated against NHS and NICE sources. This revision is awaiting separate clinical review; older review dates do not attest to it.</p>}
          <div className="space-y-10">
            {topic.sections.map((section, i) => (
              <section key={i} aria-labelledby={`library-section-${i}`}>
                <h2 id={`library-section-${i}`} className={`font-serif text-2xl font-semibold ${revision ? "text-foreground" : "text-primary"} mb-4`}>
                  {section.heading}
                </h2>
                {section.body &&
                  correctLibraryCopy(section.body).split("\n\n").map((para, pi) => (
                    <p key={pi} className="mb-4 leading-relaxed">
                      {para}
                    </p>
                  ))}
                {section.table && (
                  <div className="overflow-x-auto mb-4">
                    <table className="w-full text-sm border border-border">
                      {section.table.caption && <caption className="text-left font-semibold mb-2">{section.table.caption}</caption>}
                      <thead>
                        <tr>
                          {section.table.headers.map((header) => (
                            <th key={header} scope="col" className="text-left p-2 border-b border-border">{header}</th>
                          ))}
                        </tr>
                      </thead>
                      <tbody>
                        {section.table.rows.map((row) => (
                          <tr key={row.join("|")}>
                            {row.map((cell, ci) => (
                              ci === 0
                                ? <th key={ci} scope="row" className="text-left p-2 border-b border-border align-top">{cell}</th>
                                : <td key={ci} className="p-2 border-b border-border align-top">{cell}</td>
                            ))}
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                )}
                {section.bullets && section.bullets.length > 0 && (
                  <TopicList heading={section.heading}>
                  <ul className="list-disc ps-6 space-y-2">
                    {section.bullets.map((b, bi) => (
                      <li key={bi} className="leading-relaxed">
                        {b}
                      </li>
                    ))}
                  </ul>
                  </TopicList>
                )}
                {section.image && (
                  <figure className="my-6">
                    <img
                      src={section.image.src}
                      alt={section.image.alt}
                      width={section.image.width}
                      height={section.image.height}
                      loading="lazy"
                      decoding="async"
                      className="w-full h-auto rounded-xl shadow-sm object-cover"
                    />
                    {section.image.caption && (
                      <figcaption className="text-xs text-muted-foreground/70 mt-2">
                        {section.image.caption}
                      </figcaption>
                    )}
                  </figure>
                )}
              </section>
            ))}
            {topic.slug === "hip-pain" && (
              <section aria-labelledby="hip-pain-sources">
                <h2 id="hip-pain-sources" className="font-serif text-2xl font-semibold text-primary mb-4">
                  Sources and references
                </h2>
                <ul className="list-disc ps-6 space-y-3">
                  <li>
                    <a href="https://www.nhs.uk/symptoms/hip-pain/" className="text-primary underline" rel="noopener noreferrer">NHS: Hip pain in adults</a>
                    {". \"There are lots of possible causes of hip pain. It might be caused by a sudden injury or a longer-lasting problem such as arthritis.\" The NHS advises seeing a GP if \"hip pain is stopping you doing normal activities or affecting your sleep\". Page last reviewed 20 November 2025."}
                  </li>
                  <li>
                    <a href="https://www.nhs.uk/conditions/bursitis/" className="text-primary underline" rel="noopener noreferrer">NHS: Bursitis</a>
                    {". \"Bursitis can affect any joint, but it's most common in the shoulders, hips, elbows or knees.\""}
                  </li>
                  <li>
                    <a href="https://www.nhs.uk/conditions/osteoarthritis/" className="text-primary underline" rel="noopener noreferrer">NHS: Osteoarthritis</a>
                    {". \"Almost any joint can be affected by osteoarthritis, but the condition most often causes problems in the knees, hips and small joints of the hands.\""}
                  </li>
                  <li>
                    <a href="https://www.nice.org.uk/guidance/ng226/chapter/Recommendations" className="text-primary underline" rel="noopener noreferrer">NICE NG226: Osteoarthritis in over 16s</a>
                    {". \"the core treatments for the condition are therapeutic exercise and weight management (if appropriate), along with information and support.\""}
                  </li>
                </ul>
              </section>
            )}
            {seo?.extraSections?.map((section, i) => (
              <section key={`seo-extra-${i}`} aria-labelledby={`library-extra-${i}`}>
                <h2 id={`library-extra-${i}`} className="font-serif text-2xl font-semibold text-primary mb-4">
                  {section.heading}
                </h2>
                {section.body &&
                  correctLibraryCopy(section.body).split("\n\n").map((para, pi) => (
                    <p key={pi} className="mb-4 leading-relaxed">
                      {para}
                    </p>
                  ))}
                {section.table && (
                  <div className="overflow-x-auto mb-4">
                    <table className="w-full text-sm border border-border">
                      {section.table.caption && <caption className="text-left font-semibold mb-2">{section.table.caption}</caption>}
                      <thead>
                        <tr>
                          {section.table.headers.map((header) => (
                            <th key={header} scope="col" className="text-left p-2 border-b border-border">{header}</th>
                          ))}
                        </tr>
                      </thead>
                      <tbody>
                        {section.table.rows.map((row) => (
                          <tr key={row.join("|")}>
                            {row.map((cell, ci) => (
                              ci === 0
                                ? <th key={ci} scope="row" className="text-left p-2 border-b border-border align-top">{cell}</th>
                                : <td key={ci} className="p-2 border-b border-border align-top">{cell}</td>
                            ))}
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                )}
                {section.bullets && section.bullets.length > 0 && (
                  <TopicList heading={section.heading}>
                  <ul className="list-disc ps-6 space-y-2">
                    {section.bullets.map((b, bi) => (
                      <li key={bi} className="leading-relaxed">
                        {b}
                      </li>
                    ))}
                  </ul>
                  </TopicList>
                )}
                {section.afterBullets && <p className="mt-4 leading-relaxed">{section.afterBullets}</p>}
                {section.image && (
                  <figure className="my-6">
                    <img
                      src={section.image.src}
                      alt={section.image.alt}
                      width={section.image.width}
                      height={section.image.height}
                      loading="lazy"
                      decoding="async"
                      className="w-full h-auto rounded-xl shadow-sm object-cover"
                    />
                    {section.image.caption && (
                      <figcaption className="text-xs text-muted-foreground/70 mt-2">
                        {section.image.caption}
                      </figcaption>
                    )}
                  </figure>
                )}
              </section>
            ))}
          </div>


          {seo?.faqs && seo.faqs.length > 0 && (
            <section className="mt-16 pt-10 border-t border-border" aria-labelledby="library-faq-heading">
              <h2 id="library-faq-heading" className="font-serif text-2xl font-semibold mb-6">
                Frequently asked questions
              </h2>
              <div className="space-y-6">
                {seo.faqs.map((f) => (
                  <div key={f.q}>
                    <h3 className="font-semibold mb-2">{f.q}</h3>
                    <p className="leading-relaxed text-foreground/85">{f.a}</p>
                  </div>
                ))}
              </div>
            </section>
          )}

          {seo?.sources?.length ? (
            <section className="mt-10" aria-labelledby="library-sources-heading">
              <h2 id="library-sources-heading" className="text-2xl font-semibold mb-4">Official sources</h2>
              <ul className="list-disc ps-6">
                {seo.sources.map(source => <li key={source.url}><a className="underline text-foreground" href={source.url}>{source.name}</a></li>)}
              </ul>
            </section>
          ) : null}
          {revision && <section className="mt-10"><h2 className="text-2xl font-semibold mb-4">Sources for this update</h2><ul className="list-disc pl-6">{revision.sources.map(source => <li key={source.url}><a className="underline text-foreground" href={source.url}>{source.name}</a></li>)}</ul></section>}
          {topic.disclaimer && (
            <aside className="mt-12 p-5 rounded-xl border border-primary/20 bg-primary/5 flex gap-3 text-sm">
              <AlertTriangle
                className="text-primary shrink-0 mt-0.5"
                size={18}
                aria-hidden
              />
              <p className="text-foreground/80">{topic.disclaimer}</p>
            </aside>
          )}

          {pillarRelated.length > 0 && (
            <section className="mt-16 pt-10 border-t border-border">
              <h2 className="font-serif text-2xl font-semibold mb-6">
                Related guides
              </h2>
              <div className="grid sm:grid-cols-2 gap-3">
                {pillarRelated.map((r) => (
                  <Link
                    key={r.href}
                    to={r.href}
                    className="group flex items-center justify-between p-4 rounded-xl border border-border hover:border-primary/40 hover:bg-muted/40 transition-colors"
                  >
                    <span className="font-medium">{r.label}</span>
                    <ArrowRight aria-hidden="true"
                      size={16}
                      className="text-muted-foreground group-hover:text-primary group-hover:translate-x-1 transition-all"
                    />
                  </Link>
                ))}
              </div>
            </section>
          )}

          {related.length > 0 && (
            <section className="mt-16 pt-10 border-t border-border">
              <h2 className="font-serif text-2xl font-semibold mb-6">
                Related topics
              </h2>
              <div className="grid sm:grid-cols-2 gap-3">
                {related.map((r) => (
                  <Link
                    key={r.slug}
                    to={`/library/${r.slug}`}
                    className="group flex items-center justify-between p-4 rounded-xl border border-border hover:border-primary/40 hover:bg-muted/40 transition-colors"
                  >
                    <span className="font-medium">{r.title}</span>
                    <ArrowRight aria-hidden="true"
                      size={16}
                      className="text-muted-foreground group-hover:text-primary group-hover:translate-x-1 transition-all"
                    />
                  </Link>
                ))}
              </div>
            </section>
          )}

          <div className="mt-12 space-y-6">
            {/* Review state per topic: src/data/libraryReviewStatus.json.
                Pending topics never show a completed-review line or date. */}
            <EducationalDisclaimerBox
              lastReviewed={getLibraryLastReviewed(topic.slug) ?? DEFAULT_LIBRARY_LAST_REVIEWED}
              reviewStatus={getLibraryReviewStatus(topic.slug)}
              pendingText={LIBRARY_PENDING_REVIEW_TEXT}
            />
            <TopicClusterNav path={path} />
          </div>

          <div className="mt-12 text-center">
            <Button asChild>
              <Link to="/library">Browse all topics</Link>
            </Button>
          </div>
        </article>
      </main>

      <Footer />
    </>
  );
};

export default LibraryTopic;
