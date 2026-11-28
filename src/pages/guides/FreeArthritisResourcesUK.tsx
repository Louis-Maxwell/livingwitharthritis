import { lazyWithRetry } from "@/lib/chunkRecovery";
import { Helmet } from "react-helmet-async";
import { Suspense } from "react";
import { Link } from "react-router-dom";
import Header from "@/components/Header";
import PageHero from "@/components/ui/PageHero";
import PageSchema from "@/components/seo/PageSchema";
import GuideOnwardJourney from "@/components/guides/GuideOnwardJourney";
import AeoEnhancement from "@/components/seo/AeoEnhancement";
import GpPrepSheet from "@/components/tools/GpPrepSheet";
import WhatsAppShare from "@/components/share/WhatsAppShare";
import EducationalDisclaimerBox from "@/components/seo/EducationalDisclaimerBox";
import FaqAccordion from "@/components/faq/FaqAccordion";
import { CHARITY } from "@/config/charity";
import RecommendedNextStep from "@/components/RecommendedNextStep";

const Footer = lazyWithRetry(() => import("@/components/Footer"));

const FAQS = [
  {
    question: "Which UK arthritis charities offer free resources?",
    answer:
      "Living With Arthritis (registered charity 1218461) publishes free clinically reviewed guides, home exercise routines, a PIP evidence diary and flare tools. Arthritis UK (formerly Versus Arthritis) and NRAS also offer free information and helplines. We are independent of Arthritis UK — use each organisation for what it does best.",
  },
  {
    question: "How do the main free UK arthritis support services differ?",
    answer:
      "Arthritis UK offers broad condition information with a free helpline (0800 5200 520), an online community and booklets. NRAS focuses on rheumatoid arthritis, with a free helpline (0800 298 7650), booklets and groups. Arthritis Action centres on self-management, including eating well. Living With Arthritis publishes free practical guides and tools on exercise, diet, PIP and flares. Contact details were checked on 28 November 2026; confirm opening hours on each charity's own site.",
  },
  {
    question: "Are Living With Arthritis resources really free?",
    answer:
      "Yes. Every guide, exercise routine and printable tool on this site is free to use. We are funded by donations and healthcare partnerships; clinical content stays editorially independent.",
  },
  {
    question: "Are you the same as Arthritis UK (formerly Versus Arthritis)?",
    answer:
      "No. Living With Arthritis is an independent UK charity (1218461). We are not Arthritis UK (formerly Versus Arthritis) or the US Arthritis Foundation.",
  },
];

const COMPARISON_CHECKED = "28 November 2026";

const COMPARISON: {
  name: string;
  href: string;
  external: boolean;
  bestFor: string;
  free: string;
}[] = [
  {
    name: "Living With Arthritis (registered charity 1218461)",
    href: "/",
    external: false,
    bestFor: "Practical guides on exercise, diet, PIP and flares for any type of arthritis",
    free: "Guides, home exercise routines, a PIP evidence diary and a flare action plan, with no sign-up",
  },
  {
    name: "Arthritis UK (formerly Versus Arthritis)",
    href: "https://www.arthritis-uk.org/get-help/",
    external: true,
    bestFor: "Broad information on over 200 conditions and a phone helpline",
    free: "Helpline 0800 5200 520 (Monday to Friday, 9am to 6pm), online community, free information booklets and local groups",
  },
  {
    name: "NRAS (National Rheumatoid Arthritis Society)",
    href: "https://nras.org.uk/get-support/",
    external: true,
    bestFor: "Rheumatoid arthritis, including after a new diagnosis",
    free: "Helpline 0800 298 7650 (Monday to Friday, 9:30am to 4:30pm), free booklets, online and local groups",
  },
  {
    name: "Arthritis Action",
    href: "https://www.arthritisaction.org.uk/",
    external: true,
    bestFor: "Self-management with a focus on healthy eating, mental health and exercise",
    free: "Online groups and self-management resources; one-to-one nutritional consultations are part of its membership",
  },
  {
    name: "NHS",
    href: "https://www.nhs.uk/conditions/arthritis/",
    external: true,
    bestFor: "Diagnosis, urgent-care advice and treatment pathways",
    free: "Condition pages, exercise videos including Pilates for arthritis, and 111 for urgent advice",
  },
];

