// @vitest-environment jsdom
import { readFileSync } from "node:fs";
import { resolve } from "node:path";
import { describe, expect, it } from "vitest";
import { renderArticleHtml } from "../../../scripts/static-article-html.mjs";
import { sanitizeHtml } from "@/utils/sanitizeHtml";
import { splitHtmlAfterFirstSection, splitHtmlAtMiddleH2 } from "@/lib/splitHtmlAtMiddleH2";

const scopes = (html: string) => {
  const root = document.createElement("div");
  root.innerHTML = html;
  return [...root.querySelectorAll("th")].map((th) => ({ text: th.textContent, scope: th.getAttribute("scope") }));
};

describe("static and hydrated article table semantics", () => {
  it("adds column and row scopes without changing table structure or content", () => {
    const html = '<table><caption>Recovery stages</caption><thead><tr><th>Stage</th><th>Notes</th></tr></thead><tbody><tr><th>Week one</th><td>Follow your care plan.</td></tr></tbody></table>';
    const result = renderArticleHtml(html);
    expect(scopes(result)).toEqual([{ text: "Stage", scope: "col" }, { text: "Notes", scope: "col" }, { text: "Week one", scope: "row" }]);
    expect(result).toContain('<caption>Recovery stages</caption>');
    expect(result).toContain('<td>Follow your care plan.</td>');
    expect(scopes(result)).toEqual(scopes(sanitizeHtml(html)));
  });

  it("preserves explicit header groups and spans", () => {
    const html = '<table><thead><tr><th scope="colgroup" colspan="2">Activity</th></tr></thead><tbody><tr><th scope="rowgroup" rowspan="2">Morning</th><td>Notes</td></tr></tbody></table>';
    const result = renderArticleHtml(html);
    expect(scopes(result)).toEqual([{ text: "Activity", scope: "colgroup" }, { text: "Morning", scope: "rowgroup" }]);
    expect(result).toContain('colspan="2"');
    expect(result).toContain('rowspan="2"');
  });

  it("keeps the six recovery stages as equivalent headings before and after hydration", () => {
    const post = JSON.parse(readFileSync(resolve("src/content/blog/posts/hip-replacement-recovery-week-by-week.json"), "utf8"));
    const stageHeadings = (html: string) => {
      const root = document.createElement("div");
      root.innerHTML = html;
      expect(root.querySelector("#hip-recovery-opening table")).toBeNull();
      return [...root.querySelectorAll("#hip-recovery-opening h3")].map((heading) => heading.textContent);
    };
    const expected = ["First few days", "Weeks 1 to 2", "Weeks 3 to 6", "Around week 6", "Weeks 6 to 12", "After 12 weeks"];
    expect(stageHeadings(renderArticleHtml(post.content))).toEqual(expected);
    expect(stageHeadings(sanitizeHtml(post.content))).toEqual(expected);
  });

  it("retains one named scroll region per table when sanitising article fragments again", () => {
    const table = '<table><thead><tr><th>Heading</th></tr></thead><tbody><tr><td>Advice</td></tr></tbody></table>';
    const html = sanitizeHtml(["One", "Two", "Three"].map((title) => `<h2>${title}</h2>${table}`).join(""));
    const { first, second } = splitHtmlAfterFirstSection(html);
    const { first: middle, second: end } = splitHtmlAtMiddleH2(second);
    const output = document.createElement("div");
    output.innerHTML = [first, middle, end].map((fragment) => sanitizeHtml(fragment, { tablesAlreadyWrapped: true })).join("");
    expect([...output.querySelectorAll(".table-scroll")].map((el) => el.getAttribute("aria-label"))).toEqual([
      "Scrollable data table", "Scrollable data table 2", "Scrollable data table 3",
    ]);
    expect(output.querySelectorAll(".table-scroll .table-scroll")).toHaveLength(0);
    expect(output.querySelectorAll(".table-scroll[tabindex='0'] > table")).toHaveLength(3);
    expect(scopes(output.innerHTML)).toEqual(scopes(html));
  });

  it("does not promote data cells or allow scripts through", () => {
    const result = renderArticleHtml('<table><tbody><tr><td>Data only</td></tr></tbody></table><script>alert(1)</script>');
    expect(scopes(result)).toEqual([]);
    expect(result).not.toContain("<script");
    expect(result).toContain("<td>Data only</td>");
  });
});
