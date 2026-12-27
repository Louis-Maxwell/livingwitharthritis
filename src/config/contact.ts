/**
 * Single source of truth for organisation contact details.
 *
 * Update values here and they will propagate everywhere in the frontend
 * (pages, components, footer, exit-intent flows, transactional copy).
 *
 */
export const CONTACT_EMAILS = {
  info: "info@livingwitharthritis.org.uk",
  press: "press@livingwitharthritis.org.uk",
  safeguarding: "safeguarding@livingwitharthritis.org.uk",
  hello: "hello@livingwitharthritis.org.uk",
} as const;

/** National display form. International: +44 7760 512084 (E.164 +447760512084). */
export const CONTACT_PHONE = "07760 512 084";
export const CONTACT_PHONE_TEL = "07760512084";
export const CONTACT_PHONE_INTL = "+44 7760 512084";
export const CONTACT_PHONE_E164 = "+447760512084";

/**
 * Helpline opening hours, corrected by Louis Maxwell (Operations Director)
 * on 12 December 2026. UK time.
 */
export const HELPLINE_HOURS = "Monday to Friday, 10am to 4pm (UK time)";
export const HELPLINE_HOURS_SHORT = "Monday to Friday, 10am to 4pm";

/** Festive hours approved by Maxwell on 27 December 2026. Remove after 1 January 2027. */
export const HELPLINE_FESTIVE_NOTICE =
  "Christmas and New Year: Our helpline is closed on Monday 28 December and Friday 1 January. We are open as usual, 10am to 4pm, Tuesday 29 to Thursday 31 December, and from Monday 4 January. If you need urgent help while we are closed, contact NHS 111, or call 999 in an emergency. You can still email info@livingwitharthritis.org.uk and we will reply when we reopen.";

/** Postal address intentionally omitted — new registered address pending. */
export const CONTACT_ADDRESS = "";

/** Convenience helper for building mailto: links. */
export const mailto = (
  email: keyof typeof CONTACT_EMAILS = "info",
  subject?: string,
) => {
  const base = `mailto:${CONTACT_EMAILS[email]}`;
  return subject ? `${base}?subject=${encodeURIComponent(subject)}` : base;
};
