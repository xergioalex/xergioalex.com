/**
 * Sätteri HAST plugins (Astro 7).
 *
 * Sätteri — the Rust-powered Markdown/MDX compiler that became the default and
 * only compiler in Astro 7 — does not run remark/rehype plugins. The first two
 * plugins replace the former `rehype-external-links` dependency and the in-repo
 * `rehypeTableResponsive` transform, ported to Sätteri's HAST plugin API
 * (registered via `markdown.processor: satteri({ hastPlugins: [...] })`).
 *
 * The node/context shapes below are intentionally hand-rolled — the same
 * approach the rest of this repo takes — so we avoid pulling in `@types/hast`.
 * They mirror Sätteri's public `HastPluginDefinition` / `HastVisitorContext`
 * types closely enough to register and to keep the visitors type-safe.
 */

import { getPublicImageSize } from './public-image';
import { withTrailingSlash } from './urls';

/** Minimal HAST element shape — enough for these transforms. */
export interface HastElement {
  type: 'element';
  tagName: string;
  properties?: Record<string, unknown>;
  children: unknown[];
}

/**
 * Subset of Sätteri's `HastVisitorContext` used by the plugins below. Mutations
 * are applied through the context (not by reaching into the tree directly) so
 * the Rust side can mirror them back into the arena.
 */
export interface HastVisitorContext {
  setProperty(node: HastElement, key: string, value: unknown): void;
  wrapNode(node: HastElement, parentNode: HastElement): void;
  parent(node: HastElement): HastElement | undefined;
}

/** Shape accepted by `satteri({ hastPlugins })`. */
export interface SatteriHastPlugin {
  name: string;
  element: {
    filter: string[];
    visit(node: HastElement, ctx: HastVisitorContext): void;
  };
}

function hasClass(node: HastElement, className: string): boolean {
  const classNames = node.properties?.className;
  if (!classNames) return false;
  return Array.isArray(classNames)
    ? classNames.includes(className)
    : className === classNames;
}

/**
 * Opens external (http/https) links in a new tab with safe `rel` attributes.
 * Sätteri replacement for `rehype-external-links`.
 */
export function satteriExternalLinks(): SatteriHastPlugin {
  return {
    name: 'external-links',
    element: {
      filter: ['a'],
      visit(node, ctx) {
        const href = node.properties?.href;
        if (typeof href === 'string' && /^https?:\/\//i.test(href)) {
          ctx.setProperty(node, 'target', '_blank');
          ctx.setProperty(node, 'rel', ['noopener', 'noreferrer']);
        }
      },
    },
  };
}

/**
 * Wraps markdown tables in `.table-responsive` so wide tables scroll inside the
 * prose column instead of causing page-level horizontal overflow. Sätteri port
 * of the former in-repo `rehypeTableResponsive` transform.
 */
export function satteriTableResponsive(): SatteriHastPlugin {
  return {
    name: 'table-responsive',
    element: {
      filter: ['table'],
      visit(node, ctx) {
        const parent = ctx.parent(node);
        if (
          parent &&
          parent.type === 'element' &&
          parent.tagName === 'div' &&
          hasClass(parent, 'table-responsive')
        ) {
          return;
        }

        ctx.wrapNode(node, {
          type: 'element',
          tagName: 'div',
          properties: { className: ['table-responsive'] },
          children: [],
        });
      },
    },
  };
}

/**
 * Gives internal page links the trailing slash the site serves, so a link in a
 * post does not cost readers and crawlers a 308 hop.
 */
export function satteriInternalLinks(): SatteriHastPlugin {
  return {
    name: 'internal-links',
    element: {
      filter: ['a'],
      visit(node, ctx) {
        const href = node.properties?.href;
        if (typeof href !== 'string') return;
        const normalized = withTrailingSlash(href);
        if (normalized !== href) ctx.setProperty(node, 'href', normalized);
      },
    },
  };
}

/** Raw HTML node, as Sätteri hands over `<figure>`/`<img>` blocks in Markdown. */
export interface HastRaw {
  type: 'raw';
  value: string;
}

/** Shape of the image plugin: it visits both elements and raw HTML. */
export interface SatteriImagePlugin {
  name: string;
  element: {
    filter: string[];
    visit(node: HastElement, ctx: HastVisitorContext): Promise<void>;
  };
  raw(node: HastRaw): Promise<HastRaw | undefined>;
  mdxJsxFlowElement: MdxImageVisitor;
  mdxJsxTextElement: MdxImageVisitor;
}

/** `<img>` written as JSX in an `.mdx` file. */
export interface MdxJsxElement {
  attributes: { type: string; name?: string; value?: unknown }[];
}

interface MdxImageVisitor {
  filter: string[];
  visit(
    node: MdxJsxElement,
    ctx: {
      setAttribute(node: MdxJsxElement, name: string, value: string): void;
    }
  ): Promise<void>;
}

const mdxImageVisitor: MdxImageVisitor = {
  filter: ['img'],
  async visit(node, ctx) {
    const attributes = new Map(
      node.attributes.map(({ name, value }) => [name, value])
    );
    const src = attributes.get('src');
    if (typeof src !== 'string') return;
    if (['width', 'height', 'style'].some((name) => attributes.has(name))) {
      return;
    }
    const size = await getPublicImageSize(src);
    if (!size) return;
    ctx.setAttribute(node, 'width', String(size.width));
    ctx.setAttribute(node, 'height', String(size.height));
  },
};

/** Add the missing `width`/`height` to the `<img>` tags of an HTML string. */
export async function addImageDimensions(html: string): Promise<string> {
  let result = '';
  let last = 0;
  for (const match of html.matchAll(/<img\b[^>]*>/gi)) {
    const [tag] = match;
    result += html.slice(last, match.index);
    last = match.index + tag.length;

    const src = tag.match(/\ssrc=["']([^"']+)["']/i)?.[1];
    // An inline height limit relies on `width: auto`; a width attribute would
    // distort the image, so those tags are left alone.
    const skip =
      /\s(width|height)=/i.test(tag) ||
      /style=["'][^"']*height:\s*\d/i.test(tag);
    const size = src && !skip ? await getPublicImageSize(src) : null;
    result += size
      ? tag.replace(
          /^<img\b/i,
          `<img width="${size.width}" height="${size.height}"`
        )
      : tag;
  }
  return result + html.slice(last);
}

/**
 * Declares the real width and height of content images that lack them, so the
 * browser reserves the space before they load.
 */
export function satteriImageDimensions(): SatteriImagePlugin {
  return {
    name: 'image-dimensions',
    element: {
      filter: ['img'],
      async visit(node, ctx) {
        const { src, width, height } = node.properties ?? {};
        if (typeof src !== 'string' || width || height) return;
        const size = await getPublicImageSize(src);
        if (!size) return;
        ctx.setProperty(node, 'width', size.width);
        ctx.setProperty(node, 'height', size.height);
      },
    },
    async raw(node) {
      if (!/<img\b/i.test(node.value)) return undefined;
      const value = await addImageDimensions(node.value);
      return value === node.value ? undefined : { type: 'raw', value };
    },
    mdxJsxFlowElement: mdxImageVisitor,
    mdxJsxTextElement: mdxImageVisitor,
  };
}
