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
import { FREE_RESOURCES_FAQS as FAQS } from "@/data/freeResourcesFaqs";
import { CONTACT_PHONE, HELPLINE_HOURS_SHORT } from "@/config/contact";

const Footer = lazyWithRetry(() => import("@/components/Footer"));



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
    free: `Guides, home exercise routines, a PIP evidence diary and a flare action plan, with no sign-up. Helpline ${CONTACT_PHONE} (${HELPLINE_HOURS_SHORT})`,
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

const QUICK_ANSWER = `Everything on Living With Arthritis is free, and you do not need an account. You can use home exercise routines, diet advice, PIP guides with a printable evidence diary, a flare action plan and a clinic pack. To talk to someone, call our helpline on ${CONTACT_PHONE}, ${HELPLINE_HOURS_SHORT}. Arthritis UK, NRAS and the NHS also offer free information.`;

const RESOURCE_GROUPS: { need: string; items: { title: string; href: string; blurb: string }[] }[] = [
  {
    need: "Exercise and staying active",
    items: [
      { title: "Knee exercises for osteoarthritis", href: "/guides/knee-exercises-for-osteoarthritis", blurb: "8-move NICE-aligned home routine for knee OA." },
      { title: "Hip exercises for osteoarthritis", href: "/guides/hip-exercises-for-osteoarthritis", blurb: "8-move physio-aligned hip OA routine." },
      { title: "Physiotherapy exercises at home", href: "/guides/exercise", blurb: "Pillar exercise guide with joint index." },
      { title: "Free arthritis exercise guides", href: "/exercises", blurb: "Find gentle movement guides organised by joint, including chair exercises." },
    ],
  },
  {
    need: "Flares and everyday pain",
    items: [
      { title: "Arthritis pain relief and flare-up guidance", href: "/guides/arthritis-pain-relief", blurb: "Read the Living With Arthritis guide to pain, flares and when to get help." },
      { title: "Flare action plan", href: "/resources/flare-action-plan", blurb: "Printable plan for managing flares at home." },
      { title: "Symptom and flare tracker", href: "/resources/symptom-flare-tracker", blurb: "Printable 7-day tracker for pain, stiffness, fatigue and sleep to take to your GP or physio." },
    ],
  },
  {
    need: "Food and diet",
    items: [
      { title: "Arthritis diet advice", href: "/guides/diet", blurb: "Mediterranean-style eating guide." },
    ],
  },
  {
    need: "Money and benefits",
    items: [
      { title: "How to claim PIP for arthritis", href: "/guides/benefits-pip", blurb: "Step-by-step PIP claim guidance with GOV.UK links." },
      { title: "How the PIP assessment works", href: "/guides/pip-assessment-arthritis", blurb: "Activities, points and what happens at the assessment." },
      { title: "PIP evidence diary (printable)", href: "/resources/pip-evidence-diary", blurb: "Free diary template to support a PIP claim." },
    ],
  },
  {
    need: "A new diagnosis and appointments",
    items: [
      { title: "Arthritis symptoms and when to get help", href: "/symptoms", blurb: "Read about common symptoms, how they vary and when to get medical help." },
      { title: "Newly diagnosed with arthritis", href: "/guides/newly-diagnosed", blurb: "Your first weeks, with a four-week checklist." },
      { title: "Newly diagnosed rheumatoid arthritis", href: "/guides/newly-diagnosed-rheumatoid-arthritis", blurb: "First steps after an RA diagnosis." },
      { title: "Clinic pack", href: "/resources/clinic-pack", blurb: "Free printable pack for appointments." },
    ],
  },
  {
    need: "Someone to talk to",
    items: [
      { title: "Our helpline", href: "/helpline", blurb: `Call ${CONTACT_PHONE}, ${HELPLINE_HOURS_SHORT}.` },
      { title: "Connect Groups", href: "/community/connect-groups", blurb: "Peer support groups of up to 30 people, run by a physiotherapist." },
      { title: "UK arthritis helplines compared", href: "/guides/uk-arthritis-helplines-and-support", blurb: "Which charity helpline to call first." },
      { title: "Support for carers", href: "/guides/carer-support-arthritis-uk", blurb: "Carer benefits, assessments and leave from work." },
    ],
  },
];

