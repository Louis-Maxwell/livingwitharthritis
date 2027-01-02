import PageFeedback from "@/components/PageFeedback";
import { LOUIS_MAXWELL_REF } from "@/lib/louisMaxwell";
import UrgentHelpAndSources from "@/components/seo/UrgentHelpAndSources";
import { formatReviewDate, nextReviewDate, GUIDE_PUBLISHER_SCHEMA } from "@/lib/reviewDates";
import BlogPdfDownload from '@/components/BlogPdfDownload';
import { hasWithdrawnReviewCredit, isDisclosedSelfReview, isVerifiedMaxwellReviewer, PENDING_REVIEW_TEXT, SELF_REVIEW_DISCLOSURE } from "@/lib/blog/review";
import CaudaEquinaQuestions from '@/components/CaudaEquinaQuestions';
import { lazyWithRetry } from "@/lib/chunkRecovery";
import { useEffect, useState } from "react";
import { useParams, Link, Navigate } from "react-router-dom";
import { BLOG_SLUG_REDIRECTS } from "@/data/blogRedirects";
import blogNoindex from "@/data/blog-noindex.json";
import matchingGenericBanners from "@/data/matching-generic-blog-banners.json";
import { BLOG_VIDEOS } from "@/data/blogVideos";
import { readableParagraphs } from "@/lib/readableParagraphs.mjs";

const BLOG_NOINDEX = new Set<string>(blogNoindex as string[]);
// Only visually matched title cards, not all similarly named cover files.
const HIDDEN_ARTICLE_BANNERS = new Set<string>(matchingGenericBanners);
import { Helmet } from "react-helmet-async";
import Header from "@/components/Header";
import MedicalDisclaimerStrip from "@/components/MedicalDisclaimerStrip";
import { DisclaimerStripShown } from "@/components/disclaimerChrome";
import DeferredMount from '@/components/DeferredMount';
import { ChevronRight, Download, Eye } from "lucide-react";
import { Button } from "@/components/ui/button";
import { sanitizeHtml } from "@/utils/sanitizeHtml";
import { openverseSrcSet, withImageDefaults } from "@/lib/imageFallback";
import { coverSrcSet } from "@/lib/coverSrcSet";
import { htmlToPlainText } from "@/lib/sanitize";

import { useBlogArticle } from "@/hooks/useBlogArticle";
import { useBlogViews } from "@/hooks/useBlogViews";
import SocialShareButtons from "@/components/SocialShareButtons";
import { FACEBOOK_PAGE_URL, SOCIAL_LINKS } from "@/config/social-media";
import ClusterCanonicalNotice from "@/components/seo/ClusterCanonicalNotice";
import TableOfContents, { addHeadingIds } from "@/components/TableOfContents";
import ArticleBookmarkButton from "@/components/blog/ArticleBookmarkButton";
import BlogSoftCTAs from "@/components/blog/BlogSoftCTAs";
import RecommendedNextStep from "@/components/RecommendedNextStep";
import { splitHtmlAfterFirstSection, splitHtmlAtMiddleH2 } from "@/lib/splitHtmlAtMiddleH2";

import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import ViewportSection from "@/components/ViewportSection";
import ArticleFaqSection from "@/components/article/ArticleFaqSection";
import { getMarkdownParser, loadMarkdownParser } from "@/lib/markdownParser";
import { Skeleton } from "@/components/ui/skeleton";
import {
  dedentIndentedHtmlForMarked,
  unwrapEscapedHtmlCodeBlocks,
} from "@/lib/articleHtmlCodeBlocks.mjs";
import type { Citation } from "@/components/blog/ArticleCitations";
import AnswerBox from "@/components/seo/AnswerBox";
import { PIP_ANSWER_HEADING } from "@/data/reviewedPublicCopy";
import KeyTakeaways from "@/components/article/KeyTakeaways";
import GeoPageActions from "@/components/geo/GeoPageActions";
import ArticleVoiceover from "@/components/article/ArticleVoiceover";
import { renderCallouts } from "@/components/article/Callouts";
import { markVisited } from "@/lib/visitedArticles";
import { setLastRead } from "@/lib/lastReadArticle";
import { buildArticleCover } from "@/lib/articleImagePresentation.mjs";
import { onCoverImgError, safeCoverSrc, DEFAULT_OG_PATH } from "@/lib/coverFallback";
import NotFound from "@/pages/NotFound";
import { enforceTitle, enforceDescription } from "@/lib/seoMeta";
import EducationalDisclaimerBox from "@/components/seo/EducationalDisclaimerBox";
import HealthInformationDisclaimer from "@/components/seo/HealthInformationDisclaimer";
import { getClusterForPath } from "@/data/topicClusters";
import { blogReviewSchemaFields } from "@/lib/blog/review";
import { canonicalBlogCategoryKey, BLOG_CATEGORY_LABELS } from "@/data/blogCategories";
import { HIP_RECOVERY_SLUG, HIP_RECOVERY_URGENT_ID, splitHipRecoveryOpening } from "@/lib/hipRecoveryOpening.mjs";
import { distinctSeoTitle } from '@/lib/technicalSeo.mjs';
import { applyInBodyAnchors } from "@/lib/blog/inBodyAnchors";

// Below-the-fold article furniture loads as the reader scrolls towards it
// (ViewportSection), so the first paint only pays for the article itself.
const ArticleVideo = lazyWithRetry(() => import("@/components/blog/ArticleVideo"));
const ClusterRelatedLinks = lazyWithRetry(() => import("@/components/blog/ClusterRelatedLinks"));
const TopicPrevNext = lazyWithRetry(() => import("@/components/blog/TopicPrevNext"));
const KeywordRelatedLinks = lazyWithRetry(() => import("@/components/seo/KeywordRelatedLinks"));
const TopicClusterNav = lazyWithRetry(() => import("@/components/seo/TopicClusterNav"));
const BlogComments = lazyWithRetry(() => import("@/components/BlogComments"));
const BlogHelpfulness = lazyWithRetry(() => import("@/components/BlogHelpfulness"));
const RelatedArticles = lazyWithRetry(() => import("@/components/RelatedArticles"));
const ContinueReadingBar = lazyWithRetry(() => import("@/components/ContinueReadingBar"));
const HealthToolsCTA = lazyWithRetry(() => import("@/components/HealthToolsCTA"));
const CrossLinkBanner = lazyWithRetry(() => import("@/components/CrossLinkBanner"));
const InternalLinks = lazyWithRetry(() => import("@/components/InternalLinks"));
const NextReadStrip = lazyWithRetry(() => import("@/components/NextReadStrip"));
const FeedbackPoll = lazyWithRetry(() => import("@/components/article/FeedbackPoll"));
const InlineRelatedStrip = lazyWithRetry(() => import("@/components/article/InlineRelatedStrip"));
const ArticleClosingCTA = lazyWithRetry(() => import("@/components/article/ArticleClosingCTA"));
const MidArticleNextSteps = lazyWithRetry(() => import("@/components/article/MidArticleNextSteps"));
const EndNextArticleCard = lazyWithRetry(() => import("@/components/article/EndNextArticleCard"));
const ArticleCitations = lazyWithRetry(() => import("@/components/blog/ArticleCitations"));
const Footer = lazyWithRetry(() => import('@/components/Footer'));


