import type { CollectionEntry } from 'astro:content';
import { describe, expect, it } from 'vitest';

import { sortForFeed } from '@/lib/rss';

describe('sortForFeed', () => {
  it('puts the newest post first and keeps same-day posts stable', () => {
    const post = (id: string, day: string) =>
      ({ id, data: { pubDate: new Date(day) } }) as CollectionEntry<'blog'>;
    const sorted = sortForFeed([
      post('en/b', '2026-01-01'),
      post('en/c', '2026-02-01'),
      post('en/a', '2026-01-01'),
    ]);
    expect(sorted.map(({ id }) => id)).toEqual(['en/c', 'en/a', 'en/b']);
  });
});
