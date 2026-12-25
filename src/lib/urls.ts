/**
 * URL form helpers.
 *
 * Cloudflare Pages serves every page at its trailing-slash URL and answers the
 * slashless form with a 308. Canonicals, the sitemap, structured data and
 * internal links must therefore all use the trailing slash.
 */

const SITE_ORIGIN = 'https://xergioalex.com';

/** Paths served by Cloudflare functions rather than as `dir/index.html`. */
const NON_PAGE_PATHS = /^\/(api|mcp|\.well-known|_astro|images)(\/|$)/;

/**
 * Add the trailing slash to an internal page link, keeping query and hash.
 * External URLs, files, functions and in-page anchors are returned unchanged.
 */
export function withTrailingSlash(href: string): string {
  const origin = href.startsWith(`${SITE_ORIGIN}/`) ? SITE_ORIGIN : '';
  const local = href.slice(origin.length);
  if (!local.startsWith('/') || local.startsWith('//')) return href;

  const [, path, suffix] = local.match(/^([^?#]*)(.*)$/s) ?? [];
  if (!path || path.endsWith('/') || NON_PAGE_PATHS.test(path)) return href;
  if (path.slice(path.lastIndexOf('/')).includes('.')) return href;

  return `${origin}${path}/${suffix}`;
}

/** Apply `withTrailingSlash` to every Markdown link outside code. */
export function normalizeMarkdownLinks(markdown: string): string {
  return markdown
    .split(/(^(?:```|~~~)[\s\S]*?^(?:```|~~~)[^\n]*$|`[^`\n]*`)/m)
    .map((part, index) =>
      index % 2 === 1
        ? part
        : part.replace(
            /(\]\()([^)\s]+)/g,
            (_match, open: string, href: string) =>
              `${open}${withTrailingSlash(href)}`
          )
    )
    .join('');
}

/** Listing routes whose Markdown twin is `index.md` inside the directory. */
const INDEX_TWINS = new Set([
  '/',
  '/es/',
  '/blog/',
  '/es/blog/',
  '/blog/series/',
  '/es/blog/series/',
  '/slides/',
  '/es/slides/',
]);

/**
 * Path of the Markdown twin of a page, or `null` for the pages that have none
 * (tag archives, paginated listings, the 404 page and the internal hub).
 */
export function getMarkdownTwinPath(pathname: string): string | null {
  const path = pathname.endsWith('/') ? pathname : `${pathname}/`;
  if (/^\/(404|internal)\/|\/blog\/(tag|page)\//.test(path)) return null;
  if (INDEX_TWINS.has(path)) return `${path}index.md`;
  return `${path.slice(0, -1)}.md`;
}