/**
 * Remove any H2/H3 whose text ends in "?" plus everything up to the next
 * heading. These get rendered as a dedicated FAQ block below the body, so
 * we drop them from the main prose to prevent duplicate content.
 * Headings marked class="q-heading" are search-question subheadings that
 * belong to the body, so they stay in the prose and out of the FAQ.
 */
function stripQuestionHeadings(html: string): string {
  return html
    .replace(
      /<h([23])(?![^>]*\bq-heading\b)[^>]*>([^<]*\?)\s*<\/h\1>[\s\S]*?(?=<h[1-3][^>]*>|$)/gi,
      "",
    )
    .replace(/<h2[^>]*>\s*Frequently asked questions\s*<\/h2>/gi, "");
}

/** Build a fallback direct-answer sentence from the first substantive paragraph. */
function firstParagraphSummary(html: string): string {
  const m = html.match(/<p[^>]*>([\s\S]*?)<\/p>/i);
  if (!m) return "";
  const text = htmlToPlainText(m[1]);
  if (text.length < 60) return "";
  // First 1–2 sentences, capped at ~280 chars
  const sentences = text.split(/(?<=[.!?])\s+/).slice(0, 2).join(" ");
  return sentences.length > 300 ? sentences.slice(0, 297) + "…" : sentences;
}



function looksLikeMarkdown(src: string): boolean {
  // ATX headings, emphasis lists, or bold lines that CMS rows sometimes leave unparsed
  return /(?:^|\n)#{1,6}\s+\S/.test(src) || /(?:^|\n)(?:[-*+]|\d+\.)\s+\S/.test(src);
}

function prepareArticleSource(md: string): string {
  // Database may store literal \n instead of real newlines
  const normalized = md.replace(/\\n/g, "\n");
  // Already-stored escaped HTML inside <pre><code> (legacy marked bug) → real HTML.
  return unwrapEscapedHtmlCodeBlocks(normalized.trim());
}

/** Pure HTML (no leftover markdown) can be sanitized without the parser. */
function needsMarkdownParser(md: string | undefined | null): boolean {
  if (!md) return false;
  const unwrapped = prepareArticleSource(md);
  return !(unwrapped.startsWith("<") && !looksLikeMarkdown(unwrapped));
}

/** True once the markdown parser is available (immediately when not needed). */
function useMarkdownParserReady(needed: boolean): boolean {
  const [ready, setReady] = useState(() => !needed || getMarkdownParser() !== null);
  useEffect(() => {
    if (!needed || getMarkdownParser()) {
      setReady(true);
      return;
    }
    let cancelled = false;
    setReady(false);
    // On a failed download, show the guide sanitised as-is rather than a
    // skeleton that never resolves.
    const done = () => {
      if (!cancelled) setReady(true);
    };
    loadMarkdownParser().then(done, done);
    return () => {
      cancelled = true;
    };
  }, [needed]);
  return ready;
}

function markdownToHtml(md: string): string {
  const unwrapped = prepareArticleSource(md);
  // Pure HTML (no leftover markdown) — sanitize only.
  // Mixed HTML + markdown (common after quick-answer blocks) must go through marked,
  // otherwise headings/lists stay as literal text and KeyTakeaways scrape related-links.
  const markdownParser = getMarkdownParser();
  if ((unwrapped.startsWith("<") && !looksLikeMarkdown(unwrapped)) || !markdownParser) {
    return sanitizeHtml(unwrapped);
  }
  // Dedent indented HTML so marked never fences block tags as <pre><code>.
  const forMarked = dedentIndentedHtmlForMarked(unwrapped);
  const rawHtml = markdownParser(forMarked);
  return sanitizeHtml(unwrapEscapedHtmlCodeBlocks(rawHtml));
}

function getReadingTime(html: string) {
  const text = htmlToPlainText(html);
  const words = text.split(/\s+/).filter(Boolean).length;
  return Math.max(1, Math.ceil(words / 230));
}

/**
 * Extract Q&A pairs from rendered HTML for FAQPage JSON-LD.
 * Looks for headings (h2/h3) ending in "?" followed by paragraph(s) of answer text.
 * Returns only questions that are present in the article and later rendered
 * in the visible FAQ section. Never manufacture fallback questions for schema.
 */
function extractFaqs(html: string): { question: string; answer: string }[] {
  const faqs: { question: string; answer: string }[] = [];
  const headingRe = /<h[23][^>]*>([\s\S]*?)<\/h[23]>([\s\S]*?)(?=<h[23][^>]*>|$)/gi;
  let m: RegExpExecArray | null;
  while ((m = headingRe.exec(html)) !== null) {
    const qRaw = htmlToPlainText(m[1]);
    if (!qRaw.endsWith("?")) continue;
    if (/^<h[23][^>]*\bq-heading\b/i.test(m[0])) continue;
    const aRaw = htmlToPlainText(m[2].split(/<p class="article-disclaimer">/i, 1)[0]);
    if (qRaw && aRaw && aRaw.length > 30) {
      faqs.push({ question: qRaw, answer: aRaw });
    }
    if (faqs.length >= 6) break;
  }
  return faqs;
}

