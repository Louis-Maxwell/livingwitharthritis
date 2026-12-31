import ChildArthritisSafety from "@/components/conditions/ChildArthritisSafety";
import DirectAnswerCapsule from "@/components/seo/DirectAnswerCapsule";
import { hasPriorityDirectAnswer } from "@/lib/priorityDirectAnswer";
import { recordedRouteReview } from "@/lib/routeSchema";
import ClusterGpAndLinks from "@/components/seo/ClusterGpAndLinks";
import { Fragment, Suspense, useLayoutEffect, useRef, type ReactNode, type ElementType } from "react";
import UrgentHelpAndSources from "@/components/seo/UrgentHelpAndSources";
import { lazyWithRetry } from "@/lib/chunkRecovery";
import { Helmet } from "react-helmet-async";
import { enforceTitle, enforceDescription } from "@/lib/seoMeta";
import { distinctSeoTitle } from "@/lib/technicalSeo.mjs";
import { Link, useLocation } from "react-router-dom";
import { sanitizeHtml } from "@/utils/sanitizeHtml";
import {
  ArrowLeft,
  ArrowRight,
  Activity,
  ThermometerSun,
  Heart,
  Dumbbell,
  Apple,
  Pill,
  HelpCircle,
  Users,
  Stethoscope,
} from "lucide-react";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import PageBreadcrumb from "@/components/ui/PageBreadcrumb";
import AnswerBox from "@/components/seo/AnswerBox";
import AeoEnhancement from "@/components/seo/AeoEnhancement";
import MedicalPageSchema from "@/components/seo/MedicalPageSchema";
import FaqAccordion from "@/components/faq/FaqAccordion";
import EducationalDisclaimerBox from "@/components/seo/EducationalDisclaimerBox";
import TopicClusterNav from "@/components/seo/TopicClusterNav";
import CareJourneyLinks from "@/components/seo/CareJourneyLinks";

// Below-the-fold — lazy to reduce initial route chunk + speed up LCP
const InternalLinks = lazyWithRetry(() => import("@/components/InternalLinks"));
const CrossLinkBanner = lazyWithRetry(() => import("@/components/CrossLinkBanner"));
const ContextualLinks = lazyWithRetry(() => import("@/components/ContextualLinks"));
const ConditionSubpageLinks = lazyWithRetry(() => import("@/components/ConditionSubpageLinks"));
const ConditionBlogStrip = lazyWithRetry(() => import("@/components/ConditionBlogStrip"));

const BASE = "https://livingwitharthritis.org.uk";

export interface ConditionFAQ {
  question: string;
  answer: string;
}

export interface RelatedLink {
  label: string;
  to: string;
  desc: string;
}

export interface ConditionPageData {
  /** URL slug — e.g. "gout" → /conditions/gout */
  slug: string;
  /** Friendly name — "Gout" */
  name: string;
  /** Short tagline shown under H1 */
  tagline: string;
  /** SEO meta title (without site name) */
  metaTitle: string;
  /** SEO meta description */
  metaDescription: string;
  /** Comma-separated keywords */
  keywords: string;
  /** Schema.org alternate names */
  alternateNames?: string[];
  /** "What is" section content */
  whatIs: ReactNode;
  /** Symptom bullets */
  symptoms: string[];
  /** Causes & risk factors bullets */
  causes: string[];
  /** Optional "How is X diagnosed?" section content — omitted if not provided */
  diagnosis?: ReactNode;
  /** Treatment & management bullets */
  treatments: string[];
  /** Diet recommendations */
  diet: ReactNode;
  /** Exercise recommendations */
  exercise: ReactNode;
  /** FAQ entries (used for FAQ schema + render) */
  faqs: ConditionFAQ[];
  /** Related internal links */
  related: RelatedLink[];
  /** Optional blog categories used to surface the latest matched articles */
  blogCategories?: string[];
  /** Optional override for og:image (absolute or root-relative path) */
  ogImage?: string;
  /** Optional AEO answer box: shown under H1, lifted by AI engines. */
  aeoAnswer?: { question: string; answer: ReactNode; reviewed?: string };
  /** Authoritative, page-specific sources shown to readers. */
  sources?: { label: string; url: string }[];
  reviewStatus?: "pending" | "reviewed";
}

