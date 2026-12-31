import { describe, expect, it } from 'vitest';

import {
  buildLastmodMap,
  getLastmodKey,
  parseDatedEntry,
} from '@/lib/sitemap-lastmod';

const TODAY = '2026-06-01';
const file = (fields: string) => `---\ntitle: "T"\n${fields}\n---\nBody`;

describe('parseDatedEntry', () => {
  it('prefers updatedDate and reads tags and series', () => {
    const entry = parseDatedEntry(
      'en',
      '2026-01-02_my-post.mdx',
      file(
        'pubDate: "2026-01-02"\nupdatedDate: 2026-03-04\ntags: ["tech", "ai"]\nseries: "s"'
      ),
      TODAY
    );
    expect(entry).toEqual({
      lang: 'en',
      slug: 'my-post',
      modified: new Date('2026-03-04'),
      tags: ['tech', 'ai'],
      series: 's',
    });
  });

  it('reads block-style tags', () => {
    const entry = parseDatedEntry(
      'en',
      '2026-01-02_p.md',
      file('pubDate: 2026-01-02\ntags:\n  - tech\n  - "ai"\nauthor: x'),
      TODAY
    );
    expect(entry?.tags).toEqual(['tech', 'ai']);
  });

  it.each([
    ['a draft', 'pubDate: 2026-01-02\ndraft: true'],
    ['a scheduled post', 'pubDate: 2026-06-02'],
    ['a post without a date', 'author: x'],
  ])('ignores %s', (_name, fields) => {
    expect(parseDatedEntry('en', 'p.md', file(fields), TODAY)).toBeNull();
  });
});

describe('buildLastmodMap', () => {
  const post = (
    slug: string,
    day: string,
    tags: string[],
    series?: string
  ) => ({
    lang: 'es',
    slug,
    modified: new Date(day),
    tags,
    series,
  });
  const dates = buildLastmodMap(
    [
      post('old', '2026-01-01', ['talks'], 's'),
      post('new', '2026-02-01', ['tech']),
    ],
    [{ ...post('deck', '2026-03-01', []) }],
    [{ lang: 'es', slug: 'cv', modified: new Date('2025-12-01') }]
  );

  it('dates posts by themselves and listings by their newest post', () => {
    expect(dates.get('/es/blog/old/')).toEqual(new Date('2026-01-01'));
    expect(dates.get('/es/blog/')).toEqual(new Date('2026-02-01'));
    expect(dates.get('/es/')).toEqual(new Date('2026-02-01'));
    expect(dates.get('/es/blog/series/s/')).toEqual(new Date('2026-01-01'));
    expect(dates.get('/es/tech-talks/')).toEqual(new Date('2026-01-01'));
    expect(dates.get('/es/slides/')).toEqual(new Date('2026-03-01'));
    expect(dates.get('/es/cv/')).toEqual(new Date('2025-12-01'));
    expect(dates.get('/blog/')).toBeUndefined();
  });

  it('maps a paginated listing to the listing itself', () => {
    expect(getLastmodKey('/blog/tag/tech/page/2/')).toBe('/blog/tag/tech/');
    expect(getLastmodKey('/es/blog/')).toBe('/es/blog/');
  });
});
