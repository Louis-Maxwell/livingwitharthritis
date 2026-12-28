# GA4 Conversion Tracking

Measurement ID: `G-ZLLSD3PXZ9` (livingwitharthritis.org.uk). This is the
only measurement ID used by the site.

Verify in GA4 Admin that property `546097857`'s web data stream
measurement ID is exactly `G-ZLLSD3PXZ9` and its stream URL is
livingwitharthritis.org.uk. The numeric property ID is not shipped in
code, so code alone cannot prove that pairing.

## Configuration and consent

- The gtag config lives in `public/security/analytics-consent.js` (not
  `index.html`). That loader holds the single measurement ID, exposes it
  read-only as `window.__LWA_GA4_ID__`, and sets
  `send_page_view: false`.
- `page_view` is sent once per consented SPA route visit by
  `src/hooks/useAnalyticsPageView.ts`, with sanitised
  `page_location`/`page_referrer` and `send_to` set to the measurement
  ID.
- Consent Mode v2 defaults are all denied (`ad_storage`,
  `ad_user_data`, `ad_personalization`, `analytics_storage`), with
  `wait_for_update: 500`, `url_passthrough: false` and
  `ads_data_redaction: true`. gtag.js is not requested until analytics
  consent, and events are not queued or replayed before consent:
  `trackEvent` in `src/lib/analytics.ts` returns `false` instead.
- Enhanced measurement: page views may stay on, but "Page changes based
  on browser history events" must be off, because the SPA sends its own
  `page_view` and history-based views would double-count. Note also
  that enhanced measurement can fire its own `file_download`, scroll,
  outbound-click and site-search events alongside the custom
  `resource_download`, `scroll_depth` and `site_search` events below;
  do not mark both names for the same outcome as key events.
- Data retention is a GA4 Admin setting (Admin → Data settings → Data
  retention), not a code setting. Verify the retained period and the
  reset-on-new-activity toggle there; no retention period is decided
  or stated in this document.

## Canonical events fired

One event name per outcome. Callers may still pass a legacy name to
`trackEvent`, but it is aliased to the canonical name in
`src/lib/analytics.ts` before dispatch (see "Aliases" below), so only
the names in this table reach GA4 from site code.

| Event                  | When                                                       | Params                                                                 |
| ---------------------- | ---------------------------------------------------------- | ---------------------------------------------------------------------- |
| `page_view`            | Every SPA route change, after analytics consent            | `page_path`, `page_location`, `page_referrer`, `page_title`, `send_to: G-ZLLSD3PXZ9` (article routes also carry `article_category`, `word_count_tier`, `reading_time_seconds`) |
| `generate_lead`        | Successful contact form submission only                    | `method: "contact_form"`, `topic`                                      |
| `email_signup`         | Successful newsletter / email signup                       | `method: "newsletter"`, `sequence_id` (when supplied)                  |
| `donation_click`       | Donate CTA click, before checkout                          | `source`, `amount`, `currency`, `method`, `destination`, `tier`, `frequency` (`single`/`monthly` when known), `trigger_page`, `interaction_type: "intent"` |
| `begin_checkout`       | Donation checkout initiated                                | `value`, `currency: "GBP"`, `items`                                    |
| `purchase`             | Completed donation                                         | `transaction_id`, `value`, `currency: "GBP"`, `affiliation`, `coupon`, `items` |
| `resource_download`    | PDF / guide / generated-file download                      | `file_name`, `file_extension`, `format`, `guide_title`, `source` (when supplied) |
| `site_search`          | Site search run                                            | `result_count`, `zero_results` — search terms are never sent           |
| `helpline_engagement`  | Phone, email or WhatsApp contact intent click              | `channel` (`phone`/`email`/`whatsapp`/`contact_form`), `interaction_type: "intent"` |
| `chat_start`           | First user message in Help & Support chat                  | `source`                                                               |

Completion events (`generate_lead`, `email_signup`, `purchase`) fire
only after the underlying submission succeeds — validation errors and
network failures do not inflate counts. `purchase` is the only
completed-donation event; there is no separate `donate` mirror.

Known exception, pending a naming decision: the Ways to Help
volunteer mailto draft still fires `contact_form_submit` with
`topic: "volunteer"` when the draft is opened. That is a draft-open,
not a submitted enquiry, so do not mark `contact_form_submit` as a
key event. Renaming it is a separate decision and has not been made
here.

## Aliases (never emitted, never mark as key events)

