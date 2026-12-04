/** Exact LWA identity clauses only. Never rename a cited source or alter a URL. */
const IDENTITY_CLAUSES = [
  ['Living With Arthritis is independent of Arthritis UK, formerly Versus Arthritis', 'Living With Arthritis is an independent charity, not part of any other arthritis organisation'],
  ['Living With Arthritis is an independent charity and is not part of Arthritis UK (formerly Versus Arthritis) or the NRAS', 'Living With Arthritis is an independent charity, not part of any other arthritis organisation'],
  ['Living With Arthritis is an independent charity and is not part of Arthritis UK (formerly Versus Arthritis)', 'Living With Arthritis is an independent charity, not part of any other arthritis organisation'],
  ['Living With Arthritis is a UK charity (registered charity 1218461), independent of Arthritis UK', 'Living With Arthritis is an independent UK charity (registered charity 1218461), not part of any other arthritis organisation'],
  ['Living With Arthritis is an independent UK charity (1218461), not part of Arthritis UK', 'Living With Arthritis is an independent UK charity (1218461), not part of any other arthritis organisation'],
  ['Living With Arthritis is independent of Arthritis UK', 'Living With Arthritis is an independent charity, not part of any other arthritis organisation'],
  ['We are independent of Arthritis UK', 'We are an independent charity, not part of any other arthritis organisation'],
];

export function neutralIdentityText(value) {
  if (typeof value !== 'string') return value;
  return IDENTITY_CLAUSES.reduce((text, [before, after]) => text.split(before).join(after), value);
}

/** Only display-text fields. Citations, review facts, URLs and source data stay untouched. */
export function neutralBlogIdentity(post) {
  if (!post || typeof post !== 'object') return post;
  const result = { ...post };
  for (const key of ['content', 'direct_answer', 'excerpt', 'meta_description']) {
    if (typeof result[key] === 'string') result[key] = neutralIdentityText(result[key]);
  }
  return result;
}
