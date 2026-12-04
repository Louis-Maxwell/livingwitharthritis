import { Suspense } from "react";
import { lazyWithRetry } from "@/lib/chunkRecovery";
import { HOMEPAGE_INTRODUCTION, CHARITY_MISSION } from "@/data/reviewedPublicCopy";

// Below the fold; its page-aeo dataset (~47 KB) stays out of the entry bundle.
const AeoEnhancement = lazyWithRetry(() => import("@/components/seo/AeoEnhancement"));

/** Answer-first summary, charity mission and the homepage FAQ (single FAQPage JSON-LD). */
export default function HomeAnswerSummary() {
  return (
    <div className="container mx-auto px-5 md:px-10 max-w-3xl py-6">
      <p className="text-base leading-relaxed text-foreground">{HOMEPAGE_INTRODUCTION}</p>
      <p className="mt-4 text-base leading-relaxed text-muted-foreground">{CHARITY_MISSION}</p>
      <Suspense fallback={null}>
        <AeoEnhancement route="/" />
      </Suspense>
    </div>
  );
}
