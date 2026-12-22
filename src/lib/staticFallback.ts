/**
 * Keep the build-time article text for the route the visitor landed on.
 *
 * Every prerendered page ships its text inside a visually hidden #seo-fallback
 * block in #root. createRoot() removes it as soon as React commits. If a lazy
 * chunk then fails to load (slow network, blocked request, a crawler that skips
 * some scripts), the error card used to replace the whole page. This lets the
 * error boundary show that same article text instead. It is the same for every
 * visitor and only ever used on the exact path it was captured for.
 */
let captured: { path: string; html: string } | null = null;

/** Call once, before React renders. */
export function captureStaticFallback(): void {
  if (typeof document === "undefined" || typeof window === "undefined") return;
  const el = document.getElementById("seo-fallback");
  const html = el?.querySelector("main")?.innerHTML?.trim() ?? "";
  captured = html.length > 200 ? { path: window.location.pathname, html } : null;
}

/** Article HTML captured at load, only when still on the same path. */
export function getStaticFallbackHtml(pathname: string): string | null {
  if (!captured || captured.path !== pathname) return null;
  return captured.html;
}
