import { Link } from "react-router-dom";
import { clusterForPath } from "@/data/canonicalClusters";

/** Visible cluster ownership: "Start here" on secondaries, onward links on the primary. */
export default function ClusterCanonicalNotice({ path }: { path: string }) {
  const cluster = clusterForPath(path);
  if (!cluster) return null;
  const clean = path.split("?")[0].split("#")[0].replace(/\/+$/, "") || "/";
  const isPrimary = cluster.primary.href === clean;

  if (!isPrimary) {
    return (
      <p className="my-6 rounded-xl border border-primary/30 bg-primary/5 px-4 py-3 text-sm leading-relaxed">
        <strong>Start here:</strong>{" "}
        <Link to={cluster.primary.href} className="text-primary underline underline-offset-2">
          {cluster.primary.label}
        </Link>{" "}
        is the main page for this topic. This page covers one part of it.
      </p>
    );
  }

  return (
    <nav aria-label="Pages in this topic" className="my-6 rounded-xl border border-border/40 bg-card px-4 py-3 text-sm">
      <p className="font-semibold text-foreground m-0 mb-2">In this topic</p>
      <ul className="m-0 pl-5 list-disc space-y-1">
        {cluster.secondaries.map((item) => (
          <li key={item.href}>
            <Link to={item.href} className="text-primary underline underline-offset-2">
              {item.label}
            </Link>
          </li>
        ))}
      </ul>
    </nav>
  );
}
