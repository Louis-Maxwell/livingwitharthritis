import "./FlarePlanBuilderPage.css";
import { useState } from "react";
import { Helmet } from "react-helmet-async";
import { Link } from "react-router-dom";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import PageBreadcrumb from "@/components/ui/PageBreadcrumb";
import PageHero from "@/components/ui/PageHero";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import FlarePlanBuilder from "@/components/tools/FlarePlanBuilder";
import EducationalDisclaimerBox from "@/components/seo/EducationalDisclaimerBox";
import AnswerBox from "@/components/seo/AnswerBox";
import { enforceTitle } from "@/lib/seoMeta";
import {
  FLARE_BUILDER_DESCRIPTION,
  FLARE_BUILDER_PATH,
  FLARE_BUILDER_TITLE,
  FLARE_BUILDER_URL,
  FLARE_EMBED_RULES,
  FLARE_EMBED_SNIPPET,
} from "@/data/tools/flarePlanBuilder";
import { CHARITY } from "@/config/charity";
import { CONTACT_EMAILS, CONTACT_PHONE } from "@/config/contact";
import CareJourneyLinks from "@/components/seo/CareJourneyLinks";

/**
 * My Flare Plan builder page.
 *
 * Review status: clinically reviewed by Louis Maxwell, Band 8 Advanced
 * Physiotherapy Practitioner (HCPC PH128483), on 12 December 2026. The
 * disclaimer box and JSON-LD carry that recorded review.
 */
