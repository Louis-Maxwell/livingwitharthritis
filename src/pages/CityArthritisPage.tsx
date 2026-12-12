import { useParams, Link } from "react-router-dom";
import NotFound from "@/pages/NotFound";
import { Helmet } from "react-helmet-async";
import routeNoindex from "@/data/route-noindex.json";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import PageBreadcrumb from "@/components/ui/PageBreadcrumb";
import SocialShareButtons from "@/components/SocialShareButtons";
import ReadNextCards from "@/components/ReadNextCards";
import AeoEnhancement from "@/components/seo/AeoEnhancement";
import { enforceTitle, enforceDescription } from "@/lib/seoMeta";
import { distinctSeoTitle } from "@/lib/technicalSeo.mjs";
import { ukCities } from "@/data/ukCities";
import { arthritisConditions } from "@/data/arthritisConditions";
import { MapPin, Hospital, Phone, BookOpen, ArrowRight, Users, Dumbbell, Apple, Heart, Stethoscope, Timer } from "lucide-react";

const BASE = "https://livingwitharthritis.org.uk";

const LAST_REVIEWED_ISO = "2026-07-11";
const LAST_REVIEWED_LABEL = new Date(LAST_REVIEWED_ISO).toLocaleDateString("en-GB", {
  day: "numeric",
  month: "long",
  year: "numeric",
});

