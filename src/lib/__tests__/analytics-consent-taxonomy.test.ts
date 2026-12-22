// @vitest-environment jsdom
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { analyticsUrl } from "../analytics-url";
import { beginAnalyticsGesture, hasAnalyticsConsent, setUserProperties, trackAppError, trackButtonClick, trackEvent, trackSocialOutbound } from "../analytics";

beforeEach(() => {
  localStorage.clear();
  window.history.replaceState({}, "", "/guides/example?private=hidden#hidden");
  document.title = "Example guide";
  window.gtag = vi.fn();
  window.dataLayer = [];
});
afterEach(() => { vi.restoreAllMocks(); localStorage.clear(); delete window.gtag; delete window.dataLayer; });
const allow = () => localStorage.setItem("lwa_cv3", JSON.stringify({ a: true }));
const sent = () => vi.mocked(window.gtag!).mock.calls;

describe("central analytics consent and privacy boundary", () => {
  it.each([null, "rejected", "essential", "false"])("does not dispatch or queue without affirmative consent (%s)", legacy => {
    if (legacy !== null) localStorage.setItem("cookie-consent", legacy);
    expect(trackEvent("resource_download", { file_name: "example.pdf" })).toBe(false);
    expect(sent()).toEqual([]);
    expect(window.dataLayer).toEqual([]);
  });
  it("accepts the existing legacy opt-in only without a structured choice", () => {
    localStorage.setItem("cookie-consent", "accepted");
    expect(hasAnalyticsConsent()).toBe(true);
    expect(trackEvent("example_click")).toBe(true);
  });
  it.each(["{}", "{\"a\":false}", "{\"a\":\"true\"}", "broken", "null"])("a structured non-opt-in overrides a stale legacy opt-in: %s", choice => {
    localStorage.setItem("cookie-consent", "accepted");
    localStorage.setItem("lwa_cv3", choice);
    expect(hasAnalyticsConsent()).toBe(false);
    expect(trackEvent("example_click")).toBe(false);
  });
  it("fails closed when storage cannot be read", () => {
    vi.spyOn(Storage.prototype, "getItem").mockImplementation(() => { throw new Error("Unavailable"); });
    expect(hasAnalyticsConsent()).toBe(false);
    expect(() => trackEvent("example_click")).not.toThrow();
    expect(sent()).toEqual([]);
  });
  it("does not queue or throw when the sender is unavailable or blocked", () => {
    allow(); delete window.gtag;
    expect(trackEvent("example_click")).toBe(false);
    expect(window.dataLayer).toEqual([]);
    window.gtag = vi.fn(() => { throw new Error("Blocked"); });
    expect(trackEvent("example_click")).toBe(false);
  });
  it("stops immediately on consent withdrawal", () => {
    allow(); expect(trackEvent("first_click")).toBe(true);
    localStorage.setItem("lwa_cv3", JSON.stringify({ a: false }));
    expect(trackEvent("second_click")).toBe(false);
    expect(sent()).toHaveLength(1);
  });
  it("cleans public URLs and rejects caller page-context overrides and personal input keys", () => {
    allow();
    trackEvent("example_click", {
      target_url: "https://example.org/guide?email=hidden#hidden", email: "private@example.test", query: "private health text",
      page_location: "https://example.org/?hidden=1", page_title: "override", nested: { phone: "07700900123", safe: "public label" },
    });
    expect(sent()[0]).toEqual(["event", "example_click", {
      target_url: "https://example.org/guide", nested: { safe: "public label" },
      page_location: `${window.location.origin}/guides/example`, page_title: "Example guide",
    }]);
    expect(JSON.stringify(sent())).not.toMatch(/hidden|private|override|07700900123/);
  });
  it.each([
    ["link_location", "footer_connect"],
    ["button_location", "hero"],
    ["location", "downloadable_resources"],
    ["prompt_location", "article_end"],
  ])("keeps the categorical %s label as text", (key, value) => {
    allow(); trackEvent("example_click", { [key]: value });
    expect(sent()[0][2]).toHaveProperty(key, value);
  });
  it("preserves location categories through the public social and button helpers", () => {
    allow();
    trackSocialOutbound("facebook", "footer_connect", "https://www.facebook.com/example?private=hidden#hidden");
    trackButtonClick("Get support", "hero");
    expect(sent()[0]).toEqual(["event", "social_media_click", expect.objectContaining({
      platform: "facebook", link_location: "footer_connect", target_url: "https://www.facebook.com/example",
    })]);
    expect(sent()[1]).toEqual(["event", "button_click", expect.objectContaining({ button_location: "hero" })]);
  });
  it.each([
    ["target_url", "https://example.org/guide?email=hidden#hidden", "https://example.org/guide"],
    ["file_url", "/guide.pdf?email=hidden#hidden", "https://livingwitharthritis.org.uk/guide.pdf"],
    ["page_referrer", "https://example.org/guide?email=hidden#hidden", "https://example.org/guide"],
    ["page_path", "/guides/example?email=hidden#hidden", "/guides/example"],
    ["target_page", "/guides/example?email=hidden#hidden", "/guides/example"],
    ["target_url", "https://example.org/contact/private%40example.test?hidden=1", "https://example.org/"],
    ["file_url", "https://user:password@example.org/contact/07700900123?hidden=1#hidden", "https://example.org/"],
    ["location", "https://user:password@example.org/contact/private%40example.test?hidden=1#hidden", "https://example.org/"],
  ])("still privacy-cleans the %s URL or route value", (key, value, expected) => {
    allow(); trackEvent("example_click", { [key]: value });
    expect(sent()[0][2]).toHaveProperty(key, expected);
    expect(JSON.stringify(sent())).not.toMatch(/hidden|private%40|password|07700900123/);
  });
  it("still bounds and redacts categorical location text", () => {
    allow(); trackEvent("example_click", {
      link_location: "private@example.test", button_location: "x".repeat(140), location: "07700900123",
    });
    expect(sent()[0][2]).toMatchObject({
      link_location: "[redacted-email]", button_location: "x".repeat(100), location: "[redacted-number]",
    });
  });
  it("keeps public social handles but removes contact identifiers in URL paths", () => {
    expect(analyticsUrl("https://www.youtube.com/@public-handle?x=hidden")).toBe("https://www.youtube.com/@public-handle");
    expect(analyticsUrl("https://example.org/contact/private%40example.test")).toBe("https://example.org/");
    expect(analyticsUrl("https://example.org/contact/07700900123")).toBe("https://example.org/");
  });
  it.each(["/search", "/search/", "/Search"])("does not leak typed search text through a dynamic page title on %s", path => {
    allow(); window.history.replaceState({}, "", `${path}?q=private+health+text`); document.title = "private health text";
    trackEvent("search", { query: "private health text", result_count: 3 });
    expect(sent()[0]).toEqual(["event", "site_search", {
      result_count: 3, zero_results: false, page_location: `${window.location.origin}${path}`, page_title: "Search | Living With Arthritis",
    }]);
  });
  it.each([
    ["donation_click", "donation_click", { method: "gofundme", amount: 5, frequency: "one-time" }, { destination: "gofundme", tier: 5, frequency: "single", interaction_type: "intent" }],
    // Legacy name is aliased to the canonical key event, never emitted as-is.
    ["donate_click", "donation_click", { method: "gofundme", amount: 5, frequency: "one-time" }, { destination: "gofundme", tier: 5, frequency: "single", interaction_type: "intent" }],
    ["file_download", "resource_download", { file_name: "example.pdf", file_extension: "pdf" }, { file_name: "example.pdf", format: "pdf", guide_title: "example.pdf" }],
    ["phone_click", "helpline_engagement", { phone: "07700900123" }, { channel: "phone", interaction_type: "intent" }],
    ["email_click", "helpline_engagement", { email: "private@example.test" }, { channel: "email", interaction_type: "intent" }],
  ])("emits only the canonical event for %s", (legacy, canonical, input, expected) => {
    allow(); trackEvent(legacy, input);
    expect(sent()).toHaveLength(1);
    expect(sent()[0]).toEqual(["event", canonical, expect.objectContaining(expected)]);
  });
  it("does not send unknown donation frequency or raw error messages", () => {
    allow(); trackEvent("donation_click", { frequency: "unspecified" });
    expect(sent()[0][2]).not.toHaveProperty("frequency");
    trackAppError("js_error", "a visitor's private form contents");
    expect(JSON.stringify(sent())).not.toContain("private form");
    expect(sent()[1][2]).not.toHaveProperty("error_message");
  });
  it("does not create persistent inferred condition profiles or identifiers", () => {
    allow(); setUserProperties({ condition_type: "example-condition", user_id: "private", content_type: "guide" });
    expect(sent()).toEqual([["set", { content_type: "guide" }]]);
  });
  it("ignores invalid event names without throwing", () => {
    allow(); expect(trackEvent("unsafe event name")).toBe(false); expect(sent()).toEqual([]);
  });
  it("counts one donate click once even if both legacy and canonical names fire in one gesture", () => {
    allow();
    const click = new MouseEvent("click", { bubbles: true });
    document.body.addEventListener("click", () => {
      beginAnalyticsGesture(click);
      trackEvent("donate_click", { method: "gofundme" });
      trackEvent("donation_click", { method: "gofundme" });
    }, { once: true });
    document.body.dispatchEvent(click);
    expect(sent().map(call => call[1])).toEqual(["donation_click"]);
  });
  it("derives file_extension for generated downloads that only supply file_name", () => {
    allow();
    trackEvent("file_download", { file_name: "Joint_Pain_Tracker_LWA.PDF", source: "generated_pdf" });
    expect(sent()[0]).toEqual(["event", "resource_download", expect.objectContaining({
      file_name: "Joint_Pain_Tracker_LWA.PDF", file_extension: "pdf", format: "pdf", source: "generated_pdf",
    })]);
  });
  it("counts a social email click once across delegated and component handlers", () => {
    allow();
    const click = new MouseEvent("click", { bubbles: true });
    document.body.addEventListener("click", () => {
      beginAnalyticsGesture(click);
      trackEvent("email_click", { method: "email" });
      trackEvent("social_media_click", { platform: "email", link_location: "footer_connect" });
    }, { once: true });
    document.body.dispatchEvent(click);
    expect(sent().map(call => call[1])).toEqual(["helpline_engagement"]);
    expect(sent()[0][2]).toMatchObject({ channel: "email", interaction_type: "intent" });
  });
  it("adds article_category, word_count_tier and reading_time_seconds to article page events", () => {
    allow();
    window.history.replaceState({}, "", "/blog/example-post");
    document.head.innerHTML = '<meta property="article:section" content="Exercise">';
    document.body.innerHTML = `<main><article>${"word ".repeat(1200)}</article></main>`;
    trackEvent("page_view", { page_path: "/blog/example-post" });
    trackEvent("article_read_progress", { scroll_threshold: 50 });
    for (const call of sent()) {
      expect(call[2]).toMatchObject({
        article_category: "Exercise", word_count_tier: "1000_1499", reading_time_seconds: 360,
      });
    }
    document.head.innerHTML = ""; document.body.innerHTML = "";
  });
  it("falls back to the URL section and omits article params off article pages", () => {
    allow();
    window.history.replaceState({}, "", "/conditions/gout");
    document.body.innerHTML = `<main>${"word ".repeat(300)}</main>`;
    trackEvent("page_view", { page_path: "/conditions/gout" });
    expect(sent()[0][2]).toMatchObject({
      article_category: "conditions", word_count_tier: "under_500", reading_time_seconds: 120,
    });
    window.history.replaceState({}, "", "/contact");
    trackEvent("page_view", { page_path: "/contact" });
    expect(sent()[1][2]).not.toHaveProperty("article_category");
    expect(sent()[1][2]).not.toHaveProperty("word_count_tier");
    document.body.innerHTML = "";
  });
  it("keeps article params on the cookieless page_view but still drops other events without consent", () => {
    window.history.replaceState({}, "", "/blog/example-post");
    document.body.innerHTML = `<main><article>${"word ".repeat(600)}</article></main>`;
    expect(trackEvent("page_view", { page_path: "/blog/example-post" })).toBe(true);
    expect(sent()[0][2]).toMatchObject({ article_category: "blog", word_count_tier: "500_999" });
    expect(trackEvent("article_read_progress", { scroll_threshold: 25 })).toBe(false);
    expect(sent()).toHaveLength(1);
    document.body.innerHTML = "";
  });
});
