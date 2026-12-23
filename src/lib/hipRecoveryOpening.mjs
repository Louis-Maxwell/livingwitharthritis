export function splitHipRecoveryOpening(slug, html) {
  if (slug !== "hip-replacement-recovery-week-by-week") return { opening: "", body: html };
  const match = /^\s*(<section id="hip-recovery-opening">[\s\S]*?<\/section>)\s*/.exec(html);
  return match ? { opening: match[1], body: html.slice(match[0].length) } : { opening: "", body: html };
}