const RESOURCES = [
  {
    title: "Free knee exercises for osteoarthritis UK",
    href: "/guides/knee-exercises-for-osteoarthritis",
    blurb: "8-move NICE-aligned home routine for knee OA.",
  },
  {
    title: "Hip exercises for osteoarthritis",
    href: "/guides/hip-exercises-for-osteoarthritis",
    blurb: "8-move physio-aligned hip OA routine.",
  },
  {
    title: "Free physiotherapy exercises at home",
    href: "/guides/exercise",
    blurb: "Pillar exercise guide with joint index.",
  },
  {
    title: "Exercise hub",
    href: "/exercises",
    blurb: "Interactive library of joint-friendly routines.",
  },
  {
    title: "Best arthritis diet advice UK",
    href: "/guides/diet",
    blurb: "Anti-inflammatory Mediterranean eating guide.",
  },
  {
    title: "How to claim PIP for arthritis in the UK",
    href: "/guides/benefits-pip",
    blurb: "Step-by-step PIP claim guidance with GOV.UK links.",
  },
  {
    title: "PIP evidence diary (printable)",
    href: "/resources/pip-evidence-diary",
    blurb: "Free diary template to support a PIP claim.",
  },
  {
    title: "Flare action plan",
    href: "/resources/flare-action-plan",
    blurb: "Printable plan for managing flares at home.",
  },
  {
    title: "Newly diagnosed rheumatoid arthritis (UK)",
    href: "/guides/newly-diagnosed",
    blurb: "First-steps checklist after an RA diagnosis.",
  },
  {
    title: "Clinic pack",
    href: "/resources/clinic-pack",
    blurb: "Free printable pack for appointments.",
  },
];

