---
title: "Migrating to Astro 7: The Rust Compiler Came for My Markdown"
description: "How I moved this site to Astro 7 and Sätteri, its Rust Markdown processor: the two plugins I had to port, and how I checked that it's really running."
pubDate: "2026-09-07"
heroImage: "/images/blog/posts/migrating-to-astro-7/hero.webp"
heroLayout: "side-by-side"
tags: ["tech", "web-development", "javascript", "astro"]
keywords: ["migrate to Astro 7", "upgrade Astro 6 to 7", "what is Sätteri", "Sätteri Astro Markdown", "rehype plugins in Astro 7", "how to write a Sätteri plugin", "Astro 7 Vite 8 Rolldown", "Astro 7 breaking changes"]
series: "building-xergioalex"
seriesOrder: 10
draft: true
---

On Saturday, June 27, 2026, at 12:06 p.m., I deleted three lines from this site's configuration:

```diff
-  experimental: {
-    rustCompiler: true,
-  },
```

I had added them in March, rather proudly. That flag [turned on an experimental compiler written in Rust](/blog/migrating-to-astro-6/), the program that turns my pages into HTML, and it took my dev server's startup from eleven seconds to under three. It also left hundreds of lines of CSS printed as text on my homepage, for everyone to see. "Experimental" was right there on the label.

