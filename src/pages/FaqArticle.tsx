import { useEffect } from 'react';
import relatedNavigation from "@/data/relatedNavigationLinks.json";
import nextStep from '@/data/niceNextStep24.json';
import REVIEW_RECORDS from "@/data/reviewRecords.json";
import { useParams, Link, Navigate } from 'react-router-dom';
import SeoHead from '@/components/SeoHead';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import { faqArticles } from '@/data/faqArticles';
import { injectJsonLd } from '@/lib/jsonLd';
import EducationalDisclaimerBox from '@/components/seo/EducationalDisclaimerBox';
import TopicClusterNav from '@/components/seo/TopicClusterNav';
import PageBreadcrumb from '@/components/ui/PageBreadcrumb';
import { getClusterForPath } from '@/data/topicClusters';
import { fitSeoDescription } from '@/lib/technicalSeo.mjs';
import CareJourneyLinks from "@/components/seo/CareJourneyLinks";

const FAQ_CONDITION_LINKS: Record<string, { label: string; href: string }[]> = {
  'what-is-osteoarthritis': [
    { label: 'Osteoarthritis guide', href: '/conditions/osteoarthritis' },
    { label: 'Swimming exercises for hip osteoarthritis', href: '/blog/swimming-exercises-hip-osteoarthritis' },
    { label: 'Hip exercises for osteoarthritis', href: '/guides/hip-exercises-for-osteoarthritis' },
  ],
  'best-exercises-arthritis': [
    { label: 'Exercise hub', href: '/exercises' },
    { label: 'Swimming exercises for hip osteoarthritis', href: '/blog/swimming-exercises-hip-osteoarthritis' },
    { label: 'Hip exercises for osteoarthritis', href: '/guides/hip-exercises-for-osteoarthritis' },
  ],
  'arthritis-disability-benefits-uk': [
    { label: 'Benefits & PIP hub', href: '/guides/benefits-pip' },
    { label: 'PIP for arthritis in the UK (blog)', href: '/blog/pip-for-arthritis-uk' },
    { label: 'Disability support guide', href: '/guides/disability-support' },
    { label: 'Access to Work', href: '/library/access-to-work' },
    { label: 'Waiting-list help', href: '/arthritis-waiting-list-help' },
    { label: 'Printable PIP evidence diary', href: '/resources/pip-evidence-diary' },
    { label: 'Pain-relief guide', href: '/guides/arthritis-pain-relief' },
    { label: 'Newly diagnosed', href: '/guides/newly-diagnosed' },
  ],
  'what-is-rheumatoid-arthritis': [
    { label: 'Rheumatoid arthritis guide', href: '/conditions/rheumatoid-arthritis' },
  ],
  'osteoarthritis-vs-rheumatoid-arthritis': [
    { label: 'Osteoarthritis guide', href: '/conditions/osteoarthritis' },
    { label: 'Rheumatoid arthritis guide', href: '/conditions/rheumatoid-arthritis' },
  ],
  'arthritis-and-cold-weather': [
    { label: 'Flare-up guide', href: '/arthritis-flare-ups' },
    { label: 'Gout symptoms', href: '/conditions/gout/symptoms' },
    { label: 'Fibromyalgia library guide', href: '/library/fibromyalgia' },
  ],
  'weight-management-osteoarthritis': [
    { label: 'Osteoarthritis guide', href: '/conditions/osteoarthritis' },
    { label: 'Diet hub', href: '/guides/diet' },
  ],
};

/**
 * Data-driven FAQ article page. One component renders all 19 entries
 * from src/data/faqArticles.ts via /faq/:slug.
 */
