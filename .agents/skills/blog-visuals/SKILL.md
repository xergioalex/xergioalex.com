---
name: blog-visuals
description: Design and generate the images of a blog post or a lab — hero in both languages, internal illustrations and diagrams — with a visual world that comes from the theme of the text. Use proactively when a post needs a hero, has a placeholder, or has long stretches without images.
disable-model-invocation: false
allowed-tools: Read, Write, Edit, Glob, Grep, Bash
argument-hint: "<post-slug> [--only hero|internal]"
tier: 2
intent: create
max-files: 12
max-loc: 400
---

# Skill: Blog Visuals

## Objective

Give a post images that somebody remembers and that tell the same story as the text. Each theme gets its own **visual world** (technique, palette, one metaphor), and the hero, the illustrations and the diagrams of the post all live in it.

The decisions are kept in one tracked file for each post, `worlds/{slug}.json`, so any image can be made again, corrected or extended months later with the same look.

## Non-Goals

- Does NOT convert images that somebody already has (use `/optimize-image`)
- Does NOT write or change the argument of the post. It only adds figures, their alt text and their captions
- Does NOT replace a hero that Sergio already approved, unless Sergio asks
- Does NOT generate evidence: screenshots, tweets, photos of events, numbers

## What the blog already does (audit of 2026-12-24)

118 posts, 109 heroes and 332 internal images were reviewed. The full findings are in [audit.md](audit.md). In short:

- The strongest heroes share four things: **one scene with a story** (not a collection of icons), **the title drawn into the picture**, **two or three colors**, and **a technique that belongs to the theme**. Examples: `make-something-agents-want` (night market in woodcut), `deep-work-plan` (engraved anchor on cream paper), `the-permanent-hackathon` (orange screen print), `pereira-colombia-earthquake-2026` (sepia city with seismograph lines), Zeryn's posts (one ring of light as a character).
- The weak ones look like each other: a neon robot on dark blue, with floating panels and icons. From far away, nobody knows which post it is.
- The internal images that work are **evidence** (screenshots, charts, photos) and **diagrams** that explain one mechanism. Generated illustrations work when they add a joke or a metaphor that the paragraph sets up.
- About 45 posts have no internal image, many of them long.

## Step 1: Read the post, and find the scene

Read the complete EN and ES versions. Write down, before you think about style:

1. **The sentence.** What does the reader remember tomorrow? One line.
2. **The metaphor that the text already uses.** Search for it first; the author often has one (a stuck elevator, a floor instead of a ceiling, a guest that nobody notices). Do not invent another one if there is one.
3. **The moment.** A place, somebody who does something, and one detail that makes you look twice. "A city of tools catches a fever and the glow reaches your own balcony" is a scene. "Rust and performance" is not.
4. **The mood.** Funny, sober, curious, tender, tense.

The test: cover the title. If the picture could illustrate ten other posts about technology, go back to 2.

## Step 2: Choose the world by its theme

If the post belongs to a **series**, or continues another post, use that world: read its file in `worlds/` or take its hero as a reference. Otherwise start here, and adapt:

| Theme | World | Color | Reference |
|---|---|---|---|
| Languages, compilers, how machines work | Scratchboard engraving, ivory on near-black, dry humor | One hot accent for each language | `the-rust-fever` |
| Method, craft, discipline | Antique engraving on cream paper, serif lettering | Black and one dark red | `deep-work-plan` |
| Products, markets, the ecosystem of agents | Woodcut or gouache street scene, full of small details | Night blue and warm orange | `make-something-agents-want` |
| Culture of developers, habits, humor | Two-ink screen print, comic, thick lines | Orange and brown on cream | `the-permanent-hackathon` |
| Colombia, community, emergencies | Editorial illustration on sepia paper, sober | Ochre and dark umber | `pereira-colombia-earthquake-2026` |
| Science, physics, science fiction | Painted paperback cover of the sixties | Midnight blue, teal and brass | `playing-with-time` |
| Books and authors | Painterly, atmospheric, big architecture | Amber on dark | `the-library-of-tomorrow` series |
| How something was built, migrations | Isometric blueprint or cutaway of a building | Blueprint blue and one accent | `behind-dailybot-astro-migration` |
| Mobile, learning paths, journeys | Travel poster, flat shapes, gradient sky | Two bright colors | `kotlin-multiplatform-from-zero` |
| Security, risk | Film noir or spy thriller, long shadows | Black, bone and one alarm color | — |
| Trading, data, money | Old ledger, banknote guilloche, market floor | Green-black and gold | — |
| A character of the house (Zeryn) | Always the same character, always from its reference image | Its own | `zeryn-*` posts |
| Life, events, talks, people | **Real photos.** Do not generate | — | — |

Rules for the world:

- **Not the same as the neighbors.** Look at the last six heroes in `/blog`. The new one must be recognizable next to them.
- **Two or three colors, and one of them has a job.** The accent marks only what matters in the story: the thread, the error, the thing that spreads.
- **Name the technique, not an artist.** "Scratchboard engraving with dense hatching" works. Never "in the style of" a living artist, a studio or a series.
- **No clichés**: glowing brains, blue robots with floating panels, circuits, handshakes, code rain, hooded hackers.

## Step 3: Plan the set

