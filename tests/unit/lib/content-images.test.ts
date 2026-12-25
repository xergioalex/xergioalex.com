import { describe, expect, it, vi } from 'vitest';

import { getPublicImageSize } from '@/lib/public-image';
import {
  addImageDimensions,
  type HastElement,
  type HastVisitorContext,
  satteriImageDimensions,
  satteriInternalLinks,
} from '@/lib/satteri-plugins';

const OG_IMAGE = '/images/og-default.png';

function context(): HastVisitorContext {
  return { setProperty: vi.fn(), wrapNode: vi.fn(), parent: vi.fn() };
}

function element(
  tagName: string,
  properties: Record<string, unknown>
): HastElement {
  return { type: 'element', tagName, properties, children: [] };
}

describe('getPublicImageSize', () => {
  it('reads the real size of a public image', async () => {
    expect(await getPublicImageSize(OG_IMAGE)).toEqual({
      width: 1024,
      height: 584,
    });
  });

  it('returns null for missing and external images', async () => {
    expect(await getPublicImageSize('/images/nope.png')).toBeNull();
    expect(await getPublicImageSize('https://example.com/a.png')).toBeNull();
  });
});

describe('content image dimensions', () => {
  it('completes raw <img> tags and leaves the rest of the HTML alone', async () => {
    expect(
      await addImageDimensions(
        `<figure><img src="${OG_IMAGE}" alt="x" /><figcaption>c</figcaption></figure>`
      )
    ).toBe(
      `<figure><img width="1024" height="584" src="${OG_IMAGE}" alt="x" /><figcaption>c</figcaption></figure>`
    );
  });

  it.each([
    `<img src="${OG_IMAGE}" width="10" height="5">`,
    `<img src="${OG_IMAGE}" style="max-height:160px">`,
    '<img src="/images/nope.png">',
  ])('does not touch %s', async (html) => {
    expect(await addImageDimensions(html)).toBe(html);
  });

  it('sets the properties of Markdown images', async () => {
    const ctx = context();
    const node = element('img', { src: OG_IMAGE });
    await satteriImageDimensions().element.visit(node, ctx);
    expect(ctx.setProperty).toHaveBeenCalledWith(node, 'width', 1024);
    expect(ctx.setProperty).toHaveBeenCalledWith(node, 'height', 584);
  });

  it('sets the attributes of JSX images in MDX', async () => {
    const setAttribute = vi.fn();
    const node = {
      attributes: [{ type: 'mdxJsxAttribute', name: 'src', value: OG_IMAGE }],
    };
    await satteriImageDimensions().mdxJsxFlowElement.visit(node, {
      setAttribute,
    });
    expect(setAttribute).toHaveBeenCalledWith(node, 'width', '1024');
  });
});

describe('satteriInternalLinks', () => {
  it('adds the trailing slash only where it is missing', () => {
    const ctx = context();
    const link = element('a', { href: '/blog/post#part' });
    satteriInternalLinks().element.visit(link, ctx);
    satteriInternalLinks().element.visit(element('a', { href: '/cv/' }), ctx);
    expect(ctx.setProperty).toHaveBeenCalledTimes(1);
    expect(ctx.setProperty).toHaveBeenCalledWith(
      link,
      'href',
      '/blog/post/#part'
    );
  });
});