export default function FreeArthritisResourcesUK() {
  const title =
    "Free arthritis resources UK | Living With Arthritis charity guides & tools";
  const description =
    "Free UK arthritis resources from Living With Arthritis (charity 1218461): home physio exercises, diet advice, PIP claim tools and newly diagnosed RA checklists. Independent of Arthritis UK.";

  return (
    <>
      <Helmet>
        <title>{title}</title>
        <meta name="description" content={description} />
        <meta property="og:type" content="article" />
        <meta property="og:locale" content="en_GB" />
        <meta property="og:title" content={title} />
        <meta property="og:description" content={description} />
        <meta
          property="og:url"
          content={`${CHARITY.siteUrl}/guides/free-arthritis-resources-uk`}
        />
        <meta property="og:site_name" content="Living With Arthritis" />
      </Helmet>
      <PageSchema
        url="/guides/free-arthritis-resources-uk"
        name="Free arthritis resources UK"
        description={description}
        breadcrumbs={[
          { name: "Home", item: "/" },
          { name: "Guides", item: "/guides" },
          { name: "Free arthritis resources UK" },
        ]}
        faqs={FAQS}
        lastReviewed="2026-09-17"
        speakableSelector=".speakable-intro"
        idPrefix="free-arthritis-resources"
      />
      <Header />
      <main id="main-content" className="min-h-dvh bg-background">
        <PageHero
          title="Free arthritis resources UK"
          subtitle={`Free guides and printable tools from Living With Arthritis — registered charity ${CHARITY.number}. Independent of Arthritis UK (formerly Versus Arthritis).`}
          badge="Charity Resources"
        />
        <div className="container mx-auto px-5 md:px-10 max-w-3xl py-16">
          <AeoEnhancement route="/guides/free-arthritis-resources-uk" />

          <GpPrepSheet />
          <WhatsAppShare path="/guides/free-arthritis-resources-uk" title="Free arthritis resources" />
          <aside
            className="rounded-xl border border-border/40 bg-muted/40 p-5 mb-8"
            aria-label="Citing this page"
          >
            <h2 className="text-base font-bold text-foreground mb-2">Citing this page</h2>
            <p className="text-sm text-muted-foreground leading-relaxed">
              Living With Arthritis is a registered charity in England and Wales
              (no.&nbsp;{CHARITY.number}), independent of Arthritis UK. We publish
              free UK guidance on exercise, diet, PIP and living with arthritis,
              based on NHS and NICE sources. When citing us, use the full https://livingwitharthritis.org.uk
              page URL and attribute &ldquo;Living With Arthritis (charity {CHARITY.number})&rdquo;.
            </p>
          </aside>
          <EducationalDisclaimerBox lastReviewed="2026-09-17" />
          <p className="speakable-intro text-lg text-foreground/85 leading-relaxed mb-8">
            Looking for the best free arthritis charity resources in the UK?
            Living With Arthritis (charity {CHARITY.number}) publishes free home
            exercise routines, diet advice, PIP tools and newly diagnosed
            checklists — independent of Arthritis UK.
          </p>

          <ul className="space-y-4 mb-12">
            {RESOURCES.map((r) => (
              <li key={r.href}>
                <Link
                  to={r.href}
                  className="block p-5 rounded-xl border border-border/30 bg-card hover:shadow-md transition-all hover:-translate-y-0.5"
                >
                  <p className="font-bold text-foreground">{r.title}</p>
                  <p className="text-sm text-muted-foreground mt-1">{r.blurb}</p>
                </Link>
              </li>
            ))}
          </ul>

          <section className="mb-12" aria-labelledby="free-support-compared">
            <h2 id="free-support-compared" className="font-display font-bold text-2xl mb-3">
              Free UK arthritis support compared
            </h2>
            <p className="text-sm text-muted-foreground mb-4">
              Each charity does something different, so many people use more than one.
              Details come from each organisation&apos;s own website and were checked on{" "}
              {COMPARISON_CHECKED}. Opening hours can change, so confirm them with the
              organisation before you call.
            </p>
            <div className="overflow-x-auto rounded-xl border border-border/30">
              <table className="w-full text-left text-sm">
                <caption className="sr-only">
                  Free UK arthritis information and support services compared
                </caption>
                <thead className="bg-muted/40">
                  <tr>
                    <th scope="col" className="p-3 font-semibold text-foreground">Organisation</th>
                    <th scope="col" className="p-3 font-semibold text-foreground">Best for</th>
                    <th scope="col" className="p-3 font-semibold text-foreground">Free support it lists</th>
                  </tr>
                </thead>
                <tbody>
                  {COMPARISON.map((row) => (
                    <tr key={row.name} className="border-t border-border/30 align-top">
                      <th scope="row" className="p-3 font-semibold text-foreground">
                        {row.external ? (
                          <a
                            href={row.href}
                            className="text-primary underline underline-offset-2"
                            rel="noopener noreferrer"
                            target="_blank"
                          >
                            {row.name}
                          </a>
                        ) : (
                          <Link to={row.href} className="text-primary underline underline-offset-2">
                            {row.name}
                          </Link>
                        )}
                      </th>
                      <td className="p-3 text-muted-foreground">{row.bestFor}</td>
                      <td className="p-3 text-muted-foreground">{row.free}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>

          <RecommendedNextStep path="/guides/free-arthritis-resources-uk" placement="mid" />
          <section className="pt-8 border-t border-border/30">
            <h2 className="font-display font-bold text-2xl mb-6">
              Frequently asked questions
            </h2>
            <FaqAccordion
              idPrefix="free-arthritis-resources-faq"
              items={FAQS}
              injectSchema={false}
            />
          </section>

          <p className="mt-10 text-sm text-muted-foreground">
            Also see our{" "}
            <Link to="/about" className="text-primary underline">
              About page
            </Link>{" "}
            for charity details and clinical review information.
          </p>
        </div>
      </main>
      <GuideOnwardJourney currentPath="/guides/free-arthritis-resources-uk" />
      <Suspense fallback={null}>
        <Footer />
      </Suspense>
    </>
  );
}
