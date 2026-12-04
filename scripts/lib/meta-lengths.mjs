// Match SeoHead's length policy in the HTML read by non-JavaScript crawlers.
// The limits and the shortening rules live in src/lib/technicalSeo.mjs.
import { fitSeoDescription, fitSeoTitle } from '../../src/lib/technicalSeo.mjs';

export function normalizeStaticMeta(data) {
  if (!data) return data;
  return {
    ...data,
    // Keep the title as written (branded or not); only shorten when too long.
    title: fitSeoTitle(data.title, { brand: false }),
    description: fitSeoDescription(data.description),
  };
}
