import type { ReactNode } from "react";
import SupportPageLayout from "@/pages/support/SupportPageLayout";
import PublisherLine from "@/components/seo/PublisherLine";
import ReviewBlock from "@/components/ReviewBlock";
import { EXTERNAL_LINK as ext, type AnswerGuideCopy } from "@/data/answerGuides";
import REVIEW_RECORDS from "@/data/reviewRecords.json";
import HealthInformationDisclaimer from "@/components/seo/HealthInformationDisclaimer";

/**
 * Answer-first guide: quick answer, question headings, plain-text FAQ that
 * matches the FAQPage JSON-LD, a review-status line and a visible source list.
 */
export default function AnswerGuideShell({ page, badge, children }: { page: AnswerGuideCopy; badge: string; children: ReactNode }) {
  const fmt = (iso: string) => new Date(iso).toLocaleDateString("en-GB", { day: "numeric", month: "long", year: "numeric", timeZone: "Europe/London" });
  const lastReviewed = (REVIEW_RECORDS.pages as Record<string, string>)[page.path];
  return (
    <SupportPageLayout
      page={page}
      badge={badge}
      lastReviewed={lastReviewed}
      breadcrumbs={[{ label: "Guides", href: "/guides" }, { label: page.breadcrumb }]}
      responsibility={
        <>
          <PublisherLine />
          {lastReviewed ? (
            <div data-review-status>
              <ReviewBlock path={page.path} className="text-sm text-muted-foreground" />
              <p>
                Sources checked against the {page.sourceLabel ?? "NHS and NICE pages"} listed below.
              </p>
            </div>
          ) : (
            <p data-review-status>
              Sources last checked {fmt(page.updatedAt)} against the {page.sourceLabel ?? "NHS and NICE pages"} listed below.
            </p>
          )}
        </>
      }
    >
      {children}
      <h2>Sources</h2>
      <ul>
        {page.sources.map((s) => (
          <li key={s.url}>
            <a href={s.url} {...ext}>{s.name}</a>
          </li>
        ))}
      </ul>
      <p>
        This guide is general information, not a diagnosis. Speak to your GP, pharmacist or care team about your own symptoms. Call NHS 111 for urgent advice and 999 in an emergency.
      </p>
      <HealthInformationDisclaimer />
    </SupportPageLayout>
  );
}
