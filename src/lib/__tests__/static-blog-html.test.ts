// @vitest-environment jsdom
/// <reference types="node" />
import { readFileSync } from "node:fs";
import { resolve } from "node:path";
import { describe, expect, it } from "vitest";
import { PRERENDER_ROUTES } from "../../../scripts/prerender-routes.mjs";
import { patchShareMeta, rewriteHead } from "../../../scripts/inject-canonicals.mjs";
import {
  HOME_SHELL_HEADING,
  buildStaticArticleInner,
  composeArticleBody,
  htmlHasFullArticle,
  replaceSeoFallback,
} from "../../../scripts/static-article-html.mjs";
import { readEmbeddedBlogArticle } from "@/lib/embeddedBlogArticle";
import blogSlugs from "@/data/blog-slugs.generated.json";
import { resolveSeoRedirect } from '@/lib/seoRedirects';

const TEMPLATE = `<!doctype html>
<html lang="en-GB">
  <head>
    <title>Living With Arthritis | UK charity for arthritis and frailty support</title>
    <meta name="description" content="UK charity homepage description" />
    <meta property="og:url" content="https://livingwitharthritis.org.uk/" />
    <link rel="canonical" href="https://livingwitharthritis.org.uk/" />
  </head>
  <body>
    <div id="root">
      <div id="seo-fallback" aria-hidden="true" style="position:absolute;width:1px;height:1px;overflow:hidden;">
      <main>
        <h1>${HOME_SHELL_HEADING}</h1>
        <p>Living With Arthritis is a UK charity helping the 10 million people in Britain living with arthritis and joint pain.</p>
      </main>
      </div>
    </div>
  </body>
</html>`;

const WORK_ARTICLE = {
  slug: "arthritis-and-work-uk",
  title: "Arthritis at Work UK – Rights, Adjustments & Practical Tips",
  excerpt: "Managing arthritis while working in the UK.",
  content: `## Workplace rights

In the UK, arthritis can be a disability under the Equality Act 2010 when it has a substantial long-term effect on day-to-day activities.

Employers must consider reasonable adjustments such as flexible hours, ergonomic equipment and Access to Work funding.

## Talking to your employer

Prepare a short note covering your diagnosis, the tasks that are hardest, and the adjustments that would help. Occupational health can support that conversation.`,
  date: "2026-06-08",
  category: "Lifestyle",
  image_url: null,
  meta_title: "Arthritis at Work UK – Rights, Adjustments & Practical Tips",
  meta_description: "Managing arthritis while working in the UK.",
  keywords: null,
  author: "Maxwell",
  author_credentials: "Band 8 Advanced Physiotherapy Practitioner",
  reviewed_by: "Maxwell",
  reviewer_credentials: "HCPC PH128483",
  is_published: true,
  display_order: 1,
  updated_at: "2026-08-31",
  direct_answer:
    "In the UK, arthritis is considered a disability under the Equality Act 2010 if it significantly affects daily activities for at least 12 months.",
  citations: null,
};

const WORK_HEAD = {
  title:
    "Arthritis at Work UK – Rights, Adjustments & Practical Tips | Living With Arthritis",
  description: "Managing arthritis while working in the UK.",
  question: "Arthritis at Work UK – Rights, Adjustments & Practical Tips",
  answer: WORK_ARTICLE.direct_answer,
  breadcrumb: "Arthritis at Work UK",
  about: "Lifestyle",
  updatedAt: "2026-08-31",
  article: WORK_ARTICLE,
};