In [Astro 7](https://astro.build/blog/astro-7/), released five days earlier, that compiler is the only one there is for `.astro` files. There's nothing left to turn on. And the Astro team had done the same to the next piece in line: Markdown. This blog is, basically, a pile of Markdown.

On this site, going from Astro 6 to Astro 7 meant bumping versions and porting two Markdown plugins. If you have no remark or rehype plugins, you get to skip the second half.

## What changed in package.json

I followed last time's recipe: minor versions and patches first, the big jump after, so I'd know who to blame if something broke. Everything pinned to an exact version. (Everything except `reveal.js`, which kept its `^` until December.)

| Package | Before | After |
|---------|--------|-------|
| astro | 6.3.1 | 7.0.3 |
| @astrojs/mdx | 5.0.4 | 7.0.0 |
| @astrojs/svelte | 8.1.0 | 9.0.0 |
| @astrojs/markdown-satteri | *not there* | 0.3.2 |
| @astrojs/compiler-rs | 0.2.0 | *removed* |
| rehype-external-links | 3.0.0 | *removed* |

`@astrojs/compiler-rs` is the package I had to install by hand in March to use the Rust compiler. It now comes with Astro, as a dependency of its own, so I got to delete it. The other removal, `rehype-external-links`, did cost me some work. Blame Sätteri.

## What Sätteri is

[Sätteri](https://satteri.bruits.org/) is the Markdown and MDX processor that Astro 7 ships by default: it reads `.md` files and turns them into HTML. It's written in Rust and was created by Erika, from the Astro core team. You could already try it from 6.4 on, but I was coming from 6.3.1, so I met it as the default.

Until then, every post went through `unified`, a JavaScript toolchain: one part reads the Markdown and turns it into a tree, another turns that into an HTML tree, and each plugin walks the whole thing looking for what it cares about. With ten files you never notice. With thousands, Astro says, it was often the slowest phase of the build. The announcement talks about [more than a minute less](https://astro.build/blog/astro-7/) on the Astro docs and Cloudflare docs builds from changing just that.

The `.astro` compiler, the one I turned on with such ceremony, accounts for roughly 6% on that same docs build. The big difference comes from the Markdown and from Vite 8, which now bundles code with Rolldown, also in Rust. All added up, the builds Astro measured came out 15–61% faster.

Lovely. The trouble is that Sätteri doesn't run the plugins from that old chain: the remark ones, which work on the Markdown, and the rehype ones, which work on the HTML.

## Porting two rehype plugins to Sätteri

These were mine:

```js
markdown: {
  rehypePlugins: [
    [rehypeExternalLinks, { target: '_blank', rel: ['noopener', 'noreferrer'] }],
    rehypeTableResponsive,
  ],
},
```

The first opens external links in another tab. The second was homemade: it wraps every table in a `div` so that, on a phone, wide tables scroll inside their column instead of pushing the whole page sideways.

Rehype plugins expect a JavaScript tree they can modify directly. Sätteri does the heavy lifting in Rust, hands each plugin a read-only node, and takes the changes through a context object. No adapter joins the two.

Astro does offer a way out: install `@astrojs/markdown-remark`, set its `unified()` as the processor and carry on as before, with the same old JavaScript chain. But the whole point was to be on Sätteri, so I ported them. And when I say "I ported them", the commit tells the full story: Claude signed it too.

This is what the table one looked like:

```js
// Before: walk the whole tree looking for tables
export function rehypeTableResponsive() {
  return (tree) => {
    visitElements(tree, (node, parent, index) => {
      if (node.tagName !== 'table') return;
      // ...build a div and put it in parent.children[index]
    });
  };
}
```

And this is what it became:

```js
// After: a Sätteri plugin on the HTML tree (HAST)
export function satteriTableResponsive() {
  return {
    name: 'table-responsive',
    element: {
      filter: ['table'],
      visit(node, ctx) {
        // ...if it's already inside a .table-responsive, do nothing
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
```

The difference is in `filter`. The old plugin went for a walk through the entire document, asking every node whether it was a table. The new one sits and waits: it declares that it only cares about tables, and Sätteri calls it when one shows up. The plugin is still JavaScript. It just works a lot less.

<figure>
<img src="/images/blog/posts/migrating-to-astro-7/filter.webp" alt="Above the clouds, an orange press processes a long ribbon of handwritten paper. On one side, a tired person lowers a magnifying glass beside the ribbon; on the other, two people wait in chairs and receive only the tiles they asked for." width="1400" height="933" loading="lazy" />
<figcaption>You used to read the whole ribbon. Now they call you when yours comes out.</figcaption>
</figure>

Both ended up in a single file, and the configuration looks like this:

```js
import { satteri } from '@astrojs/markdown-satteri';
import { satteriExternalLinks, satteriTableResponsive } from './src/lib/satteri-plugins';

export default defineConfig({
  markdown: {
    processor: satteri({
      hastPlugins: [satteriExternalLinks(), satteriTableResponsive()],
    }),
  },
});
```

The MDX integration inherits that processor, so declaring it once covers both `.md` and `.mdx`.

<figure>
<img src="/images/blog/posts/migrating-to-astro-7/pipeline-en.webp" alt="Diagram in two rows. Before, Markdown went through remark and rehype in JavaScript and two plugins walked the whole tree. After, Sätteri does the walking in Rust and calls each plugin only with links or tables." width="1600" height="900" loading="lazy" />
<figcaption>My plugins are still JavaScript. Everything around them is what moved to Rust.</figcaption>
</figure>

## What broke and what didn't

There were two scratches. My Vitest config passed `hot: false` to the Svelte plugin, an option that no longer exists, and `astro check` flagged it as an error. Deleted. And Biome's schema pointed to an older version than the one installed. Bumped.

What I expected to hurt didn't. The Svelte islands, the interactive bits of the site, crossed a major version without a single edit. The content collections had been using `glob()` since the Astro 6 migration. And changing bundlers, which sounds like a lost weekend, didn't make me touch the chunk splitting or the warning filter I'd written for the previous one.

By 12:31 the [pull request](https://github.com/xergioalex/xergioalex.com/pull/162) was in `main`: twenty-five minutes after the commit.

## How do I know Sätteri is running?

All 220 tests passed and the build produced 416 pages. That only shows that nothing blew up. The plugin tests use a fake context, so they don't prove that Sätteri calls them either.

So we went looking for fingerprints in the generated HTML. There were **3,150 external links** carrying their `target="_blank"`, and the tables in **21 posts** came wrapped in their `div`. Some of those links come from templates that already had the attribute written by hand, but the ones born in Markdown only get it from the new plugin, and only Sätteri calls the new plugin. That was enough.

What I didn't do this time was measure. In the Astro 6 post I compared both compilers with three runs of each; here I have no before and after for my own site, and the percentages above are Astro's. Since [version 7.4](https://github.com/withastro/astro/releases/tag/astro%407.4.0), from October, it would be easier: `astro build --timings` tells you where the time goes, Markdown and syntax highlighting included.

## Six months later

7.0 wasn't the last round. In September, [7.3.3](https://github.com/withastro/astro/releases/tag/astro%407.3.3) cut `astro dev` startup by roughly a third on projects with content collections. In October, [7.3.8](https://github.com/withastro/astro/releases/tag/astro%407.3.8) stopped depending on esbuild directly and switched to Oxc and Rolldown. And MDX 8 [handed its files over](https://github.com/withastro/astro/releases/tag/%40astrojs%2Fmdx%408.0.0) to the Markdown processor.

In late December 2026, this site runs Astro 7.5.2 in production. The plugin file is still the one from that Saturday.

## If you're still on Astro 6

Search your config for `remarkPlugins` and `rehypePlugins`. If they aren't there, the [official guide](https://docs.astro.build/en/guides/upgrade-to/v7/) says you have nothing to do on the Markdown side. If they are, count them and decide whether to port them or stay with `unified()` a while longer. The one thing I'd check slowly is your templates: the new compiler no longer fixes badly closed HTML, and I learned how strict it is in March, in production.

Let's keep building.

---

## Resources

- [Astro 7.0](https://astro.build/blog/astro-7/): the announcement, with the benchmark table
- [Upgrade guide to Astro 7](https://docs.astro.build/en/guides/upgrade-to/v7/)
- [Sätteri plugins](https://satteri.bruits.org/docs/plugins/): how to write your own
- [The pull request for this migration](https://github.com/xergioalex/xergioalex.com/pull/162) and the [site's code](https://github.com/xergioalex/xergioalex.com)
