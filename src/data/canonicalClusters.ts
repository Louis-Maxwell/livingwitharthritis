/**
 * One primary URL per overlapping topic. Secondaries show a visible
 * "Start here" link to the primary. The primary links back to them.
 *
 * Supplements primary is /supplements. The long evidence article
 * /blog/best-supplements-arthritis-uk is a secondary. The repo has no
 * Search Console export showing that article outranking the hub, and the
 * hub already introduces the three near-duplicate "best supplement" posts.
 */
export type ClusterLink = { href: string; label: string };

export type CanonicalCluster = {
  id: string;
  primary: ClusterLink;
  secondaries: ClusterLink[];
};

export const CANONICAL_CLUSTERS: CanonicalCluster[] = [
  {
    id: "supplements",
    primary: { href: "/supplements", label: "Arthritis supplements: what the evidence says" },
    secondaries: [
      { href: "/blog/best-supplements-arthritis-uk", label: "Best supplements for arthritis in the UK" },
      { href: "/blog/best-supplements-joint-pain", label: "Supplements for joint pain" },
      { href: "/blog/best-supplement-for-knee-joint", label: "Supplements for the knee joint" },
    ],
  },
  {
    id: "pip",
    primary: { href: "/guides/benefits-pip", label: "PIP and benefits for arthritis" },
    secondaries: [
      { href: "/blog/pip-for-arthritis-uk", label: "Can you get PIP for arthritis?" },
      { href: "/blog/pip-for-arthritis-how-to-build-a-strong-application", label: "How to build a strong PIP application" },
      { href: "/guides/pip-assessment-arthritis", label: "How the PIP assessment works" },
      { href: "/blog/pip-osteoarthritis-both-knees", label: "PIP when osteoarthritis affects both knees" },
    ],
  },
  {
    id: "diet",
    primary: { href: "/guides/diet", label: "Diet and arthritis" },
    secondaries: [
      { href: "/blog/anti-inflammatory-diet", label: "Anti-inflammatory diet" },
      { href: "/blog/anti-inflammatory-diet-rheumatoid-arthritis", label: "Anti-inflammatory diet and rheumatoid arthritis" },
      { href: "/blog/anti-inflammatory-shopping-list-for-arthritis-uk", label: "Anti-inflammatory shopping list" },
    ],
  },
];

export function clusterForPath(path: string): CanonicalCluster | undefined {
  const clean = path.split("?")[0].split("#")[0].replace(/\/+$/, "") || "/";
  return CANONICAL_CLUSTERS.find(
    (cluster) => cluster.primary.href === clean || cluster.secondaries.some((item) => item.href === clean),
  );
}
