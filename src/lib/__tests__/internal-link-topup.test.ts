import { describe, expect, it } from "vitest";
// @ts-expect-error plain .mjs helper shared with the postbuild script
import { topUpInternalLinks, uniqueInternalLinks, pickTopUpLinks, TOP_UP_CANDIDATES } from "../../../scripts/lib/internal-link-topup.mjs";

const page = (links: string[]) =>
  `<html><body><main><article><h1>Test</h1>${links.map((l) => `<a href="${l}">x</a>`).join("")}</article></main></body></html>`;

describe("internal link top-up (twenty links on every page)", () => {
  it("counts unique internal page links, excluding assets and duplicates", () => {
    const html = page(["/faq", "/faq/", "/guides/diet", "/assets/app.js", "/downloads/x.pdf", "https://nhs.uk"]);
    expect([...uniqueInternalLinks(html)].sort()).toEqual(["/faq", "/guides/diet"]);
  });

  it("tops a thin page up to twenty unique links with no self-link or duplicate", () => {
    const out = topUpInternalLinks(page(["/", "/faq", "/contact"]), {
      route: "/faq/can-arthritis-cause-fatigue",
      title: "Can arthritis cause fatigue?",
      candidates: TOP_UP_CANDIDATES,
    });
    const links = uniqueInternalLinks(out);
    expect(links.size).toBe(20);
    expect(links.has("/faq/can-arthritis-cause-fatigue")).toBe(false);
    expect(out).toContain('aria-label="Continue exploring"');
  });

  it("leaves pages already at twenty links untouched", () => {
    const links = Array.from({ length: 20 }, (_, i) => `/guides/page-${i}`);
    const html = page(links);
    expect(topUpInternalLinks(html, { route: "/guides/x", candidates: TOP_UP_CANDIDATES })).toBe(html);
  });

  it("is idempotent", () => {
    const once = topUpInternalLinks(page(["/faq"]), { route: "/library/hip-pain", title: "Hip pain", candidates: TOP_UP_CANDIDATES });
    expect(topUpInternalLinks(once, { route: "/library/hip-pain", title: "Hip pain", candidates: TOP_UP_CANDIDATES })).toBe(once);
  });

  it("prefers same-section, topic-matching candidates", () => {
    const picked = pickTopUpLinks({
      route: "/exercises/knee-exercises",
      title: "Knee exercises",
      existing: new Set(["/faq"]),
      target: 3,
      candidates: [
        { path: "/guides/benefits-pip", title: "PIP guide" },
        { path: "/exercises/hip-exercises", title: "Hip exercises" },
        { path: "/exercises/knee-strength", title: "Knee strength exercises" },
        { path: "/blog/diet", title: "Diet" },
      ],
    });
    expect(picked[0].path).toBe("/exercises/knee-strength");
    expect(picked.map((p: { path: string }) => p.path)).toContain("/exercises/hip-exercises");
  });
});
