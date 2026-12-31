/**
 * Real dimensions of images under `public/`, read at build time.
 *
 * Build-only module (uses `node:fs`): import it from `.astro` frontmatter,
 * endpoints, or the Markdown pipeline, never from a Svelte component.
 */
import { readFile } from 'node:fs/promises';
import { join } from 'node:path';

import { imageMetadata } from 'astro/assets/utils';

export interface PublicImageSize {
  width: number;
  height: number;
}

const cache = new Map<string, Promise<PublicImageSize | null>>();

async function readSize(src: string): Promise<PublicImageSize | null> {
  try {
    const path = decodeURIComponent(src.split(/[?#]/)[0]);
    const data = await readFile(join(process.cwd(), 'public', path));
    const { width, height } = await imageMetadata(new Uint8Array(data), src);
    return width > 0 && height > 0
      ? { width: Math.round(width), height: Math.round(height) }
      : null;
  } catch {
    // Missing file or unsupported format: callers simply omit the dimensions.
    return null;
  }
}

/** Size of a root-relative public image, or `null` when it cannot be read. */
export function getPublicImageSize(
  src: string
): Promise<PublicImageSize | null> {
  if (!src.startsWith('/') || src.startsWith('//')) {
    return Promise.resolve(null);
  }
  let size = cache.get(src);
  if (!size) {
    size = readSize(src);
    cache.set(src, size);
  }
  return size;
}
