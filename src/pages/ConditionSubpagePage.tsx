import { useParams, Navigate, Link } from "react-router-dom";
import ChildArthritisSafety from "@/components/conditions/ChildArthritisSafety";
import REVIEW_RECORDS from "@/data/reviewRecords.json";
import { useEffect } from "react";
import Header from "@/components/Header";
import MedicalDisclaimerStrip from "@/components/MedicalDisclaimerStrip";
import Footer from "@/components/Footer";
import SeoHead from "@/components/SeoHead";
import { conditionSubpageTitleFor, conditionSubpageDescriptionFor } from "@/data/conditionSubpageMeta";
import PageBreadcrumb from "@/components/ui/PageBreadcrumb";
import SocialShareButtons from "@/components/SocialShareButtons";
import NextReadStrip from "@/components/NextReadStrip";
import FaqAccordion from "@/components/faq/FaqAccordion";
import EducationalDisclaimerBox from "@/components/seo/EducationalDisclaimerBox";
import TopicClusterNav from "@/components/seo/TopicClusterNav";
import {
  conditionSubpages,
  subpageSlugs,
  subpageLabel,
  isRetiredConditionSubpage,
  liveSubpageSlugsFor,
  type SubpageSlug,
} from "@/data/conditionSubpages";
import { conditionBySlug } from "@/data/exerciseConditionRecommendations";
import { buildSubpageFaqs } from "@/data/conditionSubpageFaqs";
import geoPageSchema from "@/data/geo-page-schema.json";
import AnswerBox from "@/components/seo/AnswerBox";
import KeyTakeaways from "@/components/article/KeyTakeaways";
import GeoPageActions from "@/components/geo/GeoPageActions";
import { LOUIS_MAXWELL_REF } from "@/lib/louisMaxwell";
import { revisedSinceReview } from "@/lib/routeSchema";
import ArticleCitations from "@/components/blog/ArticleCitations";
import {
  Activity,
  Stethoscope,
  Dumbbell,
  Apple,
  CheckCircle,
  AlertTriangle,
  ArrowRight,
  HelpCircle,
} from "lucide-react";

const BASE = "https://livingwitharthritis.org.uk";

type GeoSchemaEntry = {
  about?: Record<string, unknown> | Record<string, unknown>[];
  reviewedBy?: string;
  lastReviewed?: string;
  dateModified?: string;
  citations?: { name: string; url: string }[];
};
const GEO_SCHEMA = geoPageSchema as unknown as Record<string, GeoSchemaEntry>;

/**
 * The one date source for a subpage edition: the geo schema entry when it
 * carries one, otherwise the recorded condition-subpage review date.
 * Juvenile arthritis has its own recorded edition date. Only real,
 * recorded dates are ever used — never "today".
 */
function subpageDateModified(path: string, condSlug: string): string {
  return GEO_SCHEMA[path]?.dateModified
    ?? (condSlug === "juvenile-arthritis" ? "2026-11-24" : REVIEW_RECORDS.conditionSubpage);
}

const formatGbDate = (iso: string) =>
  new Date(`${iso}T00:00:00`).toLocaleDateString("en-GB", {
    day: "numeric",
    month: "long",
    year: "numeric",
  });

const isSubpage = (v: string | undefined): v is SubpageSlug =>
  !!v && (subpageSlugs as readonly string[]).includes(v);

const subpageIcon: Record<SubpageSlug, typeof Activity> = {
  symptoms: Stethoscope,
  treatment: Activity,
  exercises: Dumbbell,
  diet: Apple,
};

function subpageTitle(condSlug: string, condName: string, subpage: SubpageSlug): string {
  return conditionSubpageTitleFor(condSlug, condName, subpage);
}

function subpageDescription(condSlug: string, condName: string, subpage: SubpageSlug): string {
  return conditionSubpageDescriptionFor(condSlug, condName, subpage);
}

/**
 * Programmatic SEO page: /conditions/:condition/:subpage
 * 13 conditions Ã— 4 sub-pages = 52 unique pages.
 */
