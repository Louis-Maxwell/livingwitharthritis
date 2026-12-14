import posthog from "posthog-js";

/**
 * Single PostHog init point. Call once from src/main.tsx; everything else
 * imports the default `posthog` singleton from "posthog-js".
 *
 * Missing config never breaks the app: dev fails loudly, production is a no-op.
 */
export function initPostHog(): void {
  if (typeof window === "undefined") return;

  const token = import.meta.env.VITE_PUBLIC_POSTHOG_PROJECT_TOKEN as string | undefined;
  const host = import.meta.env.VITE_PUBLIC_POSTHOG_HOST as string | undefined;

  const missing = !token ? "VITE_PUBLIC_POSTHOG_PROJECT_TOKEN" : !host ? "VITE_PUBLIC_POSTHOG_HOST" : null;
  if (missing) {
    if (import.meta.env.DEV) {
      throw new Error(
        `${missing} variable required by PostHog is missing or un-configured, this causes events to be silently missed. This error stops appearing once ${missing} is configured`,
      );
    }
    return;
  }

  posthog.init(token!, {
    api_host: host,
    // SPA: capture a $pageview on each History API route change.
    capture_pageview: "history_change",
    // Uncaught errors (window.onerror) and unhandled promise rejections become $exception events.
    capture_exceptions: true,
    // Structured logs sent via posthog.logger only; console output is NOT forwarded.
    logs: {
      serviceName: "livingwitharthritis-web",
      environment: import.meta.env.MODE,
    },
  });

  try {
    posthog.logger.info("app_started", { path: window.location.pathname });
  } catch {
    // Logging must never break the app.
  }
}
