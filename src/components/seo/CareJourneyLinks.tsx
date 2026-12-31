import { useLocation } from "react-router-dom";
import ContextualLinks from "@/components/ContextualLinks";
import { buildCareJourneyGroups } from "@/lib/careJourney";

interface CareJourneyLinksProps {
  heading?: string;
  id?: string;
}

/**
 * The four-cluster care-journey link block: understanding the condition, NHS
 * treatments, exercise and diet, and UK benefits and tools. Twenty contextual
 * links on every guide and article, with the current page filtered out and any
 * target that is not a live route or published guide dropped.
 *
 * When the page itself is one of the twenty targets the block tops back up to
 * twenty with the first unused reserve link, so every page still carries the
 * full twenty Maxwell asked for.
 */
export default function CareJourneyLinks({
  heading = "Where to go next",
  id = "care-journey-links",
}: CareJourneyLinksProps) {
  const { pathname } = useLocation();

  const groups = buildCareJourneyGroups(pathname);

  if (groups.length === 0) return null;

  return (
    <ContextualLinks
      id={id}
      heading={heading}
      intro="Follow the whole journey: understand the condition, the treatments the NHS offers, what you can do yourself, and the practical help available in the UK."
      groups={groups}
    />
  );
}
