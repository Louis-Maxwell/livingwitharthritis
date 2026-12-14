import { Component, type ReactNode } from "react";
import posthog from "posthog-js";
import { reportError } from "@/lib/errorReporting";
import { AlertTriangle, RefreshCw } from "lucide-react";
import { Button } from "@/components/ui/button";
import { isChunkLoadError, reloadOnce } from "@/lib/chunkRecovery";
import { getStaticFallbackHtml } from "@/lib/staticFallback";
import { sanitizeHtml } from "@/utils/sanitizeHtml";

interface Props {
  children: ReactNode;
  fallback?: ReactNode;
  /** Remount/reset when this value changes (typically location.pathname). */
  resetKey?: string;
}

interface State {
  hasError: boolean;
  error: Error | null;
}

class ErrorBoundary extends Component<Props, State> {
  constructor(props: Props) {
    super(props);
    this.state = { hasError: false, error: null };
  }

  static getDerivedStateFromError(error: Error): State {
    return { hasError: true, error };
  }

  componentDidCatch(error: Error, _info: { componentStack: string }) {
    // React swallows render errors, so they never reach window.onerror; send them to PostHog here.
    try {
      posthog.captureException(error, { $exception_source: "react_error_boundary" });
      posthog.logger.error("react error boundary caught a render error", {
        error_name: error.name,
        is_chunk_load_error: isChunkLoadError(error),
        route_path: typeof window !== "undefined" ? window.location.pathname : undefined,
      });
    } catch {
      // Analytics must never break the fallback UI.
    }
    // A missing chunk after a deploy is fixed by fetching the new index.html.
    // reloadOnce() is guarded, so a persistent failure falls through to the
    // fallback UI below instead of looping.
    const chunkError = isChunkLoadError(error);
    reportError(chunkError ? "chunk_load" : "react_render", error, { fatal: true });
    if (chunkError) reloadOnce();
  }

  componentDidUpdate(prevProps: Props) {
    if (this.props.resetKey !== prevProps.resetKey && this.state.hasError) {
      this.setState({ hasError: false, error: null });
    }
  }

  handleRetry = () => {
    this.setState({ hasError: false, error: null });
  };

  render() {
    if (this.state.hasError) {
      // A lazy chunk failed to load: show the article text that shipped with the
      // page instead of an error card, so the content stays readable and
      // indexable. Same for every visitor; only on the path it was captured for.
      // This takes precedence over any custom fallback prop: replacing the whole
      // page with an error card reads as a soft 404 to crawlers.
      const staticHtml =
        isChunkLoadError(this.state.error) && typeof window !== "undefined"
          ? getStaticFallbackHtml(window.location.pathname)
          : null;
      if (staticHtml) {
        return (
          <div className="container mx-auto px-4 md:px-6 py-8 max-w-3xl" data-testid="static-article-fallback">
            <p role="status" className="mb-6 text-sm text-muted-foreground">
              Some interactive parts of this page did not load, so you are seeing the article text.{" "}
              <button type="button" className="underline underline-offset-2" onClick={() => window.location.reload()}>
                Reload the page
              </button>{" "}
              for the full version.
            </p>
            <div dangerouslySetInnerHTML={{ __html: sanitizeHtml(staticHtml) }} />
          </div>
        );
      }
      return (
        this.props.fallback !== undefined ? this.props.fallback : (
          <div className="min-h-[300px] flex items-center justify-center p-12">
            <div className="text-center max-w-md space-y-4">
              <div className="mx-auto w-14 h-14 rounded-2xl bg-destructive/10 flex items-center justify-center">
                <AlertTriangle aria-hidden="true" className="w-7 h-7 text-destructive" />
              </div>
              <h3 className="text-lg font-bold text-foreground">Something went wrong</h3>
              <p className="text-sm text-muted-foreground leading-relaxed">
                An unexpected error occurred. Please try again or refresh the page.
              </p>
              <div className="flex gap-3 justify-center pt-2">
                <Button
                  variant="outline"
                  size="sm"
                  onClick={this.handleRetry}
                  className="gap-2"
                >
                  <RefreshCw aria-hidden="true" className="w-3.5 h-3.5" />
                  Try Again
                </Button>
                <Button
                  size="sm"
                  onClick={() => window.location.reload()}
                >
                  Refresh Page
                </Button>
              </div>
            </div>
          </div>
        )
      );
    }
    return this.props.children;
  }
}

export default ErrorBoundary;
