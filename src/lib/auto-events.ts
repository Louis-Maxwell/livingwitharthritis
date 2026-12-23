/**
 * Site-wide GA4 key events wired by event delegation, so every real
 * tel:/mailto: link, downloadable file, share link and <video> is covered
 * without each component remembering to call a tracker.
 *
 * Privacy: never sends the phone number, email address or query strings.
 */
import { beginAnalyticsGesture, trackEvent } from "@/lib/analytics";

const FILE_RE = /\.(pdf|docx?|xlsx?|pptx?|csv|zip|epub|txt|mp3)$/i;
const SHARE_RE =
  /^(https?:\/\/)?(www\.)?(wa\.me|api\.whatsapp\.com|facebook\.com\/sharer|linkedin\.com\/sharing|twitter\.com\/intent|x\.com\/intent|bsky\.app\/intent|reddit\.com\/submit|pinterest\.[a-z.]+\/pin\/create)/i;

export type AutoEvent = { name: string; params: Record<string, unknown> };

/** Pure classifier (unit-tested): what a click on this anchor means. */
export function classifyLink(a: Pick<HTMLAnchorElement, "getAttribute" | "textContent">, origin = "https://livingwitharthritis.org.uk"): AutoEvent[] {
  const raw = (a.getAttribute("href") || "").trim();
  if (!raw) return [];
  const label = (a.getAttribute("aria-label") || a.textContent || "").trim().slice(0, 80);
  const lower = raw.toLowerCase();
  // Opening a contact app does not prove a connected call or delivered message.
  // Contact labels can contain the number/address, so omit them from telemetry.
  if (lower.startsWith("tel:")) {
    return [
      { name: "phone_click", params: { method: "phone" } },
    ];
  }
  if (lower.startsWith("mailto:")) {
    // mailto:?subject=… with no recipient is the e-mail share button.
    if (/^mailto:\?/.test(lower)) return [{ name: "social_share", params: { method: "email", link_text: label } }];
    return [
      { name: "email_click", params: { method: "email" } },
    ];
  }
  let parsed: URL | null = null;
  try { parsed = new URL(raw, origin); } catch { parsed = null; }
  const host = parsed ? parsed.hostname.replace(/^www\./, "").toLowerCase() : "";
  if (host === "gofundme.com" || host.endsWith(".gofundme.com")) {
    return [{ name: "donation_click", params: { method: "gofundme", source: "site_link" } }];
  }
  if (SHARE_RE.test(raw)) {
    const target = new URL(raw, origin);
    const host = target.hostname.replace(/^www\./, "");
    const whatsapp = host === "wa.me" || host === "api.whatsapp.com";
    if (whatsapp && ((host === "wa.me" && /\d/.test(target.pathname)) || target.searchParams.has("phone"))) {
      return [{ name: "helpline_engagement", params: { channel: "whatsapp", interaction_type: "intent" } }];
    }
    const platform = whatsapp ? "whatsapp" : /^(twitter|x)\./.test(host) ? "x" : host.split(".")[0] === "bsky" ? "bluesky" : host.split(".")[0];
    const share = { name: "social_media_click", params: { platform, link_location: a.getAttribute("data-analytics-location") || "article_share_bar", target_url: `${target.origin}${target.pathname}`, interaction_type: "share_intent" } };
    return whatsapp ? [share, { name: "whatsapp_click", params: { interaction_type: "share_intent" } }] : [share];
  }
  let url: URL;
  try { url = new URL(raw, origin); } catch { return []; }
  const m = FILE_RE.exec(url.pathname);
  if (m || a.getAttribute("download") != null) {
    const file_name = decodeURIComponent(url.pathname.split("/").pop() || "file");
    return [{
      name: "file_download",
      params: {
        file_name,
        file_extension: (m?.[1] || file_name.split(".").pop() || "unknown").toLowerCase(),
        file_url: `${url.origin}${url.pathname}`,
        link_text: label,
      },
    }];
  }
  return [];
}

/** Interactive tools: first interaction per page view fires GA4 `tool_use`. */
export const TOOL_PATHS: Record<string, string> = {
  "/symptom-checker": "symptom_checker",
  "/self-assessment": "self_assessment",
  "/tools/waiting-time": "waiting_time_calculator",
  "/tools/flare-plan-builder": "flare_plan_builder",
  "/tools/find-specialist": "find_specialist",
  "/pedometer": "pedometer",
  "/resources/symptom-flare-tracker": "symptom_flare_tracker",
};

export function toolNameForPath(pathname: string): string | null {
  const p = pathname.length > 1 ? pathname.replace(/\/+$/, "") : pathname;
  return TOOL_PATHS[p] ?? null;
}

let installed = false;

export function installAutoEvents(doc: Document = document): void {
  if (installed || typeof window === "undefined") return;
  installed = true;
  doc.addEventListener("click", (e) => {
    beginAnalyticsGesture(e);
    const a = (e.target as Element | null)?.closest?.("a[href]") as HTMLAnchorElement | null;
    if (!a) return;
    for (const ev of classifyLink(a, window.location.origin)) trackEvent(ev.name, ev.params);
  }, { capture: true });

  // tool_use: once per tool per page view, on the first real interaction.
  const usedTools = new Set<string>();
  const onToolInteraction = (e: Event) => {
    const tool = toolNameForPath(window.location.pathname);
    if (!tool) return;
    const target = e.target as Element | null;
    if (e.type === "click" && !target?.closest?.("button, [role='button'], input, select, label")) return;
    const key = `${window.location.pathname}|${tool}`;
    if (usedTools.has(key)) return;
    // A non-consenting interaction is neither sent nor replayed. If someone
    // later consents and uses the tool again, count that new interaction.
    if (trackEvent("tool_use", { tool_name: tool, interaction: e.type, page_path: window.location.pathname })) {
      usedTools.add(key);
    }
  };
  for (const type of ["click", "change", "submit"]) doc.addEventListener(type, onToolInteraction, { capture: true });

  // Native Web Share button(s) mark themselves with data-share="native".
  doc.addEventListener("click", (e) => {
    const b = (e.target as Element | null)?.closest?.("[data-share]") as HTMLElement | null;
    if (b && b.tagName !== "A") trackEvent("social_share", { method: b.dataset.share || "native" });
  }, { capture: true });

  const videoName = (v: HTMLVideoElement) =>
    v.getAttribute("aria-label") || v.getAttribute("title") || (v.currentSrc || v.src || "").split("/").pop() || "video";
  const started = new WeakSet<HTMLVideoElement>();
  doc.addEventListener("play", (e) => {
    const v = e.target as HTMLVideoElement;
    if (!(v instanceof HTMLVideoElement) || started.has(v)) return;
    started.add(v);
    trackEvent("video_start", { video_title: videoName(v), video_provider: "self_hosted" });
  }, true);
  doc.addEventListener("ended", (e) => {
    const v = e.target as HTMLVideoElement;
    if (!(v instanceof HTMLVideoElement)) return;
    trackEvent("video_complete", { video_title: videoName(v), video_provider: "self_hosted", video_percent: 100 });
  }, true);
}
