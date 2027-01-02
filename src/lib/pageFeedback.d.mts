export const FEEDBACK_LABEL: string;
export const FEEDBACK_TEXT: string;
export const FEEDBACK_POLICY_PATH: string;
export function isInformationFeedbackPath(path: string): boolean;
export function pageFeedbackEmail(path: string, siteUrl: string, email: string): string | null;
