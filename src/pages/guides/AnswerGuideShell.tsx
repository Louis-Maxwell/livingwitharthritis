import type { ReactNode } from "react";
import SupportPageLayout from "@/pages/support/SupportPageLayout";
import PublisherLine from "@/components/seo/PublisherLine";
import { EXTERNAL_LINK as ext, type AnswerGuideCopy } from "@/data/answerGuides";

/**
 * Answer-first guide: quick answer, question headings, plain-text FAQ that
 * matches the FAQPage JSON-LD, a review-status line and a visible source list.
 */
export default function AnswerGuideShell({ page, badge, children }: { page: AnswerGuideCopy; badge: string; children: ReactNode }) {
  const checked = new Date(page.updatedAt).toLocaleDateString("en-GB", { day: "numeric", month: "long", year: "numeric" });
  return (
    <SupportPageLayout
      page={page}
      badge={badge}
      breadcrumbs={[{ label: "Guides", href: "/guides" }, { label: page.breadcrumb }]}
      responsibility={
        <>
          <PublisherLine />
          <p data-review-status>
            Sources last checked {checked} against the NHS and NICE pages listed below. Clinical review by Louis Maxwell (HCPC PH128483) is pending for this new guide.
          </p>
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
    </SupportPageLayout>
  );
}
