import { describe, expect, it } from 'vitest';
import { readFileSync } from 'node:fs';
import {
  homepageSocialDefaults,
  socialFallbackIssues,
} from '../lib/og-homepage-guard.mjs';

// The real shell defaults, so this test fails if index.html's homepage
// social head ever stops being distinguishable from a subpage's.
const defaults = homepageSocialDefaults(readFileSync('index.html', 'utf8'));

const page = ({
  title = 'Helpline | Living With Arthritis',
  description = 'Talk to the Living With Arthritis helpline team.',
  ogTitle = title,
  ogDescription = description,
  ogUrl = 'https://livingwitharthritis.org.uk/helpline',
  twitterTitle = title,
  twitterDescription = description,
  canonical = 'https://livingwitharthritis.org.uk/helpline',
} = {}) => `<!DOCTYPE html><html><head>
<title>${title}</title>
<meta name="description" content="${description}" />
<link rel="canonical" href="${canonical}" />
<meta property="og:title" content="${ogTitle}" />
<meta property="og:description" content="${ogDescription}" />
<meta property="og:url" content="${ogUrl}" />
<meta name="twitter:title" content="${twitterTitle}" />
<meta name="twitter:description" content="${twitterDescription}" />
</head><body></body></html>`;

describe('subpage OG homepage-fallback guard', () => {
  it('reads non-empty homepage defaults from index.html', () => {
    expect(defaults.ogTitle).toBeTruthy();
    expect(defaults.ogDescription).toBeTruthy();
    expect(defaults.ogUrl).toBe('https://livingwitharthritis.org.uk/');
  });

  it('exempts the homepage itself', () => {
    const home = page({
      title: defaults.title,
      description: defaults.description,
      ogTitle: defaults.ogTitle,
      ogDescription: defaults.ogDescription,
      ogUrl: defaults.ogUrl,
      twitterTitle: defaults.twitterTitle,
      twitterDescription: defaults.twitterDescription,
      canonical: defaults.ogUrl,
    });
    expect(socialFallbackIssues('/', home, defaults)).toEqual([]);
  });

  it('accepts a subpage with its own social head', () => {
    expect(socialFallbackIssues('/helpline', page(), defaults)).toEqual([]);
  });

  it('accepts apostrophes in a subpage og:title', () => {
    const html = page({
      title: "Raynaud's: cold, white fingers | Guide",
      ogUrl: 'https://livingwitharthritis.org.uk/library/raynauds',
      canonical: 'https://livingwitharthritis.org.uk/library/raynauds',
    });
    expect(socialFallbackIssues('/library/raynauds', html, defaults)).toEqual(
      [],
    );
  });

  it('flags the untouched homepage shell served on a subpage', () => {
    const shell = page({
      title: defaults.title,
      description: defaults.description,
      ogTitle: defaults.ogTitle,
      ogDescription: defaults.ogDescription,
      ogUrl: defaults.ogUrl,
      twitterTitle: defaults.twitterTitle,
      twitterDescription: defaults.twitterDescription,
      canonical: 'https://livingwitharthritis.org.uk/helpline',
    });
    expect(socialFallbackIssues('/helpline', shell, defaults)).toEqual([
      'og:title is the homepage title',
      'og:description is the homepage description',
      'og:url is the homepage URL',
      'twitter:title is the homepage title',
      'twitter:description is the homepage description',
      expect.stringContaining('does not match canonical'),
    ]);
  });

  it('flags missing og tags on a subpage', () => {
    const html = page({ ogTitle: '', ogDescription: '', ogUrl: '' });
    expect(socialFallbackIssues('/helpline', html, defaults)).toEqual([
      'missing og:title',
      'missing og:description',
      'missing og:url',
    ]);
  });

  it('flags og:url pointing at a different page than the canonical', () => {
    const html = page({
      ogUrl: 'https://livingwitharthritis.org.uk/blog',
    });
    expect(socialFallbackIssues('/helpline', html, defaults)).toEqual([
      expect.stringContaining('does not match canonical'),
    ]);
  });
});
