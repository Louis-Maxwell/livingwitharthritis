import { sanitizeHtml } from "@/utils/sanitizeHtml";

/** Lazily loaded by ErrorBoundary so DOMPurify stays out of the entry bundle. */
export default function StaticFallbackHtml({ html }: { html: string }) {
  return <div dangerouslySetInnerHTML={{ __html: sanitizeHtml(html) }} />;
}
