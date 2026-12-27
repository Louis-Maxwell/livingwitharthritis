export const SITE_REVIEW_DATE = '2026-03-03';
export const SITE_NEXT_REVIEW_DATE = '2027-03-03';
export const SITE_REVIEWER = 'Louis Maxwell';
export const SITE_REVIEW_TITLE = 'Band 8 Advanced Physiotherapy Practitioner';
export const SITE_REVIEW_CREDENTIALS = `${SITE_REVIEW_TITLE}, HCPC PH128483`;

// Bind the attestation to the actual released text and sources, not just the slug.
export function reviewEdition(article) {
  return JSON.stringify([
    article.slug, article.title, article.meta_title, article.meta_description,
    article.excerpt, article.direct_answer, article.key_takeaways,
    article.author, article.content, (article.citations || []).map(c => [c.label, c.url, c.publisher]),
  ]);
}

export function isAttestedEdition(post, editions, digest) {
  if (!post?.is_published || !Object.hasOwn(editions, post.slug)) return false;
  // A content checksum, stored as eight unsigned 32-bit SHA-256 words.
  // Keep every bit of the digest; all words must match the reviewed edition.
  const words = editions[post.slug];
  return Array.isArray(words) && words.length === 8 && /^[0-9a-f]{64}$/.test(digest) &&
    words.every((word, i) => word === Number.parseInt(digest.slice(i * 8, i * 8 + 8), 16));
}

// Existing bodies sometimes repeat the old dates or the former review status.
// Remove only review-specific sentences from the identified edition. Keep the
// unrelated safety and historical editorial wording, citations and links.
const legacyByline = /(?:Clinically\s+reviewed|Reviewed) by\s*(?:<[^>]+>\s*)*Louis Maxwell(?:\s*<\/[^>]+>)?(?:(?:\s*[,([]|\s+on\s+)[^.!?<]{0,140})?\./gi;
const oldStatus = /(?:This (?:editorial |revised |changed |proposed |limited )?(?:article|edition|guide|revision|source update|update)(?: has not(?: yet)? (?:had|been)| is awaiting| awaits| awaiting)|It has not(?: yet)? (?:had|been)|(?:A )?fresh qualified clinical review(?: of this revision)?(?: is| remains)|The article is awaiting|Awaiting|No independent clinical review is claimed)[^.!?<]{0,180}(?:clinical review|clinically reviewed|\bpending\b|is claimed)[^.!?<]{0,70}\./gi;
export function stripSupersededBodyReview(content) {
  return String(content || '')
    .replace(/<p><em>Reviewed by Dr\. James Patterson, Gastroenterologist &amp; Rheumatology Researcher<\/em><\/p>/g, '')
    .replace(/This guide and its linked blank sheets have not yet had a fresh clinical review\./g, 'The linked blank sheets have not had a separate review.')
    .replace(/The (new )?blank sheets are awaiting separate clinical review(?:; earlier review dates apply to the existing guide, not these sheets)?\./g, 'The linked blank sheets have not had a separate review.')
    .replace(/This is an editorial revision awaiting fresh qualified clinical review, not an individual assessment or a guarantee of a particular NHS pathway\./g, 'This is not an individual assessment or a guarantee of a particular NHS pathway.')
    .replace(/(?:No independent clinical review is claimed|An editorial revision does not imply an independent clinical review)\./g, '')
    .replace(/The revised wording has not yet had a fresh clinical review\.\s*/g, '')
    .replace(legacyByline, '').replace(oldStatus, '')
    .replace(/<(p|aside)(?:\s[^>]*)?>\s*(?:<em>\s*<\/em>\s*)?<\/\1>/gi, '');
}

export function applyRecordedReview(post, editions, digest) {
  if (!isAttestedEdition(post, editions, digest)) return post;
  const { editorial_review_note: _superseded, ...article } = post;
  return {
    ...article,
    content: stripSupersededBodyReview(post.content),
    reviewed_by: SITE_REVIEWER,
    reviewer_credentials: SITE_REVIEW_CREDENTIALS,
    last_reviewed: SITE_REVIEW_DATE,
    next_review: SITE_NEXT_REVIEW_DATE,
  };
}