const BlogPost = () => {
  const { slug } = useParams<{ slug: string }>();
  const redirectTo = slug ? BLOG_SLUG_REDIRECTS[slug] : undefined;
  const { data: article, isLoading } = useBlogArticle(redirectTo ? undefined : slug);
  // Hooks must run on every render — never after the loading/404 early returns.
  const viewCount = useBlogViews(redirectTo ? undefined : slug);
  const markdownReady = useMarkdownParserReady(needsMarkdownParser(article?.content));

  // The hip guide's early safety jump must clear the actual banner height,
  // including translated/enlarged navigation that wraps to another line.
  useEffect(() => {
    if (slug !== HIP_RECOVERY_SLUG || !article || !markdownReady) return;
    const heading = document.getElementById(HIP_RECOVERY_URGENT_ID);
    const banner = document.querySelector<HTMLElement>('header[role="banner"]');
    if (!heading) return;
    const hash = `#${HIP_RECOVERY_URGENT_ID}`;
    const setClearance = () => {
      const sticky = banner && getComputedStyle(banner).position === "sticky";
      const padding = Math.ceil(sticky ? banner.getBoundingClientRect().height : 0) + 12;
      heading.style.scrollMarginTop = `${padding}px`;
      return padding;
    };
    setClearance();
    // A fragment in an initial SPA request may have had no target before render.
    const frame = window.requestAnimationFrame(() => {
      if (window.location.hash === hash) heading.scrollIntoView({ block: "start", behavior: "instant" });
    });
    const resize = typeof ResizeObserver === "function" ? new ResizeObserver(() => {
      const top = heading.getBoundingClientRect().top;
      const padding = setClearance();
      if (window.location.hash === hash && top >= 0 && top < padding - 1) {
        heading.scrollIntoView({ block: "start", behavior: "instant" });
      }
    }) : null;
    if (banner) resize?.observe(banner);
    return () => {
      window.cancelAnimationFrame(frame);
      resize?.disconnect();
      heading.style.removeProperty("scroll-margin-top");
    };
  }, [slug, article, markdownReady]);

  // Persist last-read immediately for "Continue reading" on /blog.
  useEffect(() => {
    if (!slug || redirectTo || !article) return;
    setLastRead({
      slug,
      title: article.title,
      excerpt: article.excerpt,
      category: article.category,
    });
  }, [slug, redirectTo, article]);

  // Mark this article as visited after 5s dwell so bounces don't pollute the set.
  useEffect(() => {
    if (!slug || redirectTo) return;
    const t = window.setTimeout(() => markVisited(slug), 5000);
    return () => window.clearTimeout(t);
  }, [slug, redirectTo]);

  if (redirectTo) {
    return <Navigate to={`/blog/${redirectTo}`} replace />;
  }


  if (isLoading || (article && !markdownReady)) {
    return (
      <div className="min-h-dvh bg-background">
        <Header />
        <main id="main-content" role="main" tabIndex={-1} className="container mx-auto px-6 md:px-10 py-24 max-w-[860px] outline-none">
          <Skeleton className="h-8 w-3/4 mb-4" />
          <Skeleton className="h-4 w-1/2 mb-8" />
          <Skeleton className="h-64 w-full" />
        </main>
        <DeferredMount><ViewportSection><Footer showPageFeedback={false} /></ViewportSection></DeferredMount>
      </div>
    );
  }

  if (!article) {
    return <NotFound />;
  }

  const illustratedGout = slug === "lwa-archive-gout-causes-symptoms-and-treatment";
  const htmlContent = markdownToHtml(article.content).replace(/<(\/?)h1\b/gi, '<$1h2');
  const faqs = extractFaqs(htmlContent);
  const bodyForRender = renderCallouts(illustratedGout ? htmlContent : stripQuestionHeadings(htmlContent));
  const htmlWithIds = addHeadingIds(bodyForRender);
  const { opening: hipOpening, body: articleBodyHtml } = splitHipRecoveryOpening(slug, htmlWithIds);
  // Do not separate a heading from its explanation or cut an authored wrapper.
  const { first: htmlBeforeStrip, second: htmlAfterStrip } = splitHtmlAfterFirstSection(articleBodyHtml);
  const splitAt = htmlBeforeStrip.length;
  // Links are added to the rendered text nodes; the stored article is untouched.
  const attachArticleBody = (el: HTMLDivElement | null) => {
    if (el) applyInBodyAnchors(el, slug ? `/blog/${slug}` : "");
  };
  // Second split at the section boundary (<h2>) closest to the halfway point,
  // for the prerendered "Recommended next step" module.
  const { first: htmlAfterA, second: htmlAfterB } = splitHtmlAtMiddleH2(htmlAfterStrip, articleBodyHtml.length / 2 - splitAt);
  // The first sanitisation names table regions across the whole article. Still
  // sanitise the rendered pieces, but don't nest and renumber those regions.
  const sanitizeArticleFragment = (html: string) => sanitizeHtml(html, { tablesAlreadyWrapped: true });
  // The loaded guide carries its own cover file (the same value the listing
  // cover map is generated from), so the article page never needs that map.
  const cover = article.visuals?.cover ?? buildArticleCover(article.cover);
  const showCoverBanner = !HIDDEN_ARTICLE_BANNERS.has(cover.src.replace(/^.*\//, ""));
  // Topic-matched body figures are independent of the visible cover banner.
  const relatedImages = illustratedGout ? [] : article.visuals?.gallery ?? [];
  const coverAbsolute = cover?.src
    ? `https://livingwitharthritis.org.uk${cover.src}`
    : `https://livingwitharthritis.org.uk${DEFAULT_OG_PATH}`;
  const directAnswer = article.direct_answer || firstParagraphSummary(htmlContent);
  const keyTakeaways = Array.isArray(article.key_takeaways) ? article.key_takeaways.filter(Boolean) : [];
  const readingTime = getReadingTime(htmlContent);
  const publishDate = new Date(article.date).toLocaleDateString("en-GB", { day: "numeric", month: "long", year: "numeric" });
  const updatedAtRaw = (article as { updated_at?: string | null }).updated_at ?? null;
  const updatedDate = updatedAtRaw
    ? new Date(updatedAtRaw).toLocaleDateString("en-GB", { day: "numeric", month: "long", year: "numeric" })
    : null;
  const showUpdated = !!updatedAtRaw && new Date(updatedAtRaw).toDateString() !== new Date(article.date).toDateString();
  const metaTitle = distinctSeoTitle(enforceTitle(article.meta_title || article.title, {
    includeSiteName: false,
    route: `/blog/${slug}`,
  }), article.title);
  const metaDesc = enforceDescription(
    article.meta_description || article.excerpt || "",
    `/blog/${slug}`,
  );
  const pageUrl = `https://livingwitharthritis.org.uk/blog/${slug}`;
  const authorName = article.author || "Living With Arthritis Editorial Team";
  const rawAuthorCreds = article.author_credentials || "Editorial content";
  const authorCreds = /PH123456/i.test(rawAuthorCreds)
    ? "Editorial content"
    : rawAuthorCreds;
  // Reviewer identity is taken exactly as recorded on the post. A legacy
  // placeholder reviewer must never be normalised into the verified
  // clinician: without a verified name, credentials and review date the
  // post simply does not claim clinical review.
  const reviewerName = article.reviewed_by || "";
  const reviewerCreds = article.reviewer_credentials || "";
  // Review credit withdrawn 31 December 2026: the replaced text is not a review,
  // so this guide's footer carries no reviewer, credentials or next review date.
  const reviewCreditWithdrawn = hasWithdrawnReviewCredit(slug ?? article.slug);
  // A post counts as clinically reviewed only with a verified reviewer AND a recorded review date.
  const editorialReviewNote = article.editorial_review_note;
  const blogLastReviewedEarly = editorialReviewNote ? undefined :
    article.last_reviewed;
  const hasVerifiedReviewer = isVerifiedMaxwellReviewer(reviewerName, reviewerCreds) && !editorialReviewNote && Boolean(blogLastReviewedEarly);
  const selfReview =
    isDisclosedSelfReview(authorName, reviewerName) || /self[-\s]?review by\s+[A-Za-z]/i.test(editorialReviewNote || "");
  const citations = Array.isArray(article.citations)
    ? article.citations.filter(
        (citation): citation is Citation =>
          Boolean(citation?.label && /^https?:\/\//i.test(citation.url)),
      )
    : [];
  const dateModifiedIso = updatedAtRaw || article.date;
  // Only an explicitly recorded date establishes when clinical review occurred.
  const blogLastReviewed = blogLastReviewedEarly;
  const nextBlogReview = blogLastReviewed ? article.next_review || nextReviewDate(String(blogLastReviewed)) : null;
  // PDF/print stamp: "Last reviewed" only for a verified, recorded review.
  // Unrecorded posts get an honest status plus their update date, never a
  // modified date relabelled as a review date.
  const pdfDateLine = `${
    editorialReviewNote ||
    (hasVerifiedReviewer && blogLastReviewed
      ? `Reviewed by ${reviewerName || "Louis Maxwell"}, Band 8 Advanced Physiotherapy Practitioner · Published on: ${formatReviewDate(String(article.date))} · Next review: ${nextBlogReview ? formatReviewDate(String(nextBlogReview)) : "18 September 2027"}`
      : `${PENDING_REVIEW_TEXT} · Last updated: ${String(dateModifiedIso).slice(0, 10)}`)
  } · Downloaded: ${new Date().toLocaleDateString("en-GB")}`;
  const topicKey = canonicalBlogCategoryKey(article.category || "");

  const isMaxwellAuthor =
    /\bmaxwell\b/i.test(authorName) && /\bPH128483\b/.test(authorCreds);
  const isNamedPersonAuthor =
    isMaxwellAuthor ||
    (/louis\s+maxwell/i.test(authorName) && authorName.length < 80);
  const authorSchema = isNamedPersonAuthor
    ? { ...LOUIS_MAXWELL_REF }
    : { "@type": "Organization", "name": authorName };
  const reviewedBySchema = hasVerifiedReviewer
    ? { ...LOUIS_MAXWELL_REF }
    : null;
  const reviewSchemaFields = blogReviewSchemaFields({ reviewedBy: reviewedBySchema, lastReviewed: blogLastReviewed });
  const citationSchema = citations.map((citation) => ({
    "@type": "CreativeWork",
    "name": citation.label,
    "url": citation.url,
    ...(citation.publisher
      ? {
          "publisher": {
            "@type": "Organization",
            "name": citation.publisher,
          },
        }
      : {}),
  }));

  return (
    <>
      <Helmet>
        <title>{metaTitle}</title>
        <meta name="description" content={metaDesc} />
        {article.keywords && <meta name="keywords" content={article.keywords} />}
        <meta property="og:title" content={metaTitle} />
        <meta property="og:description" content={metaDesc} />
        <meta property="og:locale" content="en_GB" />
        <meta property="og:type" content="article" />
        <meta property="og:url" content={pageUrl} />
        <meta property="og:site_name" content="Living With Arthritis" />
        <meta property="og:image" content={coverAbsolute} />
        <meta property="og:image:secure_url" content={coverAbsolute} />
        <meta property="og:image:width" content="1200" />
        <meta property="og:image:height" content="630" />
        <meta property="og:image:alt" content={article.title} />
        <meta property="article:published_time" content={article.date} />
        <meta property="article:modified_time" content={dateModifiedIso} />
        <meta property="article:section" content={article.category || "Health"} />
        <meta property="article:author" content={authorName} />
        <meta property="article:tag" content="arthritis" />
        {(article.keywords || "arthritis").split(",").map((keyword) => keyword.trim()).filter(Boolean).slice(0, 8).map((keyword) => (
          <meta key={`article-tag-${keyword}`} property="article:tag" content={keyword} />
        ))}
        <link rel="canonical" href={pageUrl} />

        <meta name="robots" content={slug && BLOG_NOINDEX.has(slug) ? "noindex,follow" : "index,follow,max-image-preview:large,max-snippet:-1,max-video-preview:-1"} />
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content={metaTitle} />
        <meta name="twitter:description" content={metaDesc} />
        <meta name="twitter:image" content={coverAbsolute} />
        <meta name="twitter:image:alt" content={article.title} />
        <meta name="geo.region" content="GB" />
        <script type="application/ld+json">{JSON.stringify({
          "@context": "https://schema.org",
          "@type": "MedicalWebPage",
          "@id": `${pageUrl}#webpage`,
          "url": pageUrl,
          "headline": article.title,
          "description": slug === "pip-for-arthritis-uk"
            ? "Revised on 18 November 2026 after an editorial source check. Not a fresh specialist welfare-rights or qualified clinical review."
            : metaDesc,
          "image": coverAbsolute,
          "datePublished": article.date,
          "dateModified": dateModifiedIso,
          "author": authorSchema,
          "publisher": GUIDE_PUBLISHER_SCHEMA,
          "inLanguage": "en-GB",
          "mainEntity": { "@id": `${pageUrl}#article` },
          "about": { "@type": "MedicalCondition", "name": "Arthritis", "aspect": slug === "rheumatology-appointment-what-to-expect-uk" ? "diagnosis" : "overview" },
          "audience": { "@type": "MedicalAudience", "audienceType": "Patient", "geographicArea": { "@type": "Country", "name": "United Kingdom" } },
          ...reviewSchemaFields,
          "speakable": { "@type": "SpeakableSpecification", "cssSelector": [".speakable-intro", ".speakable-takeaways", ".speakable-faq"] },
          ...(citationSchema.length ? { "citation": citationSchema } : {})
        })}</script>
        <script type="application/ld+json">{JSON.stringify({
          "@context": "https://schema.org",
          "@type": "Article",
          "@id": `${pageUrl}#article`,
          "headline": article.title,
          "description": slug === "pip-for-arthritis-uk"
            ? "Revised on 18 November 2026 after an editorial source check. Not a fresh specialist welfare-rights or qualified clinical review."
            : metaDesc,
          "image": coverAbsolute,
          "datePublished": article.date,
          "dateModified": dateModifiedIso,
          "author": authorSchema,
          "publisher": { "@id": "https://livingwitharthritis.org.uk/#organization" },
          "mainEntityOfPage": { "@id": `${pageUrl}#webpage` },
          "wordCount": htmlToPlainText(htmlContent).split(/\s+/).filter(Boolean).length,
          "inLanguage": "en-GB",
          "isAccessibleForFree": true,
          "articleSection": article.category || "Health",
          "speakable": { "@type": "SpeakableSpecification", "cssSelector": [".speakable-intro", ".speakable-takeaways", ".speakable-faq"] },
          ...(citationSchema.length ? { "citation": citationSchema } : {})
        })}</script>

        <script type="application/ld+json">{JSON.stringify({
          "@context": "https://schema.org",
          "@type": "BreadcrumbList",
          "@id": `${pageUrl}#breadcrumb`,
          "itemListElement": [
            { "@type": "ListItem", "position": 1, "name": "Home", "item": "https://livingwitharthritis.org.uk/" },
            { "@type": "ListItem", "position": 2, "name": "Guides", "item": "https://livingwitharthritis.org.uk/blog" },
            ...(topicKey ? [{ "@type": "ListItem", "position": 3, "name": BLOG_CATEGORY_LABELS[topicKey], "item": `https://livingwitharthritis.org.uk/blog/category/${topicKey}` }] : []),
            { "@type": "ListItem", "position": topicKey ? 4 : 3, "name": article.title, "item": pageUrl }
          ]
        })}</script>
        {faqs.length >= 1 && (
          <script type="application/ld+json">{JSON.stringify({
            "@context": "https://schema.org",
            "@type": "FAQPage",
            "@id": `${pageUrl}#faq`,
            "url": pageUrl,
            "inLanguage": "en-GB",
            "mainEntity": faqs.map((f) => ({
              "@type": "Question",
              "name": f.question,
              "acceptedAnswer": { "@type": "Answer", "text": f.answer }
            }))
          })}</script>
        )}
      </Helmet>
      <div className="min-h-dvh bg-background">
        <div className="no-print print:hidden"><Header /></div>

        <main id="main-content" tabIndex={-1} className="outline-none bg-white dark:bg-transparent [.high-contrast_&]:!bg-background">
        <article itemScope itemType="https://schema.org/MedicalWebPage" data-mobile-card-tables={slug === "pip-for-arthritis-uk" ? "true" : undefined}>


        <header className="border-b border-border/30">
          <div className="container mx-auto px-5 sm:px-6 md:px-10 max-w-[1100px]">
          <div className="max-w-[760px]">
            <nav aria-label="Breadcrumb" className="pt-4 pb-2 flex items-center gap-1.5 text-xs text-muted-foreground no-print print:hidden whitespace-nowrap overflow-hidden">
              <Link to="/" className="hidden sm:inline hover:text-primary transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring rounded-sm">Home</Link>
              <ChevronRight className="hidden sm:inline w-3 h-3" aria-hidden="true" />
              <Link to="/blog" className={`${topicKey ? "hidden sm:inline" : ""} hover:text-primary transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring rounded-sm`}>Guides</Link>
              <ChevronRight className={`${topicKey ? "hidden sm:inline" : ""} w-3 h-3`} aria-hidden="true" />
              {topicKey && (
                <>
                  <Link to={`/blog/category/${topicKey}`} className="hover:text-primary transition-colors rounded-sm shrink-0">{BLOG_CATEGORY_LABELS[topicKey]}</Link>
                  <ChevronRight className="w-3 h-3 shrink-0" aria-hidden="true" />
                </>
              )}
              <span className="text-foreground/70 truncate" aria-current="page">{article.title}</span>
            </nav>

            <div className="pb-6 md:pb-8">
              {/* The site header already announces the charity; this mark brands the article only. */}
              <img
                data-blog-brand-badge
                src="/brand/lwa-blog-rectangular-logo.svg"
                width={1440}
                height={520}
                alt="Living With Arthritis"
                aria-hidden="true"
                loading="lazy"
                decoding="async"
                {...({ fetchpriority: "low" } as Record<string, string>)}
                className="mb-3 block h-auto w-40 max-w-full sm:w-52"
              />
              {article.category && (
                topicKey ? (
                  <Link
                    to={`/blog/category/${topicKey}`}
                    className="mb-3 inline-flex min-h-11 items-center rounded-full bg-primary/[0.07] px-3 text-xs font-semibold text-primary hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring dark:bg-primary/15 no-print print:hidden"
                  >
                    {article.category}
                  </Link>
                ) : (
                  <span className="mb-3 inline-flex min-h-11 items-center rounded-full bg-primary/[0.07] px-3 text-xs font-semibold text-primary">
                    {article.category}
                  </span>
                )
              )}
              <div className="flex flex-wrap items-center gap-2 text-sm text-muted-foreground mb-3">
                <span>
                  Published{" "}
                  <time dateTime={article.date} itemProp="datePublished" className="font-medium text-foreground/80">
                    {publishDate}
                  </time>
                </span>
                {showUpdated && updatedDate && (
                  <>
                    <span className="w-1 h-1 rounded-full bg-muted-foreground/40" />
                    <span>
                      Updated{" "}
                      <time dateTime={updatedAtRaw!} itemProp="dateModified" className="font-medium text-foreground/80">
                        {updatedDate}
                      </time>
                    </span>
                  </>
                )}
                {!showUpdated && updatedAtRaw && (
                  <time dateTime={updatedAtRaw} itemProp="dateModified" className="sr-only">
                    {updatedDate}
                  </time>
                )}
                <span className="w-1 h-1 rounded-full bg-muted-foreground/40" />
                <span>{readingTime} min read</span>
                {viewCount != null && viewCount > 0 ? (
                  <span className="inline-flex items-center gap-1"><Eye className="w-3.5 h-3.5" aria-hidden />{viewCount.toLocaleString("en-GB")} views</span>
                ) : null}
              </div>


              <h1 itemProp="headline" className="font-display text-[clamp(1.75rem,5vw,2.5rem)] md:text-[2.25rem] lg:text-[2.5rem] font-extrabold text-foreground leading-[1.15] tracking-tight mb-4 break-words text-balance">
                {article.title}
              </h1>

              <p className="text-lg text-muted-foreground leading-relaxed mb-5 max-w-[65ch] text-pretty">
                {(illustratedGout || slug === "fatigue-and-sjogrens-disease") ? article.excerpt : metaDesc}
              </p>

              <div className="flex flex-col sm:flex-row sm:items-center gap-3 sm:gap-5 flex-wrap">
                <div className="flex items-center gap-3">
                  <Avatar className="h-10 w-10 border-2 border-primary/15">
                    <AvatarFallback className="bg-primary/8 text-primary font-bold text-xs">LWA</AvatarFallback>
                  </Avatar>
                  <div>
                      <p className="text-sm font-semibold text-foreground leading-tight">
                        <Link to={isMaxwellAuthor ? "/authors/maxwell" : "/authors"} className="underline underline-offset-2">{authorName}</Link>
                      </p>
                      <p className="text-xs text-muted-foreground">{authorCreds}</p>
                      {slug === "pip-for-arthritis-uk" && (
                        <p className="text-xs text-muted-foreground mt-1">Editorial source check, 18 November 2026; no fresh specialist welfare-rights or qualified clinical review.</p>
                      )}
                    </div>
                </div>

                {slug && (
                  <div className="hidden md:block sm:ml-auto no-print print:hidden">
                    <ArticleBookmarkButton slug={slug} title={article.title} prominent />
                  </div>
                )}
              </div>

              <ArticleVoiceover slug={article.slug} text={htmlContent} className="mt-4 max-w-[640px] hidden md:block" />

              {slug && (
                <div className="no-print print:hidden mt-4 hidden md:block">
                  <SocialShareButtons title={article.title} slug={slug} image={coverAbsolute} excerpt={metaDesc} instance="header" variant="compact" />
                </div>
              )}

              {showCoverBanner && <figure data-article-cover-banner className="mt-4 mb-0">
                <img
                  src={safeCoverSrc(cover.src)}
                  srcSet={coverSrcSet(safeCoverSrc(cover.src)) ?? openverseSrcSet(safeCoverSrc(cover.src))}
                  alt={cover.alt}
                  onError={onCoverImgError}
                  width={illustratedGout ? 1672 : 1600}
                  height={illustratedGout ? 941 : 900}
                  sizes="(min-width: 800px) 760px, 100vw"
                  loading="eager"
                  decoding="async"
                  {...({ fetchpriority: "high" } as Record<string, string>)}
                  className="w-full h-auto rounded-xl shadow-sm object-cover aspect-[16/9]"
                />
                <figcaption className="text-xs text-muted-foreground mt-1.5">
                  {illustratedGout ? "AI-generated illustration for Living With Arthritis" : cover.credit}
                </figcaption>
              </figure>}
            </div>
          </div>
          </div>
        </header>

        <div className="container mx-auto px-5 sm:px-6 md:px-10 py-6 md:py-8 max-w-[1100px]">
          <div className="mb-6 print:hidden"><MedicalDisclaimerStrip variant="short" /></div>
          <div className="lg:grid lg:grid-cols-[minmax(0,1fr)_240px] lg:gap-10 lg:items-start">
          <div className="min-w-0 max-w-[760px]">
          {hipOpening && (
            <div
              itemProp="articleBody"
              className="blog-prose prose prose-lg mb-6 max-w-[68ch] text-foreground/90 prose-headings:font-display prose-headings:text-foreground prose-headings:font-bold prose-headings:scroll-mt-24 prose-h2:text-[1.4rem] prose-h3:text-lg prose-p:leading-[1.75] prose-a:text-primary prose-a:underline"
              dangerouslySetInnerHTML={{ __html: sanitizeArticleFragment(hipOpening) }}
            />
          )}
          {!hipOpening && directAnswer && (
            <AnswerBox
              question={slug === "pip-for-arthritis-uk" ? PIP_ANSWER_HEADING : article.title.replace(/[?.!]+$/, "").trim() + "?"}
            >
              {readableParagraphs(directAnswer).map((paragraph, index) => <p key={index} className="mb-4 last:mb-0">{paragraph}</p>)}
            </AnswerBox>
          )}
          {slug === "pip-for-arthritis-uk" && (
            <div className="my-3 flex flex-col gap-3 sm:flex-row">
              <Link to="/guides/benefits-pip" className="inline-flex min-h-12 items-center justify-center rounded-full bg-primary px-5 text-base font-semibold text-white">How to claim PIP, step by step</Link>
              <Link to="/resources/pip-evidence-diary" className="inline-flex min-h-12 items-center justify-center rounded-full border border-primary px-5 text-base font-semibold text-primary">Printable PIP evidence diary</Link>
            </div>
          )}
          {slug === "rheumatology-appointment-what-to-expect-uk" && (
            <>
              <nav aria-label="Rheumatology appointment sections" className="sticky top-2 z-20 my-3 flex gap-2 overflow-x-auto rounded-full border border-border bg-background/95 p-1.5 print:hidden">
                {[["Preparation", "#preparation"], ["Joint Exam", "#joint-exam"], ["Questions", "#questions"]].map(([label, href]) => (
                  <a key={href} href={href} className="inline-flex min-h-11 shrink-0 items-center rounded-full px-4 text-base font-semibold text-foreground hover:bg-muted">{label}</a>
                ))}
              </nav>
              <section aria-label="Appointment checklist" className="my-4 grid gap-3 sm:grid-cols-2">
                {["Clinic letter and appointment details", "Medicines list, including doses", "Short symptom summary with dates", "Your main questions, in priority order"].map((item) => (
                  <div key={item} className="rounded-xl border border-border bg-card p-4 text-base leading-[1.6]">{item}</div>
                ))}
              </section>
            </>
          )}
          <aside className="my-6 rounded-xl border border-border bg-muted/40 p-4 text-sm" aria-label="Follow Living With Arthritis">
            <p className="font-medium text-foreground">Follow Living With Arthritis for free, NHS-based tips on joints, strength and healthy ageing.</p>
            <p className="mt-2 flex flex-wrap gap-3">
              <a className="underline" href={FACEBOOK_PAGE_URL}>Facebook</a>
              <a className="underline" href={SOCIAL_LINKS.youtube.url}>YouTube</a>
            </p>
          </aside>
          <div className="md:hidden no-print print:hidden space-y-3 mb-6">
            {slug && <ArticleBookmarkButton slug={slug} title={article.title} prominent />}
            <ArticleVoiceover id="listen-mobile" slug={article.slug} text={htmlContent} className="max-w-[640px]" />
            {slug && <SocialShareButtons title={article.title} slug={slug} image={coverAbsolute} excerpt={metaDesc} instance="header-mobile" variant="compact" />}
          </div>
          {keyTakeaways.length >= 3 && (
            <KeyTakeaways html="" title={article.title} items={keyTakeaways} heading={editorialReviewNote ? "Key takeaways" : "Key clinical takeaways"} />
          )}

          {/* Print header: only visible when saving to PDF / printing */}
          <div className="print-only mb-6 pb-4 border-b border-black">
            <div className="flex items-center justify-between text-xs">
              <strong>Living With Arthritis</strong>
              <span>livingwitharthritis.org.uk</span>
            </div>
            {hasVerifiedReviewer && (
              <div className="text-[10px] mt-1">
                {selfReview
                  ? `Written and reviewed by ${reviewerName}, ${reviewerCreds}. ${SELF_REVIEW_DISCLOSURE}`
                  : `Reviewed by ${reviewerName}, ${reviewerCreds}`}
              </div>
            )}
          </div>

          <div className="no-print mb-6 flex flex-wrap justify-end gap-2">
            <BlogPdfDownload title={article.title} html={htmlContent} slug={slug ?? "article"} dateLine={pdfDateLine} />
            <Button
              variant="outline"
              size="sm"
              onClick={() => window.print()}
              className="min-h-11"
            >
              <Download className="w-4 h-4 mr-2" aria-hidden="true" />
              Print / save PDF
            </Button>
          </div>

          {editorialReviewNote && <aside className="my-6 rounded-xl border border-amber-500/30 p-5 text-sm" aria-label="Editorial revision and clinical review">{editorialReviewNote}</aside>}

          {slug && <ClusterCanonicalNotice path={`/blog/${slug}`} />}
          {slug === 'cauda-equina-warning-signs-uk' && <CaudaEquinaQuestions />}
          {!illustratedGout && keyTakeaways.length < 3 && <KeyTakeaways html={htmlContent} title={article.title} />}
          <div className="lg:hidden">
            <TableOfContents html={htmlWithIds} variant="inline" />
          </div>


          <section
            aria-label="Article body"
            itemProp="articleBody"
            className={`blog-prose prose prose-lg max-w-[68ch] text-foreground/90
              prose-headings:font-display prose-headings:text-foreground prose-headings:font-bold prose-headings:scroll-mt-24
              prose-h2:text-[1.4rem] prose-h2:md:text-[1.6rem] prose-h2:mt-8 prose-h2:mb-3 prose-h2:pb-2 prose-h2:border-b prose-h2:border-border/15
              prose-h3:text-lg prose-h3:md:text-xl prose-h3:mt-6 prose-h3:mb-2
              prose-p:leading-[1.75] prose-p:mb-5 prose-p:text-foreground/85
              prose-li:leading-[1.7] prose-li:text-foreground/85 prose-li:mb-1
              prose-strong:text-foreground prose-strong:font-semibold
              prose-a:text-primary prose-a:font-medium prose-a:underline prose-a:underline-offset-3 prose-a:decoration-primary/30 hover:prose-a:decoration-primary prose-a:transition-colors
              prose-blockquote:border-l-[3px] prose-blockquote:border-l-primary prose-blockquote:bg-primary/[0.03] prose-blockquote:rounded-r-lg prose-blockquote:py-4 prose-blockquote:px-6 prose-blockquote:not-italic prose-blockquote:text-foreground/85 prose-blockquote:font-medium prose-blockquote:my-8
              prose-img:rounded-xl prose-img:shadow-sm prose-img:my-8
              prose-ul:my-4 prose-ol:my-4 ${hipOpening ? "[&_h2#which-symptoms-after-a-hip-replacement-need-urgent-help]:scroll-mt-32 lg:[&_h2#which-symptoms-after-a-hip-replacement-need-urgent-help]:scroll-mt-60" : ""}`}
          >
            <div ref={attachArticleBody} dangerouslySetInnerHTML={{ __html: withImageDefaults(sanitizeArticleFragment(htmlBeforeStrip)) }} />
            {htmlAfterStrip && relatedImages[0] && (
              <figure className="not-prose my-8">
                <img
                  src={safeCoverSrc(relatedImages[0].src)}
                  srcSet={coverSrcSet(safeCoverSrc(relatedImages[0].src)) ?? openverseSrcSet(safeCoverSrc(relatedImages[0].src))}
                  sizes="(min-width: 800px) 760px, 100vw"
                  alt={relatedImages[0].alt}
                  onError={onCoverImgError}
                  width={1200}
                  height={800}
                  loading="lazy"
                  decoding="async"
                  className="w-full h-auto rounded-xl shadow-sm object-cover aspect-[3/2]"
                />
                <figcaption className="text-xs text-muted-foreground/70 mt-2">
                  {relatedImages[0].credit}
                </figcaption>
              </figure>
            )}
            {slug && htmlAfterStrip && (
              <ViewportSection>
                <MidArticleNextSteps
                  currentSlug={slug}
                  category={article.category}
                  title={article.title}
                  keywords={article.keywords ?? undefined}
                />
              </ViewportSection>
            )}
            {htmlAfterA && (
              <div dangerouslySetInnerHTML={{ __html: withImageDefaults(sanitizeArticleFragment(htmlAfterA)) }} />
            )}
            {slug && htmlAfterB && (
              <RecommendedNextStep path={`/blog/${slug}`} context={`${article.title} ${article.keywords ?? ""}`} placement="mid" />
            )}
            {htmlAfterB && (
              <div dangerouslySetInnerHTML={{ __html: withImageDefaults(sanitizeArticleFragment(htmlAfterB)) }} />
            )}

            {relatedImages[1] && (
              <figure className="not-prose my-8">
                <img
                  src={safeCoverSrc(relatedImages[1].src)}
                  srcSet={coverSrcSet(safeCoverSrc(relatedImages[1].src)) ?? openverseSrcSet(safeCoverSrc(relatedImages[1].src))}
                  sizes="(min-width: 800px) 760px, 100vw"
                  alt={relatedImages[1].alt}
                  onError={onCoverImgError}
                  width={1200}
                  height={800}
                  loading="lazy"
                  decoding="async"
                  className="w-full h-auto rounded-xl shadow-sm object-cover aspect-[3/2]"
                />
                <figcaption className="text-xs text-muted-foreground/70 mt-2">
                  {relatedImages[1].credit}
                </figcaption>
              </figure>
            )}
          </section>

          {slug && BLOG_VIDEOS[slug] && (
            <ViewportSection fallback={<div data-testid="article-video-placeholder" className="min-h-[760px]" />} rootMargin="200px 0px">
              <ArticleVideo key={slug} video={BLOG_VIDEOS[slug]} />
            </ViewportSection>
          )}
          {slug && <GeoPageActions path={`/blog/${slug}`} title={article.title} />}
          {!illustratedGout && <ArticleFaqSection faqs={faqs} />}
          {slug && (
            <RecommendedNextStep path={`/blog/${slug}`} context={`${article.title} ${article.keywords ?? ""}`} placement="end" />
          )}
            {slug && (
              <ViewportSection>
              <ClusterRelatedLinks
                slug={slug}
                title={article.title}
                excerpt={article.excerpt}
                category={article.category}
                keywords={article.keywords}
              />
              </ViewportSection>
            )}


          {slug && (
            <ViewportSection>
              <InlineRelatedStrip
                currentSlug={slug}
                currentCategory={article.category}
                currentTitle={article.title}
                currentExcerpt={article.excerpt}
                currentKeywords={article.keywords ?? undefined}
                heading="Keep reading — related articles"
                limit={2}
              />
            </ViewportSection>
          )}
          <ViewportSection>
            {slug && <EndNextArticleCard currentSlug={slug} />}
            <ArticleClosingCTA title={article.title} category={article.category} slug={slug} />
            <BlogSoftCTAs variant="inline" className="mt-10" />
          </ViewportSection>

          {/* Print footer: only visible when saving to PDF / printing */}
          <div className="print-only mt-8 pt-4 border-t border-black text-[10px] leading-snug">
            <p>
              Source: https://livingwitharthritis.org.uk/blog/{slug}
            </p>
            <p>
              © Living With Arthritis. For personal and informational use only.
              This article is not a substitute for professional medical advice —
              always consult your GP or a qualified clinician.
            </p>
          </div>



          <section
            aria-labelledby="download-guide-heading"
            className="no-print print:hidden my-8 rounded-xl border border-primary/20 bg-primary/5 p-4 sm:p-5"
            data-testid="blog-download-guide"
          >
            <h2 id="download-guide-heading" className="text-base font-semibold text-foreground mb-1">
              Download this guide
            </h2>
            <p className="text-sm text-muted-foreground mb-3">
              Save a copy to read offline, print or share with family, carers or your GP.
            </p>
            <BlogPdfDownload
              title={article.title}
              html={htmlContent}
              slug={slug ?? "article"}
              label="Download this guide (PDF)"
              dateLine={pdfDateLine}
            />
          </section>

          <ViewportSection>
            <ArticleCitations citations={citations} />
          </ViewportSection>

          {slug && <PageFeedback path={`/blog/${slug}`} />}

          <ViewportSection>
            {slug && <FeedbackPoll slug={slug} title={article.title} />}
            <HealthToolsCTA />
          </ViewportSection>

          </div>{/* end article column */}

          <aside className="hidden lg:block no-print" aria-label="Article navigation">
            <div className="sticky top-24 space-y-4">
              <TableOfContents html={htmlWithIds} variant="sticky" />
              {slug && (
                <ArticleBookmarkButton slug={slug} title={article.title} className="w-full" />
              )}
              <a
                href="https://www.gofundme.com/f/help-fund-critical-arthritis-research"
                target="_blank"
                rel="noopener noreferrer"
                className="block text-center text-xs font-semibold text-primary hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring rounded min-h-11 leading-[2.75rem]"
              >
                Soft support · Donate
                <span className="sr-only"> (opens in a new tab)</span>
              </a>
            </div>
          </aside>
          </div>{/* end lg grid */}

          <footer className="mt-10 pt-6 border-t border-border/30 max-w-[760px]">
            <aside
              aria-label="Clinical review"
              className="mb-6 rounded-xl border border-primary/20 bg-primary/5 p-4 text-sm sm:p-5"
            >
              {!reviewCreditWithdrawn && (
                <p className="font-semibold text-foreground">
                  Reviewed by{" "}
                  <Link to="/authors/maxwell" className="text-primary underline underline-offset-2">
                    {reviewerName || "Louis Maxwell"}
                  </Link>{", Band 8 Advanced Physiotherapy Practitioner"}
                </p>
              )}
              {selfReview && <p className="mt-1 text-muted-foreground">{SELF_REVIEW_DISCLOSURE}</p>}
              <dl className="mt-3 flex flex-wrap gap-x-7 gap-y-2 text-muted-foreground">
                <div>
                  <dt>Published on</dt>
                  <dd className="font-medium text-foreground">
                    <time dateTime={article.date}>{publishDate}</time>
                  </dd>
                </div>
                {blogLastReviewed && (
                  <div>
                    <dt>Last reviewed</dt>
                    <dd className="font-medium text-foreground">
                      <time dateTime={String(blogLastReviewed)}>{formatReviewDate(String(blogLastReviewed))}</time>
                    </dd>
                  </div>
                )}
                {!reviewCreditWithdrawn && (
                  <div>
                    <dt>Next review</dt>
                    <dd className="font-medium text-foreground">
                      {nextBlogReview ? (
                        <time dateTime={String(nextBlogReview)}>{formatReviewDate(String(nextBlogReview))}</time>
                      ) : (
                        <time dateTime="2027-09-18">18 September 2027</time>
                      )}
                    </dd>
                  </div>
                )}
              </dl>
            </aside>
            {slug && (
              <div className="no-print print:hidden">
                <SocialShareButtons title={article.title} slug={slug} excerpt={metaDesc} instance="footer" />
              </div>
            )}
            <ViewportSection>
              {slug && <BlogHelpfulness slug={slug} />}
              {slug && <KeywordRelatedLinks path={`/blog/${slug}`} />}
              <CrossLinkBanner preset="blog" exclude={`/blog/${slug}`} title="Related resources" />
              {slug && <TopicPrevNext slug={slug} />}
              {slug && (
                <RelatedArticles
                  currentSlug={slug}
                  currentCategory={article.category}
                  currentTitle={article.title}
                  currentExcerpt={article.excerpt}
                  currentKeywords={article.keywords ?? undefined}
                  heading="Keep reading"
                  preferUnvisited
                />
              )}
              {slug && <BlogComments slug={slug} />}
            </ViewportSection>
          </footer>
        </div>
        {slug && (
          <DisclaimerStripShown>
          <div className="container mx-auto px-5 md:px-10 max-w-3xl pb-8 no-print">
            <UrgentHelpAndSources path={`/blog/${slug}`} />
            <EducationalDisclaimerBox
              lastReviewed={blogLastReviewed}
              reviewStatus="reviewed"
              showReview={false}
            />
            <HealthInformationDisclaimer />
            {getClusterForPath(`/blog/${slug}`) && (
              <ViewportSection>
                <TopicClusterNav path={`/blog/${slug}`} />
              </ViewportSection>
            )}
          </div>
          </DisclaimerStripShown>
        )}
        </article>
        </main>
        <div className="no-print">
          <ViewportSection>
            {slug && <ContinueReadingBar currentSlug={slug} />}
            <InternalLinks
              tags={[
                article.category,
                "blog",
                "articles",
                "guide",
                "exercise",
                "diet",
              ].filter(Boolean) as string[]}
              keywords={[article.keywords, article.title, article.category]
                .filter(Boolean)
                .join(", ")}
              count={4}
            />
            <NextReadStrip currentPath={`/blog/${slug}`} heading="Keep reading arthritis insights" />
          </ViewportSection>
          <ViewportSection><Footer showPageFeedback={false} /></ViewportSection>
        </div>

      </div>

    </>
  );
};

export default BlogPost;
