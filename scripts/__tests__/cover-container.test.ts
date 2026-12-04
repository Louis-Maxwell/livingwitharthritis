import { describe, expect, it } from 'vitest';
import { hasWebpContainerHeader } from '../generate-blog-catalog';

describe('published cover container guard', () => {
  it('recognises the RIFF and WEBP container signatures', () => {
    expect(hasWebpContainerHeader(Buffer.from('RIFF1234WEBPVP8 '))).toBe(true);
  });

  it('rejects empty, truncated and mislabeled image data', () => {
    for (const data of ['', 'RIFF', 'RIFF1234WEB', '<svg xmlns=', 'RIFF1234WAVE']) {
      expect(hasWebpContainerHeader(Buffer.from(data))).toBe(false);
    }
  });
});
