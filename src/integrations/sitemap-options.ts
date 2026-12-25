import { join } from 'node:path';

import type { SitemapItem, SitemapOptions } from '@astrojs/sitemap';

import { getLastmodKey, readLastmodMap } from '../lib/sitemap-lastmod';

/**
 * Pages that are built but must not be listed: the internal hub, and page 1 of
 * the blog pagination, whose canonical is the blog home.
 */
const EXCLUDED_PAGES = /\/internal(\/|$)|\/blog\/page\/1\/$/;

/** Options for `@astrojs/sitemap`: indexable pages only, with real dates. */
export function createSitemapOptions(): SitemapOptions {
  const dates = readLastmodMap(join(process.cwd(), 'src/content'));
  return {
    filter: (page: string) => !EXCLUDED_PAGES.test(page),
    serialize: (item: SitemapItem) => {
      const date = dates.get(getLastmodKey(new URL(item.url).pathname));
      return date ? { ...item, lastmod: date.toISOString() } : item;
    },
  };
}
