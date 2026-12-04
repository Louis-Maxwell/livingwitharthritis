import { describe, expect, it } from 'vitest';
import { readFileSync } from 'node:fs';
const source = (name: string) => readFileSync(`src/pages/${name}.tsx`, 'utf8');
describe('non-clinical transparency claims', () => {
  it('does not describe the charity as small', () => {
    expect(source('AboutUs')).not.toMatch(/small.{0,18}charity/i);
    expect(readFileSync('src/lib/chatbot/knowledgeBase.ts', 'utf8')).not.toMatch(/small independent UK charity/i);
  });
  it('links to the official record instead of generating a constitution', () => {
    const s = source('Governance');
    expect(s).not.toContain('handleDownloadConstitution');
    expect(s).not.toContain('new Blob');
    expect(s).not.toContain('Amended on 1 January 2024');
    expect(s).toContain('View official register');
    expect(s).not.toContain('Data Protection Officer appointed');
    expect(s).not.toContain('meet four times a year');
  });
  it('separates free guides from paid shop products', () => {
    const s = source('AboutUs');
    expect(s).toContain('Products linked from our');
    expect(s).toContain('https://shop.brandangels.co.uk/living-with-arthritis');
    expect(s).not.toContain('Everything on this website is free');
  });
  it('does not label illustrative situations as patient stories', () => {
    expect(source('ImpactStories')).not.toContain('Patient Stories');
    expect(source('ImpactStories')).toContain('Website visits are not the same as people helped');
  });
});
