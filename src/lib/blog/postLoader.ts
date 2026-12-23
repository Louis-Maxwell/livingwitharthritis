/**
 * Lazy loader for one full guide, kept apart from the listing catalog so the
 * article page does not download metadata for every guide just to show one.
 */
import { correctApprovedUrgentJointSymptomsArticle } from '../urgentJointSymptoms.mjs';
import { neutralBlogIdentity } from '../neutralIdentity.mjs';
import type { BlogPost } from "./schema";
import { applyRecordedReview, reviewEdition } from "./recordedReview.mjs";

const POST_LOADERS = import.meta.glob<BlogPost>("/src/content/blog/posts/*.json", {
  import: "default",
});

/** Lazy-load one published guide (body, citations, credentials). */
export async function loadBlogPost(slug: string | undefined | null): Promise<BlogPost | null> {
  // Slugs come from the URL: accept only real guide slugs and look them up
  // as own keys, never through the prototype chain.
  if (!slug || !/^[a-z0-9-]+$/.test(slug)) return null;
  const key = `/src/content/blog/posts/${slug}.json`;
  if (!Object.prototype.hasOwnProperty.call(POST_LOADERS, key)) return null;
  const loader = POST_LOADERS[key];
  if (typeof loader !== "function") return null;
  const post = await loader();
  if (!post?.is_published) return null;
  let article = post;
  if (globalThis.crypto?.subtle) {
    const { default: editions } = await import("../../data/blogReviewEditions-2026-03-03.json");
    const version = await globalThis.crypto.subtle.digest("SHA-256", new TextEncoder().encode(reviewEdition(post)));
    const digest = Array.from(new Uint8Array(version), b => b.toString(16).padStart(2, "0")).join("");
    article = applyRecordedReview(post, editions, digest);
  }
  return correctApprovedUrgentJointSymptomsArticle(neutralBlogIdentity(article));
}
