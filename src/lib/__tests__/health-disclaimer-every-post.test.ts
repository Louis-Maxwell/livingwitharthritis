import { describe, expect, it } from "vitest";
import { readFileSync, readdirSync } from "node:fs";
import { join } from "node:path";
import { buildStaticArticleInner } from "../../../scripts/static-article-html.mjs";
import { headDataFor } from "../../../scripts/inject-canonicals.mjs";

// Every published blog route must carry the health information disclaimer in
// the HTML a visitor (and a crawler) actually receives, not only in the React
// page. This builds the static composition for each published post.
const dir = join(process.cwd(), "src/content/blog/posts");
const posts = readdirSync(dir)
  .filter((f) => f.endsWith(".json"))
  .map((f) => JSON.parse(readFileSync(join(dir, f), "utf8")))
  .filter((p) => p.is_published);

describe("health information disclaimer on every blog route", () => {
  it("covers every published post", () => {
    expect(posts.length).toBeGreaterThan(500);
  });

  it("renders on each published post, with the 999 and NHS 111 lines", { timeout: 120000 }, () => {
    const missing: string[] = [];
    for (const post of posts) {
      const data = headDataFor(`/blog/${post.slug}`) ?? { article: post };
      const html = buildStaticArticleInner(data);
      if (
        !html.includes('aria-label="Health information disclaimer"') ||
        !html.includes("In an emergency, call 999") ||
        !html.includes("contact NHS 111") ||
        // The Northern Ireland route is part of the approved wording (28 Dec
        // 2025, restored 2 Jan 2027): NHS 111 does not cover Northern Ireland.
        !html.includes("your GP or GP out-of-hours service in Northern Ireland") ||
        !html.includes("should ever be used as a substitute for direct medical advice")
      ) {
        missing.push(post.slug);
      }
    }
    expect(missing).toEqual([]);
  });
});
