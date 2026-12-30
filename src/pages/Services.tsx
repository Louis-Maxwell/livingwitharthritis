import { lazyWithRetry } from "@/lib/chunkRecovery";
import { Suspense } from "react";
import { Helmet } from "react-helmet-async";
import Header from "@/components/Header";
import SkeletonSection from "@/components/landing/SkeletonSection";
import PageHero from "@/components/ui/PageHero";

const ServicesGrid = lazyWithRetry(() => import("@/components/ServicesGrid"));
const Footer = lazyWithRetry(() => import("@/components/Footer"));

const Services = () => (
  <>
    <Helmet>
      <title>Arthritis Support Services UK | Living With Arthritis</title>
      <meta name="description" content="Online arthritis information and support, telephone advice Mon-Fri 10am-4pm, and Attendance Allowance advice from UK charity 1218461." />
      <meta property="og:title" content="Arthritis Support Services UK | Living With Arthritis" />
      <meta property="og:description" content="Online arthritis information and support, telephone advice Mon-Fri 10am-4pm, and Attendance Allowance advice from UK charity 1218461." />
      <meta property="og:type" content="website" />
      <meta property="og:url" content="https://livingwitharthritis.org.uk/services" />
      <meta property="og:site_name" content="Living With Arthritis" />
      <meta property="og:locale" content="en_GB" />
      <meta property="og:image" content="https://livingwitharthritis.org.uk/images/hero-walking-group-1600.webp" />
      <meta property="og:image:width" content="1200" />
      <meta property="og:image:height" content="630" />
        <meta property="og:image:alt" content="Services | Living With Arthritis" />
      <meta name="twitter:card" content="summary_large_image" />
      <meta name="twitter:title" content="Arthritis Support Services UK | Living With Arthritis" />
      <meta name="twitter:description" content="Online arthritis information and support, telephone advice Mon-Fri 10am-4pm, and Attendance Allowance advice from UK charity 1218461." />
      <meta name="twitter:image" content="https://livingwitharthritis.org.uk/images/hero-walking-group-1600.webp" />
    </Helmet>
    <Header />
    <main id="main-content" role="main" tabIndex={-1}>
      <PageHero
        badge="What we offer"
        title="Arthritis Support Services for Everyone in the UK"
        subtitle="Online information and support, telephone advice and educational advice Monday to Friday 10am to 4pm, and Attendance Allowance advice and assistance. UK registered charity 1218461; no public office open to visitors."
      />
      <Suspense fallback={<SkeletonSection />}>
        <ServicesGrid />
      </Suspense>
    </main>
    <Suspense fallback={<div className="h-80 bg-secondary" aria-hidden="true" />}>
      <Footer />
    </Suspense>
  </>
);

export default Services;
