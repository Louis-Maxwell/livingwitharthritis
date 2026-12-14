import posthog from "posthog-js";

const MISSING = (name: string) =>
  `${name} variable required by PostHog is missing or un-configured, this causes events to be silently missed. This error stops appearing once ${name} is configured`;

/**
 * Initialise PostHog once, at app start. Everything else imports the shared
 * instance with `import posthog from "posthog-js"` — never call init elsewhere.
 * Missing config never breaks the app: dev surfaces an uncaught error, production no-ops.
 */
export function initPostHog(): void {
  if (typeof window === "undefined") return;

  const token = import.meta.env.VITE_POSTHOG_PROJECT_TOKEN as string | undefined;
  const host = import.meta.env.VITE_POSTHOG_HOST as string | undefined;

  const missing = [
    !token && "VITE_POSTHOG_PROJECT_TOKEN",
    !host && "VITE_POSTHOG_HOST",
  ].filter((name): name is string => Boolean(name));

  if (missing.length > 0) {
    if (import.meta.env.DEV) {
      // Thrown from a microtask so it is loud in the console without stopping app start-up.
      for (const name of missing) {
        queueMicrotask(() => {
          throw new Error(MISSING(name));
        });
      }
    }
    return;
  }

  try {
    posthog.init(token as string, {
      api_host: host,
      defaults: "2025-05-24",
      // Uncaught errors (window.onerror) and unhandled promise rejections.
      capture_exceptions: true,
      // Structured logs: only explicit posthog.logger.* calls are sent (console capture stays off).
      logs: {
        serviceName: "livingwitharthritis-web",
        environment: import.meta.env.MODE,
      },
    });
    // Emit-and-move-on: the SDK batches and sends in the background.
    posthog.logger.info("app started", { route_path: window.location.pathname });
  } catch {
    // Analytics must never break the app.
  }
}

export default posthog;
