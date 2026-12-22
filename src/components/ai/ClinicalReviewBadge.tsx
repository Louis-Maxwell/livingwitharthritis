import { ShieldCheck } from "lucide-react";
import { cn } from "@/lib/utils";

interface ClinicalReviewBadgeProps {
  reviewer?: string;
  lastReviewed?: string;
  className?: string;
}

/**
 * Compact "reviewed by" trust mark. Renders only with an explicit recorded
 * reviewer and review date — never a default review claim.
 */
export default function ClinicalReviewBadge({
  reviewer,
  lastReviewed,
  className,
}: ClinicalReviewBadgeProps) {
  if (!reviewer || !lastReviewed) return null;
  return (
    <div
      className={cn(
        "inline-flex items-center gap-1.5 rounded-full border border-primary/20 bg-background px-2.5 py-1 text-[11px] font-medium text-primary dark:text-primary",
        className,
      )}
    >
      <ShieldCheck className="h-3 w-3" aria-hidden="true" />
      <span>
        Reviewed by {reviewer} · {lastReviewed}
      </span>
    </div>
  );
}
