import { describe, expect, it } from 'vitest';

import {
  getMarkdownTwinPath,
  normalizeMarkdownLinks,
  withTrailingSlash,
} from '@/lib/urls';

describe('withTrailingSlash', () => {
  it.each([
    ['/about', '/about/'],
    ['/es', '/es/'],
    ['/', '/'],
    ['/about/', '/about/'],
    ['/dailybot#timeline', '/dailybot/#timeline'],
    ['/contact?topic=x&y=/z', '/contact/?topic=x&y=/z'],
    ['https://xergioalex.com/cv', 'https://xergioalex.com/cv/'],
  ])('%s → %s', (href, expected) => {
    expect(withTrailingSlash(href)).toBe(expected);
  });

  it.each([
    '#section',
    'about',
    '/rss.xml',
    '/blog/post.md',
    '/api/v1/posts',
    '/mcp',
    '/.well-known/api-catalog',
    '//cdn.example.com/x',
    'https://example.com/about',
    'https://xergioalex.com',
    'mailto:a@b.co',
  ])('leaves %s unchanged', (href) => {
    expect(withTrailingSlash(href)).toBe(href);
  });
});

describe('normalizeMarkdownLinks', () => {
  it('fixes links in prose and keeps code as written', () => {
    const source = [
      'See [cv](/cv) and `[x](/cv)`.',
      '```md',
      '[cv](/cv)',
      '```',
      '![pic](/images/a.webp) [blog](/blog/a#b)',
    ].join('\n');

    expect(normalizeMarkdownLinks(source)).toBe(
      [
        'See [cv](/cv/) and `[x](/cv)`.',
        '```md',
        '[cv](/cv)',
        '```',
        '![pic](/images/a.webp) [blog](/blog/a/#b)',
      ].join('\n')
    );
  });
});

describe('getMarkdownTwinPath', () => {
  it.each([
    ['/', '/index.md'],
    ['/es/', '/es/index.md'],
    ['/about/', '/about.md'],
    ['/blog/', '/blog/index.md'],
    ['/es/blog/series/', '/es/blog/series/index.md'],
    ['/blog/series/trading-journey/', '/blog/series/trading-journey.md'],
    ['/es/slides/deck', '/es/slides/deck.md'],
  ])('%s → %s', (path, expected) => {
    expect(getMarkdownTwinPath(path)).toBe(expected);
  });

  it.each(['/404', '/internal/seo/', '/blog/tag/ai/', '/es/blog/page/2/'])(
    'has no twin for %s',
    (path) => {
      expect(getMarkdownTwinPath(path)).toBeNull();
    }
  );
});
