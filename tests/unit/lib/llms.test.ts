import { describe, expect, it } from 'vitest';

import {
  fillTemplate,
  formatPostList,
  formatSeriesDetails,
  formatSeriesList,
} from '@/lib/llms';

const series = [
  {
    slug: 's',
    title: 'Series',
    description: 'About it.',
    chapters: [{ title: 'One', slug: 'one', description: 'First.' }],
  },
];

describe('llms files', () => {
  it('counts the published chapters of a series', () => {
    expect(formatSeriesList(series)).toBe(
      '- [Series](https://xergioalex.com/blog/series/s/): About it. (1 chapter)'
    );
    expect(formatSeriesDetails(series)).toContain(
      '1. [One](https://xergioalex.com/blog/one/): First.'
    );
  });

  it('lists posts newest first with absolute links', () => {
    const post = (slug: string, day: string) => ({
      title: slug,
      slug,
      description: 'd',
      pubDate: new Date(day),
    });
    expect(
      formatPostList([post('a', '2026-01-01'), post('b', '2026-02-01')])
    ).toBe(
      '- [b](https://xergioalex.com/blog/b/) (2026-02-01): d\n- [a](https://xergioalex.com/blog/a/) (2026-01-01): d'
    );
  });

  it('fills markers and rejects unknown ones', () => {
    expect(fillTemplate('x {{post-list}}', { 'post-list': 'y' })).toBe('x y');
    expect(() => fillTemplate('{{nope}}', {})).toThrow('nope');
  });
});
