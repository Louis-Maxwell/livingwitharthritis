export type KeyFact = { fact: string; detail: string };
export type KeyFactSource = { href: string; label: string };

/** 4–6 row key-facts table with at least one official source link. */
export default function KeyFactsTable({
  caption,
  rows,
  sources,
}: {
  caption: string;
  rows: KeyFact[];
  sources: KeyFactSource[];
}) {
  return (
    <div className="my-6 overflow-x-auto" tabIndex={0} role="region" aria-label="Key facts table">
      <table className="w-full text-sm border-collapse">
        <caption className="text-left font-semibold text-foreground mb-2">{caption}</caption>
        <thead>
          <tr className="border-b border-border">
            <th scope="col" className="text-left p-2 align-top w-[34%]">Fact</th>
            <th scope="col" className="text-left p-2 align-top">What it means</th>
          </tr>
        </thead>
        <tbody>
          {rows.map((row) => (
            <tr key={row.fact} className="border-b border-border/60">
              <th scope="row" className="text-left p-2 align-top font-semibold">{row.fact}</th>
              <td className="p-2 align-top">{row.detail}</td>
            </tr>
          ))}
        </tbody>
      </table>
      <p className="text-sm text-muted-foreground mt-2 mb-0">
        Source:{" "}
        {sources.map((source, index) => (
          <span key={source.href}>
            {index > 0 && " · "}
            <a href={source.href} className="underline underline-offset-2" rel="noopener noreferrer">
              {source.label}
            </a>
          </span>
        ))}
      </p>
    </div>
  );
}

export function QuestionHeadings({ items }: { items: { q: string; a: string }[] }) {
  return (
    <section aria-label="Key questions" className="my-8 space-y-6">
      {items.map((item) => (
        <div key={item.q}>
          <h2 className="font-display text-2xl font-bold text-foreground mb-2">{item.q}</h2>
          <p className="leading-relaxed m-0">{item.a}</p>
        </div>
      ))}
    </section>
  );
}