const ConditionSubpagePage = () => {
  const { condition, subpage } = useParams<{ condition: string; subpage: string }>();

  // Hooks must run unconditionally on every render, so this effect re-derives
  // everything it needs from the route params itself rather than relying on
  // variables computed after the early-returns below.
  useEffect(() => {
    if (!isSubpage(subpage) || !condition) return;
    const cond = conditionBySlug.get(condition);
    const content = conditionSubpages[condition];
    if (!cond || !content) return;

    const path = `/conditions/${cond.slug}/${subpage}`;
    const url = `${BASE}${path}`;
    const subLabel = subpageLabel[subpage];
    const title = subpageTitle(cond.slug, cond.name, subpage);
    const description = subpageDescription(cond.slug, cond.name, subpage);
    const geo = GEO_SCHEMA[path];

    const medicalLd = {
      "@context": "https://schema.org",
      "@type": "MedicalWebPage",
      name: title,
      description,
      url,
      inLanguage: "en-GB",
      about: geo?.about ?? {
        "@type": "MedicalCondition",
        name: cond.name,
        url: cond.hasConditionPage ? `${BASE}/conditions/${cond.slug}` : undefined,
      },
      audience: {
        "@type": "MedicalAudience",
        audienceType: "Patient",
        geographicArea: { "@type": "Country", name: "United Kingdom" },
      },
      // Only real dates: never stamp "today" as the modified date.
      dateModified: subpageDateModified(path, cond.slug),
      // reviewedBy is only attached when the review record covers this edition.
      ...(geo?.reviewedBy === "maxwell"
        ? { reviewedBy: LOUIS_MAXWELL_REF, ...(geo.lastReviewed ? { lastReviewed: geo.lastReviewed } : {}) }
        : {}),
      ...(geo?.citations?.length
        ? { citation: geo.citations.map((c) => ({ "@type": "CreativeWork", name: c.name, url: c.url })) }
        : {}),
    };
    // An Article node alongside the MedicalWebPage one, so article-level
    // extractors see a headline, the organisation as author and the same
    // recorded modified date. Dates come only from subpageDateModified.
    const articleLd = {
      "@context": "https://schema.org",
      "@type": "Article",
      headline: title,
      description,
      url,
      inLanguage: "en-GB",
      dateModified: medicalLd.dateModified,
      // Person entry for the named clinical reviewer, under the same gate as
      // the MedicalWebPage node above: attached only where the review record
      // covers this edition, so article extractors see who reviewed it.
      ...(geo?.reviewedBy === "maxwell"
        ? { reviewedBy: LOUIS_MAXWELL_REF, ...(geo.lastReviewed ? { lastReviewed: geo.lastReviewed } : {}) }
        : {}),
      author: { "@type": "Organization", name: "Living With Arthritis", url: BASE },
      publisher: { "@type": "Organization", name: "Living With Arthritis", url: BASE },
    };
    // BreadcrumbList intentionally not emitted here — <PageBreadcrumb> below covers it.
    // FAQPage intentionally not emitted here — <FaqAccordion> below covers it.
    const nodes = [medicalLd, articleLd].map((ld) => {
      const s = document.createElement("script");
      s.type = "application/ld+json";
      s.text = JSON.stringify(ld);
      document.head.appendChild(s);
      return s;
    });
    return () => nodes.forEach((n) => n.remove());
  }, [condition, subpage]);

  if (!isSubpage(subpage)) return <Navigate to="/conditions/arthritis" replace />;
  const cond = condition ? conditionBySlug.get(condition) : undefined;
  const content = condition ? conditionSubpages[condition] : undefined;
  const pendingRevision = condition ? revisedSinceReview(`/conditions/${condition}/${subpage}`) : undefined;
  if (!cond || !content) {
    return <Navigate to={cond?.hasConditionPage ? `/conditions/${cond.slug}` : "/conditions/arthritis"} replace />;
  }
  // Consolidated into the parent page (shared redirect map + static
  // redirect stub); this is the client-side fallback.
  if (isRetiredConditionSubpage(cond.slug, subpage)) {
    return <Navigate to={`/conditions/${cond.slug}`} replace />;
  }

  const sub = content[subpage];
  const path = `/conditions/${cond.slug}/${subpage}`;
  const dateModified = subpageDateModified(path, cond.slug);
  const subLabel = subpageLabel[subpage];
  const lcName = cond.name.toLowerCase();
  const title = subpageTitle(cond.slug, cond.name, subpage);
  const description = subpageDescription(cond.slug, cond.name, subpage);
  const faqs = buildSubpageFaqs(cond.name, cond.shortName, subpage, cond.slug);

  const Icon = subpageIcon[subpage];

  // Sibling sub-pages for this condition.
  const siblingSubpages = liveSubpageSlugsFor(cond.slug).filter((s) => s !== subpage);

  return (
    <>
      <SeoHead
        title={title}
        description={description}
        path={path}
        keywords={`${lcName} ${subpage}, ${lcName} symptoms, ${lcName} treatment uk, best exercises for ${lcName}, diet for ${lcName}, ${lcName} nhs, arthritis ${subpage}`}
      />
      <Header />
      <PageBreadcrumb
        segments={[
          { label: cond.name, href: cond.hasConditionPage ? `/conditions/${cond.slug}` : undefined },
          { label: subLabel },
        ]}
      />

      <main id="main-content" className="container mx-auto px-6 md:px-10 py-10 max-w-4xl">
        {/* Hero */}
        <header className="mb-10">
          <div className={`flex items-center gap-2 mb-3 ${cond.slug === "juvenile-arthritis" ? "text-foreground" : "text-primary"}`}>
            <Icon aria-hidden="true" className="w-5 h-5" />
            <span className="text-sm font-medium">
              {cond.name} • {subLabel}
            </span>
          </div>
          <h1 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
            {sub.headline}
          </h1>
          <p className="text-lg text-muted-foreground leading-relaxed">{sub.intro}</p>
          <p className="text-sm text-muted-foreground mt-4">
            By Living With Arthritis · Last updated{" "}
            <time dateTime={dateModified}>{formatGbDate(dateModified)}</time>
          </p>
        </header>

        {cond.slug === "juvenile-arthritis" && <ChildArthritisSafety />}
        {"quickAnswer" in sub && sub.quickAnswer && (
          <AnswerBox question={`What is ${lcName} and what are the main symptoms?`}>
            <p>{sub.quickAnswer}</p>
          </AnswerBox>
        )}
        {"keyTakeaways" in sub && (sub.keyTakeaways?.length ?? 0) >= 3 && (
          <KeyTakeaways html="" title={sub.headline} items={sub.keyTakeaways} heading="Key takeaways" />
        )}

        {/* Subpage-specific content */}
        {subpage === "symptoms" && (
          <>
            <section className="mb-10">
              <h2 className="text-xl font-semibold text-foreground mb-4">
                {(sub as typeof content.symptoms).symptomsHeading ?? `Common symptoms of ${cond.name.toLowerCase()}`}
              </h2>
              <ul className="space-y-2">
                {(sub as typeof content.symptoms).commonSymptoms.map((s, i) => (
                  <li key={i} className="flex items-start gap-3 bg-primary/5 rounded-xl p-4">
                    <CheckCircle aria-hidden="true" className="w-5 h-5 text-primary mt-0.5 shrink-0" />
                    <span className="text-foreground">{s}</span>
                  </li>
                ))}
              </ul>
            </section>
            {(sub as typeof content.symptoms).table && (
              <section className="mb-10">
                <div className="overflow-x-auto rounded-xl border border-border" tabIndex={0} role="region" aria-label="Data table">
                  <table className="w-full text-sm text-left">
                    <caption className="caption-top px-4 py-3 text-left font-semibold text-foreground">
                      {(sub as typeof content.symptoms).table!.caption}
                    </caption>
                    <thead className="bg-muted/50">
                      <tr>
                        {(sub as typeof content.symptoms).table!.headers.map((h) => (
                          <th key={h} scope="col" className="px-4 py-3 font-semibold text-foreground">{h}</th>
                        ))}
                      </tr>
                    </thead>
                    <tbody>
                      {(sub as typeof content.symptoms).table!.rows.map((row) => (
                        <tr key={row[0]} className="border-t border-border align-top">
                          {row.map((cell, ci) =>
                            ci === 0 ? (
                              <th key={ci} scope="row" className="px-4 py-3 font-medium text-foreground">{cell}</th>
                            ) : (
                              <td key={ci} className="px-4 py-3 text-foreground/85">{cell}</td>
                            ),
                          )}
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </section>
            )}
            <section className="mb-10 bg-destructive/5 border border-destructive/20 rounded-xl p-5 flex gap-3">
              <AlertTriangle aria-hidden="true" className="w-5 h-5 text-destructive shrink-0 mt-0.5" />
              <div>
                <h2 className="font-semibold text-foreground mb-1">{(sub as typeof content.symptoms).gpHeading ?? "When to see your GP"}</h2>
                <p className="text-sm text-foreground">{(sub as typeof content.symptoms).whenToSeeGP}</p>
              </div>
            </section>
          </>
        )}

        {subpage === "treatment" && (
          <section className="mb-10">
            <h2 className="text-xl font-semibold text-foreground mb-4">Treatment approaches</h2>
            <div className="space-y-3">
              {(sub as typeof content.treatment).approaches.map((a, i) => (
                <article key={i} className="bg-card border border-border rounded-xl p-5">
                  <h3 className="font-semibold text-foreground mb-1">
                    {i + 1}. {a.name}
                  </h3>
                  <p className="text-sm text-muted-foreground">{a.description}</p>
                </article>
              ))}
            </div>
          </section>
        )}

        {subpage === "exercises" && (
          <section className="mb-10">
            <h2 className="text-xl font-semibold text-foreground mb-4">
              Why exercise helps {cond.name.toLowerCase()}
            </h2>
            <ul className="space-y-2 mb-6">
              {(sub as typeof content.exercises).keyBenefits.map((b, i) => (
                <li key={i} className="flex items-start gap-3 bg-primary/5 rounded-xl p-4">
                  <CheckCircle aria-hidden="true" className="w-5 h-5 text-primary mt-0.5 shrink-0" />
                  <span className="text-foreground">{b}</span>
                </li>
              ))}
            </ul>
            <Link
              to="/guides/exercise"
              className="inline-flex items-center gap-2 text-primary font-medium hover:underline"
            >
              {cond.slug === "juvenile-arthritis" ? "General exercise information, not a child-specific programme" : <>See joint-by-joint exercise guides for {cond.shortName}</>} <ArrowRight aria-hidden="true" className="w-4 h-4" />
            </Link>
          </section>
        )}

        {subpage === "diet" && (
          <>
            <section className="mb-8">
              <h2 className="text-xl font-semibold text-foreground mb-4">Foods to favour</h2>
              <ul className="space-y-2">
                {(sub as typeof content.diet).foodsToFavor.map((f, i) => (
                  <li key={i} className="flex items-start gap-3 bg-primary/5 rounded-xl p-4">
                    <CheckCircle aria-hidden="true" className="w-5 h-5 text-primary mt-0.5 shrink-0" />
                    <span className="text-foreground">{f}</span>
                  </li>
                ))}
              </ul>
            </section>
            <section className="mb-10">
              <h2 className="text-xl font-semibold text-foreground mb-4">Foods to limit</h2>
              <ul className="space-y-2">
                {(sub as typeof content.diet).foodsToLimit.map((f, i) => (
                  <li key={i} className="flex items-start gap-3 bg-destructive/5 rounded-xl p-4">
                    <AlertTriangle aria-hidden="true" className="w-5 h-5 text-destructive mt-0.5 shrink-0" />
                    <span className="text-foreground">{f}</span>
                  </li>
                ))}
              </ul>
            </section>
          </>
        )}

        {"extraSections" in sub &&
          sub.extraSections?.map((section) => (
            <section key={section.heading} className="mb-10">
              <h2 className="text-xl font-semibold text-foreground mb-4">
                {section.heading}
              </h2>
              {section.body.split("\n\n").map((para) => (
                <p key={para.slice(0, 48)} className="text-foreground leading-relaxed mb-4">
                  {para}
                </p>
              ))}
              {section.links && section.links.length > 0 && (
                <ul className="space-y-2 mb-4">
                  {section.links.map((link) => (
                    <li key={link.to}>
                      <Link
                        to={link.to}
                        className="inline-flex items-center gap-2 text-primary font-medium hover:underline"
                      >
                        {link.label} <ArrowRight aria-hidden="true" className="w-4 h-4" />
                      </Link>
                    </li>
                  ))}
                </ul>
              )}
              {section.bullets && section.bullets.length > 0 && (
                <ul className="space-y-2">
                  {section.bullets.map((item) => (
                    <li key={item} className="flex items-start gap-3 bg-primary/5 rounded-xl p-4">
                      <CheckCircle aria-hidden="true" className="w-5 h-5 text-primary mt-0.5 shrink-0" />
                      <span className="text-foreground">{item}</span>
                    </li>
                  ))}
                </ul>
              )}
            </section>
          ))}

        <GeoPageActions path={path} title={sub.headline} />

        {/* People also ask — hand-written FAQs only; subpages without a
            hand-written set render no FAQ block and no FAQPage schema. */}
        {faqs.length > 0 && (
        <section className="mb-10">
          <h2 className="text-xl font-semibold text-foreground mb-4 flex items-center gap-2">
            <HelpCircle aria-hidden="true" className="w-5 h-5 text-primary" />
            People also ask about {lcName} {subpage === "diet" ? "and diet" : subpage}
          </h2>
          <FaqAccordion idPrefix={`${cond.slug}-${subpage}-faq`} items={faqs} />
        </section>
        )}

        {/* Sibling sub-pages — same condition */}
        <section className="mb-10">
          <h2 className="text-xl font-semibold text-foreground mb-4">
            More on {cond.name.toLowerCase()}
          </h2>
          <div className="grid sm:grid-cols-2 gap-3">
            {siblingSubpages.map((s) => {
              const SibIcon = subpageIcon[s];
              return (
                <Link
                  key={s}
                  to={`/conditions/${cond.slug}/${s}`}
                  className="flex items-center justify-between p-4 bg-card border border-border rounded-xl hover:border-primary transition-colors"
                >
                  <span className="flex items-center gap-3 text-foreground font-medium">
                    <SibIcon className="w-4 h-4 text-primary" />
                    {cond.name} {subpageLabel[s].toLowerCase()}
                  </span>
                  <ArrowRight aria-hidden="true" className="w-4 h-4 text-primary" />
                </Link>
              );
            })}
            {cond.hasConditionPage && (
              <Link
                to={`/conditions/${cond.slug}`}
                className="flex items-center justify-between p-4 bg-card border border-border rounded-xl hover:border-primary transition-colors sm:col-span-2"
              >
                <span className="text-foreground font-medium">
                  Full {cond.name} guide
                </span>
                <ArrowRight aria-hidden="true" className="w-4 h-4 text-primary" />
              </Link>
            )}
          </div>
        </section>

        {/* Pillar CTAs */}
        <section className="mb-10 grid sm:grid-cols-2 gap-3">
          <Link
            to="/guides/exercise"
            className="flex items-center justify-between p-4 bg-card border border-border rounded-xl hover:border-primary transition-colors"
          >
            <span className="text-foreground font-medium">Arthritis exercise pillar guide</span>
            <ArrowRight aria-hidden="true" className="w-4 h-4 text-primary" />
          </Link>
          <Link
            to="/guides/diet"
            className="flex items-center justify-between p-4 bg-card border border-border rounded-xl hover:border-primary transition-colors"
          >
            <span className="text-foreground font-medium">Anti-inflammatory diet pillar</span>
            <ArrowRight aria-hidden="true" className="w-4 h-4 text-primary" />
          </Link>
          <Link
            to="/chat"
            className="flex items-center justify-between p-4 bg-card border border-border rounded-xl hover:border-primary transition-colors sm:col-span-2"
          >
            <span className="text-foreground font-medium">Ask our help &amp; support team</span>
            <ArrowRight aria-hidden="true" className="w-4 h-4 text-primary" />
          </Link>
        </section>

        <SocialShareButtons title={title} slug={`conditions/${cond.slug}/${subpage}`} />

        <div className="mt-8 space-y-6">
          {GEO_SCHEMA[path]?.citations?.length ? (
            <ArticleCitations
              citations={GEO_SCHEMA[path].citations!.map((c) => ({ label: c.name, url: c.url }))}
            />
          ) : null}
          <EducationalDisclaimerBox lastReviewed={pendingRevision ? undefined : REVIEW_RECORDS.conditionSubpage} reviewStatus={pendingRevision ? "pending" : "reviewed"} pendingText={`Editorial safety update: ${pendingRevision ?? "24 November 2026"}. Awaiting separate clinical review. Earlier review dates do not attest to this revision.`} />
          <TopicClusterNav path={path} />
          <MedicalDisclaimerStrip variant="short" />
        </div>
      </main>

      <NextReadStrip currentPath={path} heading="Keep reading arthritis insights" />
      <Footer />
    </>
  );
};

export default ConditionSubpagePage;
