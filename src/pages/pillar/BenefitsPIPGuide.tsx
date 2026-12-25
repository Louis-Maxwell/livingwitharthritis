import { Helmet } from "react-helmet-async";
import { lazyWithRetry } from "@/lib/chunkRecovery";
import PageSchema from "@/components/seo/PageSchema";
import Header from "@/components/Header";
import PageBreadcrumb from "@/components/ui/PageBreadcrumb";
import { Suspense } from "react";
import { Link } from "react-router-dom";
import PageHero from "@/components/ui/PageHero";
import TableOfContents, { addHeadingIds } from "@/components/TableOfContents";
import GuideOnwardJourney from "@/components/guides/GuideOnwardJourney";
import ArticleHtmlWithNextStep from "@/components/ArticleHtmlWithNextStep";
import AeoEnhancement from "@/components/seo/AeoEnhancement";
import TopicClusterNav from "@/components/seo/TopicClusterNav";
import EducationalDisclaimerBox from "@/components/seo/EducationalDisclaimerBox";
import FaqAccordion from "@/components/faq/FaqAccordion";
import { LOUIS_MAXWELL_REF } from "@/lib/louisMaxwell";
import GeoPageActions from "@/components/geo/GeoPageActions";
import ClusterCanonicalNotice from "@/components/seo/ClusterCanonicalNotice";
import KeyFactsTable, { QuestionHeadings } from "@/components/seo/KeyFactsTable";

import { sanitizeHtml } from "@/utils/sanitizeHtml";
import { FIN_DIR_HTML } from "@/data/benefitsGuides/financialHelpDirectoryContent";
import ArticleCitations from "@/components/blog/ArticleCitations";
import { CITATIONS_PIP_CLAIM } from "@/data/clinical/ukCitations";
import { pipGuideVisibleFaqs } from "@/data/benefitsGuides/pipGuideHead";
import {
  PIP_GUIDE_DESCRIPTION,
  PIP_GUIDE_HTML,
  PIP_GUIDE_META_TITLE,
  PIP_GUIDE_ANSWER,
  PIP_GUIDE_QUICK_ANSWER,
  PIP_GUIDE_TITLE,
  PIP_HOWTO_STEPS,
} from "@/data/benefitsGuides/pipGuideContent";

const Footer = lazyWithRetry(() => import("@/components/Footer"));

// /benefits-pip (financial help directory) was merged here on 2026-10-31.
// Its heading ids are prefixed "dir-" so they cannot collide with the PIP
// guide's own ids (both have "sources" and "medical-help").
const DIRECTORY_HTML = FIN_DIR_HTML.replace(/id="([^"]+)"/g, 'id="dir-$1"').replace(/href="#([^"]+)"/g, 'href="#dir-$1"');

