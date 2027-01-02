/**
 * In-body contextual anchors, applied to the rendered article after mount.
 *
 * The stored article text is the clinically reviewed edition and its checksum
 * is what carries the review record, so nothing here touches the content
 * string: it walks the already-rendered text nodes and wraps the first match of
 * each rule in a link. Visible wording is unchanged, the review record is
 * untouched, and a second run finds its own links and does nothing.
 */
export interface InBodyAnchorRule {
  /** Destination. Every target must be a real route or a published guide. */
  to: string;
  /** Phrases that already appear in article text, most specific first. */
  patterns: RegExp[];
}

export const IN_BODY_ANCHOR_RULES: InBodyAnchorRule[] = [
  {
    to: "/blog/how-arthritis-is-diagnosed-tests-scans-results",
    patterns: [/\bhow arthritis is diagnosed\b/i, /\bdiagnosed with arthritis\b/i, /\bblood tests\b/i, /\bX-rays\b/i],
  },
  {
    to: "/blog/arthritis-physiotherapy-nhs-waiting-list",
    patterns: [/\bNHS waiting list\b/i, /\bwaiting list\b/i, /\breferred by your GP\b/i, /\breferral to physiotherapy\b/i],
  },
  {
    to: "/arthritis-flare-ups",
    patterns: [/\bflare-up\b/i, /\bflare up\b/i, /\bmanaging a flare\b/i],
  },
  {
    to: "/blog/heat-or-ice-for-arthritis",
    patterns: [/\bheat or ice\b/i, /\bhot or cold\b/i, /\bice pack\b/i, /\bhot water bottle\b/i],
  },
];

const BLOCKED_TAGS = new Set(["a", "h1", "h2", "h3", "h4", "button", "summary", "script", "style", "title", "label"]);

function normalise(path: string): string {
  return (path.split("?")[0].split("#")[0].replace(/\/+$/, "") || "/").toLowerCase();
}

function isBlocked(node: Node): boolean {
  let parent = node.parentElement;
  while (parent) {
    if (BLOCKED_TAGS.has(parent.tagName.toLowerCase())) return true;
    parent = parent.parentElement;
  }
  return false;
}

/**
 * Wrap the first occurrence of each rule's phrase in a link.
 * Returns the number of links added.
 */
export function applyInBodyAnchors(
  root: HTMLElement | null,
  currentPath: string,
  doc: Document = document,
): number {
  if (!root) return 0;

  const current = normalise(currentPath);
  const linked = new Set(
    Array.from(root.querySelectorAll("a[href]")).map((a) => normalise(a.getAttribute("href") ?? "")),
  );
  const pending = IN_BODY_ANCHOR_RULES.filter(
    (rule) => normalise(rule.to) !== current && !linked.has(normalise(rule.to)),
  );
  if (pending.length === 0) return 0;

  const walker = doc.createTreeWalker(root, 4 /* NodeFilter.SHOW_TEXT */);
  const texts: Text[] = [];
  for (let node = walker.nextNode(); node; node = walker.nextNode()) texts.push(node as Text);

  let added = 0;
  for (const text of texts) {
    if (added === pending.length) break;
    if (!text.nodeValue || isBlocked(text)) continue;
    for (const rule of pending) {
      if (linked.has(normalise(rule.to))) continue;
      for (const pattern of rule.patterns) {
        const match = pattern.exec(text.nodeValue);
        if (!match) continue;
        const anchor = doc.createElement("a");
        anchor.setAttribute("href", rule.to);
        anchor.setAttribute("data-inbody-anchor", "1");
        anchor.className = "text-primary underline underline-offset-2";
        anchor.textContent = match[0];
        const after = text.splitText(match.index);
        after.nodeValue = after.nodeValue?.slice(match[0].length) ?? "";
        text.parentNode?.insertBefore(anchor, after);
        linked.add(normalise(rule.to));
        added += 1;
        break;
      }
    }
  }
  return added;
}
