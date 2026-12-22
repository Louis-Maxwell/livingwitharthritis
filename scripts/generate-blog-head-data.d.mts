export declare function faqAnswerText(raw: string, markdown?: boolean): string;
export declare function extractBlogFaqs(
  content: string,
): { q: string; a: string }[];
export declare function buildEntry(
  row: Record<string, unknown>,
  extractFaqs: typeof extractBlogFaqs,
  coverMap: Record<string, string>,
): { faqs?: { q: string; a: string }[] } & Record<string, unknown>;
export declare function buildPageTitle(headline: string): string;
export declare function clipText(text: unknown, max: number): string;
export declare function looksTruncatedMeta(meta: unknown, title: unknown): boolean;
export declare function pickHeadline(row: Record<string, unknown>): string;
export declare function resolveOgImage(
  slug: string,
  imageUrl: unknown,
  coverMap?: Record<string, string>,
): string;
