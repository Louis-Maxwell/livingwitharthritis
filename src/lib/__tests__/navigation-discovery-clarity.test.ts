import { readFileSync } from 'node:fs';
import { describe, expect, it } from 'vitest';
const read = (path: string) => readFileSync(path, 'utf8');
describe('navigation discovery clarity', () => {
  it('names the homepage control separately from the visible tagline', () => {
    const header = read('src/components/Header.tsx');
    expect(header).toContain('aria-label="Living With Arthritis homepage"');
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
