// @vitest-environment jsdom
/// <reference types="node" />
import { mkdtempSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join, resolve } from "node:path";
import { describe, expect, it } from "vitest";
import { resolveSeoRedirect } from "@/lib/seoRedirects";
import {
  buildRedirectHtml,
  exactRedirects,
  exactRedirectPathSet,
} from "../../../scripts/seo-redirect-map.mjs";
import { writeRedirectHtml } from "../../../scripts/write-redirect-html.mjs";
import { hostRedirectsDrift } from "../../../scripts/sync-host-redirects.mjs";
import { collectRoutes, rewriteHead, headDataFor } from "../../../scripts/inject-canonicals.mjs";

describe("host + client SEO redirects", () => {
  it("marks unknown blog and category slugs as not found and noindex", () => {
    for (const path of [
      "/blog/this-article-does-not-exist-12345",
      "/blog/category/not-a-real-category-12345",
    ]) {
      const head = headDataFor(path);
      expect(head?.noindex).toBe(true);
      expect(head?.title).toContain("Page Not Found (404)");
    }
  });

  it("redirects wrong-prefix blog URLs to the canonical guide or condition page", () => {
    expect(resolveSeoRedirect("/blog/can-exercise-make-osteoarthritis-worse")).toBe(
      "/guides/can-exercise-make-osteoarthritis-worse",
    );
    expect(exactRedirectPathSet().has("/blog/can-exercise-make-osteoarthritis-worse")).toBe(true);
  });

  it("maps the live GSC soft-404s onto real pages", () => {
    expect(resolveSeoRedirect("/arthritis-support/stockport")).toBe(
      "/arthritis-support/manchester",
    );
    expect(resolveSeoRedirect("/blog/mindfulness-meditation-chronic-pain")).toBe(
      "/blog/mindfulness-chronic-pain-arthritis-guide",
    );
    expect(
      exactRedirectPathSet().has("/arthritis-support/stockport"),
    ).toBe(true);
    expect(
      exactRedirectPathSet().has("/blog/mindfulness-meditation-chronic-pain"),
    ).toBe(true);
  });

  it("keeps the JS map and the TypeScript resolver in lockstep for exact paths", () => {
    for (const { from, to } of exactRedirects()) {
      expect(resolveSeoRedirect(from)).toBe(to);
    }
  });

  it("writes crawlable redirect HTML with canonical, noindex and a JS redirect (no meta-refresh)", () => {
    const html = buildRedirectHtml(
      "/blog/mindfulness-meditation-chronic-pain",
      "/blog/mindfulness-chronic-pain-arthritis-guide",
    );
    expect(html).toContain('name="robots" content="noindex, follow"');
    expect(html).not.toContain("nofollow");
    expect(html).toContain(
      'rel="canonical" href="https://livingwitharthritis.org.uk/blog/mindfulness-chronic-pain-arthritis-guide"',
    );
    // Meta-refresh is flagged by search engines; the redirect is delivered
    // by the canonical link (crawlers) and location.replace (browsers).
    expect(html).not.toContain('http-equiv="refresh"');
    expect(html).toContain("location.replace");
    expect(html).toContain("This URL has permanently moved");
    expect(html).not.toContain('id="static-article"');
    expect(html).not.toContain("Living With Arthritis | UK charity for joint pain support");
  });

  it("drops stub files into dist so the SPA fallback cannot win", () => {
    const dir = mkdtempSync(join(tmpdir(), "lwa-redirects-"));
    writeFileSync(join(dir, "index.html"), "<html><title>home</title></html>");
    try {
      const { written } = writeRedirectHtml(dir);
      expect(written).toBeGreaterThan(20);
      const stockport = readFileSync(
        join(dir, "arthritis-support/stockport/index.html"),
        "utf8",
      );
      const oldBlog = readFileSync(
        join(dir, "blog/mindfulness-meditation-chronic-pain/index.html"),
        "utf8",
      );
      expect(stockport).toContain("/arthritis-support/manchester");
      expect(oldBlog).toContain("/blog/mindfulness-chronic-pain-arthritis-guide");
    } finally {
      rmSync(dir, { recursive: true, force: true });
    }
  });

  it("keeps public/_redirects covering the exact map", () => {
    expect(hostRedirectsDrift()).toEqual([]);
    const redirects = readFileSync(
      resolve(process.cwd(), "public/_redirects"),
      "utf8",
    );
    expect(redirects).toContain(
      "/arthritis-support/stockport /arthritis-support/manchester 301",
    );
    expect(redirects).toContain(
      "/blog/mindfulness-meditation-chronic-pain /blog/mindfulness-chronic-pain-arthritis-guide 301",
    );
  });

  it("does not bake article HTML onto redirect sources via inject-canonicals", () => {
    const routes = collectRoutes();
    expect(routes).not.toContain("/arthritis-support/stockport");
    expect(routes).not.toContain("/blog/mindfulness-meditation-chronic-pain");
  });


  it("includes GSC locale + glucosamine + hip exercises in the exact host map", () => {
    const paths = exactRedirectPathSet();
    expect(paths.has("/es/glossary/nice")).toBe(true);
    expect(paths.has("/library/glucosamine")).toBe(true);
    expect(paths.has("/conditions/hip-arthritis/exercises")).toBe(true);
    expect(paths.has("/de/glossary/methotrexate")).toBe(true);
    expect(resolveSeoRedirect("/es/glossary/nice")).toBe("/glossary/nice");
    expect(resolveSeoRedirect("/library/glucosamine")).toBe(
      "/supplements/glucosamine",
    );
  });

  it("still bakes static-article HTML for the live mindfulness guide", () => {
    const template = `<!doctype html>
<html lang="en-GB">
  <head>
    <title>Living With Arthritis | UK charity for joint pain support</title>
    <meta name="description" content="UK charity homepage description" />
    <meta property="og:url" content="https://livingwitharthritis.org.uk/" />
  </head>
  <body>
    <div id="root">
      <div id="seo-fallback"><main><h1>Living With Arthritis — UK charity for people with joint pain</h1></main></div>
    </div>
  </body>
</html>`;
    const html = rewriteHead(template, "/blog/mindfulness-chronic-pain-arthritis-guide", {
      title: "Mindfulness for Chronic Arthritis Pain: A Practical Guide | Living With Arthritis",
      description: "Mindfulness-Based Stress Reduction can reduce arthritis pain.",
      question: "Mindfulness for Chronic Arthritis Pain: A Practical Guide",
      answer: "Mindfulness changes your relationship with pain.",
      article: {
        slug: "mindfulness-chronic-pain-arthritis-guide",
        title: "Mindfulness for Chronic Arthritis Pain",
        content: "## Beyond Just Relax\n\nNICE recommends mindfulness-based approaches for chronic pain.",
      },
    });
    expect(html).toContain('id="static-article"');
    expect(html).toContain("NICE recommends mindfulness");
    expect(html).not.toContain("This page has moved");
  });
});
