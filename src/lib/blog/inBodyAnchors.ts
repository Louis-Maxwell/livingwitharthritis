/**
 * In-body contextual anchors, added at render time rather than in the stored
 * article text. The stored content is the clinically reviewed edition and its
 * checksum is what carries the review record, so linking here keeps the body
 * byte-for-byte identical while giving readers the same jumps.
 *
 * Rules: only words already in the text are linked, one link per target per
 * article, never inside an existing link or a heading, and never to the page
 * you are already on.
 */
export interface InBodyAnchorRule {
  /** The page the anchor points at. */
  to: string;
  /** Phrases that already appear in article text, most specific first. */
  patterns: RegExp[];
}

export const IN_BODY_ANCHOR_RULES: InBodyAnchorRule[] = [
  {
    to: "/blog/how-arthritis-is-diagnosed-tests-scans-results",
    patterns: [
      /\bhow arthritis is diagnosed\b/i,
      /\bdiagnosed with arthritis\b/i,
      /\bblood tests\b/i,
      /\bX-rays\b/i,
    ],
  },
  {
    to: "/blog/arthritis-physiotherapy-nhs-waiting-list",
    patterns: [
      /\bNHS waiting list\b/i,
      /\bwaiting list\b/i,
      /\breferred by your GP\b/i,
      /\breferral to physiotherapy\b/i,
    ],
  },
  {
    to: "/guides/flare-management",
    patterns: [
      /\bflare-up\b/i,
      /\bflare up\b/i,
      /\bmanaging a flare\b/i,
    ],
  },
  {
    to: "/blog/heat-or-ice-for-arthritis",
    patterns: [
      /\bheat or ice\b/i,
      /\bhot or cold\b/i,
      /\bice pack\b/i,
      /\bhot water bottle\b/i,
    ],
  },
];

const ANCHOR_CLASS = "text-primary underline underline-offset-2";

/** Tags whose text must never be wrapped in a new link. */
const BLOCKED_TAGS = new Set(["a", "h1", "h2", "h3", "h4", "button", "summary", "script", "style", "title"]);

function normalisePath(path: string): string {
  return (path.split("?")[0].split("#")[0].replace(/\/+$/, "") || "/").toLowerCase();
}

/**
 * Wrap the first occurrence of each rule's phrase in a link, in document order.
 * `currentPath` is the page being rendered; a rule pointing at it is skipped.
 */
export function withInBodyAnchors(html: string, currentPath: string): string {
  if (!html || html.includes("data-inbody-anchors")) return html;

  const current = normalisePath(currentPath);
  const alreadyLinked = new Set<string>();
  for (const m of html.matchAll(/href="(\/[^"#?]*)/g)) alreadyLinked.add(normalisePath(m[1]));

  const pending = IN_BODY_ANCHOR_RULES.filter(
    (rule) => normalisePath(rule.to) !== current && !alreadyLinked.has(normalisePath(rule.to)),
  );
  if (pending.length === 0) return html;

  const used = new Set<string>();
  let out = "";
  let index = 0;
  const stack: string[] = [];

  while (index < html.length) {
    const next = html.indexOf("<", index);
    if (next === -1) {
      out += linkifyText(html.slice(index), stack, pending, used);
      break;
    }
    out += linkifyText(html.slice(index, next), stack, pending, used);
    const close = html.indexOf(">", next);
    if (close === -1) {
      out += html.slice(next);
      break;
    }
    const tag = html.slice(next, close + 1);
    out += tag;
    const name = /^<\/?\s*([a-zA-Z0-9]+)/.exec(tag)?.[1]?.toLowerCase();
    if (name) {
      if (tag.startsWith("</")) {
        const at = stack.lastIndexOf(name);
        if (at !== -1) stack.splice(at, 1);
      } else if (!/\/>$/.test(tag) && !/^(br|img|hr|input|meta|link)$/.test(name)) {
        stack.push(name);
      }
    }
    index = close + 1;
  }

  return out;
}

function linkifyText(
  text: string,
  stack: string[],
  pending: InBodyAnchorRule[],
  used: Set<string>,
): string {
  if (!text || pending.length === 0) return text;
  if (stack.some((tag) => BLOCKED_TAGS.has(tag))) return text;

  for (const rule of pending) {
    if (used.has(rule.to)) continue;
    for (const pattern of rule.patterns) {
      const match = pattern.exec(text);
      if (!match) continue;
      const start = match.index;
      const end = start + match[0].length;
      used.add(rule.to);
      return (
        text.slice(0, start) +
        `<a href="${rule.to}" class="${ANCHOR_CLASS}" data-inbody-anchors="1">${text.slice(start, end)}</a>` +
        linkifyText(text.slice(end), stack, pending, used)
      );
    }
  }
  return text;
}
