import { lazyWithRetry } from "@/lib/chunkRecovery";
import ReviewBlock from "@/components/ReviewBlock";
import { Suspense, type ReactNode } from "react";
import Header from "@/components/Header";
import GuideOnwardJourney from "@/components/guides/GuideOnwardJourney";
import MedicalDisclaimerStrip from "@/components/MedicalDisclaimerStrip";
import { DisclaimerStripShown } from "@/components/disclaimerChrome";
import HealthInformationDisclaimer from "@/components/seo/HealthInformationDisclaimer";

// Lazy Footer, matching Index.tsx, keeps the entry chunk small.
const Footer = lazyWithRetry(() => import("@/components/Footer"));

interface GuideLayoutProps {
  children: ReactNode;
  currentPath: string;
}

/**
 * Shared chrome for /guides/* pages: Header, medical disclaimer strip,
 * main content, onward-journey blocks, and Footer.
 * Nested pages must not render a second MedicalDisclaimerStrip.
 */
export default function GuideLayout({ children, currentPath }: GuideLayoutProps) {
  return (
    <div className="min-h-dvh bg-background text-foreground flex flex-col">
      <Header />
      <div className="container mx-auto px-6 md:px-10 pt-4 max-w-5xl">
        <MedicalDisclaimerStrip variant="short" />
      </div>
      <DisclaimerStripShown>
        <main id="main-content" className="flex-1">
          {children}
          <div className="container mx-auto px-6 md:px-10 max-w-5xl pb-6">
            <ReviewBlock path={currentPath} />
          </div>
          <div className="container mx-auto px-6 md:px-10 max-w-5xl pb-6">
            <HealthInformationDisclaimer />
          </div>
        </main>
        <GuideOnwardJourney currentPath={currentPath} />
        <Suspense fallback={null}>
          <Footer />
        </Suspense>
      </DisclaimerStripShown>
    </div>
  );
}
