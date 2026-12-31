# Audit of the images of the blog

Made on 2026-12-24 over the 118 English posts (published and drafts), looking at 109 heroes and 332 internal images on contact sheets. The Spanish versions share the images, or have a `hero-es`.

## How the style changed

| Period | Heroes | Internal images |
|---|---|---|
| 2015–2019 | Logos of the technology, photos of talks, flyers of events | Screenshots, slides, simple diagrams, photos |
| 2020–2025 | Portraits, screenshots of finished sites, photos of events | Photos and screenshots |
| Jan–Feb 2026 | Cartoon posters in navy and orange: robots, astronauts and rockets, a big title, cards and logos | Screenshots of the tools |
| Mar–Apr 2026 | One style for each theme: ink sketch, flat pastel, orange screen print, ASCII, cinematic with one accent, painted library | Diagrams with the same colors, tweets, charts |
| May–Aug 2026 | Neon holograms on dark blue; next to them, the ones with a voice: engraved anchor, golden Pereira | Infographics with the look of their hero |
| Sep–Dec 2026 | Woodcut market, Zeryn's ring of light, scratchboard with one accent | Illustrations of the same world, and diagrams with real text |

## What works

1. **One scene with a story.** The night market where a robot goes shopping says "make something agents want" without reading the title.
2. **The title is part of the picture**, short, and translated in its own variant.
3. **A world for each theme.** The earthquake series is recognized by its ochre sky, Deep Work Plan by its engraving, Zeryn by the ring of light. The reader knows the family before reading.
4. **The accent has a job.** The dark red of one word, the orange of what spreads, the red thread that ties the confessions.
5. **Proof is real.** Screenshots, tweets with their source, photos of the talks. Nobody generated them.
6. **The place.** Coffee fields, the viaduct of Pereira, the hills. When it fits the text, no other blog has it.

## What does not

1. **The neon robot.** Several posts of 2026 share dark blue, a glowing robot and floating panels. They cannot be told apart in the list.
2. **The inventory.** Many small icons and labels, and no focus. In the list of posts it becomes noise.
3. **Generated text with information.** Small labels inside a picture cannot be read on a phone, translated or corrected.
4. **Long posts without a rest for the eyes.** 53 of the 118 posts had no internal image.
5. **A logo as a hero.** It says which tool, and not which idea.

## Posts that can get images

These drafts got their hero on the day of the audit: the five of `playing-with-time` (they had a placeholder), `building-software-in-an-emergency`, `what-comes-next-after-the-earthquake`, `behind-dailybot-astro-migration`, `kotlin-multiplatform-from-zero` and `migrating-to-astro-7`.

To list the posts of more than 1,500 words without internal images today, run this from the root:

```bash
for f in src/content/blog/en/*.md*; do
  w=$(wc -w < "$f"); [ "$w" -gt 1500 ] && ! grep -qE '<img|<Image|!\[' "$f" && echo "$w $(basename "$f") $(grep -o 'draft: true' "$f")"
done | sort -rn
```

It also lists posts that have live components instead of pictures: look before you decide. A published post changes only when Sergio says so.
