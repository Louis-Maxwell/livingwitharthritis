import blogCoverMap from "@/data/blog-cover-map.generated.json";
import { BROKEN_SRC_RE, LOCAL_COVER_FALLBACK } from "@/lib/coverFallback";

const covers = blogCoverMap as Record<string, string>;
const corpus = Object.values(covers).filter((file) => file && !BROKEN_SRC_RE.test(file));

function coverHash(value: string): number {
  let h = 0;
  for (let i = 0; i < value.length; i++) h = (h * 31 + value.charCodeAt(i)) | 0;
  return Math.abs(h);
}

/** Select the same curated file without loading gallery, alt or attribution data. */
export function articleCoverFile(title: string, slug: string): string | undefined {
  const mapped = slug ? covers[slug] : undefined;
  if (typeof mapped === "string" && mapped.trim() && !BROKEN_SRC_RE.test(mapped)) return mapped;
  return corpus.length ? corpus[coverHash(slug || title || "unmapped") % corpus.length] : undefined;
}

/** For cards that already have their own accessible label and only need a URL. */
export function articleCoverPath(title: string, slug: string): string {
  const file = articleCoverFile(title, slug);
  return file ? `/openverse/${file}` : LOCAL_COVER_FALLBACK;
}
