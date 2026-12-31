import { describe, expect, it } from 'vitest';

import {
  buildBreadcrumbSchema,
  buildCollectionPageSchema,
  SCHEMA_IDS,
  serializeJsonLd,
} from '@/lib/structured-data';

describe('structured data builders', () => {
  it('numbers breadcrumbs and makes their URLs absolute', () => {
    const schema = buildBreadcrumbSchema([
      { name: 'Inicio', path: '/es/' },
      { name: 'Blog', path: '/es/blog/' },
    ]);
    expect(schema.itemListElement).toEqual([
      {
        '@type': 'ListItem',
        position: 1,
        name: 'Inicio',
        item: 'https://xergioalex.com/es/',
      },
      {
        '@type': 'ListItem',
        position: 2,
        name: 'Blog',
        item: 'https://xergioalex.com/es/blog/',
      },
    ]);
  });

  it('ties collection pages to the site entity', () => {
    const schema = buildCollectionPageSchema({
      name: 'Blog',
      description: 'd',
      lang: 'en',
      path: '/blog/',
    });
    expect(schema.url).toBe('https://xergioalex.com/blog/');
    expect(schema.isPartOf).toEqual({ '@id': SCHEMA_IDS.website });
  });
});

describe('serializeJsonLd', () => {
  it('cannot be closed early by content and still parses', () => {
    const data = { headline: 'A </script><b> title' };
    const json = serializeJsonLd(data);
    expect(json).not.toContain('<');
    expect(JSON.parse(json)).toEqual(data);
  });
});
