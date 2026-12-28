import { useLocation } from "react-router-dom";
import REVIEW_RECORDS from "@/data/reviewRecords.json";
import REVIEW_BLOCK from "@/data/reviewBlock.json";

const RECORDS = (REVIEW_RECORDS as { pages: Record<string, string> }).pages;
const BLOCK = REVIEW_BLOCK as {
  nextReview: string;
  reviewer: string;
  published: Record<string, string>;
};

function formatReviewBlockDate(iso: string) {
  return new Date(iso + "T00:00:00Z").toLocaleDateString("en-GB", {
    day: "numeric",
    month: "long",
    year: "numeric",
    timeZone: "UTC",
  });
}

/**
 * Visible review block: who reviewed the page, when it was published, and when
 * the next review falls due. It renders only where reviewRecords.json holds a
 * recorded review for the route, so it can never invent a review. The
 * publication line appears only where a per-entry record dates that page: its
 * own blog record, a hub note, or the page's schema. Routes without one are
 * left undated rather than given a family or bulk date.
 */
export default function ReviewBlock({ path, className }: { path?: string; className?: string }) {
  const location = useLocation();
  const route = path ?? (location.pathname.replace(/\/+$/, "") || "/");
  if (!RECORDS[route]) return null;
  const published = BLOCK.published[route];
  return (
    <div className={className ?? "text-sm text-muted-foreground"} data-review-block>
      <p>{`Reviewed by ${BLOCK.reviewer}`}</p>
      {published ? (
        <p>
          {"Published on: "}
          <time dateTime={published}>{formatReviewBlockDate(published)}</time>
        </p>
      ) : null}
      <p>
        {"Next review: "}
        <time dateTime={BLOCK.nextReview}>{formatReviewBlockDate(BLOCK.nextReview)}</time>
      </p>
    </div>
  );
}