// Real Unsplash photographs (free to use) — replaces previous AI-generated webp set.
const CONDITION_IMAGES: Record<string, string> = {
  osteoarthritis: "/og/conditions-osteoarthritis.png",
  "rheumatoid-arthritis": "/og/conditions-rheumatoid-arthritis.png",
  "psoriatic-arthritis": "/og/conditions-psoriatic-arthritis.png",
  "ankylosing-spondylitis": "/og/conditions-ankylosing-spondylitis.png",
  fibromyalgia: "/og/conditions-fibromyalgia.png",
  gout: "/og/conditions-gout.png",
};

function resolveOgImage(slug: string, override?: string): string {
  const path = override ?? CONDITION_IMAGES[slug] ?? `/og/conditions-${slug}.png`;
  return path.startsWith("http") ? path : `${BASE}${path}`;
}

const sectionHeadingId = (title: string) =>
  `section-${title.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-+|-+$/g, "")}`;

const Section = ({
  icon: Icon,
  title,
  children,
}: {
  icon: ElementType;
  title: string;
  children: ReactNode;
}) => {
  const headingId = sectionHeadingId(title);
  return (
  <section className="mb-12" aria-labelledby={headingId}>
    <div className="flex items-center gap-3 mb-5">
      <div className="w-10 h-10 rounded-xl bg-primary/10 flex items-center justify-center">
        <Icon aria-hidden="true" className="w-5 h-5 text-primary" />
      </div>
      <h2 id={headingId} className="section-header-left font-display text-2xl md:text-3xl font-bold text-foreground">{title}</h2>
    </div>
    <div className="prose prose-lg max-w-none text-foreground/85 prose-headings:font-display prose-headings:text-foreground prose-h3:text-xl prose-h3:mt-6 prose-h3:mb-3 prose-p:leading-relaxed prose-li:leading-relaxed prose-strong:text-foreground">
      {children}
    </div>
  </section>
  );
};

