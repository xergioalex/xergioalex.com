import { getCollection } from 'astro:content';

import {
  getPostSlug,
  getSeriesTimelineIndex,
  isPostVisibleInProduction,
} from './blog';
import { getTranslations } from './translations';

const SITE_ORIGIN = 'https://xergioalex.com';

export interface LlmsPost {
  title: string;
  slug: string;
  description: string;
  pubDate: Date;
}

export interface LlmsSeries {
  slug: string;
  title: string;
  description: string;
  chapters: Pick<LlmsPost, 'title' | 'slug' | 'description'>[];
}

function countChapters(count: number): string {
  return `${count} ${count === 1 ? 'chapter' : 'chapters'}`;
}

/** One line per series, for `llms.txt`. */
export function formatSeriesList(series: LlmsSeries[]): string {
  return series
    .map(
      ({ slug, title, description, chapters }) =>
        `- [${title}](${SITE_ORIGIN}/blog/series/${slug}/): ${description} (${countChapters(chapters.length)})`
    )
    .join('\n');
}

/** Every series with its chapters, for `llms-full.txt`. */
export function formatSeriesDetails(series: LlmsSeries[]): string {
  return series
    .map(({ slug, title, description, chapters }) =>
      [
        `#### ${title} (${countChapters(chapters.length)})`,
        `${description} ${SITE_ORIGIN}/blog/series/${slug}/`,
        '',
        ...chapters.map(
          (chapter, index) =>
            `${index + 1}. [${chapter.title}](${SITE_ORIGIN}/blog/${chapter.slug}/): ${chapter.description}`
        ),
      ].join('\n')
    )
    .join('\n\n');
}

/** Every published post, newest first, for `llms-full.txt`. */
export function formatPostList(posts: LlmsPost[]): string {
  return [...posts]
    .sort((a, b) => b.pubDate.valueOf() - a.pubDate.valueOf())
    .map(
      ({ title, slug, description, pubDate }) =>
        `- [${title}](${SITE_ORIGIN}/blog/${slug}/) (${pubDate.toISOString().slice(0, 10)}): ${description}`
    )
    .join('\n');
}

/** Replace the `{{series}}`-style markers; an unknown marker is an error. */
export function fillTemplate(
  template: string,
  values: Record<string, string>
): string {
  return template.replace(/\{\{([a-z-]+)\}\}/g, (_marker, key: string) => {
    if (!(key in values)) throw new Error(`Unknown llms marker: ${key}`);
    return values[key];
  });
}

/**
 * Render an llms file. The prose lives in `src/content-templates/`; the lists
 * of series and posts come from the content collections, so scheduled posts
 * show up on the day they publish and drafts never do.
 */
export async function renderLlmsFile(template: string): Promise<string> {
  const t = getTranslations('en');
  const allSeries = await getCollection('series');
  const series = (
    await Promise.all(
      [...allSeries]
        .sort((a, b) => a.data.order - b.data.order)
        .map(async ({ id, data }) => ({
          slug: id,
          title: t.seriesNames[id] || data.title,
          description: t.seriesDescriptions[id] || data.description || '',
          chapters: await getSeriesTimelineIndex(id, 'en'),
        }))
    )
  ).filter(({ chapters }) => chapters.length > 0);

  const posts = (await getCollection('blog'))
    .filter(
      (post) => post.id.startsWith('en/') && isPostVisibleInProduction(post)
    )
    .map((post) => ({ ...post.data, slug: getPostSlug(post.id) }));

  return fillTemplate(template, {
    'series-list': formatSeriesList(series),
    'series-details': formatSeriesDetails(series),
    'post-list': formatPostList(posts),
  });
}