export default function FaqArticle() {
  const { slug } = useParams<{ slug: string }>();
  const article = faqArticles.find((a) => a.slug === slug);
  const relatedByPath = relatedNavigation as Record<string, { href: string; title: string }[]>;
  const linkedSlugs = relatedByPath[`/faq/${slug}`]?.map((row) => row.href.replace('/faq/', ''));
  const relatedSlugs = [...new Set([...(article?.relatedArticles || []), ...(linkedSlugs || [])])];

  const safetyUpdated = ["arthritis-and-nutrition", "arthritis-exercise-myths", "reduce-arthritis-pain-naturally"].includes(article?.slug ?? "");
  const reviewPending = article?.reviewStatus === "pending";

  useEffect(() => {
    if (!article || safetyUpdated) return;
    const faq = {
      '@context': 'https://schema.org',
      '@type': 'FAQPage',
      mainEntity: [
        {
          '@type': 'Question',
          name: article.question,
          acceptedAnswer: { '@type': 'Answer', text: article.quickAnswer },
        },
        ...article.sections.map((s) => ({
          '@type': 'Question',
          name: s.heading,
          acceptedAnswer: { '@type': 'Answer', text: s.content },
        })),
      ],
    };
    // BreadcrumbList JSON-LD comes from <PageBreadcrumb> (id=breadcrumb-jsonld).
    const cleanup1 = injectJsonLd(`faq-jsonld-${article.slug}`, faq);
    return () => {
      cleanup1();
    };
  }, [article, safetyUpdated]);

  if (!article) {
    return <Navigate to="/living-with-arthritis" replace />;
  }

  const extraLinks = FAQ_CONDITION_LINKS[article.slug] ?? [];

  return (
    <>
    <Header />
    <main id="main-content" tabIndex={-1}>
    <PageBreadcrumb
      segments={[
        { label: 'FAQ', href: '/faq' },
        { label: article.title },
      ]}
    />
    <article className="max-w-3xl mx-auto py-12 px-4">
      <SeoHead
        title={article.seoTitle ?? article.question}
        description={fitSeoDescription(article.metaDescription ?? article.quickAnswer)}
        path={`/faq/${article.slug}`}
        type="article"
        keywords={`${article.title}, arthritis, ${article.category}`}
      />

      <h1 className="text-3xl md:text-4xl font-bold mb-6">{article.h1 ?? article.question}</h1>

      <div className="bg-accent/40 border-l-4 border-primary p-6 rounded-r-lg my-6 text-lg font-semibold">
        {article.quickAnswer}
      </div>

      <div className="space-y-8">
        {article.sections.map((section, idx) => (
          <section key={idx}>
            <h2 className="text-2xl font-bold mt-8 mb-3">{section.heading}</h2>
            <p className="leading-relaxed whitespace-pre-wrap">{section.content}</p>
          </section>
        ))}
      </div>


      {safetyUpdated && <section className="my-8"><h2 className="text-2xl font-bold mb-3">{nextStep.heading}</h2>{nextStep.paragraphs.map(text => <p key={text} className="leading-relaxed mb-4">{text}</p>)}</section>}
      <EducationalDisclaimerBox lastReviewed={safetyUpdated || reviewPending ? undefined : article.lastReviewed ?? REVIEW_RECORDS.faqArticleFallback} reviewStatus={safetyUpdated || reviewPending ? "pending" : "reviewed"} />
      {getClusterForPath(`/faq/${article.slug}`) && (
        <TopicClusterNav path={`/faq/${article.slug}`} />
      )}

      {article.citations && article.citations.length > 0 && (
        <section className="my-10" aria-labelledby="faq-citations-heading">
          <h2 id="faq-citations-heading" className="text-xl font-bold mb-3">
            Trusted sources
          </h2>
          <p className="text-sm text-muted-foreground mb-3">
            Confirm current rules and rates on official sites — this FAQ is educational orientation, not legal advice.
          </p>
          <ul className="list-disc pl-5 space-y-2 text-sm">
            {article.citations.map((c) => (
              <li key={c.url}>
                <a
                  href={c.url}
                  className="text-primary hover:underline font-medium"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  {c.label}
                </a>
                {c.publisher ? (
                  <span className="text-muted-foreground"> — {c.publisher}</span>
                ) : null}
              </li>
            ))}
          </ul>
        </section>
      )}

      {(relatedSlugs.length > 0 || extraLinks.length > 0) && (
        <section className="bg-muted p-6 rounded-lg my-12">
          <h2 className="text-xl font-bold mb-4">Related questions and guides</h2>
          <ul className="space-y-2">
            {extraLinks.map((link) => (
              <li key={link.href}>
                <Link to={link.href} className="text-foreground hover:underline font-semibold">
                  → {link.label}
                </Link>
              </li>
            ))}
            {relatedSlugs.map((relSlug) => {
              const rel = faqArticles.find((a) => a.slug === relSlug);
              if (!rel) return null;
              return (
                <li key={relSlug}>
                  <Link to={`/faq/${rel.slug}`} className="text-foreground hover:underline font-semibold">
                    → {rel.title}
                  </Link>
                </li>
              );
            })}
          </ul>
        </section>
      )}

      <section className="bg-primary text-primary-foreground p-8 rounded-lg text-center">
        <p className="mb-4 text-lg text-primary-foreground">Want the full picture? Read our complete</p>
        <Link to="/living-with-arthritis" className="underline text-xl font-bold">
          Living With Arthritis Guide →
        </Link>
      </section>
    </article>
          <CareJourneyLinks />
</main>
    <Footer />
    </>
  );
}
