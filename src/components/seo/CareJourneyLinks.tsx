import { useLocation } from "react-router-dom";
import ContextualLinks, { type ContextualLinkGroup } from "@/components/ContextualLinks";
import { CARE_JOURNEY_CLUSTERS } from "@/data/careJourneyClusters";
import { isResolvableClusterHref } from "@/lib/clusterHref";

interface CareJourneyLinksProps {
  heading?: string;
  id?: string;
}

/**
 * The four-cluster care-journey link block: understanding the condition, NHS
 * treatments, exercise and diet, and UK benefits and tools. Twenty contextual
 * links on every guide and article, with the current page filtered out and any
 * target that is not a live route or published guide dropped.
 */
export default function CareJourneyLinks({
  heading = "Where to go next",
  id = "care-journey-links",
}: CareJourneyLinksProps) {
  const { pathname } = useLocation();
  const current = pathname.split("?")[0].split("#")[0].replace(/\/+$/, "") || "/";

  const groups: ContextualLinkGroup[] = CARE_JOURNEY_CLUSTERS.map((cluster) => ({
    title: cluster.title,
    links: cluster.links
      .filter((link) => link.to !== current && isResolvableClusterHref(link.to))
      .map((link) => ({ label: link.label, to: link.to })),
  })).filter((group) => group.links.length > 0);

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
