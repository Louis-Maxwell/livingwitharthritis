import { readFileSync } from 'node:fs';
import { describe, expect, it } from 'vitest';
const read = (path: string) => readFileSync(path, 'utf8');
describe('navigation discovery clarity', () => {
  it('keeps the visible tagline outside the homepage control (WCAG 2.5.3 Label in Name)', () => {
    const header = read('src/components/Header.tsx');
    const btn = header.match(/<button[\s\S]*?navigate\("\/"\)[\s\S]*?<\/button>/);
    expect(btn).toBeTruthy();
    // The control's visible text must be part of its accessible name: the
    // tagline stays visible but outside the button, and the button names
    // itself from its own content (no overriding aria-label).
    expect(btn![0]).not.toContain('Motion is Lotion');
    expect(btn![0]).not.toContain('aria-label');
    expect(header).toContain('Motion is Lotion');
  });
  it('keeps each footer column destination once without losing hub links', () => {
    const footer = read('src/components/Footer.tsx');
    for (const path of ['/guides/diet', '/guides', '/guides/benefits-pip']) {
      expect(footer.match(new RegExp(`href: "${path}"`, 'g'))).toHaveLength(1);
    }
    expect(footer).toContain('href: "/clinical-governance"');
    expect(footer).toContain('href: "/governance"');
    expect(footer).toContain('href: "/site-index"');
  });
});
