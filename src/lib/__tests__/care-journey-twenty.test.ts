import { describe, expect, it } from "vitest";
import { CARE_JOURNEY_CLUSTERS, CARE_JOURNEY_RESERVES } from "@/data/careJourneyClusters";
import { isResolvableClusterHref } from "@/lib/clusterHref";
import {
  CARE_JOURNEY_TARGET_LINKS,
  CARE_JOURNEY_TOP_UP_TITLE,
  buildCareJourneyGroups,
  countCareJourneyLinks,
  normalizeCurrentPath,
} from "@/lib/careJourney";

const targets = CARE_JOURNEY_CLUSTERS.flatMap((cluster) => cluster.links.map((link) => link.to));

describe("care journey block always renders twenty links", () => {
  it("has exactly twenty cluster targets", () => {
    expect(targets).toHaveLength(CARE_JOURNEY_TARGET_LINKS);
    expect(new Set(targets).size).toBe(targets.length);
  });

  it("renders twenty on a page that is not one of the targets", () => {
    const groups = buildCareJourneyGroups("/blog/arthritis-physiotherapy-nhs-waiting-list");
    expect(countCareJourneyLinks(groups)).toBe(20);
    expect(groups.map((g) => g.title)).toEqual(CARE_JOURNEY_CLUSTERS.map((c) => c.title));
    expect(groups.some((g) => g.title === CARE_JOURNEY_TOP_UP_TITLE)).toBe(false);
  });

  it("renders twenty on every one of the twenty target pages, and never links to itself", () => {
    for (const target of targets) {
      const groups = buildCareJourneyGroups(target);
      const hrefs = groups.flatMap((group) => group.links.map((link) => link.to));
      expect(hrefs, target).not.toContain(target);
      expect(new Set(hrefs).size, target).toBe(20);
      expect(hrefs, target).toHaveLength(20);
      expect(groups.some((g) => g.title === CARE_JOURNEY_TOP_UP_TITLE), target).toBe(true);
    }
  });

  it("treats a trailing slash and query string as the same page", () => {
    expect(normalizeCurrentPath("/chat/")).toBe("/chat");
    expect(normalizeCurrentPath("/blog/pip-for-arthritis-uk?x=1#top")).toBe("/blog/pip-for-arthritis-uk");
    expect(countCareJourneyLinks(buildCareJourneyGroups("/chat/"))).toBe(20);
  });

  it("still reaches twenty when a cluster target stops resolving", () => {
    const withBrokenTarget = CARE_JOURNEY_CLUSTERS.map((cluster, index) =>
      index === 0
        ? {
            title: cluster.title,
            links: [{ label: "Gone", to: "/blog/this-post-does-not-exist" }, ...cluster.links.slice(1)],
          }
        : cluster,
    );
    const groups = buildCareJourneyGroups("/blog/arthritis-physiotherapy-nhs-waiting-list", {
      clusters: withBrokenTarget,
    });
    const hrefs = groups.flatMap((group) => group.links.map((link) => link.to));
    expect(hrefs).toHaveLength(20);
    expect(hrefs).not.toContain("/blog/this-post-does-not-exist");
    expect(new Set(hrefs).size).toBe(20);
  });

  it("has reserves that resolve, are not cluster targets, and are not duplicated", () => {
    expect(CARE_JOURNEY_RESERVES.length).toBeGreaterThanOrEqual(3);
    for (const reserve of CARE_JOURNEY_RESERVES) {
      expect(isResolvableClusterHref(reserve.to), reserve.to).toBe(true);
      expect(targets, reserve.to).not.toContain(reserve.to);
    }
    const reserveTargets = CARE_JOURNEY_RESERVES.map((r) => r.to);
    expect(new Set(reserveTargets).size).toBe(reserveTargets.length);
  });
});
