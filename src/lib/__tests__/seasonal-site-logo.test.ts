import { afterEach, describe, expect, it, vi } from 'vitest';
import {
  showRegularSiteLogoOnServer,
  showSeasonalSiteLogo,
  subscribeToSeasonalSiteLogo,
} from '../seasonal-site-logo';

function clock(iso: string) {
  vi.useFakeTimers();
  vi.setSystemTime(new Date(iso));
  const page = new EventTarget();
  const document = new EventTarget();
  vi.stubGlobal('window', page);
  vi.stubGlobal('document', document);
  return { page, document };
}

afterEach(() => {
  vi.useRealTimers();
  vi.unstubAllGlobals();
});

describe('the one-off December 2026 site logo', () => {
  it.each([
    ['2026-11-30T23:59:59.999Z', false],
    ['2026-12-01T00:00:00.000Z', true],
    ['2026-12-31T23:59:59.999Z', true],
    ['2027-01-01T00:00:00.000Z', false],
    ['2027-12-23T12:00:00.000Z', false],
  ])('has the expected display state at %s', (iso, expected) => {
    clock(iso);
    expect(showSeasonalSiteLogo()).toBe(expected);
    expect(showRegularSiteLogoOnServer()).toBe(false);
  });

  it('does not capture a temporary logo into the mounted Chromium snapshot', () => {
    const { page } = clock('2026-12-23T12:00:00.000Z');
    Object.assign(page, { __PRERENDER_INJECTED__: { prerender: true } });
    expect(showSeasonalSiteLogo()).toBe(false);
    const check = vi.fn();
    subscribeToSeasonalSiteLogo(check)();
    expect(check).not.toHaveBeenCalled();
    expect(vi.getTimerCount()).toBe(0);
  });

  it('also keeps the static badge for the exact prerender user agent', () => {
    clock('2026-12-23T12:00:00.000Z');
    vi.stubGlobal('navigator', { userAgent: 'Mozilla/5.0 (compatible; LWAPrerenderer/1.0; +https://livingwitharthritis.org.uk)' });
    expect(showSeasonalSiteLogo()).toBe(false);
  });

  it('updates an already-open page at midnight and tears down cleanly', () => {
    const { page, document } = clock('2026-12-31T23:59:59.900Z');
    const check = vi.fn(showSeasonalSiteLogo);
    const stop = subscribeToSeasonalSiteLogo(check);
    expect(check).toHaveLastReturnedWith(true);
    vi.advanceTimersByTime(100);
    expect(check).toHaveLastReturnedWith(false);
    stop();
    check.mockClear();
    page.dispatchEvent(new Event('pageshow'));
    page.dispatchEvent(new Event('focus'));
    document.dispatchEvent(new Event('visibilitychange'));
    expect(check).not.toHaveBeenCalled();
    expect(vi.getTimerCount()).toBe(0);
  });

  it('updates immediately on returning to a throttled tab', () => {
    const { document } = clock('2026-12-31T23:59:58.000Z');
    const check = vi.fn(showSeasonalSiteLogo);
    const stop = subscribeToSeasonalSiteLogo(check);
    vi.setSystemTime(new Date('2027-01-01T07:00:00.000Z'));
    document.dispatchEvent(new Event('visibilitychange'));
    expect(check).toHaveLastReturnedWith(false);
    expect(vi.getTimerCount()).toBe(0);
    stop();
  });
});
