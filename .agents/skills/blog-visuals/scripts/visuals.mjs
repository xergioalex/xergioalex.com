/**
 * Makes the images of a post from one tracked file: worlds/{name}.json
 *
 *   node .agents/skills/blog-visuals/scripts/visuals.mjs make   <name…>  generate what is missing
 *   node .agents/skills/blog-visuals/scripts/visuals.mjs review <name…>  one sheet to look at, full size and small
 *   node .agents/skills/blog-visuals/scripts/visuals.mjs place  <name…>  WebP in its folder, and the figures to paste
 *
 * `--only id,id` works on some images. To repeat one, delete its original in tmp/visuals/{name}/.
 */
import { spawnSync } from 'node:child_process';
import { existsSync, mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { dirname, resolve } from 'node:path';
import sharp from 'sharp';

const root = resolve(import.meta.dirname, '../../../..');
const [command, ...rest] = process.argv.slice(2);
const at = rest.indexOf('--only');
const only = at >= 0 ? rest[at + 1].split(',') : null;
const names = rest.filter((_, k) => at < 0 || (k !== at && k !== at + 1));
/** What `/audit-post` accepts for one image. */
const LIMIT = 250 * 1024;

const worlds = names.map((name) => {
  const world = JSON.parse(readFileSync(resolve(import.meta.dirname, `../worlds/${name}.json`), 'utf8'));
  const drafts = resolve(root, 'tmp/visuals', name);
  mkdirSync(drafts, { recursive: true });
  const images = world.images.filter(({ id }) => !only || only.includes(id));
  return { ...world, name, drafts, images };
});
if (!worlds.length || !['make', 'review', 'place'].includes(command)) {
  console.error('Usage: visuals.mjs make|review|place <world…> [--only id,id]');
  process.exit(2);
}

const original = (world, id) => resolve(world.drafts, `${id}.png`);
/** A reference is another image of the same world, or a file of the repository. */
const reference = (world, ref) =>
  world.images.some(({ id }) => id === ref) || existsSync(original(world, ref))
    ? original(world, ref)
    : resolve(root, ref);

function brief(world, image) {
  const words = image.title
    ? `The artwork contains exactly this text, spelled letter by letter, drawn as part of the picture and large enough to read in a small thumbnail: ${image.title}. No other words, letters or numbers anywhere.`
    : 'No text, no letters, no numbers anywhere.';
  return [
    `Style: ${world.style}`,
    `Scene: ${image.scene}`,
    words,
    image.ref?.length ? (image.keep ?? 'Keep the same world, drawing technique and palette as the reference image.') : '',
    'No logos of real companies or products, no watermark, no signature. No recognizable real person.',
  ]
    .filter(Boolean)
    .join('\n\n');
}

if (command === 'make') {
  let waiting = worlds.flatMap((world) =>
    world.images
      .filter(({ id }) => !existsSync(original(world, id)))
      .map((image) => ({ world, image, refs: (image.ref ?? []).map((ref) => reference(world, ref)) })),
  );
  // An image waits for the images that it copies from.
  while (waiting.length) {
    const now = waiting.filter(({ refs }) => refs.every((ref) => existsSync(ref))).slice(0, 32);
    if (!now.length) throw new Error('Some references do not exist');
    waiting = waiting.filter((job) => !now.includes(job));
    const jobs = now.map(({ world, image, refs }, k) => ({
      id: `image-${k}`,
      media: 'image',
      prompt: brief(world, image),
      out: original(world, image.id),
      aspect: image.aspect ?? '16:9',
      ...(refs.length ? { ref: refs } : {}),
    }));
    const file = resolve(root, `tmp/visuals/batch-${process.pid}.json`);
    writeFileSync(file, JSON.stringify({ jobs }, null, 2));
    console.log(`Making ${jobs.length}: ${now.map(({ world, image }) => `${world.name}/${image.id}`).join(', ')}`);
    const run = spawnSync('ak', ['media', 'batch', file, '--max-parallel', '4', '--skip-existing', '--json'], {
      encoding: 'utf8',
      maxBuffer: 1 << 26,
    });
    const missing = now.filter(({ world, image }) => !existsSync(original(world, image.id)));
    if (missing.length) {
      console.error(`Not made: ${missing.map(({ image }) => image.id).join(', ')}\n${(run.stderr || run.stdout).slice(-1500)}`);
      process.exit(1);
    }
  }
}

if (command === 'review') {
  for (const world of worlds) {
    const [big, small] = [900, 240];
    let y = 0;
    const layers = [];
    for (const { id } of world.images) {
      const file = original(world, id);
      if (!existsSync(file)) continue;
      const large = await sharp(file).resize({ width: big }).jpeg().toBuffer({ resolveWithObject: true });
      const thumb = await sharp(file).resize({ width: small }).jpeg().toBuffer();
      layers.push({ input: large.data, left: 0, top: y }, { input: thumb, left: big + 10, top: y });
      y += large.info.height + 10;
    }
    if (!y) continue;
    const sheet = resolve(root, 'tmp/visuals', `${world.name}.jpg`);
    await sharp({ create: { width: big + small + 10, height: y, channels: 3, background: '#808080' } })
      .composite(layers)
      .jpeg({ quality: 82 })
      .toFile(sheet);
    console.log(sheet);
  }
}

if (command === 'place') {
  for (const world of worlds) {
    for (const image of world.images) {
      const file = original(world, image.id);
      if (!existsSync(file)) continue;
      const target = resolve(root, world.folder, `${image.file ?? image.id}.webp`);
      mkdirSync(dirname(target), { recursive: true });
      const hero = image.id.startsWith('hero');
      const width = image.width ?? (hero ? 1600 : 1400);
      let made;
      for (let quality = 84; ; quality -= 6) {
        made = await sharp(file)
          .resize({ width, withoutEnlargement: true })
          .webp({ quality, effort: 6 })
          .toBuffer({ resolveWithObject: true });
        if (made.data.length < LIMIT || quality < 45) break;
      }
      writeFileSync(target, made.data);
      const { width: w, height: h } = made.info;
      console.log(`\n${target.slice(root.length + 1)}  ${w}x${h}  ${Math.round(made.data.length / 1024)} KB`);
      if (hero || !image.alt || !world.folder.startsWith('public/')) continue;
      for (const lang of ['en', 'es'])
        console.log(
          `[${lang}]\n<figure>\n<img src="/${world.folder.replace('public/', '')}/${image.file ?? image.id}.webp" alt="${image.alt[lang]}" width="${w}" height="${h}" loading="lazy" />\n<figcaption>${image.caption[lang]}</figcaption>\n</figure>`,
        );
    }
  }
}
