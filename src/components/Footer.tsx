import InstallBanner from '@/components/pwa/InstallBanner';
import PageDownloads from '@/components/PageDownloads';
import { Link, useLocation } from "react-router-dom";
import { MapPin } from "lucide-react";
import FooterMostRead from "@/components/FooterMostRead";
import { Suspense } from "react";
import { lazyWithRetry } from "@/lib/chunkRecovery";
import DeferredMount from "@/components/DeferredMount";
import ViewportSection from "@/components/ViewportSection";
const HubSpotlight = lazyWithRetry(() => import("@/components/HubSpotlight"));
const RelatedGuidesBlock = lazyWithRetry(() => import("@/components/blog/RelatedGuidesBlock"));
const PageShareButtons = lazyWithRetry(() => import('@/components/PageShareButtons'));
import HelplineWidget from "@/components/HelplineWidget";
import SiteLogo from "@/components/SiteLogo";
import FooterConnect from "@/components/FooterConnect";
import { CHARITY, hasCharityAddress } from "@/config/charity";
import PageFeedback from "@/components/PageFeedback";
import { isInformationFeedbackPath } from "@/lib/pageFeedback.mjs";
import CareJourneyLinks from "@/components/seo/CareJourneyLinks";

const columns = [
  {
    title: "Get Help",
    links: [
      { label: "Our Services", href: "/services" },
      { label: "Virtual Physiotherapy", href: "/chat" },
      { label: "Exercise Hub", href: "/exercises" },
      { label: "Diet & Nutrition Hub", href: "/guides/diet" },
      { label: "Supplements Guide", href: "/supplements" },
      { label: "Self Help Tool", href: "/self-help" },
      { label: "Arthritis Flare-Ups", href: "/arthritis-flare-ups" },
      { label: "Flare Action Plan", href: "/resources/flare-action-plan" },
      { label: "PIP Evidence Diary", href: "/resources/pip-evidence-diary" },
      { label: "Clinic Pack", href: "/resources/clinic-pack" },
      { label: "Resource Centre", href: "/resource-centre" },
      { label: "Monthly Magazine", href: "/magazine" },
      { label: "Healthcare Professionals", href: "/healthcare-professionals" },
      { label: "Contact Us", href: "/contact" },
      { label: "FAQ", href: "/faq" },
    ],
  },
  {
    title: "About Arthritis",
    links: [
      { label: "Types of arthritis", href: "/conditions/arthritis" },
      { label: "Osteoarthritis", href: "/conditions/osteoarthritis" },
      { label: "Rheumatoid Arthritis", href: "/conditions/rheumatoid-arthritis" },
      { label: "Psoriatic Arthritis", href: "/conditions/psoriatic-arthritis" },
      { label: "Blog & Research", href: "/blog" },
      { label: "Arthritis Guide for the UK", href: "/guides/uk-arthritis" },
      { label: "Health Services Guide", href: "/guides/health-services" },
      { label: "Exercising Safely", href: "/guides/exercise" },
      { label: "Search", href: "/search" },
      { label: "Benefits & PIP hub", href: "/guides/benefits-pip" },
      { label: "Azathioprine Guide", href: "/guides/azathioprine-for-arthritis" },
    ],
  },
  {
    title: "Guides",
    links: [
      { label: "Guides hub", href: "/guides" },
      { label: "All guides (A–Z archive)", href: "/blog/archive" },
      { label: "Pain & flares", href: "/blog/category/pain-flares" },
      { label: "Exercise & movement", href: "/blog/category/exercise" },
      { label: "Conditions", href: "/blog/category/conditions" },
      { label: "Treatments & medicines", href: "/blog/category/treatments" },
      { label: "Diet & daily living", href: "/blog/category/diet-lifestyle" },
      { label: "Benefits, PIP & work", href: "/blog/category/benefits-work" },
      { label: "Mental health & fatigue", href: "/blog/category/mental-health-fatigue" },
      { label: "Carers & family", href: "/blog/category/carers-family" },
      { label: "Surgery & recovery", href: "/blog/category/surgery-recovery" },
      { label: "Symptom & flare tracker", href: "/resources/symptom-flare-tracker" },
    ],
  },
  {
    title: "Organisation",
    links: [
      { label: "Our Mission", href: "/about" },
      { label: "Is Living With Arthritis trustworthy?", href: "/trust" },
      { label: "AI Transparency", href: "/about/ai-transparency" },
      { label: "AI Answers & Tools", href: "/ai" },
      { label: "Clinical Sources", href: "/sources" },
      { label: "Editorial and medical review standards", href: "/editorial-standards" },
      { label: "Claims Policy", href: "/about/editorial-claims-policy" },
      { label: "Clinical Governance", href: "/clinical-governance" },
      { label: "Evidence Register", href: "/evidence-register" },
      { label: "Corrections Policy", href: "/corrections-policy" },
      { label: "UK Search Insights", href: "/about/uk-arthritis-search-insights" },
      { label: "Governance", href: "/governance" },
      
      { label: "Our Impact", href: "/impact" },
      { label: "Community Hub", href: "/community" },
      { label: "Corporate Giving", href: "/corporate-giving" },
      { label: "Press & Media", href: "/press" },
      { label: "Partners", href: "/partners" },
      { label: "Trusted local services", href: "/trusted-local-services" },
      { label: "Sitemap", href: "/site-index" },
    ],
  },
  {
    title: "Legal",
    links: [
      { label: "Privacy Policy", href: "/privacy" },
      { label: "Cookies Policy", href: "/cookies" },
      { label: "Terms & Conditions", href: "/terms" },
      { label: "Medical Disclaimer", href: "/disclaimer" },
      { label: "Accessibility", href: "/accessibility" },
      { label: "Safeguarding Policy", href: "/safeguarding" },
      { label: "Complaints Procedure", href: "/complaints" },
      { label: "Image Gallery", href: "/gallery" },
      { label: "Image Credits", href: "/credits" },
    ],
  },
  // Removed - now using SocialLinks component
];

