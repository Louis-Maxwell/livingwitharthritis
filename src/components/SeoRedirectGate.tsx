import { useEffect, useState, type ReactNode } from "react";
import { Navigate, useLocation } from "react-router-dom";
import { Helmet } from "react-helmet-async";
import { afterPageLoad } from "@/lib/afterPageLoad";

const SITE = "https://livingwitharthritis.org.uk";

type Resolver = (pathname: string) => string | null;
type Stripper = (search: string) => string;
let stripper: Stripper | null = null;
let resolverPromise: Promise<Resolver> | null = null;
let resolver: Resolver | null = null;

/**
 * The redirect tables (blog slug renames, city aliases, locale rules) are
 * ~60 KB of data that almost no visit needs, so they are loaded in their own
 * chunk instead of the entry bundle. Once loaded, resolution is synchronous.
 */
function loadResolver(): Promise<Resolver> {
  resolverPromise ??= import("@/lib/seoRedirects").then((m) => {
    resolver = m.resolveSeoRedirect;
      stripper = m.stripLegacyQueryParams;
    return resolver;
  });
  return resolverPromise;
}

/**
 * Client-side redirect for hosts that serve the SPA shell for every path
 * (HTTP 200). Paired with:
 *   - public/_redirects          — Netlify / static-host 301s
 *   - dist/<path>/index.html     — static noindex+canonical stubs
 *     written by scripts/write-redirect-html.mjs for Lovable's SPA host,
 *     which ignores _redirects and otherwise returns the homepage shell.
 * No meta-refresh is emitted here either: search engines flag it, and the
 * redirect is already delivered by location.replace / <Navigate> for
 * browsers and by the canonical link for crawlers.
 */
export default function SeoRedirectGate({ children }: { children: ReactNode }) {
  const { pathname, search, hash } = useLocation();
  const [dest, setDest] = useState<string | null>(() => (resolver ? resolver(pathname) : null));

  useEffect(() => {
    let cancelled = false;
    if (resolver) {
      setDest(resolver(pathname));
      return;
    }
    // First visit: fetch the tables once the page has loaded. Retired URLs
    // are already answered by the host 301s / static redirect stubs, so this
    // client check is a fallback and should not compete with the page.
    const cancelLoad = afterPageLoad(() => {
      loadResolver()
        .then((resolve) => {
          if (!cancelled) setDest(resolve(pathname));
        })
        .catch(() => {
          // Redirect tables unavailable (offline / chunk error): the host-level
          // 301s and static redirect stubs still cover crawlers.
        });
    }, 0);
    return () => {
      cancelled = true;
      cancelLoad();
    };
  }, [pathname]);

  useEffect(() => {
    if (!dest) {
      // Legacy WP query variants (?s=, ?output=1, ?orderby=...) of a clean
      // page: replace with the clean URL so the variant drops out.
      if (stripper) {
        const clean = stripper(search);
        if (clean !== search) {
          window.location.replace(`${pathname}${clean}${hash}`);
        }
      }
      return;
    }
    const next = `${dest}${stripper ? stripper(search) : search}${hash}`;
    if (`${window.location.pathname}${window.location.search}${window.location.hash}` !== next) {
      window.location.replace(next);
    }
  }, [dest, pathname, search, hash]);

  if (!dest) return <>{children}</>;

  const href = `${dest}${search}${hash}`;

  return (
    <>
      <Helmet>
        <link rel="canonical" href={`${SITE}${dest}`} />
        <meta name="robots" content="noindex,follow" />
      </Helmet>
      <Navigate to={href} replace />
    </>
  );
}
