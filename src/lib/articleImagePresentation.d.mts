export interface ArticleImage { src: string; alt: string; credit: string }
export interface ArticleVisuals { cover: ArticleImage; gallery: ArticleImage[] }
type ImageLabels = Record<string, string>;
export const LOCAL_COVER_FALLBACK: string;
export const BROKEN_SRC_RE: RegExp;
export function humanizeAlt(filename: string, altOverrides?: ImageLabels): string;
export function altFromSrc(src: string | null | undefined): string;
export function buildArticleCover(file: string | null | undefined, altOverrides?: ImageLabels, credits?: ImageLabels): ArticleImage;
export function buildReviewedGallery(cover: ArticleImage, reviewedImages: ArticleImage[], credits: ImageLabels): ArticleImage[];
export function buildArticleVisuals(file: string | null | undefined, slug: string, metadata: {
  altOverrides: ImageLabels;
  credits: ImageLabels;
  reviewed: Record<string, ArticleImage[]>;
}): ArticleVisuals;
