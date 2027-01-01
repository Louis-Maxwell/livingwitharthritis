/**
 * Builds the care-journey link block for a given page.
 *
 * Maxwell's 31 Dec directive is twenty contextual internal links on every
 * content page. The four clusters hold exactly twenty, but the block never
 * links a page to itself, so a page that is one of the twenty targets would
 * render nineteen. This builder tops the block back up to twenty with the
 * first unused reserve link that resolves and is not the current page.
 *
 * Pure and synchronous so it can be unit tested without a DOM.
 */
import {
  CARE_JOURNEY_CLUSTERS,
  CARE_JOURNEY_RESERVES,
  type CareJourneyCluster,
  type CareJourneyLink,
} from "@/data/careJourneyClusters";
import { isResolvableClusterHref } from "@/lib/clusterHref";

/** The directive's target: twenty contextual internal links on every page. */
export const CARE_JOURNEY_TARGET_LINKS = 20;

/** Title of the group that carries any top-up links. */
export const CARE_JOURNEY_TOP_UP_TITLE = "More practical help";

/** Normalise a pathname so "/blog/x/" and "/blog/x" compare equal. */
export function normalizeCurrentPath(pathname: string): string {
  const withoutHash = (pathname || "/").split("?")[0].split("#")[0];
  return withoutHash.replace(/\/+$/, "") || "/";
}

export interface BuildCareJourneyOptions {
  clusters?: CareJourneyCluster[];
  reserves?: CareJourneyLink[];
  target?: number;
  /** Override the resolver in tests. */
  isResolvable?: (href: string) => boolean;
}

/**
 * Groups of links for the block on `currentPath`: empty groups dropped, the
 * current page excluded, anything unresolvable dropped, and reserves appended
 * until the block reaches the target.
 */
export function buildCareJourneyGroups(
  currentPath: string,
  options: BuildCareJourneyOptions = {},
): CareJourneyCluster[] {
  const clusters = options.clusters ?? CARE_JOURNEY_CLUSTERS;
  const reserves = options.reserves ?? CARE_JOURNEY_RESERVES;
  const target = options.target ?? CARE_JOURNEY_TARGET_LINKS;
  const isResolvable = options.isResolvable ?? isResolvableClusterHref;
  const current = normalizeCurrentPath(currentPath);

  const groups: CareJourneyCluster[] = clusters
    .map((cluster) => ({
      title: cluster.title,
      links: cluster.links.filter((link) => link.to !== current && isResolvable(link.to)),
    }))
    .filter((group) => group.links.length > 0);

  const seen = new Set(groups.flatMap((group) => group.links.map((link) => link.to)));
  const extra: CareJourneyLink[] = [];

  for (const reserve of reserves) {
    if (seen.size + extra.length >= target) break;
    if (reserve.to === current || seen.has(reserve.to)) continue;
    if (extra.some((link) => link.to === reserve.to)) continue;
    if (!isResolvable(reserve.to)) continue;
    extra.push(reserve);
  }

  if (extra.length > 0) {
    groups.push({ title: CARE_JOURNEY_TOP_UP_TITLE, links: extra });
  }

  return groups;
}

/** Total unique links the built block renders. */
export function countCareJourneyLinks(groups: CareJourneyCluster[]): number {
  return new Set(groups.flatMap((group) => group.links.map((link) => link.to))).size;
}
