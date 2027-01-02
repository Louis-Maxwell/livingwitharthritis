/// <reference types="node" />
import { describe, expect, it } from "vitest";
import fs from "node:fs";
import path from "node:path";
import { rewriteHead as rewriteHeadRaw } from "../../../scripts/inject-canonicals.mjs";
import { withStaticImageDefaults as withStaticImageDefaultsRaw } from "../../../scripts/static-article-html.mjs";
import { altFromSrc } from "@/lib/articleImagePresentation.mjs";
import { withImageDefaults } from "@/lib/imageFallback";

// Bing Webmaster SEO report (checked 26-27 Dec 2026): 127 recommendations —
// 6 pages missing an H1, 121 pages missing image alt text. Bing counts an
// empty alt="" as missing, so decorative/card images now carry a real label
// (aria-hidden stays where the image is decorative, so screen readers are
// unaffected), and body images that arrive without alt get a filename-derived
// label in both the static and runtime layers instead of alt="".
const rewriteHead = rewriteHeadRaw as (html: string, route: string) => string;
const withStaticImageDefaults = withStaticImageDefaultsRaw as (html: string) => string;

function tsxFiles(dir: string): string[] {
  return fs.readdirSync(dir, { withFileTypes: true }).flatMap((entry) => {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) return entry.name === "__tests__" ? [] : tsxFiles(full);
    return entry.name.endsWith(".tsx") && !entry.name.includes(".test.") ? [full] : [];
  });
}

describe("Bing H1 / alt drilldown guards", () => {
  it("no rendered template ships a literal empty alt", () => {
    const root = path.resolve(__dirname, "../..");
    const offenders = tsxFiles(root).filter((file) =>
      /alt=""/.test(fs.readFileSync(file, "utf8")),
    );
    expect(offenders).toEqual([]);
  });

  it("altFromSrc humanises filenames and never returns empty", () => {
    expect(altFromSrc("/openverse/gentle-hand-exercises.webp")).toBe("Gentle hand exercises");
    expect(altFromSrc("/openverse/IMG_2041.webp")).toBe(
      "Living With Arthritis guide illustration",
    );
    expect(altFromSrc("")).toBe("Living With Arthritis guide illustration");
    expect(altFromSrc(undefined)).toBe("Living With Arthritis guide illustration");
  });

  it("static and runtime image defaults fill a real alt, never alt=\"\"", () => {
    for (const apply of [withStaticImageDefaults, withImageDefaults]) {
      const out = apply('<img src="/openverse/knee-exercises-at-home.webp">');
      expect(out).toContain('alt="Knee exercises at home"');
      expect(out).not.toContain('alt=""');
      // An authored alt is left untouched.
      expect(apply('<img src="/a.webp" alt="Authored">')).toContain('alt="Authored"');
    }
  });

  it("lazy static images are low fetch priority; eager images are untouched", () => {
    expect(withStaticImageDefaults('<img src="/a.webp" alt="A">')).toContain('fetchpriority="low"');
    const eager = withStaticImageDefaults('<img src="/a.webp" alt="A" loading="eager" fetchpriority="high">');
    expect(eager).toContain('fetchpriority="high"');
    expect(eager).not.toContain('fetchpriority="low"');
  });

  it("template head carries no obsolete meta tags", () => {
    const template = fs.readFileSync(path.resolve(__dirname, "../../../index.html"), "utf8");
    for (const name of ["rating", "distribution", "coverage", "target", "HandheldFriendly", "geo.country", "geo.placename", "bingbot"]) {
      expect(template, name).not.toContain(`name="${name}"`);
    }
    expect(template).not.toContain('http-equiv="content-language"');
    expect(template).toContain('name="geo.region"');
  });

  it("representative served routes have exactly one non-empty H1 and no empty-alt image", () => {
    const template = fs.readFileSync(path.resolve(__dirname, "../../../index.html"), "utf8");
    const routes = [
      "/blog",
      "/blog/pip-for-arthritis-uk",
      "/guides/benefits-pip",
      "/exercises/tai-chi-for-arthritis",
      "/arthritis",
      "/helpline",
      "/blog/arthritis-treatment-hub",
      "/exercises/strength-training-for-ankle-arthritis",
    ];
    for (const route of routes) {
      const html = rewriteHead(template, route);
      const body = html.split(/<body[^>]*>/i)[1] ?? html;
      const h1s = [...body.matchAll(/<h1\b[^>]*>([\s\S]*?)<\/h1>/gi)].map((m) =>
        m[1].split(/<[^>]*>/).join("").trim(),
      );
      expect(h1s, route).toHaveLength(1);
      expect(h1s[0].length, route).toBeGreaterThan(0);
      const imgs = [...body.matchAll(/<img\b([^>]*)>/gi)].map((m) => m[1]);
      for (const attrs of imgs) {
        expect(attrs, `${route} :: ${attrs.slice(0, 120)}`).toMatch(/\salt="[^"]+"/i);
      }
    }
  });
});
