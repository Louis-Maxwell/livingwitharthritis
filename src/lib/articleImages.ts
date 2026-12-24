/**
 * Map-based article images for listings, cards, Open Graph and JSON-LD.
 *
 * Covers: 1:1 slug → unique file via blog-cover-map.generated.json.
 * In-article gallery picking lives in articleImagePicks.ts (no map), which the
 * article page uses directly with the cover file from the loaded guide.
 */
import { articleCoverFile } from "@/lib/articleCoverPath";
import {
  coverFromFile,
  pickArticleImages,
  type ArticleImage,
} from "@/lib/articleImagePicks";

export { LOCAL_COVER_FALLBACK, DEFAULT_OG_PATH, safeCoverSrc, onCoverImgError } from "@/lib/coverFallback";
export {
  coverFromFile,
  isDietNutritionTopic,
  isNutritionStockPath,
  pickArticleImages,
  type ArticleImage,
} from "@/lib/articleImagePicks";

/**
 * Topic-matched in-article images for a post. Index 0 is always the unique
 * cover (`coverImage`); see pickArticleImages for the selection rules.
 */
export function getArticleImages(
  category: string,
  title: string,
  seedKey: string,
  keywords?: string | string[] | null,
): ArticleImage[] {
  return pickArticleImages(coverImage(category, title, seedKey), category, title, seedKey, keywords);
}

/**
 * Primary cover for listings, Open Graph, and JSON-LD.
 * ALWAYS uses the 1:1 slug → file map (blog-cover-map.generated.json).
 * Never falls back to category buckets — those ~50 shared files make cards
 * look identical and are what made blog images "keep breaking" after fixes.
 *
 * If a slug is somehow unmapped (new blog before map regen), pick a
 * deterministic file from the existing unique corpus so cards stay distinct
 * until `python3 scripts/download-unique-openverse-covers.py` is re-run.
 * Do not use article.image_url for listing covers.
 */
export function coverImage(
  _category: string,
  title: string,
  slug: string,
): ArticleImage {
  return coverFromFile(articleCoverFile(title, slug));
}
