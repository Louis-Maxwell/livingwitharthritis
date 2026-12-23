// UK local time is GMT at both boundaries. This is a one-off display, not an
// annual promotion. The normal logo stays in server-rendered and no-JS HTML.
const start = Date.UTC(2026, 11, 1);
const end = Date.UTC(2027, 0, 1);
const maxDelay = 2_147_483_647;

// Match the two signals used by the site's Chromium prerenderer. Unlike
// server rendering, it mounts the client before saving the resulting HTML.
const isStaticPrerender = () =>
  typeof window === 'undefined' ||
  '__PRERENDER_INJECTED__' in window ||
  (typeof navigator !== 'undefined' && /LWAPrerenderer/i.test(navigator.userAgent));

export const showSeasonalSiteLogo = () => {
  if (isStaticPrerender()) return false;
  const now = Date.now();
  return now >= start && now < end;
};

export const showRegularSiteLogoOnServer = () => false;

export function subscribeToSeasonalSiteLogo(check: () => void) {
  if (isStaticPrerender()) return () => {};
  let timer: ReturnType<typeof setTimeout> | undefined;
  const update = () => {
    clearTimeout(timer);
    check();
    const now = Date.now();
    const nextBoundary = now < start ? start : now < end ? end : undefined;
    if (nextBoundary !== undefined) {
      timer = setTimeout(update, Math.min(nextBoundary - now, maxDelay));
    }
  };
  // Recheck after a sleeping device or a throttled background tab resumes.
  window.addEventListener('pageshow', update);
  window.addEventListener('focus', update);
  document.addEventListener('visibilitychange', update);
  update();
  return () => {
    clearTimeout(timer);
    window.removeEventListener('pageshow', update);
    window.removeEventListener('focus', update);
    document.removeEventListener('visibilitychange', update);
  };
}
