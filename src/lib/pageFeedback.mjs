// These are public information routes only. Never carry a query, fragment,
// encoded segment, tool input, or arbitrary address into a feedback draft.
const informationPath = /^\/(?:blog|blog-hub|conditions|guides|exercises|library|faq|glossary|supplements|treatments|diet|daily-tips|resources|resource-centre|resources-directory|pets|magazine|arthritis-support|arthritis|arthritis-flare-ups|arthritis-mental-health|living-with-arthritis|symptoms|myths|healthcare-professionals|evidence-register|sources|trusted-local-services|services)(?:\/[a-z0-9]+(?:-[a-z0-9]+)*)*\/?$/i;

export const FEEDBACK_LABEL = 'Help us improve this page';
export const FEEDBACK_TEXT = 'Was anything unclear, missing or out of date? Tell us what would make this page more useful.';
export const FEEDBACK_POLICY_PATH = '/corrections-policy';

export function isInformationFeedbackPath(path) {
  return informationPath.test(path);
}

export function pageFeedbackEmail(path, siteUrl, email) {
  if (!isInformationFeedbackPath(path)) return null;
  const subject = encodeURIComponent('Feedback on a Living With Arthritis page');
  const page = new URL(path, siteUrl);
  const body = encodeURIComponent(`Page: ${page.href}\n\nWhat could we make clearer or more useful?\n`);
  return `mailto:${email}?subject=${subject}&body=${body}`;
}
