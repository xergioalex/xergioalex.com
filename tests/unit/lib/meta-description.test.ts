import { describe, expect, it } from 'vitest';

import {
  fitMetaDescription,
  META_DESCRIPTION_MAX,
  META_DESCRIPTION_MIN,
} from '@/lib/meta-description';
import { en } from '@/lib/translations/en';
import { es } from '@/lib/translations/es';

const inWindow = (text: string) =>
  text.length >= META_DESCRIPTION_MIN && text.length <= META_DESCRIPTION_MAX;

describe('fitMetaDescription', () => {
  it('keeps a text that already fits', () => {
    const text = 'a'.repeat(140);
    expect(fitMetaDescription(text, ['tail'])).toBe(text);
  });

  it('cuts a long text at a sentence end inside the window', () => {
    const text = `${'a'.repeat(139)}. ${'b'.repeat(80)}`;
    expect(fitMetaDescription(text, [])).toBe(`${'a'.repeat(139)}.`);
  });

  it('cuts a long text at a word when no sentence ends in the window', () => {
    const result = fitMetaDescription('word '.repeat(60), []);
    expect(result).toMatch(/word…$/);
    expect(result.length).toBeLessThanOrEqual(META_DESCRIPTION_MAX);
  });

  it('returns the text when no tail lands in the window', () => {
    expect(fitMetaDescription('Short', ['tail'])).toBe('Short');
  });

  it.each([
    ['en', en],
    ['es', es],
  ] as const)('fits every %s tag, series and listing text', (_lang, t) => {
    const texts = [
      ...Object.values(t.tagDescriptions),
      ...Object.values(t.seriesDescriptions),
      t.blogDescription,
      ...Object.values(t.tagDescriptions).map(
        (text) => `${t.pageOf(2, 3)}. ${text}`
      ),
    ];
    const outside = texts
      .map((text) => fitMetaDescription(text, t.metaDescriptionTails))
      .filter((text) => !inWindow(text));
    expect(outside).toEqual([]);
  });
});