export default function ConditionPageTemplate({ data }: { data: ConditionPageData }) {
  const url = `${BASE}/conditions/${data.slug}`;
  const { pathname } = useLocation();
  // This alias already has a route-specific canonical. Keep sharing metadata in sync without changing the route or schema IDs.
  const ogUrl = data.slug === "ankylosing-spondylitis" && pathname.replace(/\/$/, "") === "/conditions/axial-spondyloarthritis"
    ? `${BASE}/conditions/axial-spondyloarthritis`
    : url;
  // Clinical-review stamps only where src/data/reviewRecords.json records
  // a review for this exact condition route. A pending revision, a priority
  // direct-answer update, or simply no record all mean no review claim —
  // never a hardcoded default date.
  const recordedReview = recordedRouteReview(`/conditions/${data.slug}`);
  const reviewPending =
    data.reviewStatus === "pending" ||
    hasPriorityDirectAnswer(`/conditions/${data.slug}`) ||
    !recordedReview;
  const pageTitle = enforceTitle(distinctSeoTitle(data.metaTitle, data.name), { includeSiteName: true, route: `/conditions/${data.slug}` });
  const pageDescription = enforceDescription(data.metaDescription, `/conditions/${data.slug}`);
  const ogImage = resolveOgImage(data.slug, data.ogImage);
  // Keep the Fibromyalgia heading and introduction in the skip-link landmark.
  // Other condition routes retain their existing landmark and layout.
  const heroInMain = data.slug === "fibromyalgia";
  const HeroAndBody = heroInMain ? "main" : Fragment;
  const Body = heroInMain ? "div" : "main";
  const landmarkRef = useRef<HTMLElement>(null);

  useLayoutEffect(() => {
    if (!heroInMain) return;
    const landmark = landmarkRef.current;
    const header = document.querySelector<HTMLElement>("header[role='banner']");
    if (!landmark || !header) return;

    // A skip-link jump must leave its first focusable link below the actual
    // sticky header, including after the logo, wrapping or viewport changes.
    const syncClearance = () => {
      const pixels = getComputedStyle(header).position === "sticky"
        ? Math.ceil(header.getBoundingClientRect().height) + 8
        : 0;
      landmark.style.setProperty("--condition-skip-clearance", `${pixels}px`);
    };
    syncClearance();
    const resize = typeof ResizeObserver !== "undefined" ? new ResizeObserver(syncClearance) : undefined;
    resize?.observe(header);
    window.addEventListener("resize", syncClearance);
    return () => {
      resize?.disconnect();
      window.removeEventListener("resize", syncClearance);
    };
  }, [heroInMain]);

  return (
    <>
      <MedicalPageSchema
        id={`condition-${data.slug}`}
        medical={{
          path: url,
          name: data.metaTitle,
          description: data.metaDescription,
          conditions: [data.name],
          alternateNames: data.alternateNames,
          signOrSymptom: data.symptoms,
          riskFactor: data.causes,
          image: ogImage,
          lastReviewed: reviewPending ? undefined : recordedReview,
          reviewedBy: reviewPending ? undefined : { name: "Louis Maxwell", jobTitle: "Band 8 Advanced Physiotherapy Practitioner", identifier: "HCPC PH128483", profileUrl: "https://livingwitharthritis.org.uk/authors/maxwell" },
        }}
        faqs={data.faqs}
        // No breadcrumbs prop: <PageBreadcrumb> below already injects its
        // own BreadcrumbList JSON-LD from the same segments.
      />
      <Helmet>
        <title>{pageTitle}</title>
        <meta name="description" content={pageDescription} />
        <meta name="keywords" content={data.keywords} />
        
        <meta name="geo.region" content="GB" />
        <meta property="og:title" content={pageTitle} />
        <meta property="og:description" content={pageDescription} />
        <meta property="og:type" content="article" />
        <meta property="og:url" content={ogUrl} />
        <meta property="og:locale" content="en_GB" />
        <meta property="og:site_name" content="Living With Arthritis" />
        <meta property="og:image" content={ogImage} />
        <meta property="og:image:width" content="1200" />
        <meta property="og:image:height" content="630" />
        <meta property="og:image:alt" content={data.metaTitle} />
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:site" content="@ArthritisOrgHQ" />
        <meta name="twitter:creator" content="@ArthritisOrgHQ" />
        <meta name="twitter:image" content={ogImage} />
        <meta name="twitter:title" content={pageTitle} />
        <meta name="twitter:description" content={pageDescription} />
      </Helmet>

      <div className="min-h-dvh bg-background">
        <Header />
        <PageBreadcrumb
          segments={[{ label: "Conditions", href: "/#conditions" }, { label: data.name }]}
        />

        <HeroAndBody {...(heroInMain ? { id: "main-content", tabIndex: -1, className: "condition-hero-landmark", ref: landmarkRef } : {})}>
        {/* Hero */}
        <div className="relative bg-gradient-to-br from-primary/8 via-background to-primary/5 border-b border-border/20 overflow-hidden">
          <div className="absolute top-0 right-0 w-80 h-80 bg-primary/6 rounded-full -translate-y-1/2 translate-x-1/3 blur-3xl pointer-events-none" />
          <div className="absolute bottom-0 left-0 w-56 h-56 bg-primary/5 rounded-full translate-y-1/2 -translate-x-1/4 blur-3xl pointer-events-none" />
          <div className="absolute inset-0 pattern-dots opacity-20 pointer-events-none" />

          <div className="container mx-auto px-6 md:px-10 py-12 md:py-16 max-w-3xl relative z-10">
            <Link
              to="/#conditions"
              className={`${data.slug === "juvenile-arthritis" ? "text-foreground" : "text-primary"} text-sm font-medium inline-flex items-center gap-1.5 mb-6 hover:gap-2.5 transition-all`}
            >
              <ArrowLeft aria-hidden="true" className="w-3.5 h-3.5" /> Back to conditions
            </Link>
            <span className={`inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-[0.2em] ${data.slug === "juvenile-arthritis" ? "text-foreground" : "text-primary"} mb-3 bg-background border border-primary/20 px-3 py-1 rounded-full`}>
              <Activity aria-hidden="true" className="w-3 h-3" /> Condition Guide
            </span>
            <h1 className="font-display text-3xl md:text-5xl font-extrabold text-foreground mb-5 leading-tight tracking-tight">
              {data.name}
            </h1>
            <DirectAnswerCapsule route={`/conditions/${data.slug}`} />
            <p className="text-lg text-muted-foreground leading-relaxed">{data.tagline}</p>
          </div>
        </div>

        <Body id={heroInMain ? undefined : "main-content"} className={`container mx-auto px-6 md:px-10 py-12 md:py-16 max-w-3xl${heroInMain ? " condition-hero-landmark-body" : ""}`}>
          {data.slug === "juvenile-arthritis" && <ChildArthritisSafety />}
          {data.reviewStatus === "pending" ? null : hasPriorityDirectAnswer(`/conditions/${data.slug}`) ? <AeoEnhancement route={`/conditions/${data.slug}`} /> : data.aeoAnswer ? (
            <AnswerBox question={data.aeoAnswer.question} reviewed={data.aeoAnswer.reviewed}>
              {data.aeoAnswer.answer}
            </AnswerBox>
          ) : (
            <AeoEnhancement route={`/conditions/${data.slug}`} />
          )}

          <Section icon={Activity} title={`What is ${data.name}?`}>
            {data.whatIs}
          </Section>

          <Section icon={ThermometerSun} title="Symptoms">
            <ul>
              {data.symptoms.map((s) => (
                <li key={s} dangerouslySetInnerHTML={{ __html: sanitizeHtml(s) }} />
              ))}
            </ul>
            <h3>When to see a GP</h3>
            <p>
              If you have persistent joint pain, swelling or stiffness, book a GP appointment.
              Early diagnosis means earlier access to the right care and better long-term outcomes.
            </p>
          </Section>

          <Section icon={Heart} title="Causes & Risk Factors">
            <ul>
              {data.causes.map((c) => (
                <li key={c} dangerouslySetInnerHTML={{ __html: sanitizeHtml(c) }} />
              ))}
            </ul>
          </Section>

          {data.diagnosis && (
            <Section icon={Stethoscope} title={`How is ${data.name} diagnosed?`}>
              {data.diagnosis}
            </Section>
          )}

          <Section icon={Pill} title="Treatment & Management">
            <ul>
              {data.treatments.map((t) => (
                <li key={t} dangerouslySetInnerHTML={{ __html: sanitizeHtml(t) }} />
              ))}
            </ul>
          </Section>

          <Section icon={Apple} title="Best Diet">
            {data.diet}
          </Section>

          <Section icon={Dumbbell} title="Exercise & Movement">
            {data.exercise}
          </Section>

          {/* FAQ */}
          <section className="mb-12" aria-labelledby={`condition-${data.slug}-faq-heading`}>
            <div className="flex items-center gap-3 mb-5">
              <div className="w-10 h-10 rounded-xl bg-primary/10 flex items-center justify-center">
                <HelpCircle aria-hidden="true" className="w-5 h-5 text-primary" />
              </div>
              <h2 id={`condition-${data.slug}-faq-heading`} className="section-header-left font-display text-2xl md:text-3xl font-bold text-foreground">
                Frequently Asked Questions
              </h2>
            </div>
            <FaqAccordion
              idPrefix={`condition-${data.slug}-faq`}
              items={data.faqs}
              injectSchema={false}
            />
          </section>

          {data.sources && data.sources.length > 0 && (
            <section className="mb-12" aria-labelledby={`condition-${data.slug}-sources`}>
              <h2
                id={`condition-${data.slug}-sources`}
                className="section-header-left font-display text-2xl md:text-3xl font-bold text-foreground mb-5"
              >
                Sources and further guidance
              </h2>
              <ul className="space-y-3">
                {data.sources.map((source) => (
                  <li key={source.url}>
                    <a
                      href={source.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-primary underline underline-offset-2"
                    >
                      {source.label}
                    </a>
                  </li>
                ))}
              </ul>
            </section>
          )}

          {/* Live Blog & Stories — Advice & Guidance for this condition */}
          <Suspense fallback={null}>
            <ConditionBlogStrip
              conditionName={data.name}
              matchCategories={data.blogCategories}
            />
          </Suspense>

          <Suspense fallback={null}>
            <ConditionSubpageLinks conditionSlug={data.slug} conditionName={data.name} />
          </Suspense>

          {/* Contextual SEO links — keyword-rich, page-aware */}
          <Suspense fallback={null}>
            <ContextualLinks
              heading={`Pair ${data.name} care with the right resources`}
              intro="Use these guides alongside your treatment plan — diet, movement, flare management and other conditions worth knowing about."
              groups={[
                {
                  title: "Anti-inflammatory diet",
                  links: [
                    { label: `Best diet for ${data.name.toLowerCase()}`, to: "/guides/diet" },
                    { label: "Mediterranean diet pillar guide", to: "/guides/diet" },
                    { label: "Foods to avoid with arthritis", to: "/blog/category/diet-lifestyle" },
                    { label: "Turmeric, omega-3 and collagen — what works", to: "/blog/category/diet-lifestyle" },
                  ],
                },
                {
                  title: "Exercise & physiotherapy",
                  links: [
                    { label: `Arthritis-friendly exercises`, to: "/exercises" },
                    { label: "Exercises to avoid with arthritis", to: "/guides/exercise" },
                    { label: "Tai Chi for balance & stiffness", to: "/exercises/tai-chi-for-balance" },
                    { label: "Self-help joint tool", to: "/self-help" },
                  ],
                },
                {
                  title: "Flare-ups & support",
                  links: [
                    { label: "Managing arthritis flare-ups", to: "/arthritis-flare-ups" },
                    { label: "Help while waiting for rheumatology", to: "/arthritis-waiting-list-help" },
                    { label: "Community & peer support", to: "/community" },
                    { label: "Browse the Advice Hub", to: "/blog-hub" },
                  ],
                },
                {
                  title: "Other conditions",
                  links: [
                    { label: "Osteoarthritis", to: "/conditions/osteoarthritis" },
                    { label: "Rheumatoid arthritis", to: "/conditions/rheumatoid-arthritis" },
                    { label: "Psoriatic arthritis", to: "/conditions/psoriatic-arthritis" },
                    { label: "Gout", to: "/conditions/gout" },
                    { label: "Ankylosing spondylitis", to: "/conditions/ankylosing-spondylitis" },
                    { label: "Juvenile arthritis", to: "/conditions/juvenile-arthritis" },
                    { label: "Fibromyalgia", to: "/conditions/fibromyalgia" },
                    { label: "Lupus (SLE)", to: "/conditions/lupus" },
                  ].filter((l) => l.to !== `/conditions/${data.slug}`),
                },
              ]}
            />
          </Suspense>

          {/* Curated related-link cards (per-page) */}
          <section className="mb-12" aria-labelledby={`condition-${data.slug}-continue-reading`}>
            <div className="flex items-center gap-3 mb-5">
              <div className="w-10 h-10 rounded-xl bg-primary/10 flex items-center justify-center">
                <Users aria-hidden="true" className="w-5 h-5 text-primary" />
              </div>
              <h2 id={`condition-${data.slug}-continue-reading`} className="section-header-left font-display text-2xl md:text-3xl font-bold text-foreground">
                Continue Reading
              </h2>
            </div>
            <div className="grid sm:grid-cols-2 gap-3">
              {data.related.map((r) => (
                <Link
                  key={r.to}
                  to={r.to}
                  className="group rounded-xl border border-border/40 px-5 py-4 hover:bg-accent transition-colors"
                >
                  <span className="text-sm font-semibold text-foreground group-hover:text-primary transition-colors flex items-center gap-1.5">
                    {r.label} <ArrowRight aria-hidden="true" className="w-3.5 h-3.5" />
                  </span>
                  <span className="block text-xs text-muted-foreground mt-0.5">{r.desc}</span>
                </Link>
              ))}
            </div>
          </section>

          <div className="p-8 rounded-2xl bg-accent border border-border/30">
            <h2 className="section-header-left font-display text-xl font-bold text-foreground mb-3">
              Need more support?
            </h2>
            <p className="text-muted-foreground mb-5">
              Start a chat, browse the Advice Hub or book a virtual physiotherapy
              consultation — all free.
            </p>
            <div className="flex flex-wrap gap-3">
              <Link
                to="/chat"
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-primary text-primary-foreground text-sm font-semibold hover:opacity-90 transition-opacity"
              >
                Start a chat
              </Link>
              <Link
                to="/blog-hub"
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-background text-secondary text-sm font-semibold hover:text-foreground transition-colors"
              >
                Open Advice Hub
              </Link>
            </div>
            <Suspense fallback={null}>
              <CrossLinkBanner
                preset="condition"
                exclude={`/conditions/${data.slug}`}
                title="Explore related resources"
              />
            </Suspense>
          </div>
          <ClusterGpAndLinks path={`/conditions/${data.slug}`} badge />
          <UrgentHelpAndSources path={`/conditions/${data.slug}`} />
          <EducationalDisclaimerBox lastReviewed={reviewPending ? undefined : recordedReview} reviewStatus={reviewPending ? "pending" : "reviewed"} pendingText={recordedReview ? "Updated source-based summary: separate clinical review pending. Earlier review dates do not attest to this revision." : "Clinical review status: not yet recorded for this page."} />
          <TopicClusterNav path={`/conditions/${data.slug}`} />
          <CareJourneyLinks />
        </Body>
        </HeroAndBody>
        <Suspense fallback={null}>
          <InternalLinks />
        </Suspense>
        {/* This route previously had no main H1, so the generic footer share did not render. */}
        <Footer showPageShare={!heroInMain} />
      </div>
    </>
  );
}
