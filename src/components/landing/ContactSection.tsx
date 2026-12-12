import { memo, useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import { toast } from "sonner";
import {
  Mail,
  Phone,
  MessageCircle,
  FileText,
  Send,
  CheckCircle2,
  Loader2,
} from "lucide-react";
import { CONTACT_EMAILS, CONTACT_PHONE, CONTACT_PHONE_TEL } from "@/config/contact";
import { submitContactInquiry, CONTACT_MESSAGE_MAX_LENGTH } from "@/lib/backendSubmit";
import { trackEvent } from "@/lib/analytics";
import { reportFormFailure } from "@/lib/errorReporting";

const CONTACT_EMAIL = CONTACT_EMAILS.info;
const WHATSAPP_URL = '#footer-whatsapp';

type ContactForm = { name: string; email: string; subject: string; message: string };
type FieldErr = Partial<ContactForm>;

function validateContact(f: ContactForm): FieldErr {
  const e: FieldErr = {};
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(f.email.trim())) e.email = "Please enter a valid email address.";
  if (f.message.trim().length < 20) e.message = "Message must be at least 20 characters.";
  if (f.message.length > CONTACT_MESSAGE_MAX_LENGTH) e.message = `Message must be ${CONTACT_MESSAGE_MAX_LENGTH} characters or fewer.`;
  return e;
}

const subjects = [
  "General enquiry",
  "Medical / clinical question",
  "Volunteering & partnerships",
  "Media & press",
  "Technical support",
  "Donation / funding",
  "Other",
];

type ChannelCard = {
  Icon: typeof Phone;
  label: string;
  value: string;
  sub: string;
  href: string;
  internal?: boolean;
  external?: boolean;
};

const channels: ChannelCard[] = [
  {
    Icon: Phone,
    label: "Call us",
    value: CONTACT_PHONE,
    sub: "Opens your phone app",
    href: `tel:${CONTACT_PHONE_TEL}`,
  },
  {
    Icon: Mail,
    label: "Email us",
    value: CONTACT_EMAIL,
    sub: "Opens your email app",
    href: `mailto:${CONTACT_EMAIL}`,
  },
  {
    Icon: MessageCircle,
    label: "WhatsApp",
    value: "Chat with us",
    sub: "Go to the WhatsApp link",
    href: WHATSAPP_URL,
    internal: true,
  },
  {
    Icon: FileText,
    label: "Contact form",
    value: "Open an email draft",
    sub: "Prepare an email draft",
    href: "#contact-heading",
  },
];

