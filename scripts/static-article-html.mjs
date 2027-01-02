import { correctApprovedUrgentJointSymptoms, correctApprovedUrgentJointSymptomsArticle } from '../src/lib/urgentJointSymptoms.mjs';
import { neutralBlogIdentity, neutralIdentityText } from '../src/lib/neutralIdentity.mjs';
// Shared helpers for baking unique article HTML into the first response
// so non-JS crawlers (and Google's first pass) do not see an empty SPA
// shell or a homepage-duplicate fallback. Used by inject-canonicals.mjs.

import { splitHipRecoveryOpening } from "../src/lib/hipRecoveryOpening.mjs";
import { reviewBlockHtml, nextReviewDate, blogLastReviewedFor } from "./lib/review-records.mjs";
import { hasWithdrawnReviewCredit } from "./lib/withdrawn-review-credit.mjs";

/** ISO dates must never reach visible copy; write them out in UK style. */
const formatWrittenDate = (value) => {
  const raw = String(value ?? "");
  if (!/^\d{4}-\d{2}-\d{2}/.test(raw)) return raw;
  return new Intl.DateTimeFormat("en-GB", { day: "numeric", month: "long", year: "numeric", timeZone: "UTC" })
    .format(new Date(`${raw.slice(0, 10)}T12:00:00Z`));
};
import { altFromSrc } from "../src/lib/articleImagePresentation.mjs";
import { marked } from "marked";
import { readableParagraphs } from "../src/lib/readableParagraphs.mjs";
import { resolveInternalHref } from "./lib/internal-href.mjs";
import { keywordRelatedLinks } from "./keyword-related-links.mjs";
import { conditionTopicLinks } from "./condition-topic-links.mjs";
import { recommendedNextStepsHtml } from "../src/lib/recommendedNextSteps.mjs";
import { JSDOM } from "jsdom";
import createDOMPurify from "dompurify";
import { FEEDBACK_LABEL, FEEDBACK_POLICY_PATH, FEEDBACK_TEXT, isInformationFeedbackPath } from "../src/lib/pageFeedback.mjs";
import { parse, parseFragment } from "parse5";
import {
  dedentIndentedHtmlForMarked,
  unwrapEscapedHtmlCodeBlocks,
} from "../src/lib/articleHtmlCodeBlocks.mjs";

const { window } = new JSDOM("");
const DOMPurify = createDOMPurify(window);

// Match the hydrated article's explicit header associations in the first HTML.
// Keep authored scopes, including rowgroup/colgroup, unchanged.
DOMPurify.addHook("afterSanitizeAttributes", (node) => {
  if (node.tagName === "TH" && !node.hasAttribute("scope")) {
    node.setAttribute("scope", node.closest("thead") ? "col" : "row");
  }
});

