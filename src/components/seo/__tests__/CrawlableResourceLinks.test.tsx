// @vitest-environment jsdom
import { render, screen, within } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import { describe, expect, it } from 'vitest';
import CrawlableResourceLinks from '../CrawlableResourceLinks';

describe('crawlable resource navigation', () => {
  it('visually hides the strip without removing links from assistive technology', () => {
    render(<MemoryRouter><CrawlableResourceLinks /></MemoryRouter>);
    const nav = screen.getByRole('navigation', { name: 'Key arthritis resources' });
    expect(nav.classList.contains('sr-only')).toBe(true);
    expect(nav.classList.contains('focus-within:not-sr-only')).toBe(true);
    expect(nav.hasAttribute('hidden')).toBe(false);
    expect(nav.hasAttribute('aria-hidden')).toBe(false);
    const links = within(nav).getAllByRole('link');
    expect(links).toHaveLength(12);
    expect(links.map(link => link.getAttribute('href'))).toEqual([
      '/blog', '/conditions/osteoarthritis', '/conditions/rheumatoid-arthritis',
      '/conditions/psoriatic-arthritis', '/conditions/fibromyalgia', '/exercises',
      '/guides/diet', '/guides/benefits-pip', '/resource-centre', '/about', '/sources', '/contact',
    ]);
  });
});
