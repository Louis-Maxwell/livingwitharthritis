import { lazyWithRetry } from "@/lib/chunkRecovery";
import { Suspense } from "react";
import { Helmet } from "react-helmet-async";
import Header from "@/components/Header";
import SkeletonSection from "@/components/landing/SkeletonSection";
import PageHero from "@/components/ui/PageHero";
import PageBreadcrumb from "@/components/ui/PageBreadcrumb";
import GbpMapSection from "@/components/contact/GbpMapSection";

const ContactSection = lazyWithRetry(() => import("@/components/landing/ContactSection"));
const Footer = lazyWithRetry(() => import("@/components/Footer"));

const Contact = () => (
  <>
    <Helmet>
      <title>Contact Us | Living With Arthritis</title>
      <meta name="description" content="Contact Living With Arthritis by email, phone or WhatsApp. Prepare an email draft to review and send from your own email app." />
      <meta property="og:title" content="Contact Us | Living With Arthritis" />
      <meta property="og:description" content="Contact Living With Arthritis by email, phone or WhatsApp. Prepare an email draft to review and send from your own email app." />
      <meta property="og:type" content="website" />
      <meta property="og:url" content="https://livingwitharthritis.org.uk/contact" />
      <meta property="og:site_name" content="Living With Arthritis" />
      <meta property="og:locale" content="en_GB" />
      <meta property="og:image" content="https://livingwitharthritis.org.uk/og/landing-share.png" />
      <meta property="og:image:width" content="1200" />
      <meta property="og:image:height" content="630" />
        <meta property="og:image:alt" content="Contact Us | Living With Arthritis" />
      <meta name="twitter:card" content="summary_large_image" />
      <meta name="twitter:title" content="Contact Us | Living With Arthritis" />
      <meta name="twitter:description" content="Contact Living With Arthritis by email, phone or WhatsApp. Prepare an email draft to review and send from your own email app." />
      <meta name="twitter:image" content="https://livingwitharthritis.org.uk/og/landing-share.png" />
      <script type="application/ld+json">{JSON.stringify({
        "@context": "https://schema.org",
        "@type": "ContactPage",
        "name": "Contact Living With Arthritis",
        "url": "https://livingwitharthritis.org.uk/contact",
        "inLanguage": "en-GB",
        "isPartOf": { "@id": "https://livingwitharthritis.org.uk/#website" },
        "about": {
          "@type": "Organization",
          "@id": "https://livingwitharthritis.org.uk/#organization",
          "name": "Living With Arthritis",
          "email": "info@livingwitharthritis.org.uk",
          "telephone": "+44-7760-512-084",
          "address": { "@type": "PostalAddress", "addressCountry": "GB" },
          "contactPoint": [{
            "@type": "ContactPoint",
            "contactType": "customer support",
            "email": "info@livingwitharthritis.org.uk",
            "telephone": "+44-7760-512-084",
            "availableLanguage": ["English", "en-GB"],
            "areaServed": "GB",
            "hoursAvailable": [{
              "@type": "OpeningHoursSpecification",
              "dayOfWeek": ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"],
              "opens": "10:00",
              "closes": "16:00"
            }, {
              "@type": "OpeningHoursSpecification",
              "dayOfWeek": ["Monday"],
              "opens": "00:00",
              "closes": "00:00",
              "validFrom": "2026-12-28",
              "validThrough": "2026-12-28"
            }, {
              "@type": "OpeningHoursSpecification",
              "dayOfWeek": ["Friday"],
              "opens": "00:00",
              "closes": "00:00",
              "validFrom": "2027-01-01",
              "validThrough": "2027-01-01"
            }]
          }]
        }
      })}</script>
    </Helmet>

    <Header />
    <main id="main-content" role="main" tabIndex={-1}>
      <PageBreadcrumb segments={[{ label: "Contact" }]} />
      <PageHero
        compact
        title="Contact Living With Arthritis"
      />
      <Suspense fallback={<SkeletonSection />}>
        <ContactSection />
      </Suspense>
      <GbpMapSection />
    </main>
    <Suspense fallback={<div className="h-80 bg-secondary" aria-hidden="true" />}>
      <Footer />
    </Suspense>
  </>
);

export default Contact;