const PURIFY_CONFIG = {
  ALLOWED_TAGS: [
    "p", "br", "strong", "em", "u", "h1", "h2", "h3", "h4", "h5", "h6",
    "ul", "ol", "li", "blockquote", "a", "img", "table", "thead", "tbody",
    "tr", "td", "th", "caption", "code", "pre", "hr", "span", "div", "section",
    "article", "figure", "figcaption",
  ],
  ALLOWED_ATTR: [
    "href", "target", "rel", "src", "alt", "title", "class", "id",
    "colspan", "rowspan", "width", "height", "loading", "decoding", "fetchpriority", "scope",
  ],
  // Table semantics are plain tokens/numbers, not URLs. Keep the strict URL
  // policy for actual links and images without stripping authored table metadata.
  ADD_URI_SAFE_ATTR: ["scope", "colspan", "rowspan", "width", "height", "loading", "decoding", "fetchpriority"],
  // Explicit schemes only — closes incomplete-url-scheme-check (no data:/vbscript:).
  ALLOWED_URI_REGEXP: /^(?:(?:https?|mailto|tel):|\/|#)/i,
  FORBID_TAGS: ["script", "style", "iframe", "object", "embed", "form", "link", "meta", "base"],
  FORBID_ATTR: ["style"],
  KEEP_CONTENT: true,
};

export function stripToText(value) {
  const raw = String(value ?? "").replace(/\\n/g, " ");
  const parts = [];
  const visit = (node) => {
    if (node.tagName === "script" || node.tagName === "style") return;
    if (node.nodeName === "#text") parts.push(node.value);
    for (const child of node.childNodes || []) visit(child);
    if (node.tagName) parts.push(" ");
  };
  visit(parseFragment(raw));
  return parts.join("")
    .replace(/[#*_>`\[\]]/g, " ")
    .replace(/\s+/g, " ")
    .trim();
}

/** Sanitize staff-authored HTML via DOMPurify (not fragile multi-replace regex). */
export function sanitizeStaticHtml(html) {
  return DOMPurify.sanitize(String(html ?? ""), PURIFY_CONFIG).replace(/<p>\s*(?:<em>\s*<\/em>)?\s*<\/p>/gi, "").replace(/<li>\s*<\/li>/gi, "");
}

function looksLikeMarkdown(src) {
  return /(?:^|\n)#{1,6}\s+\S/.test(src) || /(?:^|\n)(?:[-*+]|\d+\.)\s+\S/.test(src);
}

export function renderArticleHtml(content) {
  const raw = String(content ?? "").replace(/\\n/g, "\n").trim();
  if (!raw) return "";
  // Legacy stored content: escaped block HTML inside <pre><code>.
  const unwrapped = unwrapEscapedHtmlCodeBlocks(raw);
  // Mixed HTML + markdown must go through marked (same rule as BlogPost).
  // Dedent indented HTML first so marked never fences real tags as code.
  const html =
    unwrapped.startsWith("<") && !looksLikeMarkdown(unwrapped)
      ? unwrapped
      : unwrapEscapedHtmlCodeBlocks(
          String(marked.parse(dedentIndentedHtmlForMarked(unwrapped), { async: false })),
        );
  return sanitizeStaticHtml(html);
}

export function escText(value) {
  return String(value)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

/** Mirror of PENDING_REVIEW_TEXT (src/lib/blog/review.ts); a test keeps them equal. */

function sameNamedPerson(a, b) {
  const key = (value) => String(value || "").toLowerCase().replace(/[^a-z]+/g, " ").trim();
  const left = key(a);
  const right = key(b);
  if (!left || !right) return false;
  if (left === right) return true;
  return /\bmaxwell\b/.test(left) && /\bmaxwell\b/.test(right);
}

/**
 * Article HTML in the first response. A thin "where to go next" supplement
 * must not replace the guide the reader (and a non-JS fetcher) came for.
 */
export function composeArticleBody(data) {
  const fromArticle = data?.article?.content
    ? renderArticleHtml(data.article.content).replace(/<(\/?)h1\b/gi, "<$1h2")
    : "";
  const extra = String(data?.bodyHtml || "").replace(/<(\/?)h1\b/gi, "<$1h2");
  if (!fromArticle) return extra;
  if (!extra) return fromArticle;
  const articleText = stripToText(fromArticle);
  const extraText = stripToText(extra);
  const needle = articleText.slice(80, 160);
  if (needle.length >= 40 && extraText.includes(needle)) {
    return extraText.length >= articleText.length ? extra : fromArticle;
  }
  const articleWords = articleText.split(/\s+/).filter(Boolean).length;
  if (articleWords >= 180) return fromArticle;
  return fromArticle + extra;
}

// Stable passage boundaries for both authored and captured crawler HTML.
// Preserve existing section structure and never change the heading/copy itself.
export function labelArticleSections(html) {
  const root = window.document.createElement("div");
  root.innerHTML = html;
  const used = new Set([...root.querySelectorAll("[id]")].map((el) => el.id));
  for (const h of root.querySelectorAll("h2")) {
    if (!h.id) {
      const base = `passage-${h.textContent.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "") || "section"}`;
      let id = base;
      let n = 2;
      while (used.has(id)) id = `${base}-${n++}`;
      h.id = id;
      used.add(id);
    }
    const parent = h.parentElement;
    if (parent.tagName === "SECTION" && parent.querySelector("h2") === h) {
      parent.setAttribute("aria-labelledby", h.id);
      continue;
    }
    const section = window.document.createElement("section");
    section.setAttribute("aria-labelledby", h.id);
    parent.insertBefore(section, h);
    let node = h;
    while (node && !(node !== h && node.nodeType === 1 && node.tagName === "H2")) {
      const next = node.nextSibling;
      section.appendChild(node);
      node = next;
    }
  }
  return root.innerHTML;
}

/**
 * Mirror the runtime withImageDefaults (src/lib/imageFallback.ts) in the
 * static layer: body images get alt, lazy loading, async decoding and
 * intrinsic size. The 20 Dec 2026 built sweep found 178 static <img> with
 * no decoding and 169 with no dimensions, while the hydrated page had both.
 */
export function withStaticImageDefaults(html) {
  return String(html ?? '').replace(/<img\b([^>]*?)\s*\/?>/gi, (_m, attrs) => {
    let a = attrs;
    if (!/\salt=/i.test(a)) {
      const src = /\ssrc="([^"]+)"/i.exec(a)?.[1] || "";
      a += ` alt="${altFromSrc(src).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;")}"`;
    }
    if (!/\sloading=/i.test(a)) a += ' loading="lazy"';
    if (!/\sdecoding=/i.test(a)) a += ' decoding="async"';
    // Lazy static images must not compete with the entry scripts, route
    // chunk or hero image for bandwidth on first paint.
    if (/\sloading="lazy"/i.test(a) && !/\sfetchpriority=/i.test(a)) a += ' fetchpriority="low"';
    if (!/\swidth=/i.test(a) && !/\sheight=/i.test(a)) a += ' width="1200" height="800"';
    return `<img${a} />`;
  });
}

export function buildStaticArticleInner(data, headingOverride) {
  data = { ...data, article: neutralBlogIdentity(data?.article), answer: neutralIdentityText(data?.answer), bodyHtml: neutralIdentityText(data?.bodyHtml) };
  const heading = headingOverride || data?.article?.title || data?.question || data?.title || "";
  // The template owns H1. Keep all existing heading words as subordinate H2s.
  // Capture precedence must not reintroduce the retired warning.
  const slug = data?.article?.slug;
  const { opening: hipOpening, body: articleBody } = splitHipRecoveryOpening(slug, correctApprovedUrgentJointSymptoms(slug, composeArticleBody(data)));
  let bodyHtml = withStaticImageDefaults(labelArticleSections(articleBody));
  // The direct answer belongs right after the H1. When the captured body
  // already holds it as its own paragraph, move it up instead of repeating it.
  if (data?.answer) {
    const own = `<p>${data.answer}</p>`;
    if (bodyHtml.includes(own)) {
      bodyHtml = bodyHtml.replace(own, "")
        // Drop a passage section left holding only its heading.
        .replace(/<section aria-labelledby="passage-[^"]*"><h2 id="[^"]*">[^<]*<\/h2>\s*<\/section>/, "");
    }
  }
  const answer = !hipOpening && data?.answer && !bodyHtml.includes(data.answer)
    ? `<aside role="region" aria-label="Quick Answer" class="direct-answer-capsule answer-box"><blockquote data-callout="note"><p><strong>Note</strong></p>${readableParagraphs(data.answer).map(paragraph => `<p><strong>${escText(paragraph)}</strong></p>`).join("")}</blockquote></aside>`
    : "";
  // Blog articles carry key_takeaways; guide/condition head data carries
  // keyTakeaways (same visible "Key clinical takeaways" box in React).
  const rawTakeaways = Array.isArray(data?.article?.key_takeaways) ? data.article.key_takeaways
    : Array.isArray(data?.keyTakeaways) ? data.keyTakeaways : [];
  const takeawayItems = rawTakeaways.filter((t) => typeof t === "string" && t.trim());
  const takeawayHeading = data?.article
    ? (data.article.editorial_review_note ? "Key takeaways" : "Key clinical takeaways")
    : data?.takeawaysHeading || "Key clinical takeaways";
  const takeaways = takeawayItems.length >= 3
    ? `<section class="key-takeaways" aria-labelledby="static-key-takeaways"><h2 id="static-key-takeaways">${escText(takeawayHeading)}</h2><ul>${takeawayItems.map((t) => `<li>${escText(t)}</li>`).join("")}</ul></section>`
    : "";
  const nextStep = data?.article?.slug
    ? recommendedNextStepsHtml(`/blog/${data.article.slug}`, `${data.article.title || ""} ${data.article.keywords || ""}`)
    : "";
  const bodyText = stripToText(bodyHtml);
  // Schema/visible parity: a question already in the body is not enough —
  // its exact schema answer must be visible too. When the body carries the
  // question with different wording (4 routes, 7 answers at 29 Dec 2026),
  // repeat the pair in the FAQ section so FAQPage text is on the page.
  const faqPairs = Array.isArray(data?.faqs)
    ? data.faqs.filter((f) => !bodyText.includes(stripToText(f.q)) || !bodyText.includes(stripToText(f.a))) : [];
  const faqHtml = faqPairs.length
    ? `<section><h2>Frequently asked questions</h2>${faqPairs
        .map((f) => `<h3>${escText(f.q)}</h3><p>${escText(f.a)}</p>`)
        .join("")}</section>`
    : "";
  const updated = data?.updatedAt
    ? `Last updated ${escText(formatWrittenDate(data.updatedAt))}. `
    : "";
  const article = data?.article;
  const noteSelfReview = /self[-\s]?review by\s+[A-Za-z]/i.test(article?.editorial_review_note || "");
  const selfReview = (article?.author && article?.reviewed_by && sameNamedPerson(article.author, article.reviewed_by)) || noteSelfReview;
  const creds = article?.reviewer_credentials || article?.author_credentials;
  const recordedReview = Boolean(article?.last_reviewed && article?.next_review && !article.editorial_review_note && article.reviewed_by && /PH128483/i.test(article.reviewer_credentials || ""));
  const reviewDate = (value) => new Intl.DateTimeFormat("en-GB", { day: "numeric", month: "long", year: "numeric", timeZone: "UTC" }).format(new Date(`${value}T12:00:00Z`));
  // Mirror src/pages/BlogPost.tsx: the review index overrides the post field,
  // next review is the recorded date or last reviewed plus twelve months, and
  // his 18 September 2027 default stands in only when no review is recorded.
  const indexLastReviewed = blogLastReviewedFor(article?.slug);
  const effectiveLastReviewed = article?.editorial_review_note ? undefined : (indexLastReviewed || article?.last_reviewed);
  const blogNextReview = effectiveLastReviewed
    ? (article?.next_review || nextReviewDate(String(effectiveLastReviewed)) || "2027-09-18")
    : "2027-09-18";
  // The fourteen guides whose 31 December review credit was withdrawn keep the
  // publication date and the editorial note but name no reviewer and claim no
  // next review, matching the React footer box (PR #1180).
  const withdrawnCredit = hasWithdrawnReviewCredit(article?.slug);
  const blogBlock = article && article.date
    ? reviewBlockHtml({
        reviewer: withdrawnCredit ? "" : "Louis Maxwell, Band 8 Advanced Physiotherapy Practitioner",
        published: String(article.date).slice(0, 10),
        lastReviewed: withdrawnCredit ? undefined : effectiveLastReviewed,
        nextReview: withdrawnCredit ? "" : blogNextReview,
      }) + (withdrawnCredit && article.editorial_review_note
        ? `<p class="article-byline editorial-review-note">${escText(article.editorial_review_note)}</p>`
        : "")
    : "";
  // A recorded, attested review outranks the generic byline block: only the
  // recorded one carries the review date the clinician signed off, so the served
  // page keeps showing that date instead of a placeholder next-review date.
  const reviewFooter = recordedReview
    ? `<aside aria-label="Clinical review" class="article-byline review-dates"><p>Clinically reviewed by <a href="/authors/maxwell">${escText(article.reviewed_by)}</a>, Band 8 Advanced Physiotherapy Practitioner.</p>${selfReview ? '<p>This is a disclosed self-review by the author, not an independent clinical review.</p>' : ''}<p>Last reviewed <time datetime="${escText(article.last_reviewed)}">${escText(reviewDate(article.last_reviewed))}</time> · Next review <time datetime="${escText(article.next_review)}">${escText(reviewDate(article.next_review))}</time></p></aside>`
    : blogBlock
    ? `<aside aria-label="Clinical review" class="article-byline review-dates">${blogBlock}${selfReview ? '<p>This is a disclosed self-review by the author, not an independent clinical review.</p>' : ''}</aside>`
    : '';
  const author = (!selfReview || recordedReview) && article?.author && !/placeholder/i.test(article.author)
    ? `<p class="article-byline">${escText(article.author)}</p>${article.author_credentials ? `<p class="article-byline-credentials">${escText(article.author_credentials)}</p>` : ""}` : "";
  const staticBlock = !article ? reviewBlockHtml(data?.reviewBlock) : "";
  const reviewer = blogBlock ? "" : staticBlock ? staticBlock : recordedReview ? "" : article?.editorial_review_note
    ? `<p class="article-byline editorial-review-note">${escText(article.editorial_review_note)}</p>`
    : selfReview
    ? `<p class="article-byline">Written and reviewed by ${escText(article.reviewed_by)}${creds ? ` — ${escText(creds)}` : ""}. This is a disclosed self-review by the author, not an independent clinical review.</p>`
    : article?.reviewed_by && !/placeholder/i.test(article.reviewed_by)
    ? `<p>Reviewed by ${escText(article.reviewed_by)}${article.reviewer_credentials ? ` — ${escText(article.reviewer_credentials)}` : ""}.</p>`
    : !article && data?.reviewLine === "body" ? ""
    : !article && data?.reviewLine
    ? `<p class="article-byline review-dates">${data.reviewLine}</p>`
    : !article && data?.reviewedBy
    ? `<p class="article-byline">Clinically reviewed by ${escText(data.reviewedBy)}${data.reviewerCredentials ? `, ${escText(data.reviewerCredentials)}` : ""}${data.lastReviewed ? ` · Last reviewed ${escText(data.lastReviewed)}` : ""}.</p>` : "";
  const citations = (article?.citations || data?.sources || [])
    .map((c) => ({ ...c, label: c.label || c.name }))
    .filter((c) => /^https?:\/\//i.test(c.url) && c.label);
  const sourcesHeading = escText(data?.sourcesHeading || "Sources and references");
  const references = citations.length
    ? `<section aria-label="${sourcesHeading}"><h2>${sourcesHeading}</h2><ol>${citations.map((c) => `<li><a href="${escText(c.url).replace(/"/g, "&quot;")}">${escText(c.label)}</a></li>`).join("")}</ol></section>` : "";
  const seenLinks = new Set();
  const links = (data?.relatedLinks || []).filter((link) => /^\/(?!\/)/.test(link.path) && link.title)
    .map((link) => ({ ...link, path: resolveInternalHref(link.path) }))
    .filter((link) => !seenLinks.has(link.path) && seenLinks.add(link.path));
  const related = links.length
    ? `<nav aria-label="Related guides"><h2>Related guides</h2><ul>${links.map((link) => `<li><a href="${escText(link.path).replace(/"/g, "&quot;")}">${escText(link.title)}</a></li>`).join("")}</ul></nav>`
    : `<nav aria-label="Related guides"><h2>Related guides</h2><ul><li><a href="/guides/newly-diagnosed">Newly diagnosed with arthritis</a></li><li><a href="/exercises">Joint exercise programmes</a></li><li><a href="/guides/benefits-pip">PIP and benefits guidance</a></li><li><a href="/helpline">Arthritis helpline and support</a></li></ul></nav>`;

  const supportLinks = data?.article?.slug
    ? `<nav aria-label="Arthritis support and guides"><a href="/arthritis-support">Arthritis support</a> · <a href="/guides">Arthritis guides</a> · <a href="/authors">Authors and editorial team</a></nav>`
    : "";

  const healthDisclaimer = '<section aria-label="Health information disclaimer" class="health-information-disclaimer"><h2>Health Information Disclaimer</h2><p>The information provided by Living With Arthritis is intended to educate and support readers. Health guidance changes over time, so please check when each article was published or last reviewed.</p><p>Our content is not a substitute for professional medical advice. Always consult your GP or another qualified healthcare professional regarding your individual health concerns.</p><p>In an emergency, call 999. For urgent medical advice, contact NHS 111, or your GP or GP out-of-hours service in Northern Ireland.</p></section>';
  // The static block is what a reader sees before React paints, so its H1
  // must be the same heading the page renders. Blog articles carry the title
  // in article.title; a mismatch means the block would show a different H1.
  if (article?.title && !headingOverride && String(article.title).trim() !== String(heading).trim()) {
    throw new Error(`static article H1 "${heading}" does not match the page title "${article.title}"`);
  }
  return labelArticleSections(
    `<article id="static-article" class="static-article">` +
    `<h1>${escText(heading)}</h1>` +
    author + reviewer +
    (data?.illustratedStandfirst ? renderArticleHtml(data.illustratedStandfirst) : "") +
    answer + (hipOpening ? `<div class="static-article-body">${stripBodyBloat(hipOpening)}</div>` : "") + (data?.internationalTerms?.length ? `<details><summary>UK terms explained for international readers</summary><dl>${data.internationalTerms.map(term => `<dt>${escText(term.term)}</dt><dd>${escText(term.explanation)} <a href="${escText(term.source)}">${escText(term.label)}</a></dd>`).join("")}</dl><p>UK care pathways and medicine advice remain UK-specific. Check local advice where you live.</p></details>` : "") + (data?.summaryReviewNote ? `<p class="editorial-review-note">${escText(data.summaryReviewNote)}</p>` : "") + takeaways +
    (bodyHtml ? `<div class="static-article-body">${stripBodyBloat(bodyHtml)}</div>` : "") +
    `<p><em>${updated}This is general information, not a substitute for personalised medical advice.</em></p>` +
    faqHtml +
    nextStep +
    references + related + supportLinks +
    conditionTopicLinks(data?.article) +
    keywordRelatedLinks(data?.article) + healthDisclaimer + reviewFooter +
    `</article>`
  );
}

