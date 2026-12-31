import { describe, expect, it } from "vitest";
import { withInBodyAnchors, IN_BODY_ANCHOR_RULES } from "@/lib/blog/inBodyAnchors";

const article = (body: string) => `<p>${body}</p>`;

describe("in-body contextual anchors", () => {
  it("links words that are already in the text and adds no new words", () => {
    const html = article("Your GP can arrange blood tests and an X-ray if arthritis is suspected.");
    const out = withInBodyAnchors(html, "/blog/example");
    expect(out).toContain('<a href="/blog/how-arthritis-is-diagnosed-tests-scans-results"');
    expect(out.replace(/<[^>]+>/g, "")).toBe(html.replace(/<[^>]+>/g, ""));
  });

  it("never adds more than one link per target", () => {
    const html = article("A flare-up can be managed at home. Another flare-up later needs the same approach.");
    const out = withInBodyAnchors(html, "/blog/example");
    const count = (out.match(/\/guides\/flare-management/g) ?? []).length;
    expect(count).toBe(1);
  });

  it("does not link the page you are already on", () => {
    const html = article("Your GP can arrange blood tests.");
    const out = withInBodyAnchors(html, "/blog/how-arthritis-is-diagnosed-tests-scans-results");
    expect(out).not.toContain('href="/blog/how-arthritis-is-diagnosed-tests-scans-results"');
  });

  it("skips a target the article already links to", () => {
    const html = `${article("Read our <a href=\"/blog/heat-or-ice-for-arthritis\">heat or ice</a> guide.")}`;
    const out = withInBodyAnchors(html, "/blog/example");
    expect((out.match(/\/blog\/heat-or-ice-for-arthritis/g) ?? []).length).toBe(1);
  });

  it("never nests a link inside an existing link or a heading", () => {
    const html = `<h2>When a flare-up needs help</h2><p><a href="/guides/diet">A flare-up and diet</a> matter.</p>`;
    const out = withInBodyAnchors(html, "/blog/example");
    expect(out).toContain("<h2>When a flare-up needs help</h2>");
    expect(out).toContain('<a href="/guides/diet">A flare-up and diet</a>');
    expect(out).not.toContain('<a href="/guides/flare-management"');
  });

  it("leaves text with no matching phrase untouched", () => {
    const html = article("Rest, gentle movement and a review with your GP are the usual first steps.");
    expect(withInBodyAnchors(html, "/blog/example")).toBe(html);
  });

  it("keeps every rule pointed at a route or published guide", () => {
    for (const rule of IN_BODY_ANCHOR_RULES) {
      expect(rule.to.startsWith("/")).toBe(true);
      expect(rule.patterns.length).toBeGreaterThan(0);
    }
  });
});
