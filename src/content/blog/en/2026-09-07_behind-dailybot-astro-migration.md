---
title: "Webflow to Astro: the engineering behind dailybot.com"
description: "How we moved dailybot.com from Webflow to Astro in six weeks: schemas, automatic checks, and two hours of training so people who don't code can publish."
pubDate: "2026-09-07"
heroImage: "/images/blog/posts/behind-dailybot-astro-migration/hero-en.webp"
heroLayout: "side-by-side"
tags: ["portfolio", "tech", "web-development", "dailybot", "astro"]
keywords:
  - "migrate from Webflow to Astro"
  - "Webflow vs Astro"
  - "Astro content collections with Zod"
  - "multilingual website with Astro"
  - "Cursor as a visual editor"
  - "non-developers publishing with git"
  - "Lighthouse CI minimum score"
  - "Markdown version of a website for AI agents"
draft: true
---

On any given Tuesday, our product manager opens a pull request (a proposed change to the code) with a new changelog entry. The designer adjusts the spacing of a tier on the pricing page. The growth lead rewrites some copy on a landing page. All three changes pass the checks, somebody reviews them and they go live, sometimes that same afternoon. Usually without a single message to me.

None of the three is an engineer. And until April, [dailybot.com](https://www.dailybot.com) lived in Webflow, a site builder where everything happens in a visual editor.

The migration to [Astro](https://astro.build), a tool that generates pages from text files and code, took six weeks, and I led it. I told the team's story on the [DailyBot blog](https://www.dailybot.com/blog/how-we-migrated-dailybot-to-astro/) on April 20, 2026: why we left, what changed in the company. This is what ended up underneath, which bores people in a company post and might save another engineer a couple of weeks.

(I already argued [the "why Astro" part](/blog/astro-and-svelte-the-future-of-web-development/) at length on this blog. I won't repeat it.)

## Why we rebuilt instead of porting

In early 2026 the problem looked like this:

- **16 page types in 3 languages**, about 700 pages per language: blog, academy, help center, integrations, templates, legal and the rest.
- **A full rebrand** that had to ship in the same window, with new identity, type, spacing and components.
- **Five people**: product, design, growth, content and me, the only engineer.
- **One quarter.**

The old site wasn't slow. We were slow at moving it. A layout tweak that took five minutes in our product app became a multi-day exercise in the visual editor, because it had to be repeated page by page.

First we tried to stay. We spent about two weeks building the rebrand inside Webflow, which on paper was the cheap road. At that pace, the rebrand alone would have eaten the quarter.

So I sat down with Cursor and Claude Code to try the other option. In two days I had ported the new design system and several of the main pages. It wasn't ready for production, but you could open it in a browser. Had that prototype taken two weeks, I'd have argued for staying on Webflow. I walked into the planning meeting with a working preview, and those two days paid for the rebuild.

We decided to rebuild instead of porting: we kept the URLs and the content, and everything else was made again.

## First, the floor

My instinct as an engineer is to build the ceiling, the part you show people. This job asked for the opposite: a floor where four other people could stand without falling through. The content model, the schemas, the checks, getting each computer ready. Nobody screenshots a Zod schema (Zod is the library that checks that data has the shape it promised).

Somewhere in the second week I made my peace with that.

<figure>
<img src="/images/blog/posts/behind-dailybot-astro-migration/floor-en.webp" alt="Diagram of five stacked layers. On top, product, design, growth, content and engineering. Below, Cursor and an agent that turn instructions into code changes. In yellow, the five checks on every pull request. Then the 12 collections with a schema and, at the base, Astro, which generates HTML and Markdown." width="1600" height="900" loading="lazy" />
<figcaption>The floor from the side. From the street you only see what comes out at the bottom.</figcaption>
</figure>

There were also things I didn't build: a custom visual editor, a homemade language for writing pages, anything that would need maintaining forever. Astro, TypeScript and Zod were enough.

## Twelve content schemas that say no

The piece that did most to pay for the migration is one file, `src/content.config.ts`, with twelve content collections: `blog`, `series`, `changelog`, `tags`, `templates`, `academy`, `integrations`, `skills`, `careers`, `helpCenter`, `pages` and `authors`. Every post, help article and integration is a file, and its header is validated when the site builds. The blog schema looks something like this:

```typescript
const blog = defineCollection({
  loader: glob({ pattern: '**/*.{md,mdx}', base: './src/content/blog' }),
  schema: ({ image }) =>
    z.object({
      title: z.string().max(70),
      description: z.string().min(130).max(160),
      pubDate: z.coerce.date(),
      heroImage: image(),
      tags: z.array(z.string()).min(1),
      lang: z.enum(['en', 'es', 'pt']),
    }),
});
```

There's nothing clever in it, which is why it works. Is the description so short that it hurts SEO? The build fails. Missing the cover image? It fails. Did someone mistype the language? It fails right there, and not three weeks later when a user finds the broken page. Everything I used to correct by reviewing is now written down in a place that doesn't get tired or go on vacation.

<figure>
<img src="/images/blog/posts/behind-dailybot-astro-migration/schema-gate.webp" alt="Blueprint-style illustration: at the entrance of a building site, a yellow gate shaped exactly like a box lets the complete boxes through and stops one that is missing a piece; a man with a notebook looks at it and searches his pocket for the piece." width="1400" height="933" loading="lazy" />
<figcaption>A schema is a doorman with no friends: it sends my boxes back too.</figcaption>
</figure>

A schema looks at one file at a time, though. To know whether all three languages are complete you need another check that compares them, and that one runs during the build too. Between the two, the question "is everything in sync?" left the spreadsheet. It's the same pattern I use on [this blog](/blog/building-multilingual-website/) with two languages. With three languages and sixteen page types, I can't picture another way.

Writing the schemas took me longer than I had budgeted. A loose schema catches nothing, and an overly strict one gets in the way of the very people you're supposed to be helping. I rewrote the blog one three times.

## Every page, in Markdown too

Every page on dailybot.com has a twin in Markdown, plain text with a few simple marks, which is the format AI agents handle best. You can ask for it in two ways:

```bash
curl -H 'Accept: text/markdown' https://www.dailybot.com/blog/how-we-migrated-dailybot-to-astro/
curl https://www.dailybot.com/blog/how-we-migrated-dailybot-to-astro.md
```

The reasons are in [AEO: Markdown for agents](/blog/aeo-markdown-for-agents/). What I want to tell here is how it holds up. A promise like "every page has its twin" lasts until the first Friday in a hurry, unless something checks it. That something is a script, `check-md-parity.mjs`, which walks the pages the build produced and verifies that each has its Markdown version. If someone adds a new page type and forgets the twin, the pull request doesn't pass.

The script is glue, with nothing brilliant about it. This blog uses one with the same name and the same job, and [that one is public](https://github.com/xergioalex/xergioalex.com/blob/main/scripts/check-md-parity.mjs), in case you want a starting point. When we launched in April, dailybot.com scored 100 on [isitagentready.com](https://isitagentready.com/), and this was one of the reasons.

## Five checks before handing over the keys

Every pull request, whether it comes from product, from design or from me, goes through the same thing before it can merge:

1. TypeScript type check.
2. Biome, for style and formatting ([here's why](/blog/why-i-ditched-eslint-prettier-for-biome/) I left ESLint and Prettier).
3. The Vitest suite.
4. Lighthouse CI, the automated version of the tool Google uses to grade pages, with a minimum score for performance, accessibility, best practices and SEO.
5. A clean production build.

With Lighthouse, the minimum is what we care about. A 100 this week and a 98 the next is still a fast site. What can't happen is a heavy script slipping into a layout without anyone noticing.

With that in place, giving the PM permissions stopped sounding reckless: the worst a bad pull request can do is stay red. It has stopped me at least as often as anybody else. One of those times I was about to ship a slow interaction on the pricing page, on mobile, that I'd never have caught by eye.

Building the whole site takes about 100 seconds on CI, the server that runs these checks. At that speed it doesn't feel like paperwork.

## Two hours of class to publish with git

The strangest part was still missing: getting people who don't live in git to publish through git.

The answer was Cursor, used as a visual editor. You open the site's preview next to it, point at the element you want to change with the inspector, and tell the agent what to do. Underneath there's code, and every change is recorded line by line, but you don't have to look at it to work.

The training lasted two hours: git basics, how Cursor works, how to give an agent a clear instruction. Then we got everybody's computer ready. The next day, product, design and growth were opening pull requests.

Three things in the repository hold that up:

- **An `AGENTS.md`** with the conventions, the voice guide and the project's rules. People read it and agents read it. It's the document I look after most stubbornly.
- **An index of skills and agents** that generates itself, so a coding agent knows what it has at hand without me explaining it.
- **A catalog of skills**, such as `add-blog-post`, `translate-sync` or `optimize-image`. Every recurring task is written down once, and nobody has to memorize the procedure.

Two years ago this wouldn't have worked. Without agents able to turn a sentence like "give this card more air" into a code change, the others would have queued at my door and the six weeks would have become six months. I'd been writing about [that shift](/blog/from-programmer-to-orchestrator/) from the theory side, and this was the first time I saw it happen across a whole team.

## What I'd do sooner

**The Markdown twin check.** I added it in week three, after finding drift that had been sitting there for days. Fixing it took half an hour. Had the script existed from the first page, there would have been nothing to fix.

**The Lighthouse minimum.** I added it in week two. Before that, one iteration of the rebrand hurt mobile performance on the templates index, and I only found out because I ran Lighthouse by hand in the middle of the week. It wasn't public yet. It was an hour of cleanup that a bit of configuration would have saved.

The mistake was the same both times: I built the pages first and the thing that watches them second.

## Tuesdays now

As of December 2026, dailybot.com's sitemaps still list about 700 pages per language, and the site already runs on Astro 7. The URLs are the same as before and the Lighthouse score went up a few points. Most weeks the site changes without me touching it.

I thought that would feel like a loss: six weeks of work on something that, when it goes well, shows in how little they need me. It doesn't. I'm no longer the one who moves the site, and my work has never gone this far.

<figure>
<img src="/images/blog/posts/behind-dailybot-astro-migration/quiet-tuesday.webp" alt="Blueprint-style illustration: under a lit yellow floor, an engineer tightens a bolt with a cup of coffee nearby; above, three people paint, move furniture and hang a picture without looking down." width="1400" height="933" loading="lazy" />
<figcaption>A normal Tuesday. Nobody has asked for me.</figcaption>
</figure>

If your team is where we were at the end of 2025, with a site that moves slower than the rest of the company, I'd leave the framework discussion for later. First I'd ask who you want to be able to change the page on any given Tuesday, and what would have to be underneath for you to go to lunch without worrying.

---

## Resources

- [The team's post on the DailyBot blog](https://www.dailybot.com/blog/how-we-migrated-dailybot-to-astro/)
- [Astro content collections](https://docs.astro.build/en/guides/content-collections/)
- [Lighthouse CI](https://github.com/GoogleChrome/lighthouse-ci)
- [isitagentready.com](https://isitagentready.com/)