/**
 * Remove markup that adds bytes but no readable text for crawlers and LLMs:
 * decorative inline <svg> icons (aria-hidden), HTML comments, and raw JSON
 * <script> payloads.
 * Never touches JSON-LD (application/ld+json) or the article hydration
 * payload (#static-article-data), and is only applied to <body> markup.
 */
export function stripBodyBloat(html) {
  const src = String(html ?? "");
  return removeBloatRanges(src, parseFragment(src, { sourceCodeLocationInfo: true }));
}

/** Apply stripBodyBloat to the <body> of a full HTML document only. */
export function stripDocumentBodyBloat(html) {
  const src = String(html ?? "");
  const doc = parse(src, { sourceCodeLocationInfo: true });
  const htmlEl = doc.childNodes?.find((n) => n.tagName === "html");
  const body = htmlEl?.childNodes?.find((n) => n.tagName === "body");
  return body ? removeBloatRanges(src, body) : src;
}

// DOM-based (parse5 source offsets), not regex: removes whole nodes from the
// original string so nothing else in the document is re-serialised.
function removeBloatRanges(src, root) {
  const attr = (node, name) => node.attrs?.find((a) => a.name === name)?.value;
  const ranges = [];
  const visit = (node) => {
    for (const child of node.childNodes || []) {
      const loc = child.sourceCodeLocation;
      const isComment = child.nodeName === "#comment";
      const isDecorativeSvg = child.tagName === "svg" && attr(child, "aria-hidden") === "true";
      const isRawJson = child.tagName === "script"
        && String(attr(child, "type") || "").toLowerCase() === "application/json"
        && attr(child, "id") !== "static-article-data";
      if (loc && (isComment || isDecorativeSvg || isRawJson)) {
        ranges.push([loc.startOffset, loc.endOffset]);
      } else {
        visit(child.content || child);
      }
    }
  };
  visit(root);
  let out = src;
  for (const [a, b] of ranges.sort((x, y) => y[0] - x[0])) out = out.slice(0, a) + out.slice(b);
  return out;
}

