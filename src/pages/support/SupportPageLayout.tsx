import { Suspense, type ReactNode } from "react";
import ReviewBlock from "@/components/ReviewBlock";
import { Helmet } from "react-helmet-async";
import { Link } from "react-router-dom";
import Header from "@/components/Header";
import PageHero from "@/components/ui/PageHero";
import PageBreadcrumb, { type BreadcrumbSegment } from "@/components/ui/PageBreadcrumb";
import PageSchema from "@/components/seo/PageSchema";
import { lazyWithRetry } from "@/lib/chunkRecovery";
import { CHARITY } from "@/config/charity";
import type { SupportPageCopy } from "@/data/supportPages";
import { fitSeoTitle } from "@/lib/technicalSeo.mjs";

const Footer = lazyWithRetry(() => import("@/components/Footer"));

/** Reviewer as stated on reviewed answer guides. */
const PAGE_REVIEWER = { name: "Louis Maxwell", jobTitle: "Band 8 Advanced Physiotherapy Practitioner", identifier: "HCPC PH128483" };

interface SupportPageLayoutProps {
  page: SupportPageCopy;
  badge: string;
  breadcrumbs: BreadcrumbSegment[];
  children: ReactNode;
  /** Short note on what the page is based on and who is responsible for it. */
  responsibility: ReactNode;
  /** Recorded clinical review (src/data/reviewRecords.json); adds MedicalWebPage reviewedBy/lastReviewed. */
  lastReviewed?: string;
}

/**
 * Indexable support-service page. The answer box, visible FAQ and FAQPage
 * JSON-LD all come from the same `page` copy, so they cannot drift.
 */
export default function SupportPageLayout({ page, badge, breadcrumbs, children, responsibility, lastReviewed }: SupportPageLayoutProps) {
  const url = `${CHARITY.siteUrl}${page.path}`;
  const updated = new Date(page.updatedAt).toLocaleDateString("en-GB", { day: "numeric", month: "long", year: "numeric" });
  return (
    <>
      <Helmet>
        <title>{fitSeoTitle(page.title)}</title>
        <meta name="description" content={page.description} />
        <meta property="og:type" content="article" />
        <meta property="og:locale" content="en_GB" />
        <meta property="og:title" content={page.title} />
        <meta property="og:description" content={page.description} />
        <meta property="og:url" content={url} />
        <meta property="og:site_name" content="Living With Arthritis" />
        <meta name="twitter:card" content="summary" />
        <meta name="twitter:title" content={page.title} />
        <meta name="twitter:description" content={page.description} />
      </Helmet>
      <PageSchema
        url={page.path}
        faqs={page.faqs}
        idPrefix={page.path.replace(/\//g, "-").replace(/^-/, "")}
        {...(lastReviewed
          ? { name: page.title, description: page.description, lastReviewed, reviewedBy: PAGE_REVIEWER, reviewerAsGiven: true }
          : {})}
      />
      <Header />
      <main id="main-content" className="min-h-dvh bg-background">
        <ReviewBlock className="text-sm text-muted-foreground mb-4" />
        <PageHero title={page.h1} subtitle={page.description} badge={badge} />
        <div className="container mx-auto px-5 md:px-10 max-w-3xl py-12">
          <PageBreadcrumb segments={breadcrumbs} className="mb-6" />
          <aside aria-label="Quick answer" className="border-l-4 border-primary bg-accent/40 p-5 md:p-6 rounded-r-lg mb-6">
            <p className="text-xs font-bold uppercase tracking-widest text-primary mb-2">Quick answer</p>
            <p className="speakable-intro text-base md:text-lg text-foreground leading-relaxed">{page.answer}</p>
          </aside>
          <div className="text-sm text-muted-foreground mb-10 space-y-1">
            {responsibility}
            <p>Last updated {updated}.</p>
          </div>
          <div className="prose prose-neutral dark:prose-invert max-w-none prose-a:text-primary">{children}</div>
          <section aria-labelledby="support-faq-heading" className="mt-14 pt-8 border-t border-border/30">
            <h2 id="support-faq-heading" className="font-display font-bold text-2xl mb-6">Frequently asked questions</h2>
            {/* Plain headings, not an accordion, so every answer is in the
                crawlable HTML exactly as written in the FAQPage JSON-LD. */}
            <div className="space-y-6">
              {page.faqs.map((f) => (
                <div key={f.question}>
                  <h3 className="font-semibold text-lg text-foreground mb-2">{f.question}</h3>
                  <p className="text-foreground/85 leading-relaxed">{f.answer}</p>
                </div>
              ))}
            </div>
          </section>
          <p className="mt-10 text-sm text-muted-foreground">
            Living With Arthritis is a registered charity in England and Wales (no.&nbsp;{CHARITY.number}), founded by David Williams. See{" "}
            <Link to="/about" className="text-primary underline">About us</Link> and{" "}
            <Link to="/editorial-standards" className="text-primary underline">how we write and check our information</Link>.
          </p>
        </div>
      </main>
      <Suspense fallback={null}>
        <Footer />
      </Suspense>
    </>
  );
}
