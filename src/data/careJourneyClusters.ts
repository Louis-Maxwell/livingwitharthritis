/**
 * The four-cluster "care journey" link architecture from Maxwell's 31 Dec directive.
 * Every target is a live in-app route or a published blog slug; the redirect-stub
 * test guards the blog ones, and CareJourneyLinks filters anything unresolvable.
 */
export interface CareJourneyLink {
  /** Descriptive, patient-facing anchor text. Never "click here" or "read more". */
  label: string;
  /** Internal path, no trailing slash. */
  to: string;
}

export interface CareJourneyCluster {
  title: string;
  links: CareJourneyLink[];
}

export const CARE_JOURNEY_CLUSTERS: CareJourneyCluster[] = [
  {
    title: "Understanding your condition",
    links: [
      { label: "Osteoarthritis overview and management", to: "/conditions/osteoarthritis" },
      { label: "Rheumatoid arthritis and NHS care pathways", to: "/conditions/rheumatoid-arthritis" },
      { label: "Early warning signs of arthritis", to: "/blog/early-signs-of-arthritis-when-joint-pain-should-not-be-ignored" },
      { label: "Osteoarthritis or rheumatoid arthritis: the differences", to: "/blog/oa-vs-ra-comparison" },
      { label: "Joint pain map and referred pain", to: "/blog/arthritis-pain-map-by-joint" },
    ],
  },
  {
    title: "NHS treatments and medicines",
    links: [
      { label: "NICE guidelines for osteoarthritis treatment", to: "/blog/best-treatment-for-osteoarthritis-uk-guide" },
      { label: "NSAIDs and stomach protection", to: "/blog/nsaid-stomach-protection-when-you-need-a-ppi" },
      { label: "DMARDs and how methotrexate slows rheumatoid arthritis", to: "/blog/dmards-explained-how-methotrexate-slows-rheumatoid-arthritis" },
      { label: "What to expect at a rheumatology appointment", to: "/blog/rheumatology-appointment-what-to-expect-uk" },
      { label: "Topical NSAID gels and creams", to: "/blog/topical-nsaids-often-overlooked-often-effective" },
    ],
  },
  {
    title: "Exercise, diet and pacing",
    links: [
      { label: "Knee strengthening exercises for osteoarthritis", to: "/guides/knee-exercises-for-osteoarthritis" },
      { label: "Seated tai chi for stiff joints", to: "/exercises/seated-tai-chi-for-arthritis" },
      { label: "Mediterranean-style anti-inflammatory diet", to: "/guides/diet" },
      { label: "Energy management and daily pacing", to: "/blog/energy-management-and-pacing-arthritis" },
      { label: "Easing morning joint stiffness", to: "/blog/morning-stiffness-with-arthritis" },
    ],
  },
  {
    title: "Benefits, daily living and tools",
    links: [
      { label: "PIP points, eligibility and evidence", to: "/blog/pip-for-arthritis-uk" },
      { label: "Step-by-step PIP daily living guide", to: "/guides/benefits-pip" },
      { label: "Attendance Allowance after pension age", to: "/blog/attendance-allowance-arthritis-frailty-uk" },
      { label: "Interactive flare action plan builder", to: "/tools/flare-plan-builder" },
      { label: "Free online help and support chat", to: "/chat" },
    ],
  },
];

/**
 * Spare contextual links, used only to keep the block at twenty when the page
 * itself is one of the twenty targets (the block never links to itself).
 * Ordered by editorial priority; the builder takes the first unused one that
 * resolves and is not the current page.
 */
export const CARE_JOURNEY_RESERVES: CareJourneyLink[] = [
  { label: "Arthritis symptom checker", to: "/symptom-checker" },
  { label: "Your arthritis health toolkit", to: "/health-tools" },
  { label: "Arthritis support near you", to: "/arthritis-support" },
  { label: "Guides, tools and downloads in one place", to: "/resource-centre" },
  { label: "Common arthritis questions answered", to: "/faq" },
  { label: "Arthritis terms explained", to: "/glossary" },
];
