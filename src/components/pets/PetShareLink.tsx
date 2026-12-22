import { useEffect, useRef, useState } from "react";
import { Check, Link2, Share2 } from "lucide-react";
import { canonicalPath, SITE_ORIGIN } from "@/lib/technicalSeo.mjs";

const action = "inline-flex w-fit min-h-11 scroll-mt-44 scroll-mb-28 lg:scroll-mt-56 items-center justify-center gap-2 rounded-lg border border-border bg-background px-3 py-2 text-sm font-semibold text-foreground hover:bg-muted focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring";

export default function PetShareLink({ path, title, card = false }: { path: string; title: string; card?: boolean }) {
  const url = `${SITE_ORIGIN}${canonicalPath(path)}`;
  const [status, setStatus] = useState<"copied" | "manual" | null>(null);
  const input = useRef<HTMLInputElement>(null);
  const label = path === "/pets" ? "Copy page link" : "Copy guide link";
  const canShare = !card && typeof navigator !== "undefined" && typeof navigator.share === "function";

  useEffect(() => {
    if (status === "manual") {
      input.current?.focus();
      input.current?.select();
    }
  }, [status]);

  async function copy() {
    try {
      await navigator.clipboard.writeText(url);
      setStatus("copied");
    } catch {
      if (status === "manual") {
        input.current?.focus();
        input.current?.select();
      } else {
        setStatus("manual");
      }
    }
  }

  async function share() {
    try {
      await navigator.share({ title, url });
    } catch (error) {
      if (!(error instanceof Error) || error.name !== "AbortError") setStatus("manual");
    }
  }

  return (
    <div className="min-w-0 print:hidden">
      <div className="flex flex-wrap gap-2">
        <button type="button" className={action} onClick={copy} data-pet-copy-link aria-label={`${label}: ${title}`}>
          {status === "copied" ? <Check size={17} aria-hidden="true" /> : <Link2 size={17} aria-hidden="true" />}
          <span>{status === "copied" ? "Link copied" : label}</span>
        </button>
        {canShare && (
          <button type="button" className={action} onClick={share} aria-label={`Share: ${title}`}>
            <Share2 size={17} aria-hidden="true" /> Share
          </button>
        )}
      </div>
      <span className="sr-only" role="status">{status === "copied" ? "Link copied" : status === "manual" ? "Copy the selected URL" : ""}</span>
      {status === "manual" && (
        <input ref={input} readOnly value={url} onFocus={event => event.currentTarget.select()} aria-label={`Link to ${title}`} className="mt-2 min-h-11 w-full rounded-lg border border-border bg-background px-3 text-sm text-foreground" />
      )}
    </div>
  );
}
