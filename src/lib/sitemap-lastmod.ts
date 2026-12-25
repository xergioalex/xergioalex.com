/**
 * Real `lastmod` dates for the sitemap.
 *
 * `astro.config.mjs` runs before content collections exist, so the dates come
 * straight from the frontmatter of the Markdown files. A page whose date is
 * unknown gets no `lastmod`: search engines ignore the field on sites where it
 * is always "now", so no date is better than the build date.
 */
import { readdirSync, readFileSync } from 'node:fs';
import { join } from 'node:path';

import { SITE_TIMEZONE } from './constances';

interface DatedEntry {
  lang: string;
  slug: string;
  modified: Date;
  tags: string[];
  series?: string;
}

/** Date of a static page, taken from its Markdown twin. */
interface PageDate {
  lang: string;
  slug: string;
  modified: Date;
}

/** Static pages that show a timeline of the posts carrying a tag. */
const TIMELINE_PAGES: Record<string, string> = {
  dailybot: 'dailybot',
  entrepreneur: 'entrepreneur',
  portfolio: 'portfolio',
  talks: 'tech-talks',
  trading: 'trading',
};

function readField(frontmatter: string, key: string): string | undefined {
  const value = frontmatter
    .match(new RegExp(`^${key}:[ \\t]*(.+)$`, 'm'))?.[1]
    .trim();
  return value?.replace(/^(["'])(.*)\1$/, '$2');
}

function readTags(frontmatter: string): string[] {
  const inline = frontmatter.match(/^tags:\s*\[([\s\S]*?)\]/m)?.[1];
  const block = frontmatter.match(/^tags:[ \t]*\n((?:[ \t]*-.*\n?)+)/m)?.[1];
  return (inline?.split(',') ?? block?.split('\n') ?? [])
    .map((tag) => tag.replace(/^\s*-/, '').replace(/["'\s]/g, ''))
    .filter(Boolean);
}

/**
 * Parse one content file. Returns `null` for drafts and for content scheduled
 * after `today` (YYYY-MM-DD), which must not influence any date.
 */
export function parseDatedEntry(
  lang: string,
  filename: string,
  source: string,
  today: string
): DatedEntry | null {
  const frontmatter = source.match(/^---\r?\n([\s\S]*?)\r?\n---/)?.[1];
  if (!frontmatter) return null;

  const published = new Date(readField(frontmatter, 'pubDate') ?? '');
  if (Number.isNaN(published.valueOf())) return null;
  if (published.toISOString().slice(0, 10) > today) return null;
  if (readField(frontmatter, 'draft') === 'true') return null;

  const updated = new Date(readField(frontmatter, 'updatedDate') ?? '');
  return {
    lang,
    slug: filename.replace(/\.mdx?$/, '').replace(/^\d{4}-\d{2}-\d{2}_/, ''),
    modified: Number.isNaN(updated.valueOf()) ? published : updated,
    tags: readTags(frontmatter),
    series: readField(frontmatter, 'series'),
  };
}

function readCollection(contentDir: string, name: string): DatedEntry[] {
  const today = new Date().toLocaleDateString('en-CA', {
    timeZone: SITE_TIMEZONE,
  });
  return ['en', 'es'].flatMap((lang) => {
    const dir = join(contentDir, name, lang);
    // Not recursive on purpose: `_demo/` posts are never published.
    return readdirSync(dir)
      .filter((file) => /^[^_].*\.mdx?$/.test(file))
      .map((file) =>
        parseDatedEntry(
          lang,
          file,
          readFileSync(join(dir, file), 'utf8'),
          today
        )
      )
      .filter((entry): entry is DatedEntry => entry !== null);
  });
}

/** Map every datable pathname to the date its content last changed. */
export function buildLastmodMap(
  posts: DatedEntry[],
  decks: DatedEntry[],
  pages: PageDate[] = []
): Map<string, Date> {
  const dates = new Map<string, Date>();
  const touch = (path: string, date: Date): void => {
    const current = dates.get(path);
    if (!current || date > current) dates.set(path, date);
  };

  for (const post of posts) {
    const prefix = post.lang === 'en' ? '' : `/${post.lang}`;
    touch(`${prefix}/blog/${post.slug}/`, post.modified);
    // Listings change when one of their posts does.
    touch(`${prefix}/`, post.modified);
    touch(`${prefix}/blog/`, post.modified);
    for (const tag of post.tags) {
      touch(`${prefix}/blog/tag/${tag}/`, post.modified);
      const page = TIMELINE_PAGES[tag];
      if (page) touch(`${prefix}/${page}/`, post.modified);
    }
    if (post.series) {
      touch(`${prefix}/blog/series/`, post.modified);
      touch(`${prefix}/blog/series/${post.series}/`, post.modified);
    }
  }
  for (const deck of decks) {
    const prefix = deck.lang === 'en' ? '' : `/${deck.lang}`;
    touch(`${prefix}/slides/${deck.slug}/`, deck.modified);
    touch(`${prefix}/slides/`, deck.modified);
  }
  for (const page of pages) {
    const prefix = page.lang === 'en' ? '' : `/${page.lang}`;
    const path = page.slug === 'index' ? '/' : `/${page.slug}/`;
    touch(`${prefix}${path}`, page.modified);
  }
  return dates;
}

/** `lastUpdated` of the page twins, which must change with the page. */
function readPageDates(contentDir: string): PageDate[] {
  return ['en', 'es'].flatMap((lang) => {
    const dir = join(contentDir, 'pages', lang);
    return readdirSync(dir)
      .filter((file) => file.endsWith('.md'))
      .map((file) => {
        const source = readFileSync(join(dir, file), 'utf8');
        return {
          lang,
          slug: file.replace(/\.md$/, ''),
          modified: new Date(readField(source, 'lastUpdated') ?? ''),
        };
      })
      .filter((page) => !Number.isNaN(page.modified.valueOf()));
  });
}

/** Read the content folders and return the pathname → date lookup. */
export function readLastmodMap(contentDir: string): Map<string, Date> {
  return buildLastmodMap(
    readCollection(contentDir, 'blog'),
    readCollection(contentDir, 'slides'),
    readPageDates(contentDir)
  );
}

/** Lookup key of a paginated listing: page N changes with its listing. */
export function getLastmodKey(pathname: string): string {
  return pathname.replace(/page\/\d+\/$/, '');
}