export function replaceSeoFallback(html, innerHtml, { visible = false, route = "" } = {}) {
  const feedback = isInformationFeedbackPath(route)
    ? `<section aria-label="${FEEDBACK_LABEL}"><h2>${FEEDBACK_LABEL}</h2><p>${FEEDBACK_TEXT} <a href="${FEEDBACK_POLICY_PATH}">How to send feedback or report a mistake</a>.</p></section>`
    : "";
  const attrs = visible
    ? `id="seo-fallback" data-visible="true"`
    : `id="seo-fallback" style="position:absolute;width:1px;height:1px;overflow:hidden;clip:rect(0 0 0 0);clip-path:inset(50%);white-space:nowrap;"`;
  const block = `<div ${attrs}>\n      <header><a href="/">Living With Arthritis</a></header>\n      <a href="#static-main-content" class="sr-only focus:not-sr-only">Skip to main content</a>\n      <main id="static-main-content" tabindex="-1">\n        ${innerHtml}\n      </main>\n      ${feedback}\n      <footer><nav aria-label="Footer"><a href="/conditions/arthritis">Types of arthritis</a> · <a href="/contact">Contact us</a> · <a href="/accessibility">Accessibility</a> · <a href="/privacy">Privacy policy</a></nav></footer>\n      </div>`;
  const doc = parse(html, { sourceCodeLocationInfo: true });
  // The homepage-only first-paint shell must never survive on another route.
  // DOM replacement handles nested divs; a first-closing-div regex did not.
  const byId = new Map();
  const visit = (node) => {
    const id = node.attrs?.find((a) => a.name === "id")?.value;
    if (id) byId.set(id, node);
    for (const child of node.childNodes || []) visit(child);
  };
  visit(doc);
  const replacements = [];
  const boot = byId.get("boot-hero")?.sourceCodeLocation;
  if (boot) replacements.push({ start: boot.startOffset, end: boot.endOffset, text: "" });
  const fallback = byId.get("seo-fallback")?.sourceCodeLocation;
  const root = byId.get("root")?.sourceCodeLocation;
  if (fallback) replacements.push({ start: fallback.startOffset, end: fallback.endOffset, text: block });
  else if (root?.startTag && root?.endTag) {
    // Replace all nested root children, never only the first closing div.
    return html.slice(0, root.startTag.endOffset) + block + html.slice(root.endTag.startOffset);
  }
  let out = html;
  for (const r of replacements.sort((a, b) => b.start - a.start)) {
    out = out.slice(0, r.start) + r.text + out.slice(r.end);
  }
  return out;
}

