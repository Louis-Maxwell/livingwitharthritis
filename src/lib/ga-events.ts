/**
 * GA4 event helpers for conversion tracking.
 * Safe no-ops when gtag isn't available (pre-consent, tests).
 *
 * Fires distinct, easy-to-mark-as-key-event GA4 events:
 *   - donation_click (canonical; legacy donate_click is aliased to it in
 *     analytics.ts so one click is never double-counted)
 *   - volunteer_enquiry_draft_open (engagement only; not a submitted enquiry)
 *   - fundraiser_interest (outbound intent; not funds raised)
 *   - file_download (links, static PDFs and in-browser generated PDFs)
 *   - tool_use (first interaction with an interactive tool; see auto-events)
 *   - scroll_80        (fired once per page once a visitor passes 80% depth)
 */
// Lazy: analytics (+ web-vitals) must not sit in the entry bundle for a
// click handler. Events fired before that module lands are queued and flushed
// in the order they happened, so nothing is dropped or reordered, and a failed
// load clears the queue instead of retrying forever.
type AnalyticsModule = typeof import("@/lib/analytics");
let analytics: AnalyticsModule | null = null;
let loading = false;
const pending: Array<{ name: string; params?: Record<string, unknown> }> = [];

function flushPending() {
  const mod = analytics;
  if (!mod) return;
  while (pending.length) {
    const next = pending.shift();
    if (!next) break;
    try {
      mod.trackEvent(next.name, next.params);
    } catch {
      /* analytics must never break a click */
    }
  }
}

function trackEvent(name: string, params?: Record<string, unknown>) {
  pending.push({ name, params });
  if (analytics) {
    flushPending();
    return;
  }
  if (loading) return;
  loading = true;
  void import("@/lib/analytics")
    .then((mod) => {
      analytics = mod;
      loading = false;
      flushPending();
    })
    .catch(() => {
      pending.length = 0;
      loading = false;
    });
}

/* ---------- Conversion events (call these from UI) ---------- */

/** Fired when a user clicks any "Donate" CTA (before the checkout redirect). */
export function trackDonationClick(
  sourceOrOpts:
    | string
    | { source?: string; amount?: number; currency?: string; method?: string; frequency?: "one-time" | "monthly" } = {},
) {
  const opts = typeof sourceOrOpts === "string" ? { source: sourceOrOpts } : sourceOrOpts;
  trackEvent("donation_click", {
    source: opts.source ?? "donate_page",
    amount: opts.amount ?? 0,
    currency: opts.currency ?? "GBP",
    method: opts.method ?? "external_fundraising_platform",
    frequency: opts.frequency ?? "unspecified",
  });
}

/** Fired after the /contact form successfully submits. */
export function trackContactFormSubmit(topic?: string) {
  trackEvent("contact_form_submit", {
    topic: topic ?? "general",
    value: 1,
    currency: "GBP",
  });
}

/** Fired when a user clicks a downloadable asset (PDF, guide, etc.). */
export function trackFileDownload(opts: {
  file_name: string;
  file_extension?: string;
  file_url?: string;
  source?: string;
}) {
  const ext =
    opts.file_extension ||
    (opts.file_name.includes(".") ? opts.file_name.split(".").pop() : undefined) ||
    "unknown";
  trackEvent("file_download", {
    file_name: opts.file_name,
    file_extension: ext,
    file_url: opts.file_url,
    source: opts.source ?? "site",
  });
}

/* ---------- Existing helpers (kept for other call-sites) ---------- */

export function trackSearch(_query: string, results: number) {
  trackEvent("search", { results_found: results });
}

export function trackMobileBottomCTA(
  ctaType: "donate" | "start_reading" | "pain_relief" | "newly_diagnosed" | "benefits",
) {
  trackEvent("mobile_cta_click", { cta_type: ctaType });
}

export function trackTestimonialSubmit(condition?: string) {
  trackEvent("testimonial_submit", { condition: condition || "unspecified" });
}

export function trackStartHereCard(label: string, href: string, isDonation = false) {
  trackEvent("start_here_click", {
    card_label: label,
    destination_path: href,
    is_donation: isDonation,
  });
}

export function trackJointPicker(joint: string, path: string) {
  trackEvent("joint_picker_click", { joint_label: joint, destination_path: path });
}

export function trackPillarClick(pillar: string, path: string) {
  trackEvent("pillar_click", { pillar_label: pillar, destination_path: path });
}

export function trackChatStart(source: string = "chat_page") {
  trackEvent("chat_start", { source });
}

/** Fired when a visitor chooses to explore fundraising; not a completed fundraiser. */
export function trackFundraiserInterest(source = "ways_to_help") {
  trackEvent("fundraiser_interest", { source, event_category: "engagement" });
}

/** Fired when a visitor chooses to explore volunteering; not a submitted enquiry. */
export function trackVolunteerInterest(source = "ways_to_help") {
  trackEvent("volunteer_interest", { source, event_category: "engagement" });
}
