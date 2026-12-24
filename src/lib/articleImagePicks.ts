/**
 * Image picking without the slug → cover map, so the article page does not
 * download every guide's cover mapping. The map-based API lives in
 * articleImages.ts.
 *
 * Deterministically picks real, openly-licensed images (Openverse-sourced,
 * already vetted and stored in /public/openverse — no watermarks, no new
 * network fetches) for a blog article.
 *
 * Covers: 1:1 slug → unique file via blog-cover-map.generated.json.
 * In-article gallery: topic-matched picks from curated Openverse files —
 * never force a nutrition/fruit bucket onto non-diet posts.
 */

import { buildArticleCover, buildArticleVisuals, buildReviewedGallery, type ArticleImage } from "@/lib/articleImagePresentation.mjs";
import reviewedImages from "@/data/blog-reviewed-images.json";
import coverAltOverrides from "@/data/cover-alt-overrides.json";
import coverCredits from "@/data/cover-credits.generated.json";

const metadata = {
  altOverrides: coverAltOverrides as Record<string, string>,
  credits: coverCredits as Record<string, string>,
  reviewed: reviewedImages as Record<string, ArticleImage[]>,
};

export type { ArticleImage };
/** Existing image-alt helper. */
export function toImg(file: string): ArticleImage {
  return buildArticleCover(file, metadata.altOverrides, metadata.credits);
}

export function visualsFromArticle(file: string | null | undefined, slug: string) {
  return buildArticleVisuals(file, slug, metadata);
}

/** True when the post is actually about diet / food — not mere "supplement" on a meds page. */
export function isDietNutritionTopic(
  category: string,
  title: string,
  seedKey: string,
  keywords?: string | string[] | null,
): boolean {
  const text = `${category} ${title} ${seedKey} ${Array.isArray(keywords) ? keywords.join(" ") : keywords ?? ""}`.toLowerCase();
  // Strong diet/food signals. Deliberately omit lone "supplement" (medication posts).
  return /diet|nutrition|foods?(?:\b|$)|meals?|recipe|mediterranean|anti-?inflammatory\s+diet|\beat(?:s|ing|en)?\b|fruit|vegetables?|omega-?3|shopping\s+list|healthy\s+eating|anti-?inflammatory\s+foods?/.test(
    text,
  );
}

/**
 * Topic-matched in-article images for a post.
 *
 * - Index 0 is always the given cover.
 * - Further images are explicitly reviewed for this article slug.
 * - Nutrition / fruit stock is only eligible for diet/nutrition posts.
 * - May return fewer than 3 images when strong matches are scarce (better
 *   fewer related figures than unrelated stock).
 */
export function pickArticleImages(
  cover: ArticleImage,
  category: string,
  title: string,
  seedKey: string,
  keywords?: string | string[] | null,
): ArticleImage[] {
  // Visual relevance was checked per published article. Never guess from broad
  // tokens: a knee X-ray is not a hip figure, and a Pilates pose is not a walk.
  // Unknown/new slugs deliberately get no automatic gallery until reviewed.
  void category;
  void title;
  void keywords;
  return [cover, ...buildReviewedGallery(cover, metadata.reviewed[seedKey] ?? [], metadata.credits)];
}

/**
 * Cover for a guide whose cover file is already known (the article page has
 * it on the loaded guide), without the slug → file map.
 */
export function coverFromFile(file: string | null | undefined): ArticleImage {
  return buildArticleCover(file, metadata.altOverrides, metadata.credits);
}

/** Test helper: true if a path/filename is nutrition/fruit stock. */
export function isNutritionStockPath(srcOrFile: string): boolean {
  return /(?:^nutrition-)|fruit|salad|meal|food|olive|oliven|acai|vegetable|diet|bowl-of-fresh/i.test(srcOrFile);
}