const CityArthritisPage = () => {
  const { city } = useParams<{ city: string }>();
  const cityData = ukCities.find((c) => c.slug === city);

  // Unknown city: real not-found (noindex) — do not soft-land on the index.
  if (!cityData) return <NotFound />;

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "WebPage",
    name: `Arthritis Support in ${cityData.name}`,
    description: cityData.description,
    url: `${BASE}/arthritis-support/${cityData.slug}`,
    inLanguage: "en-GB",
    isPartOf: { "@id": `${BASE}/#website` },
    about: {
      "@type": "Place",
      name: cityData.name,
      containedInPlace: { "@type": "Country", name: "United Kingdom" },
    },
    publisher: { "@id": `${BASE}/#organization` },
    audience: {
      "@type": "MedicalAudience",
      audienceType: "Patient",
      geographicArea: {
        "@type": "City",
        name: cityData.name,
        containedInPlace: { "@type": "Country", name: "United Kingdom" },
      },
    },
    dateModified: LAST_REVIEWED_ISO,
  };

  const faqLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: [
      { "@type": "Question", name: `Where can I get arthritis treatment in ${cityData.name}?`, acceptedAnswer: { "@type": "Answer", text: `${cityData.name} patients are typically referred to ${cityData.localTrust} for rheumatology. Ask your GP for a referral.` } },
      { "@type": "Question", name: `How long is the rheumatology waiting list in ${cityData.name}?`, acceptedAnswer: { "@type": "Answer", text: `NHS rheumatology waits vary by trust and change over time. Check ${cityData.localTrust}'s published waiting times and ask your GP surgery about cancellation lists.` } },
      { "@type": "Question", name: `Are there free arthritis support groups in ${cityData.name}?`, acceptedAnswer: { "@type": "Answer", text: `Local resources include ${cityData.localResources.slice(0, 2).join(" and ")}. Living With Arthritis also offers a free online community that people in ${cityData.name} can join from home.` } },
    ],
  };

  const h1 = `Arthritis support near you in ${cityData.name}`;
  const pageTitle = distinctSeoTitle(
    `Arthritis Support in ${cityData.name}`,
    h1,
  );

  return (
    <>
      <Helmet>
        <title>{enforceTitle(pageTitle, { route: `/arthritis-support/${cityData.slug}` })}</title>
        <meta name="description" content={enforceDescription(cityData.description, `/arthritis-support/${cityData.slug}`)} />
        <meta name="robots" content={routeNoindex.includes(`/arthritis-support/${cityData.slug}`) ? "noindex, follow" : "index, follow"} />
        <meta property="og:title" content={`Arthritis Support in ${cityData.name}`} />
        <meta property="og:description" content={enforceDescription(cityData.description, `/arthritis-support/${cityData.slug}`)} />
        <meta property="og:url" content={`${BASE}/arthritis-support/${cityData.slug}`} />
        <meta property="og:type" content="article" />
        <meta name="geo.region" content="GB" />
        <meta name="geo.placename" content={cityData.name} />
        <meta name="geo.position" content={`${cityData.lat};${cityData.lng}`} />
        <meta name="ICBM" content={`${cityData.lat}, ${cityData.lng}`} />
        <meta name="keywords" content={`arthritis ${cityData.name}, rheumatology ${cityData.name}, arthritis support ${cityData.name}, ${cityData.localTrust} rheumatology, arthritis help ${cityData.region}`} />
        <meta property="og:site_name" content="Living With Arthritis" />
        <meta property="og:locale" content="en_GB" />
        <meta property="og:image" content="https://livingwitharthritis.org.uk/images/hero-walking-group-1600.webp" />
        <meta property="og:image:width" content="1200" />
        <meta property="og:image:height" content="630" />
        <meta property="og:image:alt" content={`Arthritis Support in ${cityData.name}`} />
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content={`Arthritis Support in ${cityData.name}`} />
        <meta name="twitter:description" content={cityData.description} />
        <meta name="twitter:image" content="https://livingwitharthritis.org.uk/images/hero-walking-group-1600.webp" />
        <meta name="twitter:image:alt" content={`Arthritis Support in ${cityData.name}`} />
        <script type="application/ld+json">{JSON.stringify(jsonLd)}</script>
        <script type="application/ld+json">{JSON.stringify(faqLd)}</script>
      </Helmet>

      <Header />

      <PageBreadcrumb segments={[
        { label: "Arthritis Support", href: "/arthritis-support" },
        { label: cityData.name },
      ]} />

      <main id="main-content" className="container mx-auto px-6 md:px-10 py-10 max-w-4xl">
        <div>
          {/* Hero */}
          <div className="mb-10">
            <div className="flex items-center gap-2 text-primary mb-3">
              <MapPin aria-hidden="true" className="w-5 h-5" />
              <span className="text-sm font-medium">{cityData.region}</span>
            </div>
            <h1 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
              {h1}
            </h1>
            <AeoEnhancement
              route={`/arthritis-support/${cityData.slug}`}
              question={`Where can I get arthritis support in ${cityData.name}?`}
              answer={`In ${cityData.name} (${cityData.region}), UK healthcare rheumatology referrals are typically made via ${cityData.localTrust}. Local resources include ${cityData.localResources.slice(0, 2).join(" and ")}. Living With Arthritis also runs a free online community and exercise programme accessible from anywhere.`}
              updatedAt={LAST_REVIEWED_ISO}
            />
            <p className="text-lg text-muted-foreground leading-relaxed">{cityData.description}</p>
            <p className="text-sm text-muted-foreground mt-2">Population: approx. {cityData.population}</p>
            <p className="text-xs text-muted-foreground mt-3">
              Last reviewed{" "}
              <time dateTime={LAST_REVIEWED_ISO} className="font-medium text-foreground/80">
                {LAST_REVIEWED_LABEL}
              </time>
            </p>
          </div>

          {/* Local Health Trust */}
          <section className="bg-card border border-border rounded-2xl p-6 mb-8">
            <div className="flex items-center gap-3 mb-4">
              <div className="w-10 h-10 rounded-xl bg-primary/10 flex items-center justify-center">
                <Hospital aria-hidden="true" className="w-5 h-5 text-primary" />
              </div>
              <h2 className="text-xl font-semibold text-foreground">Rheumatology Services</h2>
            </div>
            <p className="text-muted-foreground mb-3">
              Your local health trust for rheumatology referrals in {cityData.name} is <strong>{cityData.localTrust}</strong>.
              Ask your GP for a referral if you're experiencing persistent joint pain, stiffness, or swelling.
            </p>
            <a
              href={cityData.trustUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 text-primary hover:underline text-sm font-medium"
            >
              Visit {cityData.localTrust} website <ArrowRight aria-hidden="true" className="w-4 h-4" />
            </a>
          </section>

          {/* Local Resources */}
          <section className="mb-8">
            <h2 className="text-xl font-semibold text-foreground mb-4 flex items-center gap-2">
              <Users aria-hidden="true" className="w-5 h-5 text-primary" /> Local Resources in {cityData.name}
            </h2>
            <ul className="space-y-3">
              {cityData.localResources.map((resource, i) => (
                <li key={i} className="flex items-start gap-3 bg-muted/30 rounded-xl p-4">
                  <div className="w-2 h-2 rounded-full bg-primary mt-2 shrink-0" />
                  <span className="text-foreground">{resource}</span>
                </li>
              ))}
            </ul>
          </section>

          {/* What You Can Do */}
          <section className="mb-8">
            <h2 className="text-xl font-semibold text-foreground mb-4">Managing Arthritis in {cityData.name}</h2>
            <div className="grid sm:grid-cols-2 gap-4">
              {[
                { icon: Dumbbell, title: "Stay Active", desc: "Regular low-impact exercise like walking, swimming, and cycling helps maintain joint mobility.", link: "/exercises", linkText: "Exercise guides" },
                { icon: Apple, title: "Eat Well", desc: "An anti-inflammatory Mediterranean diet can reduce pain and stiffness.", link: "/guides/diet", linkText: "Diet hub" },
                { icon: Heart, title: "Get Support", desc: "Connect with others living with arthritis in your area and online.", link: "/community", linkText: "Community" },
                { icon: BookOpen, title: "Learn About Arthritis", desc: "Understand your condition better with our evidence-based guides.", link: "/blog", linkText: "Read our arthritis guides" },
              ].map(({ icon: Icon, title, desc, link, linkText }) => (
                <div key={title} className="bg-card border border-border rounded-xl p-5">
                  <div className="flex items-center gap-2 mb-2">
                    <Icon aria-hidden="true" className="w-5 h-5 text-primary" />
                    <h3 className="font-semibold text-foreground">{title}</h3>
                  </div>
                  <p className="text-sm text-muted-foreground mb-2">{desc}</p>
                  <Link to={link} className="text-sm text-primary hover:underline inline-flex items-center gap-1">
                    {linkText} <ArrowRight aria-hidden="true" className="w-3 h-3" />
                  </Link>
                </div>
              ))}
            </div>
          </section>

          {/* While you wait — unique local next steps (helps Semrush thin-page + text-HTML) */}
          <section className="mb-8">
            <h2 className="text-xl font-semibold text-foreground mb-3">
              While you wait for rheumatology in {cityData.name}
            </h2>
            <p className="text-muted-foreground leading-relaxed mb-3">
              Many people in {cityData.name} ({cityData.region}) spend weeks or months waiting after a GP referral to{" "}
              <strong>{cityData.localTrust}</strong>. Use that time to prepare: write down which joints hurt, how long morning
              stiffness lasts, what you can no longer do at home or work, and which pain relief you have already tried.
              Bring a current medicine list, including pharmacy gels and supplements, to every appointment.
            </p>
            <p className="text-muted-foreground leading-relaxed mb-3">
              Ask your GP surgery about community physiotherapy, exercise referral schemes, and whether you can join a
              cancellation list at {cityData.localTrust}. Local starting points include{" "}
              {cityData.localResources.slice(0, 2).join(" and ")}. If pain, swelling or function suddenly worsens, contact
              your GP or NHS 111 rather than waiting for the original appointment date.
            </p>
            <p className="text-muted-foreground leading-relaxed">
              Living With Arthritis publishes free UK guides you can use from home in {cityData.name}:{" "}
              <Link to="/arthritis-waiting-list-help" className="text-primary underline underline-offset-2">waiting-list rights</Link>,{" "}
              <Link to="/exercises" className="text-primary underline underline-offset-2">joint-friendly exercises</Link>,{" "}
              <Link to="/guides/diet" className="text-primary underline underline-offset-2">anti-inflammatory diet</Link>, and{" "}
              <Link to="/guides/benefits-pip" className="text-primary underline underline-offset-2">PIP and benefits</Link>.
              These are general educational resources, not a substitute for personal medical advice from your clinical team.
            </p>
          </section>

          {/* How to Get Help */}
          <section className="bg-primary/5 border border-primary/20 rounded-2xl p-6 mb-8">
            <h2 className="text-xl font-semibold text-foreground mb-3 flex items-center gap-2">
              <Phone aria-hidden="true" className="w-5 h-5 text-primary" /> How to Get an GP Referral in {cityData.name}
            </h2>
            <ol className="list-decimal list-inside space-y-2 text-muted-foreground">
              <li>Visit your GP and describe your symptoms (pain, stiffness, swelling)</li>
              <li>Ask specifically for a referral to rheumatology</li>
              <li>You may be referred to <strong>{cityData.localTrust}</strong></li>
              <li>Waiting times vary — ask your GP about the current wait</li>
              <li>While waiting, try our <Link to="/self-help" className="text-primary underline underline-offset-2">self-help tools</Link></li>
            </ol>
          </section>

          {/* Condition guides — real unique pages, not thin city×condition templates */}
          <section className="mb-8">
            <h2 className="text-xl font-semibold text-foreground mb-4 flex items-center gap-2">
              <Stethoscope aria-hidden="true" className="w-5 h-5 text-primary" /> Arthritis Types in {cityData.name}
            </h2>
            <div className="grid sm:grid-cols-3 gap-3">
              {arthritisConditions.map((c) => (
                <Link
                  key={c.slug}
                  to={c.conditionPagePath}
                  className="bg-card border border-border rounded-xl p-4 hover:border-primary/50 hover:shadow-sm transition-all"
                >
                  <p className="font-semibold text-foreground text-sm">{c.name}</p>
                  <p className="text-xs text-muted-foreground mt-1">UK guide</p>
                </Link>
              ))}
            </div>
          </section>


          <section className="mb-8">
            <h2 className="text-xl font-semibold text-foreground mb-4">Arthritis Support in Other UK Cities</h2>
            <div className="flex flex-wrap gap-2">
              {ukCities
                .filter((c) => c.slug !== cityData.slug)
                .slice(0, 12)
                .map((c) => (
                  <Link
                    key={c.slug}
                    to={`/arthritis-support/${c.slug}`}
                    className="text-sm px-3 py-1.5 bg-muted rounded-full hover:bg-primary/10 hover:text-primary transition-colors"
                  >
                    {c.name}
                  </Link>
                ))}
            </div>
          </section>

          <ReadNextCards
            heading={`Recommended for ${cityData.name} readers`}
            subheading="Most-read next steps from people in your area."
            items={[
              {
                to: "/tools/waiting-time",
                eyebrow: "Referral information",
                title: "Rheumatology referral information",
                description: "Check your referral and find out who to contact while you wait.",
                readTime: "2 min",
                icon: Timer,
                tint: "bg-tint-amber",
                accent: "text-primary",
              },
              {
                to: "/conditions/osteoarthritis",
                eyebrow: "Condition guide",
                title: "Osteoarthritis: full UK guide",
                description: "The most common form of arthritis — symptoms, exercises and treatment options.",
                readTime: "8 min read",
                icon: BookOpen,
                tint: "bg-tint-emerald",
                accent: "text-primary",
              },
              {
                to: "/exercises",
                eyebrow: "Self-help",
                title: "Joint-friendly exercise plans",
                description: `Low-impact routines suitable for people in ${cityData.name} waiting for treatment.`,
                readTime: "5 min",
                icon: Dumbbell,
                tint: "bg-tint-sky",
                accent: "text-primary",
              },
            ]}
          />

          <SocialShareButtons title={`Arthritis Support in ${cityData.name}`} slug={`arthritis-support/${cityData.slug}`} />
        </div>
      </main>

      <Footer />
    </>
  );
};

export default CityArthritisPage;