| Piece | How many | Rule |
|---|---|---|
| Hero | One for each language | 16:9, 1600 px, title drawn inside. `hero-en` and `hero-es` (`"file": "hero"` places the English one as `hero.webp`). One `hero` only if it has no words |
| Illustrations | One for each 700–900 words, at most four | Where the text turns, or where the metaphor appears. Never two in a row |
| Diagrams | One for each mechanism that needs a finger pointing at it | SVG or code, **never generated**: real text, exact numbers, both languages |
| Evidence | All that the text needs | Real screenshot, chart or photo, with its source |

`heroLayout`: `side-by-side` is the usual one for a drawn title, because the picture stays complete. `banner` crops to 2:1, so keep the title and faces away from the top and bottom edges.

Titles inside the picture are **short**: one to five words. The complete title is already in the HTML.

## Step 4: Write the world file

`.agents/skills/blog-visuals/worlds/{slug}.json`:

```json
{
  "folder": "public/images/blog/posts/{slug}",
  "style": "Technique, texture, palette with hex codes, what the accent is used for, lettering.",
  "images": [
    { "id": "hero-en", "aspect": "16:9", "scene": "…", "title": "the word RUST in ivory and FEVER in orange" },
    { "id": "hero-es", "aspect": "16:9", "scene": "…", "title": "…", "ref": ["hero-en"], "keep": "Same picture as the reference. Only the text changes." },
    { "id": "elevator", "aspect": "3:2", "scene": "…", "ref": ["hero-en"],
      "alt": { "en": "…", "es": "…" }, "caption": { "en": "…", "es": "…" } }
  ]
}
```

- `scene`: place, who, what happens, where the light comes from, and **which area stays empty for the title**. Three to five sentences, concrete nouns.
- `ref`: another `id` of the same world, or a path of the repository. The Spanish hero always copies the English one, and the illustrations copy the hero. That is what makes them a set.
- `alt` says what is seen. `caption` adds something: a fact, a wink, the link with the paragraph. They are never the same sentence. The Spanish one is written, not translated word by word.

## Step 5: Generate, look and repeat

```bash
S=.agents/skills/blog-visuals/scripts/visuals.mjs
node $S make {slug}      # only what is missing, up to four at the same time, about 45 s each
node $S review {slug}    # tmp/visuals/{slug}.jpg: each image large, and small as in the list of posts
```

It needs the `ak` command (`ak image`, from the coding agent kit) with an account that can make images. Without it, give Sergio the world file as a brief and stop.

**Open the sheet and look at every image.** Check:

- [ ] The title is spelled exactly, with its accents, ñ, ¿ and ¡, and there are no other letters or false words
- [ ] It reads in the small version: the title, and what is happening
- [ ] The scene tells the sentence of step 1 without the text
- [ ] Hands, faces, perspective and repeated objects are correct
- [ ] No logo, no brand, no character of somebody else, no recognizable person
- [ ] EN and ES are the same picture
- [ ] It works on a white page and on a dark one

To repeat one: change its `scene` (say what you want to see, not what was wrong), delete its original in `tmp/visuals/{slug}/`, and run `make` again. After three tries, the scene is the problem: make it simpler.

## Step 6: Put it in the post

```bash
node $S place {slug}     # WebP in its folder, and the figures ready to paste in both languages
```

1. Set `heroImage` and `heroLayout` in both files. ES points to `hero-es.webp`.
2. Paste each `<figure>` after the paragraph that sets it up, in the same place in both languages, with a blank line before and after.
3. If the hero changes in a post that is already published, say it to Sergio before: the picture for social networks changes too.

## Step 7: Check

```bash
pnpm run build
```

Look at the page in both languages, in light and dark mode, and at 390 px wide. Then `/audit-post` for the rest.

## What is never generated

- Realistic images of Sergio or of any real person, or a real event that a photo should show. In this blog a photo is a proof.
- Official logos, mascots or characters with an owner. For a post about a series or a film, draw an **original** character that suggests the idea.
- Text that carries information: numbers, code, labels of a diagram. That is HTML, SVG or a table.
- Pain as decoration. In posts about disasters: people who help, places, reconstruction.

## Diagrams

`scripts/diagram.py` is a small drawing kit: boxes, arrows, people, clocks and wrapped text on a 1600x900 canvas, with no letter smaller than 30 so that a phone can read it. Write one short file next to the world, `worlds/{slug}.py`, with a loop over both languages and the colors of the world. [`worlds/dragon-ball-z-trunks-and-the-four-timelines.py`](worlds/dragon-ball-z-trunks-and-the-four-timelines.py) is the example. Check every statement against the text of the post, and look at the result in both languages: lines must not cross words.

## Labs

The labs (`rust-lab`, `blood-lab`, `wasm-lab`) use the same method: one world file with the name of the lab, `folder` relative to this repository (`../rust-lab/site/public/art`), and the same world as its post. The scenes and the demos are the protagonists; generated art opens the sections and the empty places, and never imitates a demo.

## Related

- [`audit.md`](audit.md): what each period of the blog looks like, and the posts that need images
- [`optimize-image`](../optimize-image/SKILL.md): images that already exist
- [`add-blog-post`](../add-blog-post/SKILL.md), [`audit-post`](../audit-post/SKILL.md)
- [Writing Craft Guide, section 8](../../../docs/WRITING_CRAFT_GUIDE.md): figures and captions
- [Blog Posts Guide](../../../docs/features/BLOG_POSTS.md#hero-layouts): hero layouts, sizes, folders
