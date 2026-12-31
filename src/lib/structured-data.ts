/**
 * Shared JSON-LD building blocks.
 *
 * `BaseHead.astro` defines the site-wide entities (WebSite, Person and the two
 * organizations) once per page under a stable `@id`. Every other schema points
 * at them by `@id`, so consumers resolve one author and one publisher instead
 * of several look-alikes.
 */
const SITE_ORIGIN = 'https://xergioalex.com';

export const SCHEMA_IDS = {
  website: `${SITE_ORIGIN}/#website`,
  person: `${SITE_ORIGIN}/#person`,
  publisher: `${SITE_ORIGIN}/#organization`,
  dailybot: 'https://www.dailybot.com/#organization',
} as const;

/** The site author, with the fields validators require inline. */
export const AUTHOR_REF = {
  '@type': 'Person',
  '@id': SCHEMA_IDS.person,
  name: 'Sergio Alexander Florez Galeano',
  url: `${SITE_ORIGIN}/about/`,
} as const;

/** The site publisher, with the fields validators require inline. */
export const PUBLISHER_REF = {
  '@type': 'Organization',
  '@id': SCHEMA_IDS.publisher,
  name: 'XergioAleX',
  url: `${SITE_ORIGIN}/`,
} as const;

export interface BreadcrumbItem {
  name: string;
  /** Root-relative path with its trailing slash. */
  path: string;
}

export function buildBreadcrumbSchema(
  items: BreadcrumbItem[]
): Record<string, unknown> {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: items.map((item, index) => ({
      '@type': 'ListItem',
      position: index + 1,
      name: item.name,
      item: `${SITE_ORIGIN}${item.path}`,
    })),
  };
}

export interface CollectionPageInput {
  name: string;
  description: string;
  lang: string;
  /** Root-relative path with its trailing slash. */
  path: string;
}

export function buildCollectionPageSchema({
  name,
  description,
  lang,
  path,
}: CollectionPageInput): Record<string, unknown> {
  return {
    '@context': 'https://schema.org',
    '@type': 'CollectionPage',
    name,
    description,
    inLanguage: lang,
    url: `${SITE_ORIGIN}${path}`,
    isPartOf: { '@id': SCHEMA_IDS.website },
  };
}

/**
 * Serialize JSON-LD for a `<script>` element. `<` is escaped so that no title
 * or description can close the script early.
 */
export function serializeJsonLd(data: Record<string, unknown>): string {
  return JSON.stringify(data).replace(/</g, '\\u003c');
}
