// Match SeoHead's length policy in the HTML read by non-JavaScript crawlers.
// The limits and the shortening rules live in src/lib/technicalSeo.mjs.
import { distinctSeoTitle, fitSeoDescription, fitSeoTitle } from '../../src/lib/technicalSeo.mjs';

export function normalizeStaticMeta(data, headingOverride) {
  if (!data) return data;
  const heading = headingOverride || data.article?.title || data.question || data.title;
  return {
    ...data,
    // Never ship a <title> identical to the static H1; otherwise keep the
    // stored title as written (normalize is a no-op on fitted head data).
    title: distinctSeoTitle(fitSeoTitle(data.title, { brand: false }), heading),
    description: fitSeoDescription(data.description),
  };
}
