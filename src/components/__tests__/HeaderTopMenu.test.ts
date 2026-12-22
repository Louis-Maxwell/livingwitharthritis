import { readFileSync } from 'node:fs';
import { describe, expect, it } from 'vitest';

const header = readFileSync('src/components/Header.tsx', 'utf8');

// Owner rule (17 Dec 2026): on wide screens the main menu is a horizontal
// bar at the top of the page. It must never become a side menu.
describe('wide-screen main menu', () => {
  const nav = header.match(
    /<nav className="([^"]+)" aria-label="Main navigation">/,
  );

  it('is a horizontal row shown on wide screens', () => {
    expect(nav).not.toBeNull();
    const classes = nav![1].split(/\s+/);
    expect(classes).toContain('xl:flex');
    expect(classes).toContain('items-center');
    expect(classes).not.toContain('flex-col');
    expect(classes.some((c) => /^(xl:)?(fixed|absolute)$/.test(c))).toBe(false);
    expect(classes.some((c) => c.includes('inset-y-'))).toBe(false);
  });

  it('sits inside the sticky top bar, before the phone menu panel', () => {
    const bar = header.indexOf('className="sticky top-0 z-50');
    const closeBar = header.indexOf('</header>');
    const menu = header.indexOf('aria-label="Main navigation"');
    expect(bar).toBeGreaterThan(-1);
    expect(menu).toBeGreaterThan(bar);
    expect(menu).toBeLessThan(closeBar);
  });

  it('does not use the sidebar component', () => {
    expect(header).not.toMatch(/components\/ui\/sidebar|SidebarProvider/);
  });
});