const ContactSection = memo(() => {
  const blank = { name: "", email: "", subject: "", message: "" };
  const [form, setForm] = useState<ContactForm>(blank);
  const [errors, setErrors] = useState<FieldErr>({});
  const [loading, setLoading] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const draftHeadingRef = useRef<HTMLHeadingElement>(null);
  const messageRef = useRef<HTMLTextAreaElement | null>(null);
  const restoreMessageFocus = useRef(false);
  useEffect(() => {
    if (submitted) draftHeadingRef.current?.focus();
    else if (restoreMessageFocus.current) {
      restoreMessageFocus.current = false;
      messageRef.current?.focus();
    }
  }, [submitted]);
  const [honeypot, setHoneypot] = useState("");
  const firstErrRef = useRef<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement | null>(null);
  // Bumped on each failed submit; focus moves after React has rendered the
  // error state (the ref only points at the first invalid field after commit).
  const [errorAttempt, setErrorAttempt] = useState(0);
  useEffect(() => {
    if (errorAttempt > 0) firstErrRef.current?.focus();
  }, [errorAttempt]);

  const set =
    (k: keyof ContactForm) => (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
      setForm((p) => ({ ...p, [k]: e.target.value }));
      setErrors((p) => ({ ...p, [k]: undefined }));
    };

  const handleSend = async () => {
    const errs = validateContact(form);
    if (Object.keys(errs).length) {
      setErrors(errs);
      setErrorAttempt((n) => n + 1);
      return;
    }
    if (honeypot.trim()) {
      return;
    }
    setLoading(true);
    try {
      const result = await submitContactInquiry({
        name: form.name.trim(),
        email: form.email.trim(),
        subject: form.subject || subjects[0],
        message: form.message.trim(),
      });
      if (result.via === "mailto") {
        // An email draft is intent, not a delivered enquiry or a qualified lead.
        // Keep personal form fields out of analytics.
        trackEvent("contact_email_draft_open", { method: "mailto", source: "contact_section" });
        // Mailto-only — not delivery confirmation
        // Persistent inline guidance replaces a long toast that can cover mobile controls.
        setSubmitted(true);
      } else if (result.via === "throttled") {
        setErrors({});
        toast.message(result.message);
      } else {
        toast.error(result.message);
      }
    } catch (error) {
      reportFormFailure("contact_section", error instanceof Error ? error.message : "submit failed");
      toast.error(
        `Something went wrong. Please email ${CONTACT_EMAIL} or call ${CONTACT_PHONE}.`,
      );
    } finally {
      setLoading(false);
    }
  };

  const inputBase =
    "w-full min-h-11 px-4 py-3 rounded-xl border text-foreground text-sm placeholder-muted-foreground focus:outline-none focus:ring-2 transition-colors";
  const inputOk = `${inputBase} border-border focus:ring-primary focus:border-primary bg-card`;
  const inputErr = `${inputBase} border-destructive/50 focus:ring-destructive focus:border-destructive bg-destructive/5`;

  return (
    <section aria-labelledby="contact-heading" className="py-5 sm:py-8 bg-white" id="contact">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl mx-auto mb-3 sm:mb-4">
          <h2 id="contact-heading" tabIndex={-1} className="scroll-mt-28 text-xl sm:text-2xl font-bold tracking-tight text-foreground">
            Prepare an email draft
          </h2>
          <p className="mt-2 text-muted-foreground text-sm leading-relaxed">
            This opens a draft in your email app. Review it and press Send there.
          </p>
        </div>

        <div className="max-w-3xl mx-auto bg-white rounded-2xl border border-border p-4 sm:p-6" data-testid="contact-form-card">
          {submitted ? (
            <div className="text-center py-12" role="alert">
              <div className="w-16 h-16 bg-primary/5 rounded-full flex items-center justify-center mx-auto mb-4">
                <CheckCircle2 className="w-8 h-8 text-primary" aria-hidden="true" />
              </div>
              <h3 ref={draftHeadingRef} tabIndex={-1} className="text-xl font-bold text-foreground mb-2">
                Email draft ready, please press Send
              </h3>
              <p className="text-muted-foreground mb-6">
                Your email app should have opened with a draft to{" "}
                <strong>{CONTACT_EMAIL}</strong>. We only receive your message after you press
                Send there. Nothing was submitted automatically.
              </p>
              <p className="text-sm text-muted-foreground mb-6">If your email app did not open, return to your message to copy the details into your own email. Your text is kept here until you clear it or leave this page.</p>
              <div className="flex flex-wrap justify-center gap-3">
              <button
                onClick={() => { restoreMessageFocus.current = true; setSubmitted(false); }}
                type="button"
                className="min-h-11 px-6 py-2.5 text-sm font-semibold text-primary border border-primary/20 rounded-xl hover:bg-primary/5 transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-primary"
              >
                Back to your message
              </button>
              <button
                onClick={() => { setForm(blank); setSubmitted(false); }}
                type="button"
                className="min-h-11 px-6 py-2.5 text-sm font-semibold text-primary border border-primary/20 rounded-xl hover:bg-primary/5 transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-primary"
              >
                Clear and start a new message
              </button>
              </div>
            </div>
          ) : (
            <form className="space-y-4" noValidate onSubmit={(event) => { event.preventDefault(); if (!loading) void handleSend(); }}>
              <div>
                <label htmlFor="c-email" className="block text-sm font-semibold text-foreground mb-1.5">
                  Email address <span className="text-destructive" aria-hidden="true">*</span><span className="sr-only"> (required)</span>
                </label>
                <input
                  id="c-email" type="email" value={form.email} onChange={set("email")}
                  placeholder="jane@example.com" autoComplete="email" name="email" required
                  aria-describedby={errors.email ? "c-email-err" : undefined}
                  aria-invalid={!!errors.email} className={errors.email ? inputErr : inputOk}
                  ref={errors.email ? (el) => { firstErrRef.current = el; } : undefined}
                />
                {errors.email && <p id="c-email-err" role="alert" className="mt-1 text-xs text-destructive">{errors.email}</p>}
              </div>
              <div>
                <label htmlFor="c-message" className="block text-sm font-semibold text-foreground mb-1.5">
                  Your message <span className="text-destructive" aria-hidden="true">*</span><span className="sr-only"> (required)</span>
                </label>
                <textarea
                  id="c-message" rows={3} value={form.message} onChange={set("message")} maxLength={CONTACT_MESSAGE_MAX_LENGTH}
                  placeholder="Tell us how we can help…" required
                  aria-describedby={errors.message ? "c-message-err c-message-count" : "c-message-count"}
                  aria-invalid={!!errors.message} className={`resize-y ${errors.message ? inputErr : inputOk}`}
                  ref={(el) => {
                    messageRef.current = el;
                    if (!errors.email && errors.message) firstErrRef.current = el;
                  }}
                />
                {errors.message && <p id="c-message-err" role="alert" className="mt-1 text-xs text-destructive">{errors.message}</p>}
                <p id="c-message-count" className="text-xs text-muted-foreground mt-1">{form.message.length} / {CONTACT_MESSAGE_MAX_LENGTH} characters</p>
              </div>

              <div className="grid gap-3 sm:grid-cols-2">
                <div>
                  <label htmlFor="c-name" className="block text-sm font-semibold text-foreground mb-1.5">
                    Your name (optional)
                  </label>
                  <input
                    id="c-name" type="text" value={form.name} onChange={set("name")}
                    placeholder="Jane Smith" autoComplete="name" name="name" className={inputOk}
                  />
                </div>
                <div>
                  <label htmlFor="c-subject" className="block text-sm font-semibold text-foreground mb-1.5">
                    Subject (optional)
                  </label>
                  <select
                    id="c-subject" value={form.subject} onChange={set("subject")}
                    className={inputOk}
                  >
                    <option value="">General enquiry</option>
                    {subjects.slice(1).map((s) => <option key={s} value={s}>{s}</option>)}
                  </select>
                </div>
              </div>
              <div className="hidden" aria-hidden="true">
                <label htmlFor="c-website">Website</label>
                <input
                  id="c-website"
                  name="website"
                  type="text"
                  tabIndex={-1}
                  autoComplete="off"
                  value={honeypot}
                  onChange={(e) => setHoneypot(e.target.value)}
                />
              </div>

              <button
                type="submit"
                disabled={loading}
                aria-busy={loading}
                className="w-full min-h-11 flex items-center justify-center gap-2 py-3.5 px-6 bg-primary text-primary-foreground font-semibold rounded-xl hover:bg-primary/90 transition-colors disabled:opacity-60 focus:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 shadow-sm"
              >
                {loading ? (
                  <><Loader2 className="w-4 h-4 animate-spin" aria-hidden="true" /> Preparing your email…</>
                ) : (
                  <><Send className="w-4 h-4" aria-hidden="true" /> Open email draft</>
                )}
              </button>

              <p className="text-center text-xs text-muted-foreground">
                This opens a draft in your email app, addressed to{" "}
                <a
                  href={`mailto:${CONTACT_EMAIL}`}
                  onClick={() => {
                    trackEvent("mailto_click", { source: "contact_form_footnote" });
                  }}
                  className="text-primary underline underline-offset-2 break-all [overflow-wrap:anywhere]"
                >{CONTACT_EMAIL}</a>
                . Review your draft and press Send there to send your message.
              </p>
            </form>
          )}
        </div>

        <p className="max-w-3xl mx-auto mt-3 text-sm text-muted-foreground">
          Registered charity 1218461.
        </p>

        {/* 4-across on desktop, 2x2 on tablet, single column on mobile */}
        <ul className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4 md:gap-5 mt-8 motion-safe:animate-fade-in-up">
          {channels.map(({ Icon, label, value, sub, href, internal, external }) => {
            const cardClass =
              "group flex min-w-0 w-full max-w-full flex-col items-center text-center gap-3 overflow-hidden p-5 sm:p-6 rounded-2xl bg-white border border-border hover:border-primary hover:-translate-y-0.5 transition-all duration-300 h-full min-h-[220px] focus:outline-none focus-visible:ring-2 focus-visible:ring-primary";
            const inner = (
              <>
                <span
                  className="w-14 h-14 shrink-0 rounded-full border border-primary/40 bg-white flex items-center justify-center group-hover:bg-primary group-hover:border-primary transition-all duration-300"
                  aria-hidden
                >
                  <Icon aria-hidden="true" className="w-6 h-6 text-primary group-hover:text-white transition-colors" />
                </span>
                <span className="text-[11px] font-bold uppercase tracking-[0.18em] text-foreground/70">
                  {label}
                </span>
                <span className="font-bold text-sm sm:text-base text-foreground leading-snug w-full min-w-0 max-w-full px-1 break-all [overflow-wrap:anywhere]">
                  {value}
                </span>
                <span className="text-xs text-muted-foreground leading-relaxed w-full min-w-0 px-1 break-words">
                  {sub}
                </span>
              </>
            );
            return (
              <li key={label}>
                {internal ? (
                  <Link to={href} className={cardClass}>{inner}</Link>
                ) : (
                  <a
                    href={href}
                    {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                    className={cardClass}
                    onClick={() => {
                      if (href.startsWith("mailto:")) {
                        trackEvent("mailto_click", { source: "contact_channel_card" });
                      } else if (href.startsWith("tel:")) {
                        trackEvent("tel_click", { source: "contact_channel_card" });
                      } else if (external) {
                        trackEvent("click_external_link", { source: "contact_channel_card", url: href });
                      }
                    }}
                  >
                    {inner}
                  </a>
                )}
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
});

ContactSection.displayName = "ContactSection";
export default ContactSection;
