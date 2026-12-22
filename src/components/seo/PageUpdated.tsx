/** Visible updated date from data the page already stores. Not a clinical review. */
export default function PageUpdated({ iso, className }: { iso: string; className?: string }) {
  const day = iso.slice(0, 10);
  const label = new Date(`${day}T00:00:00`).toLocaleDateString("en-GB", {
    day: "numeric",
    month: "long",
    year: "numeric",
  });
  return (
    <p className={className ?? "text-sm text-muted-foreground mb-4"}>
      Updated <time dateTime={day}>{label}</time>
    </p>
  );
}
