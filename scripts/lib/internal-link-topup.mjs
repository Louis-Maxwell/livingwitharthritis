/**
 * Internal-link top-up for static (crawler) HTML.
 *
 * Maxwell's directive (1 Jan 2027): every page should carry at least twenty
 * internal links. The React page already renders the 20-link care-journey
 * block in the footer, but the static first-response HTML does not include
 * the footer, so a JS-off crawl saw 326 HTML pages below twenty unique
 * internal links (live audit, 1 Jan 2027). This helper counts unique
 * internal page links already in the static HTML and, only when below the
 * target, appends a short relevant "Continue exploring" nav chosen by topic
 * overlap — never duplicates, never a self-link, never asset/PDF hrefs.
 */
export const INTERNAL_LINK_TARGET = 20;

const ASSET_RE = /\.(?:js|css|png|jpe?g|webp|svg|ico|xml|txt|pdf|json|mp4|mov|webm)$/i;
const STOP = new Set(["the","and","for","with","your","you","arthritis","guide","guides","uk","what","how","can","does","are","is","to","of","in","on","a","an"]);

export function normalizePath(path) {
  const clean = String(path || "/").split("#")[0].split("?")[0];
  return clean.replace(/\/+$/, "") || "/";
}

/** Unique internal page paths linked from an HTML string (assets excluded). */
export function uniqueInternalLinks(html) {
  const out = new Set();
  for (const m of String(html || "").matchAll(/href=["'](\/[^"'#?]*)/g)) {
    const path = normalizePath(m[1]);
    if (!ASSET_RE.test(path)) out.add(path);
  }
  return out;
}

function tokens(text) {
  return new Set(String(text || "").toLowerCase().split(/[^a-z0-9]+/).filter((t) => t.length > 2 && !STOP.has(t)));
}

/**
 * Pick top-up links: candidates scored by token overlap with the route and
 * its title, same-section siblings boosted, existing/self/asset links
 * excluded. Deterministic: score desc, then path asc.
 */
export function pickTopUpLinks({ route, title = "", existing, candidates, target = INTERNAL_LINK_TARGET }) {
  const current = normalizePath(route);
  const have = new Set([...existing].map(normalizePath));
  const need = target - have.size;
  if (need <= 0) return [];
  const routeTokens = tokens(`${current.replace(/\//g, " ")} ${title}`);
  const section = current.split("/").filter(Boolean)[0] || "";
  const seen = new Set();
  const scored = [];
  for (const cand of candidates || []) {
    const path = normalizePath(cand.path || cand.to || "");
    const label = String(cand.title || cand.label || "").trim();
    if (!path.startsWith("/") || !label || path === current || have.has(path) || seen.has(path)) continue;
    if (ASSET_RE.test(path)) continue;
    seen.add(path);
    let score = 0;
    for (const t of tokens(`${path.replace(/\//g, " ")} ${label}`)) if (routeTokens.has(t)) score += 2;
    if (section && path.startsWith(`/${section}/`)) score += 3;
    if (cand.priority) score += cand.priority;
    scored.push({ path, title: label, score });
  }
  scored.sort((a, b) => b.score - a.score || a.path.localeCompare(b.path));
  return scored.slice(0, need).map(({ path, title: label }) => ({ path, title: label }));
}

const esc = (s) => String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");

export function renderTopUpNav(links) {
  if (!links.length) return "";
  const items = links.map((l) => `<li><a href="${esc(l.path)}">${esc(l.title)}</a></li>`).join("");
  return `<nav aria-label="Continue exploring"><h2>Continue exploring</h2><ul>${items}</ul></nav>`;
}

/**
 * Append the top-up nav inside the static article (or before </main>) when
 * the page is below target. Idempotent via the aria-label marker.
 */
export function topUpInternalLinks(html, { route, title = "", candidates, target = INTERNAL_LINK_TARGET } = {}) {
  const src = String(html || "");
  if (src.includes('aria-label="Continue exploring"')) return src;
  const existing = uniqueInternalLinks(src);
  const links = pickTopUpLinks({ route, title, existing, candidates, target });
  if (!links.length) return src;
  const nav = renderTopUpNav(links);
  if (src.includes("</article>")) return src.replace("</article>", `${nav}</article>`);
  if (src.includes("</main>")) return src.replace("</main>", `${nav}</main>`);
  return src.replace(/<\/body>/i, `${nav}</body>`);
}

/** Care-journey + hub candidate pool (mirrors src/data/careJourneyClusters.ts). */
export const TOP_UP_CANDIDATES = [
  { path: "/conditions/osteoarthritis", title: "Osteoarthritis overview and management" },
  { path: "/conditions/rheumatoid-arthritis", title: "Rheumatoid arthritis and NHS care pathways" },
  { path: "/blog/early-signs-of-arthritis-when-joint-pain-should-not-be-ignored", title: "Early warning signs of arthritis" },
  { path: "/blog/oa-vs-ra-comparison", title: "Osteoarthritis or rheumatoid arthritis: the differences" },
  { path: "/blog/arthritis-pain-map-by-joint", title: "Joint pain map and referred pain" },
  { path: "/blog/best-treatment-for-osteoarthritis-uk-guide", title: "NICE guidelines for osteoarthritis treatment" },
  { path: "/blog/nsaid-stomach-protection-when-you-need-a-ppi", title: "NSAIDs and stomach protection" },
  { path: "/blog/dmards-explained-how-methotrexate-slows-rheumatoid-arthritis", title: "DMARDs and how methotrexate slows rheumatoid arthritis" },
  { path: "/blog/rheumatology-appointment-what-to-expect-uk", title: "What to expect at a rheumatology appointment" },
  { path: "/blog/topical-nsaids-often-overlooked-often-effective", title: "Topical NSAID gels and creams" },
  { path: "/guides/knee-exercises-for-osteoarthritis", title: "Knee strengthening exercises for osteoarthritis" },
  { path: "/exercises/seated-tai-chi-for-arthritis", title: "Seated tai chi for stiff joints" },
  { path: "/guides/diet", title: "Mediterranean-style anti-inflammatory diet" },
  { path: "/blog/energy-management-and-pacing-arthritis", title: "Energy management and daily pacing" },
  { path: "/blog/morning-stiffness-with-arthritis", title: "Easing morning joint stiffness" },
  { path: "/blog/pip-for-arthritis-uk", title: "PIP points, eligibility and evidence" },
  { path: "/guides/benefits-pip", title: "Step-by-step PIP daily living guide" },
  { path: "/blog/attendance-allowance-arthritis-frailty-uk", title: "Attendance Allowance after pension age" },
  { path: "/tools/flare-plan-builder", title: "Interactive flare action plan builder" },
  { path: "/chat", title: "Free online help and support chat" },
  { path: "/symptom-checker", title: "Arthritis symptom checker" },
  { path: "/health-tools", title: "Your arthritis health toolkit" },
  { path: "/arthritis-support", title: "Arthritis support near you" },
  { path: "/resource-centre", title: "Guides, tools and downloads in one place" },
  { path: "/faq", title: "Common arthritis questions answered" },
  { path: "/glossary", title: "Arthritis terms explained" },
  { path: "/guides/newly-diagnosed", title: "Newly diagnosed with arthritis" },
  { path: "/exercises", title: "Joint exercise programmes" },
  { path: "/helpline", title: "Arthritis helpline and support" },
  { path: "/guides/arthritis-pain-relief", title: "Arthritis pain relief options" },
];
