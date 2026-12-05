export const SITE_ORIGIN: string;
export function cleanBrand(value: unknown): string;
export function canonicalPath(value: string): string;
export function isHealthAdviceGuide(route: string): boolean;
export function distinctSeoTitle(title: string, headline: string): string;
export function breadcrumbListItems(items: Array<{ name?: unknown; item?: unknown }>): Array<{ '@type': 'ListItem'; position: number; name: string; item: string }>;
export function cleanJsonLd<T>(value: T): T;
export function buildShareLinks(path: string, title: string, image?: string):
  Array<{ label: string; href: string }>;export const SEO_TITLE_MAX: number;
export const SEO_DESCRIPTION_MAX: number;
export const BRAND_SUFFIX: string;
export function truncateOnWord(text: string, max: number): string;
export function shortenTitle(value: string, max?: number): string;
export function fitSeoTitle(value: string, options?: { brand?: boolean }): string;
export function fitSeoDescription(value: string): string;