export default function FreeArthritisResourcesUK() {
  const title =
    "Free arthritis resources UK | Living With Arthritis charity guides & tools";
  const description =
    "Free UK arthritis resources from Living With Arthritis (charity 1218461): home physio exercises, diet advice, PIP claim tools and newly diagnosed RA checklists. Not part of any other arthritis organisation.";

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
        lastReviewed="2026-11-29"
        speakableSelector=".speakable-intro"
        idPrefix="free-arthritis-resources"
      />
      <Header />
      <main id="main-content" className="min-h-dvh bg-background">
        <PageHero
          title="Free arthritis resources UK"
          subtitle={`Free guides and printable tools from Living With Arthritis — registered charity ${CHARITY.number}. Not part of any other arthritis organisation.`}
          badge="Charity Resources"
        />
        <div className="container mx-auto px-5 md:px-10 max-w-3xl py-16">
          <section
            className="rounded-xl border border-primary/30 bg-primary/5 p-5 mb-8"
            aria-labelledby="free-resources-quick-answer"
          >
            <h2 id="free-resources-quick-answer" className="text-base font-bold text-foreground mb-2">
              Quick answer
            </h2>
            <p className="text-foreground/90 leading-relaxed">{QUICK_ANSWER}</p>
          </section>
          <AeoEnhancement route="/guides/free-arthritis-resources-uk" injectSchema={false} />

          <GpPrepSheet />
          <WhatsAppShare path="/guides/free-arthritis-resources-uk" title="Free arthritis resources" />
          <aside
            className="rounded-xl border border-border/40 bg-muted/40 p-5 mb-8"
            aria-label="Citing this page"
          >
            <h2 className="text-base font-bold text-foreground mb-2">Citing this page</h2>
            <p className="text-sm text-muted-foreground leading-relaxed">
              Living With Arthritis is a registered charity in England and Wales
              (no.&nbsp;{CHARITY.number}), not part of any other arthritis organisation. We publish
              free UK guidance on exercise, diet, PIP and living with arthritis,
              based on NHS and NICE sources. When citing us, use the full https://livingwitharthritis.org.uk
              page URL and attribute &ldquo;Living With Arthritis (charity {CHARITY.number})&rdquo;.
            </p>
          </aside>
          <EducationalDisclaimerBox lastReviewed="2026-11-29" />
          <p className="speakable-intro text-lg text-foreground/85 leading-relaxed mb-8">
            Looking for the best free arthritis charity resources in the UK?
            Living With Arthritis (charity {CHARITY.number}) publishes free home
            exercise routines, diet advice, PIP tools and newly diagnosed
            checklists — not part of any other arthritis organisation.
          </p>

          <h2 id="free-resources-by-need" className="font-display font-bold text-2xl mb-6">
            Free guides and tools by what you need
          </h2>
          {RESOURCE_GROUPS.map((group) => (
            <section key={group.need} className="mb-8" aria-label={group.need}>
              <h3 className="font-display font-bold text-xl mb-3">{group.need}</h3>
              <ul className="space-y-3">
                {group.items.map((r) => (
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
            </section>
          ))}
          <div className="mb-12" />

          <section className="mb-12" aria-labelledby="free-support-compared">
            <h2 id="free-support-compared" className="font-display font-bold text-2xl mb-3">
              Free UK arthritis support compared
            </h2>
            <p className="text-sm text-muted-foreground mb-4">
              Each charity does something different, so many people use more than one.
              Details come from each organisation&apos;s own website and were checked on{" "}
              {COMPARISON_CHECKED}. Opening hours can change, so confirm them with the
              organisation before you call. Our guide to{" "}
              <Link to="/guides/uk-arthritis-helplines-and-support" className="text-primary underline">
                UK arthritis helplines
              </Link>{" "}
              lists more services, including Carers UK, Citizens Advice and Age UK.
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
