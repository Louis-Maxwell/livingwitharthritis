// Match SeoHead's length policy in the HTML read by non-JavaScript crawlers.
// The limits and the shortening rules live in src/lib/technicalSeo.mjs.
import { distinctSeoTitle, fitSeoDescription, fitSeoTitle } from '../../src/lib/technicalSeo.mjs';

export function normalizeStaticMeta(data, headingOverride) {
  if (!data) return data;
  const heading = headingOverride || data.article?.title || data.question || data.title;
  return {
    ...data,
    // Brand when it fits (matching runtime enforceTitle), and never ship a
    // <title> identical to the static H1.
    title: distinctSeoTitle(fitSeoTitle(data.title, { brand: true }), heading),
    description: fitSeoDescription(data.description),
  };
}