export default function FlarePlanBuilderPage() {
  const [copied, setCopied] = useState(false);

  const copySnippet = async () => {
    try {
      await navigator.clipboard.writeText(FLARE_EMBED_SNIPPET);
      setCopied(true);
    } catch {
      setCopied(false);
    }
  };

  const webPageJsonLd = {
    "@context": "https://schema.org",
    "@type": "MedicalWebPage",
    "@id": FLARE_BUILDER_URL,
    url: FLARE_BUILDER_URL,
    name: "My Flare Plan — free printable arthritis flare plan builder",
    description: FLARE_BUILDER_DESCRIPTION,
    inLanguage: "en-GB",
    isAccessibleForFree: true,
    about: { "@type": "MedicalCondition", name: "Arthritis" },
    audience: {
      "@type": "MedicalAudience",
      audienceType: "Patient",
      geographicArea: { "@type": "Country", name: "United Kingdom" },
    },
    publisher: {
      "@type": "Organization",
      name: "Living With Arthritis",
      url: "https://livingwitharthritis.org.uk",
    },
    reviewedBy: {
      "@type": "Person",
      name: "Louis Maxwell",
      jobTitle: "Band 8 Advanced Physiotherapy Practitioner",
      identifier: "HCPC PH128483",
    },
    lastReviewed: "2026-12-12",
  };

  return (
    <>
      <Helmet>
        <title>{enforceTitle(FLARE_BUILDER_TITLE, { route: FLARE_BUILDER_PATH })}</title>
        <meta name="description" content={FLARE_BUILDER_DESCRIPTION} />
        <meta name="robots" content="index,follow,max-image-preview:large,max-snippet:-1,max-video-preview:-1" />
        <meta property="og:title" content={enforceTitle(FLARE_BUILDER_TITLE, { route: FLARE_BUILDER_PATH })} />
        <meta property="og:description" content={FLARE_BUILDER_DESCRIPTION} />
        <meta property="og:type" content="website" />
        <meta property="og:url" content={FLARE_BUILDER_URL} />
        <meta property="og:locale" content="en_GB" />
        <meta property="og:image" content="https://livingwitharthritis.org.uk/images/hero-walking-group-1600.webp" />
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content={enforceTitle(FLARE_BUILDER_TITLE, { route: FLARE_BUILDER_PATH })} />
        <meta name="twitter:description" content={FLARE_BUILDER_DESCRIPTION} />
        <meta name="twitter:image" content="https://livingwitharthritis.org.uk/images/hero-walking-group-1600.webp" />
        <script type="application/ld+json">{JSON.stringify(webPageJsonLd)}</script>
      </Helmet>

      <div className="min-h-dvh bg-background">
        <div className="contents no-print">
          <Header />
        </div>
        <div className="no-print">
          <PageBreadcrumb
            segments={[
              { label: "Health tools", href: "/health-tools" },
              { label: "My Flare Plan" },
            ]}
          />
          <PageHero
            badge={
              <Badge variant="outline" className="bg-primary/5 text-primary border-primary/20 text-sm px-3 py-1">
                Free UK educational tool
              </Badge>
            }
            title={
              <>
                My <span className="text-primary">Flare Plan</span>
              </>
            }
            subtitle="Answer 8 plain-English questions and get a one-page flare plan you can print, save as a PDF, or keep on your phone. General information, not a diagnosis or a personal treatment plan."
          />
        </div>

        <main id="main-content" className="container mx-auto px-5 md:px-10 pb-16 md:pb-24 max-w-3xl">
          <div className="no-print">
            <AnswerBox question="How do I make an arthritis flare plan?">
              <p>
                Answer eight plain-English questions about your arthritis, what helps,
                medicines your own clinician has agreed, and who to contact. You will get a
                one-page flare plan to print, save as a PDF, or keep on your phone. It is
                general information, not a diagnosis or a personal treatment plan.
              </p>
            </AnswerBox>
          </div>
          <div className="no-print">
            <EducationalDisclaimerBox
              lastReviewed="2026-12-12"
              reviewer="Louis Maxwell, Band 8 Advanced Physiotherapy Practitioner, HCPC PH128483"
            />
          </div>

          <FlarePlanBuilder />

          <section aria-labelledby="flare-builder-embed" className="mt-16 no-print">
            <h2 id="flare-builder-embed" className="font-display mb-3 text-2xl font-bold text-foreground">
              Embed this tool on your website
            </h2>
            <p className="text-foreground/85 leading-relaxed">
              Health, charity, clinic, education and community pages can embed
              My Flare Plan for free. There is no cost, no sign-up, and no
              patient data is collected. The embed loads from
              livingwitharthritis.org.uk, so it updates automatically when we
              update the tool.
            </p>
            <div className="mt-4 flex flex-wrap gap-3">
              <Button type="button" variant="outline" onClick={copySnippet} className="min-h-11 px-5">
                {copied ? "Snippet copied" : "Copy embed snippet"}
              </Button>
              <Button type="button" variant="outline" asChild className="min-h-11 px-5">
                <a href={`mailto:${CONTACT_EMAILS.info}?subject=My%20Flare%20Plan%20embed`}>
                  Ask about embedding
                </a>
              </Button>
            </div>
            <p className="mt-2 text-sm text-muted-foreground" role="status">
              {copied ? "Embed snippet copied to your clipboard." : ""}
            </p>
            <pre tabIndex={0} role="region" aria-label="Embed code" className="mt-4 overflow-x-auto rounded-lg border border-border/50 bg-muted/30 p-4 text-xs leading-relaxed">
              <code>{FLARE_EMBED_SNIPPET}</code>
            </pre>
            <h3 className="font-display mt-6 mb-2 text-lg font-bold text-foreground">
              Embed rules
            </h3>
            <ul className="list-disc space-y-2 pl-5 text-foreground/85 leading-relaxed">
              {FLARE_EMBED_RULES.map((rule) => (
                <li key={rule}>{rule}</li>
              ))}
            </ul>
          </section>

          <section aria-labelledby="flare-builder-related" className="mt-12 no-print">
            <h2 id="flare-builder-related" className="font-display mb-3 text-2xl font-bold text-foreground">
              Related help
            </h2>
            <ul className="list-disc space-y-2 pl-5 text-foreground/85 leading-relaxed">
              <li>
                <Link to="/resources/flare-action-plan" className="text-primary underline underline-offset-2">
                  Arthritis flare-up action plan (free printable)
                </Link>{" "}
                — the plan this builder is based on.
              </li>
              <li>
                <Link to="/guides/arthritis-pain-relief" className="text-primary underline underline-offset-2">
                  Arthritis pain relief
                </Link>{" "}
                — movement, heat and cold, and medicines in line with NICE.
              </li>
              <li>
                <Link to="/guides/exercise" className="text-primary underline underline-offset-2">
                  Arthritis exercises at home
                </Link>{" "}
                — full routines. The builder links here rather than prescribing exercises.
              </li>
              <li>
                <Link to="/resources/symptom-flare-tracker" className="text-primary underline underline-offset-2">
                  Free printable symptom and flare tracker
                </Link>
              </li>
              <li>
                <Link to="/arthritis-flare-ups" className="text-primary underline underline-offset-2">
                  Arthritis flare-ups guide
                </Link>
              </li>
            </ul>
          </section>

          <section aria-labelledby="flare-builder-sources" className="mt-12 text-sm text-muted-foreground no-print">
            <h2 id="flare-builder-sources" className="font-display mb-2 text-base font-bold text-foreground">
              Sources
            </h2>
            <ul className="list-disc space-y-1 pl-5">
              <li>
                <a href="https://livingwitharthritis.org.uk/resources/flare-action-plan" target="_blank" rel="noopener noreferrer">
                  Living With Arthritis: Flare-up action plan (printable)
                </a>
              </li>
              <li>
                <a href="https://livingwitharthritis.org.uk/guides/arthritis-pain-relief" target="_blank" rel="noopener noreferrer">
                  Living With Arthritis: Arthritis pain relief
                </a>
              </li>
              <li>
                <a href="https://www.nice.org.uk/guidance/ng226" target="_blank" rel="noopener noreferrer">
                  NICE NG226: Osteoarthritis in over 16s
                </a>
              </li>
              <li>
                <a href="https://www.nice.org.uk/guidance/ng100" target="_blank" rel="noopener noreferrer">
                  NICE NG100: Rheumatoid arthritis in adults
                </a>
              </li>
              <li>
                <a href="https://www.nice.org.uk/guidance/ng219" target="_blank" rel="noopener noreferrer">
                  NICE NG219: Gout
                </a>
              </li>
            </ul>
          </section>

          <p className="mt-8 rounded-lg border border-border/40 bg-card px-4 py-3 text-sm text-foreground/85 no-print">
            {CHARITY.shortName} is a UK registered charity ({CHARITY.number}).{" "}
            {CONTACT_PHONE} · {CONTACT_EMAILS.info}
          </p>
          <CareJourneyLinks />
        </main>
        <div className="no-print">
          <Footer />
        </div>
      </div>
    </>
  );
}
