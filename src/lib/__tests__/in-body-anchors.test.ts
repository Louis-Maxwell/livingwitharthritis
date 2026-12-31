// @vitest-environment jsdom
import { describe, expect, it } from "vitest";
import { readFileSync } from "node:fs";
import { join } from "node:path";
import { applyInBodyAnchors, IN_BODY_ANCHOR_RULES } from "@/lib/blog/inBodyAnchors";

function mount(html: string): HTMLElement {
  const root = document.createElement("div");
  root.innerHTML = html;
  document.body.appendChild(root);
  return root;
}

const appSource = readFileSync(join(process.cwd(), "src/App.tsx"), "utf8");
const routePaths = new Set(
  Array.from(appSource.matchAll(/path="([^"]+)"/g)).map((m) => m[1]),
);
const blogSlugs = new Set(
  JSON.parse(readFileSync(join(process.cwd(), "src/data/blog-slugs.generated.json"), "utf8")) as string[],
);

function isRealTarget(to: string): boolean {
  if (to.startsWith("/blog/")) return blogSlugs.has(to.slice("/blog/".length));
  return routePaths.has(to);
}

describe("in-body anchors in the rendered article", () => {
  it("every target is a real route or a published guide", () => {
    const bad = IN_BODY_ANCHOR_RULES.filter((rule) => !isRealTarget(rule.to)).map((rule) => rule.to);
    expect(bad).toEqual([]);
  });

  it("wraps words already in the text and adds no new words", () => {
    const root = mount("<p>Your GP can arrange blood tests if arthritis is suspected.</p>");
    const before = root.textContent;
    const added = applyInBodyAnchors(root, "/blog/example");
    expect(added).toBeGreaterThan(0);
    expect(root.textContent).toBe(before);
    expect(root.querySelector('a[href="/blog/how-arthritis-is-diagnosed-tests-scans-results"]')).not.toBeNull();
  });

  it("adds at most one link per target", () => {
    const root = mount("<p>A flare-up at home.</p><p>Another flare-up later.</p>");
    applyInBodyAnchors(root, "/blog/example");
    expect(root.querySelectorAll('a[href="/arthritis-flare-ups"]').length).toBe(1);
  });

  it("never links the page it is on", () => {
    const root = mount("<p>Managing a flare matters.</p>");
    applyInBodyAnchors(root, "/arthritis-flare-ups");
    expect(root.querySelector('a[href="/arthritis-flare-ups"]')).toBeNull();
  });

  it("never nests inside an existing link or a heading", () => {
    const root = mount('<h2>When a flare-up needs help</h2><p><a href="/guides/diet">A flare-up and diet</a> matter.</p>');
    applyInBodyAnchors(root, "/blog/example");
    expect(root.querySelector("h2")?.innerHTML).toBe("When a flare-up needs help");
    expect(root.querySelector('a[href="/guides/diet"]')?.innerHTML).toBe("A flare-up and diet");
    expect(root.querySelector('a[href="/arthritis-flare-ups"]')).toBeNull();
  });

  it("is idempotent", () => {
    const root = mount("<p>Your GP can arrange blood tests and an X-ray.</p>");
    const first = applyInBodyAnchors(root, "/blog/example");
    const second = applyInBodyAnchors(root, "/blog/example");
    expect(first).toBeGreaterThan(0);
    expect(second).toBe(0);
  });

  it("leaves text with no matching phrase untouched", () => {
    const html = "<p>Rest, gentle movement and a review with your GP are the usual first steps.</p>";
    const root = mount(html);
    expect(applyInBodyAnchors(root, "/blog/example")).toBe(0);
    expect(root.innerHTML).toBe(html);
  });
});