describe("static blog HTML for Soft 404s", () => {
  it("replaces an inherited secure social image in fresh and retained HTML", () => {
    const template = TEMPLATE.replace("</head>", '<meta property="og:image:secure_url" content="https://example.com/home.png" /></head>');
    const data = { ...WORK_HEAD, ogImage: "https://example.com/work.png" };
    for (const html of [rewriteHead(template, "/blog/arthritis-and-work-uk", data), patchShareMeta(template, data)]) {
      expect(html).toContain('property="og:image:secure_url" content="https://example.com/work.png"');
      expect(html).not.toContain("https://example.com/home.png");
      expect(html.match(/property="og:image:secure_url"/g)).toHaveLength(1);
    }
  });

  it("keeps search results out of the index while allowing guide discovery", () => {
    expect(rewriteHead(TEMPLATE, "/search")).toContain('name="robots" content="noindex, follow"');
  });
  it("preserves skip navigation and landmarks when replacing the new homepage shell twice", () => {
    const source = readFileSync(resolve("index.html"), "utf8");
    const first = replaceSeoFallback(source, "<h1>First article</h1>");
    const second = replaceSeoFallback(first, "<h1>Updated article</h1>");
    expect(second).not.toContain("First article");
    expect(second).toContain("Updated article");
    expect(second.match(/<main\b/g)).toHaveLength(1);
    expect(second.match(/<footer>/g)).toHaveLength(1);
    expect(second).toContain('href="#static-main-content"');
    expect(second).toContain('<main id="static-main-content" tabindex="-1">');
    expect(second).toContain('<header><a href="/">Living With Arthritis</a></header>');
  });

  it("prerenders every published blog slug and the hand-arthritis exercises page", () => {
    const missing = (blogSlugs as string[]).filter(
      (slug) => !resolveSeoRedirect(`/blog/${slug}`)
        && !PRERENDER_ROUTES.includes(`/blog/${slug}`),
    );
    expect(missing).toEqual([]);
    expect(PRERENDER_ROUTES).toContain("/blog/arthritis-and-work-uk");
    expect(PRERENDER_ROUTES).toContain("/blog/best-diet-for-joint-pain-uk");
    expect(PRERENDER_ROUTES).toContain("/conditions/hand-arthritis/exercises");
    expect(
      PRERENDER_ROUTES.filter((route: string) =>
        /^\/arthritis-support\/[^/]+\/[^/]+$/.test(route),
      ),
    ).toEqual([]);
  });

  it("writes unique article heading and body into the first HTML", () => {
    const html = rewriteHead(
      TEMPLATE,
      "/blog/arthritis-and-work-uk",
      WORK_HEAD,
    );

    expect(html).toContain(
      "<title>Arthritis at Work UK – Rights | Guide</title>",
    );
    expect(html).toContain(
      'rel="canonical" href="https://livingwitharthritis.org.uk/blog/arthritis-and-work-uk"',
    );
    expect(html).toContain("Equality Act 2010");
    expect(html).toContain("Access to Work");
    expect(html).toContain("Occupational health");
    expect(html).toContain('id="static-article"');
    expect(html).toContain('href="/arthritis-support"');
    expect(html).toContain('href="/guides"');
    expect(html).toContain('href="/authors"');
    expect(html).not.toContain(HOME_SHELL_HEADING);
    expect(html).not.toContain(
      "10 million people in Britain living with arthritis",
    );
    expect(htmlHasFullArticle(html, WORK_HEAD)).toBe(true);
  });

  it("replaces the homepage fallback with a clipped unique article (no FOUC)", () => {
    const inner = buildStaticArticleInner({
      question: "Best exercises for hand arthritis",
      answer:
        "Daily range-of-motion and gentle grip work preserves hand function.",
      bodyHtml:
        "<p>Daily range-of-motion and gentle grip work preserves hand function, reduces stiffness, and protects the small joints from contracture.</p><ul><li>Maintains finger and thumb range of motion</li></ul>",
    });
    const html = replaceSeoFallback(TEMPLATE, inner, { visible: false });

    expect(html).toContain("Best exercises for hand arthritis");
    expect(html).toContain("small joints from contracture");
    expect(html).toContain("clip:rect(0 0 0 0)");
    expect(html).not.not.toContain('id="seo-fallback" aria-hidden="true"');
    expect(html).not.toContain(HOME_SHELL_HEADING);
  });

  it("paints the static article when a route opts in with data-visible", () => {
    const inner = buildStaticArticleInner({
      question: "Best exercises for hand arthritis",
      answer:
        "Daily range-of-motion and gentle grip work preserves hand function.",
      bodyHtml:
        "<p>Daily range-of-motion and gentle grip work preserves hand function, reduces stiffness, and protects the small joints from contracture.</p>",
    });
    const html = replaceSeoFallback(TEMPLATE, inner, { visible: true });

    // Opted-in routes paint this block, so it must carry the marker index.html
    // keys off and must not carry the inline clip the hidden variant uses.
    expect(html).toContain('id="seo-fallback" data-visible="true"');
    expect(html).not.toContain("clip:rect(0 0 0 0)");
    expect(html).not.toContain(HOME_SHELL_HEADING);
  });

  it("paints unique article HTML in rewriteHead on a blog route", () => {
    const html = rewriteHead(
      TEMPLATE,
      "/blog/arthritis-and-work-uk",
      WORK_HEAD,
    );
    expect(html).toContain("Equality Act 2010");
    // Blog routes opt into the first paint, so the block is marked visible and
    // carries no inline clip; index.html scopes the clip to :not([data-visible]).
    expect(html).toContain('id="seo-fallback" data-visible="true"');
    expect(html).not.toContain("clip:rect(0 0 0 0)");
    expect(html).not.not.toContain('id="seo-fallback" aria-hidden="true"');
  });

  it("keeps a full article when a thin where-to-go-next list is attached", () => {
    const repeated = "Daily living and mobility are scored separately for PIP. ";
    const html = buildStaticArticleInner({
      question: "Can you get PIP for arthritis?",
      answer: "Short answer only.",
      bodyHtml:
        '<h2>Where to go next</h2><ul><li><a href="/blog/sex-and-intimacy-with-arthritis">Sex and intimacy</a></li></ul>',
      article: {
        title: "Can you get PIP for arthritis?",
        author: "Louis Maxwell",
        author_credentials: "Band 8 Advanced Physiotherapy Practitioner, HCPC PH128483",
        reviewed_by: "Louis Maxwell",
        reviewer_credentials: "Band 8 Advanced Physiotherapy Practitioner, HCPC PH128483",
        content: `<p>${repeated.repeat(30)} Use the printable PIP evidence diary before the claim form.</p>`,
      },
    });
    expect(html).toContain("PIP evidence diary");
    expect(html).toContain("disclosed self-review");
    expect(html).not.toContain("sex-and-intimacy-with-arthritis");
    expect(html).not.toContain(">Reviewed by Louis Maxwell");
    expect(composeArticleBody({
      bodyHtml: "<p>Only a teaser.</p>",
      article: { content: `<p>${repeated.repeat(30)}</p>` },
    })).not.toContain("Only a teaser");
  });

  it("reads an embedded article only when the slug matches", () => {
    document.body.innerHTML = `<script type="application/json" id="static-article-data">${JSON.stringify(
      WORK_ARTICLE,
    )}</script>`;

    expect(readEmbeddedBlogArticle<{ slug?: string; content?: string; title?: string }>(document, "arthritis-and-work-uk")?.title).toBe(
      WORK_ARTICLE.title,
    );
    expect(readEmbeddedBlogArticle(document, "best-diet-for-joint-pain-uk")).toBeNull();
  });

  it("keeps the published blog inventory in blog-head-data.json", () => {
    const heads = JSON.parse(
      readFileSync(resolve(process.cwd(), "scripts/blog-head-data.json"), "utf8"),
    ) as Record<string, { article?: { content?: string } }>;

    expect(heads["/blog/arthritis-and-work-uk"]).toBeTruthy();
    expect(heads["/blog/best-diet-for-joint-pain-uk"]).toBeTruthy();
    expect(
      heads["/blog/arthritis-and-work-uk"].article?.content,
    ).toMatch(/Equality Act|workplace|Access to Work/i);
    expect(
      heads["/blog/best-diet-for-joint-pain-uk"].article?.content?.length ?? 0,
    ).toBeGreaterThan(400);
    const missing = (blogSlugs as string[]).filter(
      (slug) => !heads[`/blog/${slug}`]?.article?.content,
    );
    expect(missing).toEqual([]);

    const conditions = JSON.parse(
      readFileSync(
        resolve(process.cwd(), "scripts/condition-head-data.json"),
        "utf8",
      ),
    ) as Record<string, { bodyHtml?: string; question?: string }>;
    expect(conditions["/conditions/hand-arthritis/exercises"]?.question).toMatch(
      /hand arthritis/i,
    );
    expect(
      conditions["/conditions/hand-arthritis/exercises"]?.bodyHtml,
    ).toMatch(/grip|finger|range-of-motion/i);

    expect(conditions["/conditions/lupus/exercises"]?.question).toMatch(/lupus/i);
    expect(conditions["/conditions/lupus/exercises"]?.bodyHtml).toMatch(/UV|photosensit|swim/i);
    expect(conditions["/conditions/lupus/symptoms"]?.bodyHtml).toMatch(/ANA|butterfly|kidney/i);
    expect(conditions["/conditions/reactive-arthritis/diet"]?.bodyHtml).toMatch(/gut|kefir|NSAID/i);
    expect(conditions["/conditions/reactive-arthritis/symptoms"]?.bodyHtml).toMatch(/septic|infection/i);
    expect(conditions["/conditions/ankylosing-spondylitis/diet"]?.bodyHtml).toMatch(/bone|Mediterranean/i);
    expect(conditions["/conditions/ankylosing-spondylitis/treatment"]?.bodyHtml).toMatch(/NSAID|biologic/i);
  });

  it("rewriteHead produces article titles for a frailty slug and a legacy slug", () => {
    const heads = JSON.parse(
      readFileSync(resolve(process.cwd(), "scripts/blog-head-data.json"), "utf8"),
    ) as Record<string, { title?: string; article?: { title?: string } }>;

    const frailtySlug = "knee-osteoarthritis-frailty-staying-steady-home-uk";
    const legacySlug = "vitamin-d-arthritis-uk";

    for (const slug of [frailtySlug, legacySlug]) {
      const pathKey = `/blog/${slug}`;
      const head = heads[pathKey];
      expect(head?.title, `${pathKey} missing head`).toBeTruthy();

      const html = rewriteHead(TEMPLATE, pathKey, head as never);
      const titleMatch = html.match(/<title[^>]*>([\s\S]*?)<\/title>/i);
      const title = (titleMatch?.[1] ?? "").replace(/&amp;/g, "&").trim();
      expect(title.length).toBeGreaterThan(10);
      expect(title).not.toMatch(/Living With Arthritis \| UK charity/i);
      expect(title.toLowerCase()).toContain(
        String(head.article?.title ?? head.title ?? "")
          .replace(/\s*\|\s*Living With Arthritis.*$/i, "")
          .slice(0, 24)
          .toLowerCase(),
      );
      expect(html).toContain(
        `rel="canonical" href="https://livingwitharthritis.org.uk/blog/${slug}"`,
      );
      // Minimal TEMPLATE has no og:title tag; inject-canonicals adds it in real builds.
      // Assert the article title made it into <title> (share Soft-404 guard).
      expect(html).toContain("<title>");
      expect(html).not.toContain(HOME_SHELL_HEADING);
    }
  });


  it("unknown blog slug ships Page not found + noindex (never homepage OG)", () => {
    const html = rewriteHead(TEMPLATE, "/blog/this-slug-is-not-published-xyz");
    expect(html).toContain("Page Not Found (404) | Living With Arthritis");
    expect(html).toContain('content="noindex, follow"');
    expect(html).not.toMatch(/Living With Arthritis \| UK charity for arthritis/i);
    expect(html).toContain(
      'rel="canonical" href="https://livingwitharthritis.org.uk/blog/this-slug-is-not-published-xyz"',
    );
  });

  it("unknown city or service /uk paths ship Page not found + noindex (never homepage OG)", () => {
    for (const route of [
      "/arthritis-support/not-a-real-city-xyz",
      "/uk/not-a-real-city-xyz/physiotherapy",
      "/uk/london/not-a-real-service-xyz",
    ]) {
      const html = rewriteHead(TEMPLATE, route);
      expect(html, route).toContain("Page Not Found (404) | Living With Arthritis");
      expect(html, route).toContain('content="noindex, follow"');
      expect(html, route).not.toMatch(/Living With Arthritis \| UK charity for arthritis/i);
    }
  });

  it("valid /exercises/:joint/for/:condition pages ship unique indexable heads (16 Dec 2026)", () => {
    const a = rewriteHead(TEMPLATE, "/exercises/knee/for/osteoarthritis");
    expect(a).toContain("Knee Exercises for Osteoarthritis");
    expect(a).not.toContain("noindex");
    const b = rewriteHead(TEMPLATE, "/exercises/hip/for/polymyalgia-rheumatica");
    expect(b).toContain("Hip Exercises for Polymyalgia Rheumatica");
    expect(b).not.toContain(a.match(/<meta name="description" content="[^"]*"/)?.[0] ?? "impossible");
    const bad = rewriteHead(TEMPLATE, "/exercises/elbow/for/osteoarthritis");
    expect(bad).toContain("Page Not Found (404) | Living With Arthritis");
  });

  it("merged /uk/:city/:service paths no longer ship their own heads (29 Dec 2026)", () => {
    // The four service pages per city were folded into the city hub and 301
    // there; the static head layer must not keep advertising them as pages.
    const html = rewriteHead(TEMPLATE, "/uk/london/waiting-list-help");
    expect(html).toContain("Page Not Found (404) | Living With Arthritis");
    expect(html).toContain('content="noindex, follow"');
  });

  it("known city hubs ship unique indexable heads (never homepage OG)", async () => {
    const { buildCityHubHtml } = await import("../../../scripts/write-city-hub-html.mjs");
    const html = buildCityHubHtml({
      slug: "london",
      name: "London",
      region: "Greater London",
      description: "Find arthritis support in London.",
    });
    expect(html).toContain("Arthritis Support in London");
    expect(html).toContain('content="index, follow"');
    expect(html).not.toContain("noindex");
    expect(html).toContain('property="og:title" content="Arthritis Support in London | Living With Arthritis"');
    expect(html).not.toMatch(/Living With Arthritis \| UK charity for arthritis/i);
    expect(html).toContain('id="main-content"');
    expect(html).toContain("not a diagnosis");
    expect(html).toContain("UK national charity");
    expect(html).toContain("/exercises");
    expect(html).toContain("/conditions/rheumatoid-arthritis");
    expect(html).toContain("/guides/benefits-pip");
  });

  it("keeps city doorways out of the curated prerender list", () => {
    expect(
      PRERENDER_ROUTES.filter((route: string) =>
        /^\/arthritis-support\/[^/]+/.test(route),
      ),
    ).toEqual([]);
    expect(PRERENDER_ROUTES).toContain("/arthritis-support");
  });

});

it("replaces the retired urgent advice in the real generated article fallback", () => {
  const html = rewriteHead(TEMPLATE, "/blog/topical-nsaids-often-overlooked-often-effective");
  const doc = new DOMParser().parseFromString(html, "text/html");
  const fallback = doc.querySelector("#seo-fallback");
  expect(fallback?.textContent).not.toContain("New swelling, fever, or rapid loss of function deserve same-week review.");
  const warning = [...(fallback?.querySelectorAll("li") || [])].find(li => li.textContent?.includes("Ask for an urgent GP appointment or contact NHS 111 where available"));
  expect(warning?.textContent).toContain("Call 999 in an emergency.");
  expect([...warning!.querySelectorAll("a")].map(link => link.getAttribute("href"))).toEqual([
    "https://www.nhs.uk/conditions/septic-arthritis/",
    "https://www.nhs.uk/symptoms/joint-pain/",
    "https://www.nidirect.gov.uk/articles/gp-out-hours-service",
  ]);
});

it.each(["arthritis-and-gardening-uk", "cooking-with-arthritis-uk"])("uses the separately approved urgent warning in initial HTML for %s", (slug) => {
  const html = rewriteHead(TEMPLATE, `/blog/${slug}`);
  const doc = new DOMParser().parseFromString(html, "text/html");
  const fallback = doc.querySelector("#seo-fallback");
  expect(fallback?.textContent).not.toContain("especially with a fever");
  const warning = [...(fallback?.querySelectorAll("p") || [])].find(p => p.textContent?.includes("Do not wait for a fever."));
  expect(warning?.textContent).toContain("if severe pain starts suddenly in one joint");
  expect([...warning!.querySelectorAll("a")].map(link => link.getAttribute("href"))).toEqual([
    "https://www.nhs.uk/conditions/septic-arthritis/",
    "https://www.nhs.uk/symptoms/joint-pain/",
    "https://www.nidirect.gov.uk/articles/gp-out-hours-service",
  ]);
  if (slug === "arthritis-and-gardening-uk") {
    expect(warning?.textContent).toContain("if a cut becomes red, hot, swollen or painful, or you are unsure about your tetanus protection.");
  } else {
    expect(warning?.textContent).toContain("For a very large or deep burn or scald, a burn on the face, genitals or bottom, or a chemical or electrical burn, call 999 or go to A&E immediately. Do not drive yourself. If the burn is not an emergency and you are unsure what to do, contact NHS 111 where available or your local urgent-care service.");
    expect(fallback?.textContent).not.toContain("Get urgent advice from NHS 111 for a burn larger than your palm, or a deep burn, and call 999 for a severe burn or a fire.");
  }
});

it("shows the approved urgent advice and five sources for the Daily Arthritis Planner only", () => {
  const slug = "daily-arthritis-planner-printable";
  const route = `/blog/${slug}`;
  const doc = new DOMParser().parseFromString(rewriteHead(TEMPLATE, route), "text/html");
  const article = readEmbeddedBlogArticle(doc, slug);
  const embedded = article?.content ?? "";
  const retired = "a joint becomes hot and swollen and you feel unwell or have a temperature";
  const oldFooter = "If you feel very unwell, call 999 or go to A&E. For urgent advice, contact NHS 111.";
  const newFooter = "Call 999 in a life-threatening emergency. For urgent advice, contact your GP or NHS 111 where available. In Northern Ireland, contact your GP or the GP out-of-hours service.";
  const sources = [
    "https://www.nice.org.uk/guidance/ng219/chapter/recommendations",
    "https://www.nhs.uk/conditions/septic-arthritis/",
    "https://www.nhs.uk/symptoms/joint-pain/",
    "https://www.nidirect.gov.uk/articles/gp-out-hours-service",
    "https://www.nhs.uk/nhs-services/urgent-and-emergency-care-services/when-to-call-999/",
  ];
  for (const body of [doc.querySelector("#seo-fallback")!]) {
    expect(body.textContent).not.toContain(retired);
    expect(body.textContent).not.toContain(oldFooter);
    expect(body.textContent).toContain(newFooter);
    const warning = [...body.querySelectorAll("p")].filter(p => p.textContent?.includes("Do not wait for a fever."));
    expect(warning).toHaveLength(1);
    expect(warning[0].textContent).toContain("your plan is no longer manageable, or you are struggling with daily tasks.");
    expect(warning[0].textContent).toContain("Go to A&E if you cannot walk or put weight on the joint");
    expect([...warning[0].querySelectorAll("a")].map(a => a.getAttribute("href"))).toEqual(sources);
  }
  expect(embedded).not.toContain(retired);
  expect(embedded).not.toContain(oldFooter.replace("A&E", "A&amp;E"));
  expect(embedded).toContain(newFooter);
  expect(embedded).toContain("Do not wait for a fever.");
  expect(embedded).toContain("Go to A&amp;E if you cannot walk or put weight on the joint");
  for (const source of sources) expect(embedded).toContain(`href="${source}"`);
  const unrelatedDoc = new DOMParser().parseFromString(rewriteHead(TEMPLATE, "/blog/managing-arthritis-flare-ups-at-home"), "text/html");
  expect(unrelatedDoc.querySelector("#seo-fallback")?.textContent).not.toContain("Sources for urgent joint symptoms:");
});


it("renders the six approved main flare changes without doing the separately held citation swap", () => {
  const route = "/blog/arthritis-flare-up-what-to-do";
  const doc = new DOMParser().parseFromString(rewriteHead(TEMPLATE, route), "text/html");
  const text = doc.querySelector("#seo-fallback")?.textContent?.replace(/\s+/g, " ");
  const item = readEmbeddedBlogArticle<{ slug?: string; citations: { label: string }[]; direct_answer: string; key_takeaways: string[]; content: string }>(doc, "arthritis-flare-up-what-to-do")!;
  const pairs = [
  [
    "An arthritis flare-up is a temporary spike in pain, stiffness, swelling or fatigue. Protect hot joints, keep gentle movement, use cold for swelling or heat for stiffness, follow any flare plan from your team, and seek clinical advice if you have fever, a single very hot red joint, or worsening symptoms.",
    "An arthritis flare-up is a temporary spike in pain, stiffness, swelling or fatigue. Get urgent help from a GP or NHS 111 where available if severe pain starts suddenly in one joint or a painful joint becomes hot and swollen. Do not wait for a fever."
  ],
  [
    "A suddenly hot, swollen joint with fever or feeling very unwell needs urgent GP or NHS 111 advice.",
    "Get urgent help from a GP or NHS 111 where available if severe pain starts suddenly in one joint or a painful joint becomes hot and swollen. Do not wait for a fever."
  ],
  [
    "An arthritis flare-up is a temporary spike in pain, stiffness, swelling or fatigue. In the first 24–72 hours: protect hot joints, keep gentle movement, use cold for swelling or heat for stiffness, follow any flare plan from your rheumatology team, and rest before you crash. Contact your GP, rheumatology advice line or NHS 111 if you have fever, a single very hot red joint, or symptoms that keep worsening.",
    "If this is a familiar flare and there are no urgent signs, follow the plan agreed with your rheumatology team. In the first 24–72 hours, protect sore joints, keep gently moving if you can, use cold for swelling or heat for stiffness, and take short rests. If symptoms keep worsening, contact your GP or rheumatology team."
  ],
  [
    "Fever, feeling systemically unwell, or a single joint that is extremely hot, red and swollen (infection must be ruled out)",
    "Ask for an urgent GP appointment or contact NHS 111 where available if severe pain starts suddenly in one joint, a painful joint becomes hot and swollen, the skin around a painful joint changes colour, or the joint suddenly becomes hard to move. Get urgent advice if you have joint pain and feel unwell, feverish or shivery. Do not wait for a fever. In Northern Ireland, contact your GP or the GP out-of-hours service."
  ],
  [
    "Use NHS 111 for urgent advice, or 999 / A&E if you feel severely unwell. Pair self-management with our longer flare-up guide and pain relief guide.",
    "Go to A&E if you cannot walk or put weight on the joint, or if you have severe joint pain after a fall or injury. Call 999 in a life-threatening emergency. Pair self-management with our longer flare-up guide and pain relief guide."
  ],
  [
    "If you feel very unwell, call 999 or go to A&E. For urgent advice, contact NHS 111.",
    "Call 999 in a life-threatening emergency. For urgent advice, contact your GP or NHS 111 where available. In Northern Ireland, contact your GP or the GP out-of-hours service."
  ]
];
  for (const [old, revised] of pairs) {
    expect(text).not.toContain(old);
    expect(text).toContain(revised);
  }
  expect(item.direct_answer).toBe(pairs[0][1]);
  expect(item.key_takeaways).toContain(pairs[1][1]);
  expect(item.content).toContain(pairs[2][1]);
  expect(item.content).toContain(pairs[3][1]);
  // The existing links split the closing paragraph; compare its exact HTML.
  const closingHtml = pairs[4][1]
    .replace("A&E", "A&amp;E")
    .replace("flare-up guide", '<a href="/arthritis-flare-ups">flare-up guide</a>')
    .replace("pain relief guide", '<a href="/guides/arthritis-pain-relief">pain relief guide</a>');
  expect(item.content).toContain(closingHtml);
  expect(item.content).toContain(pairs[5][1]);
  expect(item.citations.some(c => c.label === "Arthritis UK: Managing arthritis flare ups")).toBe(false);
  for (const url of ["https://www.nice.org.uk/guidance/ng219/chapter/recommendations", "https://www.nhs.uk/conditions/septic-arthritis/", "https://www.nhs.uk/symptoms/joint-pain/", "https://www.nidirect.gov.uk/articles/gp-out-hours-service", "https://www.nhs.uk/nhs-services/urgent-and-emergency-care-services/when-to-call-999/"]) {
    expect([...doc.querySelectorAll("#seo-fallback a")].some(a => a.getAttribute("href") === url)).toBe(true);
  }
});

it("aligns the reviewed home article and flare hub takeaways without changing later urgent advice", () => {
  const urgent = "Get urgent help from a GP or NHS 111 where available if severe pain starts suddenly in one joint or a painful joint becomes hot and swollen. Do not wait for a fever.";
  const slug = "managing-arthritis-flare-ups-at-home";
  const home = new DOMParser().parseFromString(rewriteHead(TEMPLATE, `/blog/${slug}`), "text/html");
  const item = readEmbeddedBlogArticle<{ slug?: string; direct_answer: string; key_takeaways: string[]; content: string }>(home, slug)!;
  expect(item.direct_answer).toContain(`${urgent} Contact your GP or clinical team if symptoms keep worsening.`);
  expect(item.key_takeaways).toContain(urgent);
  expect(item.content).toContain("Seek urgent medical advice for sudden severe joint pain or swelling, a hot or red joint");
  expect(home.querySelector("#seo-fallback")?.textContent).toContain(urgent);
  const hub = new DOMParser().parseFromString(rewriteHead(TEMPLATE, "/arthritis-flare-ups"), "text/html");
  expect(hub.querySelector("#seo-fallback")?.textContent).toContain(`${urgent} Go to A&E if you cannot walk or put weight on the joint.`);
  expect(hub.querySelector("#seo-fallback")?.textContent).not.toContain("A single hot, swollen joint with fever");
});