const RELATED_GUIDES_HTML = `<h2 id="benefits-and-work-guides">More benefits and work guides</h2>
<ul>
<li><a href="/faq/arthritis-disability-benefits-uk">FAQ: arthritis disability benefits UK</a>: Short answers on PIP, DLA and when arthritis may count as a disability.</li>
<li><a href="/blog/pip-osteoarthritis-both-knees">PIP for osteoarthritis in both knees</a>: Knee-specific examples that stay on a supporting page.</li>
<li><a href="/blog/pip-for-arthritis-how-to-build-a-strong-application">Building a strong PIP application</a>: Practical form tips after you have checked eligibility.</li>
<li><a href="/guides/pip-assessment-arthritis">PIP assessment for arthritis</a>: What happens if you are invited to an assessment.</li>
<li><a href="/blog/appeal-rejected-pip-arthritis">PIP appeal guide</a>: Mandatory reconsideration and tribunal steps.</li>
<li><a href="/guides/pip-vs-attendance-allowance">PIP vs Attendance Allowance</a>: Which disability benefit usually applies at State Pension age.</li>
<li><a href="/resources/pip-evidence-diary">Printable PIP evidence diary</a>: A one-week activity diary to support a PIP discussion with an adviser.</li>
<li><a href="/guides/disability-support">Disability support</a>: Aids, adaptations and rights when arthritis limits day-to-day life.</li>
<li><a href="/arthritis-waiting-list-help">Waiting-list help</a>: What to do while waiting for rheumatology, physio or surgery.</li>
<li><a href="/library/access-to-work">Access to Work</a>: UK government grants for workplace equipment, travel and support when arthritis affects your job.</li>
<li><a href="/blog/access-to-work-scheme-arthritis-guide">Access to Work scheme guide</a>: How the scheme can help people with arthritis stay in or return to work.</li>
<li><a href="/blog/sick-pay-fit-notes-time-off-work-arthritis">Sick pay, fit notes and time off</a>: Statutory sick pay, fit notes and talking to your employer about time off.</li>
<li><a href="/blog/carers-allowance-help-if-you-care-for-someone">Carer's Allowance</a>: Help if you care for someone with arthritis. Check eligibility on GOV.UK.</li>
<li><a href="/guides/work-with-arthritis">Working with arthritis</a>: Reasonable adjustments, sick pay and protecting your role.</li>
<li><a href="/guides/newly-diagnosed">Newly diagnosed</a>: your first weeks with arthritis.</li>
<li><a href="/guides/arthritis-pain-relief">Arthritis pain relief</a>: practical steps for painful days.</li>
<li><a href="/guides/insurance-coverage">Treatment access and costs</a>: NHS pathways, private options, grants and related financial support.</li>
</ul>`;

const CONTENT = `${PIP_GUIDE_HTML}
<h2 id="financial-help-directory">Financial help directory: other support to check</h2>
<p>PIP is only one part of the picture. The directory below lists other UK benefits, grants and discounts that people with arthritis may be able to get.</p>
${DIRECTORY_HTML}
${RELATED_GUIDES_HTML}`;

const ALL_FAQS = pipGuideVisibleFaqs();

