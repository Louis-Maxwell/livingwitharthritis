import { Suspense, type ComponentProps } from "react";
import { lazyWithRetry } from "@/lib/chunkRecovery";

// The cluster links resolve visible labels from the full blog title index
// (~140 KB). They sit low on the page, so load them after the page's own
// content instead of blocking first paint on every guide that uses them.
const TopicClusterNavContent = lazyWithRetry(() => import("./TopicClusterNavContent"));

type Props = ComponentProps<typeof TopicClusterNavContent>;

/** Pillar + sibling + tool links from topicClusters.ts (see TopicClusterNavContent). */
export default function TopicClusterNav(props: Props) {
  return (
    <Suspense fallback={null}>
      <TopicClusterNavContent {...props} />
    </Suspense>
  );
}
