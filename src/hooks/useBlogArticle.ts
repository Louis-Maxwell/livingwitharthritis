import { useQuery } from "@tanstack/react-query";
import { readEmbeddedBlogArticle } from "@/lib/embeddedBlogArticle";
import type { ArticleVisuals } from "@/lib/articleImagePresentation.mjs";
import type { BlogPost } from "@/lib/blog/schema";

type BlogArticleView = BlogPost & { visuals: ArticleVisuals };

/** Single article by slug — body is lazy-loaded from its own chunk. */
export function useBlogArticle(slug: string | undefined) {
  const embedded =
    typeof document === "undefined" ? null : readEmbeddedBlogArticle<BlogArticleView>(document, slug);
  const initialData = embedded?.visuals ? embedded : null;
  return useQuery({
    queryKey: ["blog_article", slug],
    queryFn: async (): Promise<BlogArticleView | null> => {
      if (!slug) return null;
      const [article, { visualsFromArticle }] = await Promise.all([
        import("@/lib/blog/postLoader").then(({ loadBlogPost }) => loadBlogPost(slug)),
        import("@/lib/articleImagePicks"),
      ]);
      return article ? { ...article, visuals: visualsFromArticle(article.cover, article.slug) } : null;
    },
    enabled: !!slug,
    // The embedded copy is built from the same guide file as the lazy chunk,
    // so it never needs refetching during the session.
    ...(initialData ? { initialData, initialDataUpdatedAt: Date.now(), staleTime: Infinity } : {}),
  });
}
