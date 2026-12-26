/**
 * Shared responsive srcset for /openverse cover images.
 *
 * Committed 640w/960w variants live in public/openverse/variants/ (see
 * scripts/generate-cover-variants.py); the generated manifest records which
 * covers actually have them, so we never point a browser at a 404. Covers
 * without a 640w variant are already small (<= ~700px wide) and keep their
 * single-src behaviour.
 *
 * This module imports the ~107 KB manifest, so only import it from lazy
 * route/component chunks (blog cards, article page, related strips) — never
 * from the entry bundle or anything the homepage hero pulls in eagerly.
 */
import coverVariants from "@/content/blog/cover-variants.generated.json";

interface CoverVariantInfo {
  w: number;
  v640: boolean;
  v960: boolean;
}

const COVER_VARIANTS = coverVariants as Record<string, CoverVariantInfo>;

/**
 * srcset for a cover path such as "/openverse/cover-foo.webp", or undefined
 * when no smaller variant exists (caller then renders plain src, no sizes).
 */
export function coverSrcSet(src: string | null | undefined): string | undefined {
  if (!src || !src.startsWith("/openverse/") || src.includes("/variants/")) {
    return undefined;
  }
  const file = src.split("/").pop() ?? "";
  const info = COVER_VARIANTS[file];
  if (!info?.v640) return undefined;
  return [
    `/openverse/variants/640/${file} 640w`,
    ...(info.v960 ? [`/openverse/variants/960/${file} 960w`] : []),
    `${src} ${info.w}w`,
  ].join(", ");
}
