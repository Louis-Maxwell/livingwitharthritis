/**
 * Living With Arthritis — Homepage (customer-first)
 *
 * Obsessive customer focus: people living with arthritis in the UK + carers.
 * Hierarchy: hero (one primary + one secondary action) → trust strip (real
 * facts only) → visitor-job router (8 jobs, real URLs) → joint exercises →
 * tools → what-is / FAQ (AEO) → conditions + blog link → research fund + donate.
 * Donate never louder than help. No invented testimonials/metrics.
 * See docs/CUSTOMER-FIRST.md.
 */

import { lazyWithRetry } from "@/lib/chunkRecovery";
import { Suspense } from "react";
import { Link } from "react-router-dom";

import Header from "@/components/Header";
import HomeHead from "@/components/landing/HomeHead";
import MotivationMarquee from "@/components/landing/MotivationMarquee";
import ScrollProgress from "@/components/ScrollProgress";
import ErrorBoundary from "@/components/ErrorBoundary";
import DeferredMount from "@/components/DeferredMount";
import ViewportSection from "@/components/ViewportSection";

// Above-the-fold sections stay eager — the hero is the LCP element and the
// router is the page's main job, so neither waits on a chunk request.
import OAHero from "@/components/landing/OAHero";
import HomeTrustStrip from "@/components/landing/HomeTrustStrip";
import HomeJobRouter from "@/components/landing/HomeJobRouter";
import HomeTopicGuides from "@/components/landing/HomeTopicGuides";
const HomePeopleBand = lazyWithRetry(() => import("@/components/landing/HomePeopleBand"));
const InteractiveStartPath = lazyWithRetry(() => import("@/components/landing/InteractiveStartPath"));
const HomeAnswerSummary = lazyWithRetry(() => import("@/components/landing/HomeAnswerSummary"));

// Everything below the router mounts only when scrolled near, so it never
// competes with the hero for bandwidth or main-thread time on first load.
const JointExerciseSection = lazyWithRetry(() => import("@/components/JointExerciseSection"));
const HomeToolsBand = lazyWithRetry(() => import("@/components/landing/HomeToolsBand"));
const ConditionPillBand = lazyWithRetry(() => import("@/components/landing/ConditionPillBand"));
const ImpactProgressBand = lazyWithRetry(() => import("@/components/landing/ImpactProgressBand"));
const FinalDonateBand = lazyWithRetry(() => import("@/components/landing/FinalDonateBand"));
const Footer = lazyWithRetry(() => import("@/components/Footer"));
const NextReadStrip = lazyWithRetry(() => import("@/components/NextReadStrip"));
const BackToTopButton = lazyWithRetry(() => import("@/components/landing/BackToTopButton"));
const MobileBottomCTA = lazyWithRetry(() => import("@/components/landing/MobileBottomCTA"));

const SectionFallback = () => <div className="h-32" aria-hidden="true" />;

function HomePage() {
  return (
    <>
      <HomeHead />

      <div className="min-h-dvh bg-background text-foreground">
        <Header />
        <ScrollProgress />

        <main id="main-content" role="main" tabIndex={-1}>
          {/* 01 — Hero (eager LCP): one H1, one primary + one secondary action */}
          <OAHero />
          <MotivationMarquee />

          {/* 02 — Trust strip: verifiable facts only */}

          {/* 03 — Visitor-job router: the main way into the site */}
          <HomeJobRouter />
          <HomeTrustStrip />
          <nav aria-label="Blogs" className="container mx-auto max-w-6xl px-5 py-6 md:px-10">
            <Link to="/blog" className="inline-flex min-h-11 items-center rounded-full border border-primary px-5 font-semibold text-primary underline-offset-4 hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring">
              Browse all blogs
            </Link>
          </nav>

          {/* Topic links stay rendered without waiting for a scroll event. */}
          <HomeTopicGuides />

          <ViewportSection rootMargin="200px 0px" fallback={<div className="min-h-[30rem]" aria-hidden="true" />}>
            <HomePeopleBand />
          </ViewportSection>

          {/* Symptoms navigator: pick a joint and a need, routed to real guides.
              Below the fold on every viewport; height reserved so nothing shifts. */}
          <ViewportSection fallback={<div className="min-h-[46.5rem] md:min-h-[37rem]" aria-hidden="true" />}>
            <InteractiveStartPath />
          </ViewportSection>

          {/* 04 — Motion is Lotion: pick a joint for a home exercise plan */}
          <ViewportSection rootMargin="200px 0px" fallback={<SectionFallback />}>
            <JointExerciseSection />
            <HomeToolsBand />
          </ViewportSection>

          {/* 05 — Answer-first summary + FAQ (single FAQPage JSON-LD) */}
          <ViewportSection fallback={<div className="min-h-[150rem] md:min-h-[108rem]" aria-hidden="true" />}>
            <HomeAnswerSummary />
          </ViewportSection>

          {/* 06 — Conditions (target of "/#conditions" breadcrumbs) */}
          <div id="conditions" className="scroll-mt-28">
            <ViewportSection rootMargin="200px 0px" fallback={<SectionFallback />}>
              <ConditionPillBand />
            </ViewportSection>
          </div>

          {/* 07 — Research fund appeal (live total on GoFundMe, no static meter) + donate */}
          <ViewportSection rootMargin="200px 0px" fallback={<SectionFallback />}>
            <ImpactProgressBand />
            <FinalDonateBand />
          </ViewportSection>

        </main>

        <ViewportSection rootMargin="200px 0px" fallback={<div className="h-64" aria-hidden="true" />}>
          <NextReadStrip currentPath="/" />
          <Footer />
        </ViewportSection>

        <DeferredMount>
          <Suspense fallback={null}>
            <BackToTopButton />
            <MobileBottomCTA />
          </Suspense>
        </DeferredMount>
      </div>
    </>
  );
}

export default function Index() {
  return (
    <ErrorBoundary fallback={<div>Error loading content</div>}>
      <HomePage />
    </ErrorBoundary>
  );
}