export function uniqueBodyNeedle(data) {
  const text = stripToText(data?.article?.content || data?.bodyHtml || "");
  if (text.length < 80) return "";
  const start = Math.min(180, Math.max(0, text.length - 80));
  return text.slice(start, start + 48);
}

export function htmlHasFullArticle(html, data) {
  const needle = uniqueBodyNeedle(data);
  if (needle.length >= 24) return html.includes(needle);
  if (html.includes('id="static-article"')) {
    const heading = stripToText(data?.question || data?.title || "");
    return heading.length >= 12 && html.includes(heading.slice(0, 12));
  }
  return false;
}

export function embedArticleJson(html, article) {
  if (!article?.slug || !article?.content) return html;
  const payload = JSON.stringify(correctApprovedUrgentJointSymptomsArticle(neutralBlogIdentity(article))).replace(/</g, "\\u003c");
  const tag = `<script type="application/json" id="static-article-data">${payload}</script>`;
  if (html.includes('id="static-article-data"')) {
    return html.replace(
      /<script type="application\/json" id="static-article-data">[\s\S]*?<\/script>/,
      tag,
    );
  }
  return html.replace(/<\/body>/i, `    ${tag}\n  </body>`);
}

export const HOME_SHELL_HEADING =
  "Living With Arthritis — charity for people with joint pain in the UK";