`trackEvent` rewrites these caller names to the canonical event
before dispatch, and same-gesture duplicates collapse to one event:

- `file_download` → `resource_download`
- `search` → `site_search`
- `phone_click`, `tel_click` → `helpline_engagement`
  (`channel: "phone"`)
- `email_click`, `mailto_click` → `helpline_engagement`
  (`channel: "email"`)
- `donate_click` → `donation_click`

For the phone/email aliases the canonical params are exactly
`channel` plus `interaction_type: "intent"`; caller params such as
`source` are dropped. One mailto/tel click therefore counts once as
`helpline_engagement` even when both a component handler
(`mailto_click`/`tel_click`) and delegated auto-events
(`email_click`/`phone_click`) fire for the same click.

Dead names that site code no longer emits — unmark them in GA4 Admin
if they are marked as key events: `sign_up`, `newsletter_signup`,
`donate`, `donate_click`, `file_download` (custom events; see the
enhanced-measurement note above), `contact_form_submit`.

## Marking as key events (one-time setup)

In GA4 → Admin → Events, toggle **Mark as key event** for:

- `generate_lead` — completed contact form submissions only
- `email_signup` — completed newsletter signups
- `purchase` — completed donations
- `donation_click` — Donate CTA clicks (intent, before checkout)
- `resource_download` — PDF / guide downloads
- `helpline_engagement` — phone/email/WhatsApp contact intent
- `chat_start` — optional; help-chat engagement

`begin_checkout`, `page_view` and `site_search` are funnel/diagnostic
events, not key events. Wait for events to appear in Admin → Events
after deploy before toggling. Reports then show in
**Reports → Engagement → Conversions** (key events) and
**Reports → Realtime**.

Custom parameters such as `article_category`, `word_count_tier`,
`channel`, `method`, `topic`, `source` and `file_name` only report
if they are registered as custom dimensions in GA4 Admin.

## Verifying

- Prod: open GA4 → Realtime (or DebugView) in an incognito window,
  accept analytics cookies, then submit a form / click a mailto or
  tel link; the canonical event appears within ~30s. A mailto click
  must show one `helpline_engagement` with `channel: "email"`, never
  `mailto_click` or `email_click`.
- Confirm the only measurement ID on the live homepage:
  `curl -sL https://livingwitharthritis.org.uk/ | grep -oE 'G-[A-Z0-9]+'`
- CSP must allow `https://www.googletagmanager.com` and
  `https://*.google-analytics.com` (regional collection hosts such as
  `region1.google-analytics.com`; see `index.html`).

## Source code

- Config/consent loader: `public/security/analytics-consent.js`
- Event boundary, aliases and helpers: `src/lib/analytics.ts`
  (`trackEvent`, `trackContactSubmit`, `trackNewsletterSignup`,
  `trackDonationInitiate`, `trackDonationComplete`,
  `trackResourceDownload`, `trackSearch`,
  `trackHelplineEngagement`)
- Page views: `src/hooks/useAnalyticsPageView.ts`
- Delegated click tracking: `src/lib/auto-events.ts`
- Donation click, file download and chat helpers:
  `src/lib/ga-events.ts` (`trackDonationClick`, `trackFileDownload`,
  `trackChatStart`)
- Guard tests: `src/lib/__tests__/ga4-events.test.ts`,
  `src/lib/__tests__/auto-events.test.ts`,
  `scripts/__tests__/analytics-consent-loader.test.ts`

## Recommended GA4 Explorations

Build these in GA4 → Explore. They rely on parameters the tracker
already emits (register them as custom dimensions first — see above).

1. **Landing pages** — Free-form. Rows: `page_path`. Filter:
   `is_landing_page = true`. Metrics: Sessions, Engaged sessions,
   Engagement rate, Key events.
2. **Conversion funnels** — Funnel exploration. Donation:
   `page_view` → `donation_click` → `begin_checkout` → `purchase`.
   Contact: `page_view` → `generate_lead`. Newsletter:
   `page_view` → `email_signup`.
3. **Content engagement** — Free-form. Rows: `page_path`. Metrics:
   count of `engagement_30s`, `engagement_60s`, `engagement_180s`,
   `engagement_240s`.
4. **Scroll depth by page** — Free-form. Rows: `page_path`. Columns:
   event parameter `percent_scrolled` from `scroll_depth`. Values:
   event count.

## UTM tagging

Follow `docs/UTM-CONVENTIONS.md` for every outbound link that points
back at the site. GA4 auto-parses UTMs into
`Session source / medium / campaign`.