const Footer = ({ showPageShare = true, showPageFeedback = true }: { showPageShare?: boolean; showPageFeedback?: boolean }) => {
  const { pathname } = useLocation();
  const showBlogArticles = pathname !== "/";
  return (
    <>
    {(/^\/exercises(?:\/|$)/).test(pathname) && <InstallBanner />}
    <Suspense fallback={null}>
      <HubSpotlight />
    </Suspense>
    {showPageShare && /^\/(guides|conditions|exercises|diet|supplements|daily-tips|resources)\//.test(pathname) && (
      pathname === '/guides/bone-density-osteoporosis' ? (
        <div id="share-bone-density-guide" className="scroll-mt-32" tabIndex={-1}>
          <Suspense fallback={null}><PageShareButtons path={pathname} /></Suspense>
        </div>
      ) : (
        <DeferredMount><Suspense fallback={null}>
          <PageShareButtons path={pathname} />
        </Suspense></DeferredMount>
      )
    )}
    <div className="container mx-auto px-5 md:px-10 max-w-5xl pb-10">
      <CareJourneyLinks />
    </div>
    {showPageFeedback && isInformationFeedbackPath(pathname) && (
      <div className="px-6"><PageFeedback path={pathname} /></div>
    )}
    <footer className="bg-muted/30 border-t border-border/20 pb-20 lg:pb-0" role="contentinfo" aria-label="Site footer">
      {/* Helpline strip — sits above the footer on every page */}
      {/* Keep catalogue-backed recommendations off the initial route request.
          Mount near the footer, without removing any links or changing their order. */}
      {showBlogArticles && (
        <ViewportSection>
          <RelatedGuidesBlock />
        </ViewportSection>
      )}
      <HelplineWidget />

      {showBlogArticles && <FooterMostRead />}
      <PageDownloads />
      <div className="container mx-auto px-6 pt-6 text-sm">
        <p>Educational information only, not a diagnosis or individual treatment plan. For urgent advice use NHS 111; for emergencies call 999. <Link to="/disclaimer" className="underline">Medical disclaimer</Link>.</p>
        {showBlogArticles && <p className="mt-2"><Link to="/blog/inclusive-arthritis-frailty-support-plan-uk" className="underline">Our inclusive arthritis and frailty support plan</Link> · <Link to="/blog/cauda-equina-warning-signs-uk" className="underline">Cauda equina warning signs</Link></p>}
      </div>
      <div className="container mx-auto px-6 md:px-12 py-16 lg:py-20">
        <div className="mb-14">
          <SiteLogo context="footer" />
          <p className="text-sm text-muted-foreground mt-3 max-w-sm leading-relaxed">
            Practical educational advice and support for people living with arthritis and frailty across the UK.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-8 sm:gap-10 lg:gap-8 mb-10">
          {columns.map((col) => (
            <nav key={col.title} aria-label={col.title}>
              <h3 className="text-[10px] font-bold uppercase tracking-[0.2em] text-muted-foreground mb-5">{col.title}</h3>
              <ul className="lg:space-y-2.5">
                {col.links.map((link) => (
                  <li key={link.label}>
                    {link.href.startsWith("http") ? (
                      <a
                        href={link.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex min-h-11 items-center text-xs text-foreground/85 hover:text-primary transition-colors duration-200 lg:min-h-0 lg:text-[13px] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 rounded-sm"
                      >
                        {link.label}
                      </a>
                    ) : link.href.startsWith("#") ? (
                      <a
                        href={link.href}
                        className="inline-flex min-h-11 items-center text-xs text-foreground/85 hover:text-primary transition-colors duration-200 lg:min-h-0 lg:text-[13px] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 rounded-sm"
                      >
                        {link.label}
                      </a>
                    ) : (
                      <Link
                        to={link.href}
                        className="inline-flex min-h-11 items-center text-xs text-foreground/85 hover:text-primary transition-colors duration-200 lg:min-h-0 lg:text-[13px] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 rounded-sm"
                      >
                        {link.label}
                      </Link>
                    )}
                  </li>
                ))}
              </ul>
            </nav>
          ))}

          <FooterConnect />
        </div>
      </div>

      <div className="border-t border-border/15">
        <div className="container mx-auto px-6 md:px-12 py-5 flex flex-col md:flex-row justify-between items-start md:items-center gap-3">
          <div className="text-xs lg:text-[11px] text-muted-foreground tracking-wide">
            <p>
              © {new Date().getFullYear()} {CHARITY.legalName}™ ·{" "}
              <a
                href={CHARITY.registerUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="underline-offset-2 hover:text-primary hover:underline transition-colors"
              >
                Registered Charity in England &amp; Wales No. {CHARITY.number}
              </a>
            </p>
            {hasCharityAddress() && (
              <address className="not-italic mt-1.5 flex items-start gap-1.5 leading-relaxed">
                <MapPin className="w-3.5 h-3.5 mt-0.5 shrink-0" aria-hidden="true" />
                <span>
                  Registered address: {CHARITY.address.name}, {CHARITY.address.street},{" "}
                  {CHARITY.address.locality}, {CHARITY.address.region} {CHARITY.address.postalCode}
                </span>
              </address>
            )}
            <p className="mt-1.5">Recently registered with the Charity Commission for England and Wales.</p>
            <p className="mt-1.5">
              {CHARITY.shortName} is an independent charity, not part of any other arthritis organisation.
            </p>
            <p className="mt-1.5">
              Educational health information only —{" "}
              <Link to="/disclaimer" className="underline-offset-2 hover:text-primary hover:underline transition-colors">
                medical disclaimer
              </Link>
              {" · "}
              <Link to="/complaints" className="underline-offset-2 hover:text-primary hover:underline transition-colors">
                complaints
              </Link>
              {" · "}
              <Link to="/contact" className="underline-offset-2 hover:text-primary hover:underline transition-colors">
                contact
              </Link>
            </p>
          </div>
          <a
            href="https://maxwellhealth.co.uk"
            target="_blank"
            rel="noopener noreferrer"
            className="text-foreground font-bold text-xs tracking-wide hover:text-primary transition-colors"
          >
            Designed & Built by Maxwell Health
          </a>
        </div>
      </div>
    </footer>
    </>
  );
};

export default Footer;
