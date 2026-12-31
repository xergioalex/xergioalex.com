import { type CollectionEntry, getCollection } from 'astro:content';
import type { RSSOptions } from '@astrojs/rss';

import { getPostSlug, isPostVisibleInProduction } from './blog';
import { SITE_DESCRIPTION, SITE_TITLE } from './constances';
import { getUrlPrefix, type Language } from './i18n';
import { getTranslations } from './translations';

/** Newest first; same-day posts keep a stable order by slug. */
export function sortForFeed(
  posts: CollectionEntry<'blog'>[]
): CollectionEntry<'blog'>[] {
  return [...posts].sort(
    (a, b) =>
      b.data.pubDate.valueOf() - a.data.pubDate.valueOf() ||
      a.id.localeCompare(b.id)
  );
}

/** Options for the RSS feed of one language. */
export async function buildFeedOptions(
  lang: Language,
  site: URL
): Promise<RSSOptions> {
  const prefix = getUrlPrefix(lang);
  const allPosts = await getCollection('blog');
  const posts = sortForFeed(
    allPosts.filter(
      (post) =>
        post.id.startsWith(`${lang}/`) && isPostVisibleInProduction(post)
    )
  );
  const selfUrl = new URL(`${prefix}/rss.xml`, site).href;

  return {
    title: SITE_TITLE,
    description:
      lang === 'en' ? SITE_DESCRIPTION : getTranslations(lang).siteDescription,
    site: new URL(`${prefix}/`, site),
    xmlns: { atom: 'http://www.w3.org/2005/Atom' },
    customData: `<language>${lang}</language><atom:link href="${selfUrl}" rel="self" type="application/rss+xml"/>`,
    items: posts.map((post) => ({
      title: post.data.title,
      pubDate: post.data.pubDate,
      description: post.data.description,
      link: `${prefix}/blog/${getPostSlug(post.id)}/`,
      categories: post.data.tags || [],
    })),
  };
}
