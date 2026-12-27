// Shared by the browser and static HTML so readers and crawlers see the same peers.
// Knee, hip and other joint words must retain their topic weight.
const JOINTS = new Set(["knee", "hip", "hand", "wrist", "shoulder", "foot", "ankle", "back", "neck"]);
const STOP = new Set('arthritis guide guides living life with your what when which where how from that this have about more help support practical explained understanding best people adults adult symptoms treatment treatments management managing uk nhs and for the are can you'.split(' '));
const terms = post => new Set(`${post.title || ''} ${post.keywords || ''}`.toLowerCase().match(/[a-z][a-z0-9-]{2,}/g)?.filter(t => !STOP.has(t)).map(t => t.replace(/s$/, '')) || []);
// PIP measurement window (to ~7-8 Jan 2027): these sources keep their
// pre-freeze three peers and no new peer edges point at the main PIP guide,
// so its internal-link profile does not move during CTR measurement.
// Unfreeze by deleting this set after the window.
export const PIP_FROZEN_SOURCES = new Set([
  'can-you-claim-pip-for-osteoarthritis', 'pip-for-arthritis-uk',
  'appeal-rejected-pip-arthritis', 'pip-fibromyalgia-denied-reapply',
  'pip-fibromyalgia-uk-apply', 'pip-osteoarthritis-both-knees',
  'expert-qa-should-i-apply-for-pip-if-my-arthritis-is-mild',
  'pip-for-arthritis-how-to-build-a-strong-application',
]);
const PIP_FROZEN_TARGET = 'pip-for-arthritis-uk';
const indexes = new WeakMap();
function getIndex(catalog) {
  if (indexes.has(catalog)) return indexes.get(catalog);
  const counts = new Map();
  const entries = catalog.map(post => ({ post, tokens: terms(post), titleTerms: terms({ title: post.title }) }));
  for (const { tokens } of entries) for (const term of tokens) counts.set(term, (counts.get(term) || 0) + 1);
  const index = { entries, counts, peers: null };
  indexes.set(catalog, index);
  return index;
}
function topicalScores(current, catalog, index) {
  const seed = terms(current);
  const sourceTitle = terms({ title: current.title });
  const sourceJoints = [...sourceTitle].filter(t => JOINTS.has(t));
  return index.entries.filter(({ post }) => post.slug !== current.slug).map(({ post, tokens, titleTerms }) => {
    let score = post.category === current.category ? 1 : 0;
    for (const term of seed) if (tokens.has(term)) score += Math.log(1 + catalog.length / Math.max(1, (index.counts.get(term) || 1) - (seed.has(term) ? 1 : 0))) * (JOINTS.has(term) ? 3 : 1);
    for (const term of sourceTitle) if (titleTerms.has(term)) score += JOINTS.has(term) ? 15 : 4;
    if (sourceJoints.length && !sourceJoints.some(t => titleTerms.has(t))) score *= 0.25;
    return { post, score };
  }).sort((a, b) => b.score - a.score || a.post.slug.localeCompare(b.post.slug));
}
// Balanced assignment over the whole catalog, memoised per catalog:
// six peers per article, chosen from the top-150 topical candidates with
// an inbound-deficit bonus so no live article is left orphaned or below
// five combined (in-content + peer) inbound links. Deterministic:
// catalog order for sources, slug tie-break for candidates.
function balancedPeers(catalog, index) {
  if (index.peers) return index.peers;
  const inbound = new Map(catalog.map(p => [p.slug, 0]));
  const peers = new Map();
  // Frozen PIP sources first, with their pre-freeze three peers, so the
  // existing edges into the main PIP guide are preserved exactly.
  for (const post of catalog) {
    if (!PIP_FROZEN_SOURCES.has(post.slug)) continue;
    const picks = topicalScores(post, catalog, index).slice(0, 3).map(x => x.post);
    peers.set(post.slug, picks);
    for (const pick of picks) inbound.set(pick.slug, inbound.get(pick.slug) + 1);
  }
  for (const post of catalog) {
    if (peers.has(post.slug)) continue;
    const scored = topicalScores(post, catalog, index);
    const candidates = scored
      .filter(x => x.post.slug !== PIP_FROZEN_TARGET)
      .slice(0, 150);
    const picks = [];
    const chosen = new Set();
    // Preserve (never add) pre-freeze peer edges into the main PIP guide:
    // sources whose old top-three included it keep it as one of their six,
    // so its inbound profile is byte-identical during measurement.
    if (scored.slice(0, 3).some(x => x.post.slug === PIP_FROZEN_TARGET)) {
      const target = catalog.find(x => x.slug === PIP_FROZEN_TARGET);
      picks.push(target); chosen.add(target.slug);
      inbound.set(target.slug, inbound.get(target.slug) + 1);
    }
    for (let slot = picks.length; slot < 6 && candidates.length; slot++) {
      let best = null, bestScore = -Infinity;
      for (const cand of candidates) {
        if (chosen.has(cand.post.slug)) continue;
        const inb = inbound.get(cand.post.slug) || 0;
        const adjusted = cand.score + Math.max(0, 5 - inb) * 12 - Math.max(0, inb - 8) * 4;
        if (adjusted > bestScore || (adjusted === bestScore && best && cand.post.slug < best.post.slug)) {
          best = cand; bestScore = adjusted;
        }
      }
      if (!best) break;
      picks.push(best.post); chosen.add(best.post.slug);
      inbound.set(best.post.slug, inbound.get(best.post.slug) + 1);
    }
    peers.set(post.slug, picks);
  }
  index.peers = peers;
  return peers;
}
export function relatedBlogPosts(current, catalog, limit = 6) {
  if (!current) return [];
  if (!catalog?.some(p => p.slug === current.slug)) {
    // Non-catalog seed (guide/pillar pages): topical peers only.
    return topicalScores(current, catalog, getIndex(catalog)).slice(0, limit).map(x => x.post);
  }
  return (balancedPeers(catalog, getIndex(catalog)).get(current.slug) || []).slice(0, limit);
}
