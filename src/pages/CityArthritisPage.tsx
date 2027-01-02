import { useParams, Link } from "react-router-dom";
import ReviewBlock from "@/components/ReviewBlock";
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
import { CITY_PILOT, CITY_PILOT_SLUGS } from "@/data/city-pilot";
import { arthritisConditions } from "@/data/arthritisConditions";
import { CITY_SERVICE_SLUGS, getCityService, serviceLabel, services } from "@/data/city-services";
import { MapPin, Hospital, Phone, BookOpen, ArrowRight, Users, Dumbbell, Apple, Heart, Stethoscope, Timer } from "lucide-react";

const BASE = "https://livingwitharthritis.org.uk";

const pilotLabel = (iso: string) => new Date(`${iso}T12:00:00Z`).toLocaleDateString("en-GB", {
  day: "numeric", month: "long", year: "numeric", timeZone: "UTC",
});

const CityArthritisPage = () => {
  const { city } = useParams<{ city: string }>();
  const cityData = ukCities.find((c) => c.slug === city);

  // Rotate rather than always showing the same twelve: a fixed slice meant the
  // same pilot cities collected every cross-link while the rest of the fifty
  // were linked only from the index (25 city pages sat at one incoming link).
  const otherCities = (() => {
    const start = ukCities.findIndex((c) => c.slug === cityData?.slug);
    if (start < 0) return ukCities.filter((c) => c.slug !== cityData?.slug).slice(0, 12);
    return Array.from({ length: ukCities.length - 1 }, (_, offset) => ukCities[(start + 1 + offset) % ukCities.length])
      .filter((c) => c.slug !== cityData?.slug)
      .slice(0, 12);
  })();
  const pilot = city ? CITY_PILOT[city] : undefined;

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
    ...(pilot ? { dateModified: pilot.checkedAt } : {}),
  };

  // One source for the visible FAQ section and its FAQPage schema, so the
  // structured data always matches text readers can see on the page.
  const faqs = [
    { q: `Where can I get arthritis treatment in ${cityData.name}?`, a: pilot ? `${cityData.name} patients are typically referred to ${cityData.localTrust} for rheumatology. Ask your GP for a referral.` : `Ask your GP which rheumatology or musculoskeletal service covers your address in ${cityData.name}, and ask for a referral if you have persistent joint pain, stiffness or swelling.` },
    { q: `How long is the rheumatology waiting list in ${cityData.name}?`, a: pilot ? `NHS rheumatology waits vary by trust and change over time. Check ${cityData.localTrust}'s published waiting times and ask your GP surgery about cancellation lists.` : `NHS rheumatology waits vary by service and change over time. Ask your GP surgery about current local waits and cancellation lists.` },
    { q: `Where can I find arthritis help in ${cityData.name}?`, a: pilot ? `${pilot.referralNote} Living With Arthritis also offers free guides that people in ${cityData.name} can use from home.` : `Ask your GP about local rheumatology and musculoskeletal services in ${cityData.name}. Living With Arthritis also offers free guides that people in ${cityData.name} can use from home.` },
  ];
  const faqLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((f) => ({
      "@type": "Question",
      name: f.q,
      acceptedAnswer: { "@type": "Answer", text: f.a },
    })),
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
        <meta name="twitter:description" content={enforceDescription(cityData.description, `/arthritis-support/${cityData.slug}`)} />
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

        <ReviewBlock className="text-sm text-muted-foreground mb-4" />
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
              answer={pilot ? `${pilot.paragraphs[0]} ${pilot.referralNote}` : `In ${cityData.name} (${cityData.region}), ask your GP about referral to local rheumatology or musculoskeletal services. Living With Arthritis also publishes free guides and exercise information accessible from anywhere.`}
              updatedAt={pilot?.checkedAt}
            />
            <p className="text-lg text-muted-foreground leading-relaxed">{cityData.description}</p>
            {pilot && (
              <p className="text-xs text-muted-foreground mt-3">
                Local service details checked against the sources below on{" "}
                <time dateTime={pilot.checkedAt} className="font-medium text-foreground/80">{pilotLabel(pilot.checkedAt)}</time>.
              </p>
            )}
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
              {pilot ? <>A verified rheumatology service for {cityData.name} is <strong>{cityData.localTrust}</strong>.</> : <>Rheumatology and musculoskeletal services for {cityData.name} are arranged locally; ask your GP which service covers your address.</>}
              {" "}Ask your GP for a referral if you are experiencing persistent joint pain, stiffness or swelling.
            </p>
            <a
              href={cityData.trustUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-11 items-center gap-1.5 text-primary hover:underline text-sm font-medium"
            >
              {pilot ? `Visit the ${cityData.localTrust} rheumatology page` : "Find NHS services"} <ArrowRight aria-hidden="true" className="w-4 h-4" />
            </a>
          </section>

          {pilot && (
            <section className="mb-8" aria-labelledby="local-service-detail">
              <h2 id="local-service-detail" className="text-xl font-semibold text-foreground mb-3">{pilot.heading}</h2>
              {pilot.paragraphs.map((para) => (
                <p key={para.slice(0, 32)} className="text-muted-foreground leading-relaxed mb-3">{para}</p>
              ))}
              <p className="text-muted-foreground leading-relaxed mb-3"><strong className="text-foreground">Referral route:</strong> {pilot.referralNote}</p>
              <h3 className="font-semibold text-foreground mb-2">Sources checked {pilotLabel(pilot.checkedAt)}</h3>
              <ul className="list-disc pl-5 space-y-1 text-sm">
                {pilot.sources.map((source) => (
                  <li key={source.url}><a href={source.url} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-11 items-center text-primary underline underline-offset-2">{source.name}</a></li>
                ))}
              </ul>
            </section>
          )}

          {/* Local Resources — verified pilot cities only */}
          {pilot && (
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
          )}

          {/* What You Can Do */}
          <section className="mb-8">
            <h2 className="text-xl font-semibold text-foreground mb-4">Managing Arthritis in {cityData.name}</h2>
            <div className="grid sm:grid-cols-2 gap-4">
              {[
                { icon: Dumbbell, title: "Stay Active", desc: "Regular low-impact exercise like walking, swimming, and cycling helps maintain joint mobility.", link: "/exercises", linkText: "Exercise guides" },
                { icon: Apple, title: "Eat Well", desc: "A Mediterranean-style eating pattern is a balanced option many people with arthritis choose.", link: "/guides/diet", linkText: "Diet hub" },
                { icon: Heart, title: "Get Support", desc: "Connect with others living with arthritis in your area and online.", link: "/community", linkText: "Community" },
                { icon: BookOpen, title: "Learn About Arthritis", desc: "Understand your condition better with our evidence-based guides.", link: "/blog", linkText: "Read our arthritis guides" },
              ].map(({ icon: Icon, title, desc, link, linkText }) => (
                <div key={title} className="bg-card border border-border rounded-xl p-5">
                  <div className="flex items-center gap-2 mb-2">
                    <Icon aria-hidden="true" className="w-5 h-5 text-primary" />
                    <h3 className="font-semibold text-foreground">{title}</h3>
                  </div>
                  <p className="text-sm text-muted-foreground mb-2">{desc}</p>
                  <Link to={link} className="text-sm text-primary hover:underline inline-flex min-h-11 items-center gap-1">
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
              Waiting after a GP referral in {cityData.name} ({cityData.region}) can be difficult.
              Use that time to prepare: write down which joints hurt, how long morning
              stiffness lasts, what you can no longer do at home or work, and which pain relief you have already tried.
              Bring a current medicine list, including pharmacy gels and supplements, to every appointment.
            </p>
            <p className="text-muted-foreground leading-relaxed mb-3">
              Ask your GP surgery about community physiotherapy, exercise referral schemes, and whether you can join a
              cancellation list for your appointment. If pain, swelling or function suddenly worsens, contact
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
              <Phone aria-hidden="true" className="w-5 h-5 text-primary" /> How to get a GP referral in {cityData.name}
            </h2>
            <ol className="list-decimal list-inside space-y-2 text-muted-foreground">
              <li>Visit your GP and describe your symptoms (pain, stiffness, swelling)</li>
              <li>Ask specifically for a referral to rheumatology</li>
              <li>{pilot ? <>You may be referred to <strong>{cityData.localTrust}</strong> or another local service</> : "Your GP will refer you to the local service that covers your address"}</li>
              <li>Waiting times vary — ask your GP about the current wait</li>
              <li>While waiting, try our <Link to="/self-help" className="text-primary underline underline-offset-2">self-help tools</Link></li>
            </ol>
            <p className="text-muted-foreground mt-4">
              New to arthritis, or want to talk it through? Read our{" "}
              <Link to="/guides/newly-diagnosed" className="text-primary underline underline-offset-2">newly diagnosed guide</Link>{" "}
              or contact the free{" "}
              <Link to="/helpline" className="text-primary underline underline-offset-2">Living With Arthritis helpline</Link>{" "}
              (registered charity 1218461).
            </p>
            <p className="text-sm text-muted-foreground mt-3">
              General information sources:{" "}
              <a href="https://www.nhs.uk/conditions/arthritis/" target="_blank" rel="noopener noreferrer" className="text-primary underline underline-offset-2">NHS: Arthritis</a>
              {" "}and{" "}
              <a href="https://www.nice.org.uk/guidance/ng226" target="_blank" rel="noopener noreferrer" className="text-primary underline underline-offset-2">NICE NG226: Osteoarthritis in over 16s</a>.
            </p>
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


          {/* City services — the four /uk/<city>/<service> pages were merged
              into this hub on 29 Dec 2026 (Google crawled all 99 and indexed
              none). Each service's substance lives here now and the old
              addresses 301 to this page. */}
          {CITY_SERVICE_SLUGS.includes(cityData.slug) && (
          <section className="mb-8" aria-labelledby="city-services-heading">
            <h2 id="city-services-heading" className="text-xl font-semibold text-foreground mb-4">
              Arthritis services and support in {cityData.name}
            </h2>
            <p className="text-muted-foreground leading-relaxed mb-6">
              Four routes cover most of what people in {cityData.name} ask us about. Each section below
              names the local services to ask for and links to the national guide that explains it in full.
            </p>
            <div className="space-y-6">
              {services.map((service) => {
                const content = getCityService(cityData.slug, service)?.content;
                if (!content) return null;
                return (
                  <div key={service} className="bg-card border border-border rounded-xl p-5">
                    <h3 className="font-semibold text-foreground mb-2">
                      {serviceLabel[service]} in {cityData.name}
                    </h3>
                    <p className="text-sm text-muted-foreground leading-relaxed mb-3">{content.summary}</p>
                    <ul className="list-disc pl-5 space-y-1 text-sm text-muted-foreground mb-3">
                      {content.tips.slice(0, 3).map((tip) => (
                        <li key={tip}>{tip}</li>
                      ))}
                    </ul>
                    <Link to={content.ctaPath} className="text-sm text-primary hover:underline inline-flex min-h-11 items-center gap-1">
                      {content.ctaLabel} <ArrowRight aria-hidden="true" className="w-3 h-3" />
                    </Link>
                  </div>
                );
              })}
            </div>
          </section>
          )}

          <section className="mb-8" aria-labelledby="city-faq-heading">
            <h2 id="city-faq-heading" className="text-xl font-semibold text-foreground mb-4">
              Arthritis help in {cityData.name}: common questions
            </h2>
            <div className="space-y-4">
              {faqs.map((f) => (
                <div key={f.q} className="bg-card border border-border rounded-xl p-5">
                  <h3 className="font-semibold text-foreground mb-2">{f.q}</h3>
                  <p className="text-muted-foreground leading-relaxed">{f.a}</p>
                </div>
              ))}
            </div>
          </section>

          <section className="mb-8">
            <h2 className="text-xl font-semibold text-foreground mb-4">Arthritis Support in Other UK Cities</h2>
            <div className="flex flex-wrap gap-2">
              {otherCities
                .map((c) => (
                  <Link
                    key={c.slug}
                    to={`/arthritis-support/${c.slug}`}
                    className="inline-flex min-h-11 items-center text-sm px-4 py-2 bg-muted rounded-full hover:bg-primary/10 hover:text-primary transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4"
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

          <SocialShareButtons title={`Arthritis Support in ${cityData.name}`} path={`/arthritis-support/${cityData.slug}`} />
        </div>
      </main>

      <Footer />
    </>
  );
};

export default CityArthritisPage;
