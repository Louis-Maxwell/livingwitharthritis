import {describe,it,expect} from 'vitest';
import {render,screen} from '@testing-library/react';
import EmergencyRedirectDialog, {
  detectClientRedFlag,
} from '../EmergencyRedirectDialog';
describe('urgent help contact consistency',()=>{
 it('matches visible urgent and emergency numbers to their dial targets',()=>{
  render(<EmergencyRedirectDialog open category="septic_joint" onClose={()=>{}} />);
  expect(screen.getByRole('link',{name:/NHS 111 Urgent but not life-threatening/i})).toHaveAttribute('href','tel:111');
  expect(screen.getByRole('link',{name:/999 Life-threatening emergency/i})).toHaveAttribute('href','tel:999');
  expect(screen.getByRole('link',{name:/Samaritans 116 123/i})).toHaveAttribute('href','tel:116123');
  expect(screen.getByText(/Ask for an urgent GP appointment or get help from NHS 111 now/)).toBeInTheDocument();
 });
});

describe('bounded-work emergency detection', () => {
  it.each([
    ['I want to die', 'self_harm'],
    ['chest pain', 'cardiac'],
    ['my left arm has pain', 'cardiac'],
    ['my left arm feels numb', 'cardiac'],
    ['slurred speech', 'stroke'],
    ['HOT and swollen knee joint with fever', 'septic_joint'],
    ['red and hot knee joint with a temperature', 'septic_joint'],
    ['hot swollen jointtemperature', 'septic_joint'],
    ['my throat closing', 'anaphylaxis'],
    ['uncontrolled bleeding', 'severe_bleed'],
    ["bleeding that won't stop", 'severe_bleed'],
    ['bleeding that wont stop', 'severe_bleed'],
  ])('preserves the safety category for %s', (text, category) => {
    expect(detectClientRedFlag(text)).toEqual({ matched: true, category });
  });

  it.each([
    'hot swollen joint without any other symptom',
    'fever then hot swollen joint',
    'hot joint swollen fever',
    'shot swollen joint fever',
    'hot swollen joint feverish',
    'hot swollen\njoint fever',
    'red hot joint\rtemperature',
    'left arm\u2028pain',
    "bleeding\u2029won't stop",
    'a routine question about exercise',
  ])('does not introduce a new match for %s', (text) => {
    expect(detectClientRedFlag(text)).toEqual({
      matched: false, category: null,
    });
  });

  it('keeps the existing priority when multiple categories match', () => {
    expect(detectClientRedFlag('chest pain and hot swollen joint fever'))
      .toEqual({ matched: true, category: 'cardiac' });
  });

  it.each(['hot swollen joint ', 'red hot joint ', 'left arm ', 'bleeding '])(
    'handles repeated near-miss input without backtracking: %s',
    (phrase) => {
      const text = phrase.repeat(20_000);
      const start = performance.now();
      expect(detectClientRedFlag(text)).toEqual({
        matched: false, category: null,
      });
      expect(performance.now() - start).toBeLessThan(1_000);
    },
  );

  it('still detects a safety signal at the end of a long message', () => {
    const text = 'hot swollen joint '.repeat(20_000) + 'fever';
    expect(detectClientRedFlag(text)).toEqual({
      matched: true, category: 'septic_joint',
    });
  });
});
