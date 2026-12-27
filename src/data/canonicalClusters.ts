/**
 * One primary URL per overlapping topic. Secondaries show a visible
 * "Start here" link to the primary. The primary links back to them.
 *
 * Supplements primary is /supplements. The long evidence article
 * /blog/best-supplements-arthritis-uk is a secondary. The repo has no
 * Search Console export showing that article outranking the hub, and the
 * hub already introduces the three near-duplicate "best supplement" posts.
 *
 * Cannibalisation audit 27 Dec 2026 (main 6996970c) added the
 * mediterranean, rheumatology and attendance-allowance clusters below.
 * Link signalling only: no redirects, no content removal. Primaries were
 * chosen on internal-link weight, exact-intent title/meta, clinical-review
 * status and the Search Console figures recorded in the repo workspace
 * (see each cluster). Revisit a primary only with query-by-page Search
 * Console data, not on slug shape alone. The pip cluster is unchanged
 * while the PIP pages are in their 14-day CTR measurement window.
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
  {
    // Head term "mediterranean diet for arthritis": the /diet pillar has
    // the exact-intent slug/title ("Evidence & UK Plan", incl. shopping
    // list and 7-day plan) and 29 internal references in src, vs 3 for
    // the evidence blog. The blog keeps the 26 Dec 301 from the old GSC
    // slug /blog/mediterranean-diet-arthritis (7,370 impressions, pos 7.7)
    // and its CTR title; do not move that redirect without post-change
    // query-by-page data. Blog secondaries cover one intent each:
    // does-it-help-pain, 14-day plan, shopping list, comparison.
    id: "mediterranean-diet",
    primary: { href: "/diet/mediterranean-diet-for-arthritis", label: "Mediterranean diet for arthritis: evidence and UK plan" },
    secondaries: [
      { href: "/blog/mediterranean-diet-for-arthritis-does-it-help-joint-pain", label: "Mediterranean diet and arthritis: does it help pain?" },
      { href: "/blog/mediterranean-diet-arthritis-14-day-plan", label: "Mediterranean diet for arthritis: 14-day meal plan" },
      { href: "/blog/mediterranean-diet-shopping-list-arthritis", label: "Mediterranean diet shopping list for arthritis" },
      { href: "/guides/mediterranean-diet-vs-anti-inflammatory-diet", label: "Mediterranean diet vs anti-inflammatory diet" },
    ],
  },
  {
    // "What to expect from first rheumatology appointment NHS" (GSC long
    // query pos 5.2, 4.0% CTR; blog mobile pos 5.6, 1.42% CTR): the blog
    // is the ranking page with the exact title/Quick Answer shipped
    // 24-25 Dec, so it is primary. The guide covers preparation, the
    // frailty post appointments in later life. Waiting-times, private
    // and NHS-vs-private pages are distinct intents, not secondaries.
    id: "rheumatology-appointment",
    primary: { href: "/blog/rheumatology-appointment-what-to-expect-uk", label: "First rheumatology appointment: what to expect and ask" },
    secondaries: [
      { href: "/guides/first-rheumatology-appointment", label: "Your first rheumatology appointment: how to prepare" },
      { href: "/blog/rheumatology-clinic-frail-older-adult-uk", label: "Rheumatology appointments in later life" },
    ],
  },
  {
    // Arthritis-specific, clinically reviewed page is primary (16 internal
    // references in src vs 2 for the generic page). The generic
    // what-is page keeps the exact-match title/meta for rates and
    // eligibility; the comparison guide owns PIP-vs-Attendance intent.
    // Neither blog yet carries the exact-question FAQ for the top
    // long-query clicker ("can i claim disability allowance for
    // osteoarthritis uk", 13 clicks, 3.6% CTR) - content step, held for
    // editorial review, not part of this link-only change.
    id: "attendance-allowance",
    primary: { href: "/blog/attendance-allowance-arthritis-frailty-uk", label: "Attendance Allowance for arthritis: care needs after State Pension age" },
    secondaries: [
      { href: "/blog/what-is-attendance-allowance", label: "What is Attendance Allowance? UK rates and who can claim" },
      { href: "/guides/pip-vs-attendance-allowance", label: "PIP vs Attendance Allowance" },
    ],
  },
];

export function clusterForPath(path: string): CanonicalCluster | undefined {
  const clean = path.split("?")[0].split("#")[0].replace(/\/+$/, "") || "/";
  return CANONICAL_CLUSTERS.find(
    (cluster) => cluster.primary.href === clean || cluster.secondaries.some((item) => item.href === clean),
  );
}
