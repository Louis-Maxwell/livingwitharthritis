/**
 * Form helpers without a database backend.
 * Newsletter primary path: FormSubmit.co AJAX → charity inbox.
 * Other forms: mailto draft via submitViaMailto.
 * Never invent "saved to database" success.
 */
import { submitViaMailto } from "@/lib/formApi";
import { sanitizeEmail } from "@/lib/sanitize";
import { CONTACT_EMAILS } from "@/config/contact";
import { reportFormFailure } from "@/lib/errorReporting";
import {
  checkFormRateLimit,
  formRateLimitMessage,
  markFormSubmitted,
} from "@/lib/formRateLimit";

export type BackendSubmitResult =
  | {
      ok: true;
      via: "formsubmit";
      message: string;
    }
  | { ok: false; via: "mailto"; message: string; mailtoOpened: true }
  | { ok: false; via: "throttled"; message: string; retryAfterMs: number }
  | { ok: false; via: "none"; message: string };

/** FormSubmit AJAX endpoint — first live submit emails an activation link to the inbox. */
export const NEWSLETTER_FORMSUBMIT_URL = `https://formsubmit.co/ajax/${CONTACT_EMAILS.info}`;

function throttled(formId: string): BackendSubmitResult | null {
  const result = checkFormRateLimit(formId);
  return result.allowed
    ? null
    : {
        ok: false,
        via: "throttled",
        retryAfterMs: result.retryAfterMs,
        message: formRateLimitMessage(result.retryAfterMs),
      };
}

function mailtoFallback(opts: { formId: string; subject: string; body: string }): BackendSubmitResult {
  try {
    const result = submitViaMailto(opts);
    markFormSubmitted(opts.formId);
    return {
      ok: false,
      via: "mailto",
      mailtoOpened: true,
      message: result.error,
    };
  } catch (error) {
    reportFormFailure("mailto", error instanceof Error ? error.message : "mailto draft could not open");
    return {
      ok: false,
      via: "none",
      message: `Sorry — that did not work. Please email ${CONTACT_EMAILS.info} or call 07760 512 084.`,
    };
  }
}

/**
 * Deliver a newsletter signup to the charity inbox via FormSubmit.co.
 * On failure, opens a mailto draft (visitor must press Send).
 */
export async function subscribeNewsletter(opts: {
  email: string;
  source?: string;
  consent?: boolean;
}): Promise<BackendSubmitResult> {
  if (opts.consent !== true) return { ok: false, via: "none", message: "Please opt in to the newsletter before sending your email address." };
  const email = sanitizeEmail(opts.email);
  if (!email) {
    return { ok: false, via: "none", message: "Please enter a valid email address." };
  }
  const source = (opts.source || "website").slice(0, 80);
  const limited = throttled("newsletter");
  if (limited) return limited;

  try {
    const controller = new AbortController();
    const timer = window.setTimeout(() => controller.abort(), 12000);
    try {
      const res = await fetch(NEWSLETTER_FORMSUBMIT_URL, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify({
          email,
          consent: "Explicit opt-in: visitor requested educational emails and campaign updates",
          consent_version: "2026-11-29",
          _replyto: email,
          _subject: `Newsletter signup (${source})`,
          message: `Please add this address to the newsletter list.\nEmail: ${email}\nSource: ${source}`,
          _template: "table",
          _captcha: "false",
        }),
        signal: controller.signal,
      });

      const payload: unknown = res.ok ? await res.json().catch(() => null) : null;
      const accepted =
        payload !== null && typeof payload === "object" && "success" in payload &&
        (payload.success === true || payload.success === "true");
      if (res.ok && accepted) {
        markFormSubmitted("newsletter");
        return {
          ok: true,
          via: "formsubmit",
          message: "Thanks, we have your email address and will add you to our newsletter.",
        };
      }
      reportFormFailure("newsletter", res.ok ? "FormSubmit did not confirm acceptance" : `FormSubmit HTTP ${res.status}`);
    } finally {
      window.clearTimeout(timer);
    }
  } catch (error) {
    const timedOut = error instanceof DOMException && error.name === "AbortError";
    reportFormFailure("newsletter", timedOut ? "FormSubmit timed out" : "FormSubmit network error");
    // fall through to mailto
  }

  return mailtoFallback({
    formId: "newsletter",
    subject: "Newsletter signup",
    body: `Please add this email to the newsletter list: ${email}\nSource: ${source}`,
  });
}

export const CONTACT_MESSAGE_MAX_LENGTH = 5000;

export async function submitContactInquiry(opts: {
  name: string;
  email: string;
  phone?: string;
  subject: string;
  message: string;
  formId?: string;
}): Promise<BackendSubmitResult> {
  if (opts.message.length > CONTACT_MESSAGE_MAX_LENGTH) {
    return {
      ok: false, via: "none",
      message: `Your message is too long. Please keep it to ${CONTACT_MESSAGE_MAX_LENGTH} characters so none of it is lost.`,
    };
  }
  const limited = throttled(opts.formId || "contact");
  if (limited) return limited;

  const row = {
    name: opts.name.trim().slice(0, 200),
    email: opts.email.trim().toLowerCase().slice(0, 320),
    phone: opts.phone?.trim() ? opts.phone.trim().slice(0, 40) : null,
    subject: opts.subject.trim().slice(0, 200) || "Website enquiry",
    message: opts.message.trim(),
  };

  const lines = [
    row.name ? `Name: ${row.name}` : "",
    `Email: ${row.email}`,
    row.phone ? `Phone: ${row.phone}` : "",
    "",
    row.message,
  ].filter(Boolean);

  return mailtoFallback({
    formId: opts.formId || "contact",
    subject: row.subject,
    body: lines.join("\n"),
  });
}

/** Volunteer applications — same mailto path, clearer subject for inbox triage. */
export async function submitVolunteerEnquiry(opts: {
  name: string;
  email: string;
  area_of_interest: string;
  message?: string;
}): Promise<BackendSubmitResult> {
  const limited = throttled("volunteer");
  if (limited) return limited;

  const name = opts.name.trim().slice(0, 200);
  const email = opts.email.trim().toLowerCase().slice(0, 320);
  const interest = opts.area_of_interest.trim().slice(0, 200);
  const message = (opts.message || "").trim().slice(0, 5000);

  return mailtoFallback({
    formId: "volunteer",
    subject: `Volunteer enquiry: ${interest || "general"}`,
    body: [
      `Name: ${name}`,
      `Email: ${email}`,
      `Interest: ${interest}`,
      "",
      message || "(No extra message)",
    ].join("\n"),
  });
}

export async function submitBlogComment(opts: {
  slug: string;
  author_name: string;
  content: string;
}): Promise<BackendSubmitResult> {
  const limited = throttled("blog-comment");
  if (limited) return limited;

  const row = {
    slug: opts.slug.trim().slice(0, 200),
    author_name: opts.author_name.trim().slice(0, 100),
    content: opts.content.trim().slice(0, 2000),
  };

  return mailtoFallback({
    formId: "blog-comment",
    subject: `Comment on ${row.slug}`,
    body: `${row.author_name} wrote:\n\n${row.content}`,
  });
}
