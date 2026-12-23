export const HIP_RECOVERY_SLUG = "hip-replacement-recovery-week-by-week";
export const HIP_RECOVERY_URGENT_ID = "which-symptoms-after-a-hip-replacement-need-urgent-help";

export function splitHipRecoveryOpening(slug, html) {
  if (slug !== HIP_RECOVERY_SLUG) return { opening: "", body: html };
  const match = /^\s*(<section id="hip-recovery-opening">[\s\S]*?<\/section>)\s*/.exec(html);
  return match ? { opening: match[1], body: html.slice(match[0].length) } : { opening: "", body: html };
}