export default function BenefitsPIPGuide() {
  const html = addHeadingIds(CONTENT);


  return (
    <>
      <PageSchema
        url="/guides/benefits-pip"
        name={PIP_GUIDE_META_TITLE}
        description={PIP_GUIDE_DESCRIPTION}
        medical={{ condition: "Arthritis", aspect: "overview" }}
        breadcrumbs={[
          { name: "Home", item: "/" },
          { name: "Guides", item: "/guides" },
          { name: "Benefits & PIP Guide" },
        ]}
        faqs={ALL_FAQS}
        idPrefix="benefits-pip-guide"
      />
      <Helmet>
        <title>{PIP_GUIDE_META_TITLE}</title>
        <meta name="description" content={PIP_GUIDE_DESCRIPTION} />
        <meta property="og:type" content="article" />
        <meta property="og:locale" content="en_GB" />
        <meta name="geo.region" content="GB" />
      <meta property="og:title" content={PIP_GUIDE_META_TITLE} />
      <meta property="og:description" content={PIP_GUIDE_DESCRIPTION} />

      <meta property="og:url" content="https://livingwitharthritis.org.uk/guides/benefits-pip" />
      <meta property="og:site_name" content="Living With Arthritis" />
      <meta property="og:locale" content="en_GB" />
      <meta property="og:image" content="https://livingwitharthritis.org.uk/og/guides-benefits-pip.png" />
      <meta property="og:image:width" content="1200" />
      <meta property="og:image:height" content="630" />
      <meta name="twitter:card" content="summary_large_image" />
      <meta name="twitter:title" content={PIP_GUIDE_META_TITLE} />
      <meta name="twitter:description" content={PIP_GUIDE_DESCRIPTION} />
      <meta name="twitter:image" content="https://livingwitharthritis.org.uk/og/guides-benefits-pip.png" />
      <script type="application/ld+json">{JSON.stringify({
        "@context": "https://schema.org",
        "@type": "WebPage",
        "name": PIP_GUIDE_TITLE,
        "description": PIP_GUIDE_DESCRIPTION,
        "url": "https://livingwitharthritis.org.uk/guides/benefits-pip",
        "inLanguage": "en-GB",
        "audience": { "@type": "MedicalAudience", "audienceType": "Patient", "geographicArea": { "@type": "Country", "name": "United Kingdom" } },
        "about": { "@type": "MedicalCondition", "name": "Arthritis" },
        "publisher": { "@type": "Organization", "name": "Living With Arthritis", "url": "https://livingwitharthritis.org.uk" },
        "dateModified": "2026-12-25",
        "author": LOUIS_MAXWELL_REF,
        "speakable": { "@type": "SpeakableSpecification", "cssSelector": ["h1", ".speakable-intro"] }
      })}</script>
      <script type="application/ld+json">{JSON.stringify({
        "@context": "https://schema.org",
        "@type": "HowTo",
        "@id": "https://livingwitharthritis.org.uk/guides/benefits-pip#howto",
        "name": "How to claim PIP for arthritis",
        "description": PIP_GUIDE_ANSWER,
        "inLanguage": "en-GB",
        "step": PIP_HOWTO_STEPS.map((st, i) => ({
          "@type": "HowToStep",
          "position": i + 1,
          "name": st.name,
          "text": st.text,
          "url": `https://livingwitharthritis.org.uk/guides/benefits-pip#${st.id}`,
        })),
      })}</script>
      {/* PageBreadcrumb below owns the single visible breadcrumb and its JSON-LD. */}
      {/* FAQPage JSON-LD is emitted once by PageSchema (faqs={ALL_FAQS})
          for the questions rendered visibly in the accordion below. The
          second, hand-written FAQPage block that used to sit here duplicated
          the schema and covered questions that were not visible on the page. */}
    </Helmet>
      <Header />
      <PageBreadcrumb segments={[{ label: "Guides", href: "/guides" }, { label: "PIP and benefits" }]} />
      <main id="main-content" className="min-h-dvh bg-background">
        <PageHero
          title="Can you claim PIP for arthritis?"
          subtitle="Eligibility, points, 2026/27 rates and how to claim in the UK. The diagnosis alone does not decide PIP. You can claim whether or not you work. Check the linked GOV.UK sources for current rules and amounts."
          badge="Pillar Guide"
        />
        <div className="container mx-auto px-5 md:px-10 max-w-3xl py-16">
          <AeoEnhancement route="/guides/benefits-pip" hideReviewBadge updatedAt="2026-12-25" />
          <p className="answer-first text-base leading-relaxed mb-4">Yes. You can claim Personal Independence Payment (PIP) if arthritis affects daily living or moving around, not from the diagnosis alone. PIP is non-means-tested, and you can claim whether or not you work. 8 points gives the standard rate and 12 the enhanced rate. New Scottish claims use Adult Disability Payment.</p>
          <nav aria-label="PIP claim stages" className="my-6">
            <ol className="space-y-0">
              {[["Check you can claim", "#eligibility"], ["Phone DWP to start", "#claim"], ["Complete the PIP2 form", "#form"], ["Assessment, if invited", "#assessment"], ["Decision and appeals", "#challenge"]].map(([label, href], i) => (
                <li key={href} className="relative flex gap-3 pb-4 last:pb-0">
                  {i < 4 && <span aria-hidden="true" className="absolute left-[17px] top-10 h-[calc(100%-2rem)] w-0.5 bg-border" />}
                  <span aria-hidden="true" className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-primary text-lg font-bold text-white">{i + 1}</span>
                  <a href={href} className="inline-flex min-h-12 items-center text-base font-semibold text-foreground underline-offset-4 hover:underline">{label}</a>
                </li>
              ))}
            </ol>
          </nav>
          <KeyFactsTable
            caption="PIP at a glance (2026/27 rates)"
            rows={[
              { fact: "What it looks at", detail: "How your condition affects daily living and mobility. A diagnosis of arthritis is not enough on its own." },
              { fact: "Points", detail: "Each part is scored separately. 8 to 11 points is the standard rate. 12 or more is the enhanced rate." },
              { fact: "Daily living, weekly", detail: "Standard £76.70. Enhanced £114.60. These are the 2026/27 rates published on GOV.UK." },
              { fact: "Mobility, weekly", detail: "Standard £30.30. Enhanced £80.00. PIP is usually paid every four weeks." },
              { fact: "Income and work", detail: "PIP is not means-tested. You can get it whether or not you are working. It is tax free." },
              { fact: "Scotland", detail: "New claims in Scotland are for Adult Disability Payment, not PIP." },
            ]}
            sources={[
              { href: "https://www.gov.uk/government/publications/benefit-and-pension-rates-2026-to-2027/proposed-benefit-and-pension-rates-2026-to-2027", label: "GOV.UK: benefit rates 2026 to 2027" },
              { href: "https://www.gov.uk/pip/how-much-youll-get", label: "GOV.UK: how much PIP you'll get" },
            ]}
          />
          <ClusterCanonicalNotice path="/guides/benefits-pip" />
          <h2 id="pip-daily-living-descriptors" className="font-display text-2xl font-bold mt-8 mb-3">PIP daily living descriptors</h2>
          <p className="text-muted-foreground leading-relaxed mb-6">Daily living descriptors are the statements used to score the ten daily living activities. The one that applies is what you can do reliably, on more than half of days.</p>
          <QuestionHeadings items={ALL_FAQS.slice(0, 4).map((item) => ({ q: item.question, a: item.answer }))} />
          <p className="text-sm text-muted-foreground mb-6">Clinical review date not recorded.</p>
          <section id="pip-start-here" aria-labelledby="pip-start-here-heading" className="my-8 rounded-2xl border border-border/40 bg-card p-5 sm:p-6">
            <h2 id="pip-start-here-heading" className="font-display font-bold text-xl mt-0 mb-3">Start here: where are you with PIP?</h2>
            <ul className="space-y-2 text-sm text-muted-foreground m-0 pl-5 list-disc">
              <li><strong>Thinking about claiming:</strong> check <a href="#eligibility" className="text-primary underline">who can claim</a> and <a href="#points" className="text-primary underline">how the points work</a>, then start a week of notes in the <Link to="/resources/pip-evidence-diary" className="text-primary underline">PIP evidence diary</Link>. In Scotland, new claims are for Adult Disability Payment instead (see <a href="#nations" className="text-primary underline">the nations section</a>).</li>
              <li><strong>Ready to claim:</strong> follow the <a href="#claim" className="text-primary underline">step-by-step claim</a> and the <a href="#form" className="text-primary underline">form tips</a>.</li>
              <li><strong>Assessment coming up:</strong> read <a href="#assessment" className="text-primary underline">what happens at the assessment</a>, our step-by-step guide to <Link to="/guides/pip-assessment-arthritis" className="text-primary underline">how the PIP assessment works for arthritis</Link>, and take your diary with you.</li>
              <li><strong>Turned down or awarded less than you expected:</strong> see <a href="#challenge" className="text-primary underline">how to challenge the decision</a>. Time limits apply, so act soon.</li>
              <li><strong>Over State Pension age:</strong> new PIP claims usually need you to be under State Pension age. Read our <Link to="/blog/attendance-allowance-arthritis-frailty-uk" className="text-primary underline">Attendance Allowance guide</Link> instead.</li>
              <li><strong>Caring for someone with arthritis:</strong> see <Link to="/blog/carers-allowance-help-if-you-care-for-someone" className="text-primary underline">Carer's Allowance</Link> and get <a href="#free-help" className="text-primary underline">free, independent help</a> with the claim.</li>
              <li><strong>Not sure where to get help:</strong> compare the main sources of free PIP guidance — Citizens Advice, Arthritis UK, Turn2us, Disability Rights UK and us — in <Link to="/guides/pip-resources-compared" className="text-primary underline">PIP help compared</Link>.</li>
            </ul>
            <p className="text-xs text-muted-foreground mt-4 mb-0">This guide is general information, not benefits advice. A free adviser, such as Citizens Advice, can look at your own situation.</p>
          </section>
          <TopicClusterNav path="/guides/benefits-pip" />
          <p className="speakable-intro text-muted-foreground text-base leading-relaxed mb-8">
            <strong>How the points work:</strong> {PIP_GUIDE_QUICK_ANSWER}
          </p>
          <div className="mb-10 rounded-2xl border border-primary/25 bg-primary/5 p-5 sm:p-6 print:hidden">
            <p className="text-sm font-semibold text-foreground m-0 mb-2">Free tool: printable PIP evidence diary</p>
            <p className="text-sm text-muted-foreground m-0 mb-4">
              Record a typical week of daily living and mobility before you fill the PIP2 form — then bring the notes to an adviser.
            </p>
            <Link
              to="/resources/pip-evidence-diary"
              className="inline-flex min-h-12 items-center gap-2 px-5 py-2.5 rounded-full bg-primary text-primary-foreground text-sm font-semibold hover:opacity-90"
            >
              Printable PIP evidence diary
            </Link>
          </div>
          <TableOfContents html={html} />
          <ArticleHtmlWithNextStep html={html} path="/guides/benefits-pip" className="prose prose-lg dark:prose-invert max-w-none prose-headings:font-display prose-headings:tracking-tight prose-a:text-primary" />
          <GeoPageActions path="/guides/benefits-pip" title="How to claim PIP for arthritis: step-by-step guide" />
          <section id="benefits-pip-faq" className="mt-16 pt-8 border-t border-border/30">
            <h2 className="font-display font-bold text-2xl mb-6">Frequently asked questions</h2>
            <FaqAccordion
              idPrefix="benefits-pip-faq"
              items={ALL_FAQS}
              injectSchema={false}
            />
          </section>
          <div className="mt-16 pt-8 border-t border-border/30">

            <h3 className="font-display font-bold text-lg mb-4">Continue Reading</h3>
            <div className="grid sm:grid-cols-2 gap-4">
              <Link to="/guides/health-services" className="p-5 rounded-xl border border-border/30 bg-card hover:shadow-md transition-all hover:-translate-y-0.5">
                <p className="text-xs text-primary font-bold mb-1">← Previous Guide</p>
                <p className="font-bold text-foreground">Arthritis Services</p>
              </Link>
              <Link to="/guides/uk-arthritis" className="p-5 rounded-xl border border-border/30 bg-card hover:shadow-md transition-all hover:-translate-y-0.5">
                <p className="text-xs text-primary font-bold mb-1">Start from →</p>
                <p className="font-bold text-foreground">Complete Arthritis Guide for the UK</p>
              </Link>
            </div>
          </div>
        </div>
      </main>

      <div className="container mx-auto px-5 md:px-10 max-w-3xl pb-8">
        <ArticleCitations citations={CITATIONS_PIP_CLAIM} />
        <EducationalDisclaimerBox reviewStatus="pending" pendingText="Clinical review date not recorded." />
      </div>
<nav aria-label="Arthritis overview" className="container mx-auto max-w-3xl px-5 pb-8"><Link className="underline underline-offset-4" to="/conditions/arthritis">Arthritis guide: types, symptoms, causes and treatment</Link></nav>
      <GuideOnwardJourney currentPath="/guides/benefits-pip" />
      <Suspense fallback={null}><Footer /></Suspense>
    </>
  );
}
