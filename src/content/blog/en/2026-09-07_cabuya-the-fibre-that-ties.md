---
title: 'Cabuya: An Open Protocol So Aid Apps Can Read Each Other'
description: 'Two aid apps, the same address, opposite answers. Cabuya is the open protocol we created so they can read each other, and this is where it stands.'
pubDate: '2026-09-07'
heroImage: '/images/blog/posts/cabuya-the-fibre-that-ties/hero.webp'
heroLayout: 'side-by-side'
tags: ['tech', 'portfolio', 'civic-tech', 'colombia']
keywords: ['what is Cabuya', 'Cabuya protocol', 'aid app interoperability', 'open protocol for emergency response', 'data standard for disaster response', 'Colombia earthquake apps', 'civic tech Colombia', 'cabuya meaning']
series: 'colombia-earthquake-2026'
seriesOrder: 4
draft: true
---

Calle 43 # 13-74, Dosquebradas. Six days after the earthquake, one aid app said the collection point at the María Auxiliadora school was **active**. Another one, with the same address, said **"cerrado ahora"** (closed now). If you were about to take groceries there, the answer depended on which one you opened first.

The case was written down in [an analysis of twenty applications](https://github.com/Cabuya/cabuya.org/blob/main/docs/context/APPS_MATRIX.md) made that week, along with some twenty others like it: the same shelter or collection point repeated in two or three apps, under different names and sometimes with opposite statuses. Six of those apps listed shelters and collection points in Pereira. None of them was wrong on purpose. They just had no way to read each other.

That's where Cabuya came from. Cabuya is an open protocol that lets aid apps publish their shelters and collection points in one shared format, so they can read each other. I'm not neutral here: I'm one of the people who created it, and I also help out with Corag, one of the apps in its registry.

Anything about the state of the project is current as of December 25, 2026.

---

## One hundred and ninety conversations

The obvious way out was to build app number twenty-one, the one that brings them all together. I explained in [the chapter about the tools](/blog/building-software-in-an-emergency/) why that doesn't convince me: a map of cracks and a collection-point inventory aren't the same product, and it's fine for different teams to make them.

The other way out was for the apps to integrate with each other. Twenty applications make 190 possible pairs. That's 190 conversations between exhausted teams to solve, almost every time, the same problem. That's the math that convinced me. If they all publish their data in the same shape, there's only one agreement to reach.

<figure>
<img src="/images/blog/posts/cabuya-the-fibre-that-ties/pairs-or-format-en.webp" alt="Diagram with two circles of twenty dots. On the left, every dot is joined to all the others by 190 lines. On the right, the twenty dots are joined to a single ring of rope, the common format" width="1600" height="900" loading="lazy" />
<figcaption>Twenty applications, both ways. Each line on the left is an integration somebody would have to build and maintain.</figcaption>
</figure>

Something similar happened with shipping containers. The ships stayed different; what became the same was the box, and with that any crane could move it.

On August 15 there was a technical roundtable with several of the teams. It named duplication as the central problem and asked for a communication protocol between applications. The next day, six days after the earthquake, [the founding record](https://github.com/Cabuya/cabuya.org/tree/main/docs/context) was ratified. It's public and holds no personal data. There's a line in it I often go back to: *"Analysis is not adoption."* Your app showing up in the analysis didn't mean you had agreed to anything.

---

## How an app joins: one file and one afternoon

A team has [four things to do](https://cabuya.org/):

1. **Publish a manifest**: a JSON file at `/.well-known/cabuya.json` ([the folder where a site introduces itself to other programs](/blog/aeo-well-known-field-guide/)) that says who you are, what you publish and under which license.
2. **Export your places** in the common format. A static file will do; no API needed.
3. **Run the validator**, which fetches what you published and points at each error with its fix.
4. **Open a pull request** (a proposed change on GitHub) to appear in the registry.

For a small application it's an afternoon of work. There's no account, no key, nobody who has to approve you. Your app keeps its product, its users and its database. What you add is a public copy of your places, and each record, trimmed, looks like this:

```json
{
  "name": "Coliseo Municipal",
  "place_kind": "shelter",
  "municipality_text": "Pereira",
  "neighborhood_text": "Centro",
  "lifecycle_status": "active",
  "public_url": "https://example.org/places/coliseo"
}
```

A shelter in downtown Pereira, active, with a link to the app that published it. That last field matters. Anyone who wants to help or ask something ends up at the source, and the contact's phone number never travels in the file.

---

## Places, never people

What got argued about most in the design was what to leave out. The short answer is on the homepage: the shared layer carries places and facts, *"never people: no names, no phone numbers, no personal contact. That is excluded by design, not by good intentions."*

[The specification](https://cabuya.org/developers/spec/) is stricter than the homepage. It forbids carrying data about people, and it also forbids a tool from joining that data with the places. The reason is practical. Four of the twenty apps handled data on missing people, and with families looking for someone, the temptation to "help with the matching" was enormous. A public file gets copied, and what gets copied can no longer be deleted. For finding a person, the protocol only allows linking out to the official channels, such as the Red Cross.

Even contact is reduced to a yes or a no. The field is called `contact_available`: it says there is a way to reach that place, and to find out which one you have to go to the source.

And then there's my favorite field, `last_confirmed_at`: when someone last confirmed that piece of data. It can be empty (`null`), which means nobody has confirmed it. What you can't do is leave it out, because the validator rejects the record. In [the chapter about the apps](/blog/building-software-in-an-emergency/#the-time-goes-first) I argued that a tool should always show the time on its data. Here it stopped being an opinion of mine and became a requirement.

---

## Why it's named after a rope

<figure>
  <img
    src="/images/blog/posts/cabuya-the-fibre-that-ties/fique-plant.webp"
    alt="A fique plant, an agave relative with long sword-shaped leaves, growing in the Andes."
    width="400"
    height="538"
    loading="lazy"
  />
  <figcaption>The source of it all: fique, the agave relative the fibre comes from. Image: cabuya.org.</figcaption>
</figure>

Cabuya is the fibre, and the rope made with it, that comes from the leaves of the fique plant. [Colombia is the world's leading grower](https://www.mdpi.com/2071-1050/15/1/695). If you grew up here you know it: it's the rough cord that ties up a sack.

The name came out of a list of 47 candidates, and the criterion was more political than graphic. Twenty teams that barely knew each other had to be willing to put it on their own app, so it couldn't sound like somebody else's company, city or app. A rope that any farmer can make belongs to nobody.

<figure>
  <img
    src="/images/blog/posts/cabuya-the-fibre-that-ties/leaf-to-fibre.webp"
    alt="The transformation from fique leaf to golden fibre strands, laid out in stages from left to right."
    width="720"
    height="268"
    loading="lazy"
  />
  <figcaption>From leaf to fibre. The conversion is manual, mechanical, and unowned. Image: cabuya.org.</figcaption>
</figure>

The page about the name also tells the awkward side: in Colombia and Ecuador, "to be in the cabuya" would mean being in a jam you can't easily get out of. I like that the project itself says so. And it needs a correction. It credits that sense, and the one of *coger la cabuya* (to catch on to how something works), to the Real Academia Española, and as of December 25, 2026 [the online dictionary](https://dle.rae.es/cabuya) only records another expression, *dar cabuya*, which in some countries means to tie something up and in others to stall. A project that asks people to measure before they claim has to put up with being treated the same way.

---

## No knot in the middle

The project's thesis fits on one line: **"We grow together: we don't compete, we feed each other."** That's easy to write, especially when the teams at the table were after the same users in the same week. I care more about what the format forces.

Every record travels with the `publisher_id` of the app that published it, and whoever displays it has to say where it came from. The registry is a list: the data doesn't pass through it, each app reads the others directly. If cabuya.org disappears tomorrow, the files are still on each team's domain.

<figure>
  <img
    src="/images/blog/posts/cabuya-the-fibre-that-ties/splice-no-centre.webp"
    alt="A rope splice diagram showing two ropes joined by weaving their strands into each other, with no central knot or authority holding them together."
    width="420"
    height="415"
    loading="lazy"
  />
  <figcaption>A splice: strands woven into each other, no knot in the middle. Image: cabuya.org.</figcaption>
</figure>

There's also [a skill for AI agents](https://cabuya.org/developers/skill/), because many of these teams were already programming with one. A skill is [a package of instructions](/blog/the-skill-layer/) that you install in the repository, and this one carries the whole specification. If the agent had to go and fetch it and the download failed, it would make one up with total confidence. The skill does nearly all the work by itself, except for one thing. Once it has the mapping between your database and the format, it checks every column for personal data, stops and asks. Someone on the team makes that decision.

---

## Where Cabuya stands

Rule zero of the founding record is to claim nothing without backing, and here it's my turn to apply it.

As of December 25, 2026, the specification is at version 0.1 and only describes places. [The registry](https://cabuya.org/registry/) has five applications: Corag, Emergencia Colombia, Pereira Ayuda, Pereira Responde and Reporte.co. Four are marked *proposed*, because we entered them from public information and the team hasn't confirmed. The fifth, Emergencia Colombia, signed itself up. All five read *not yet measured*. It's the same picture as in September.

There's something worse, and it takes a minute to check. On December 25, none of the five domains returned a manifest at the address the protocol asks for. Three answered with their own web page, one with a 404, and Emergencia Colombia's was down. So right now Cabuya is a specification, a validator and a skill. It isn't a network yet. The homepage puts it this way: *"none of it is achieved yet."*

I don't know if it will be. The urgency that brought the teams together left with the emergency, and so did several of the apps. In its favor, it doesn't depend on any of them surviving: the specification is in the public domain (CC0), and anyone in another city can pick it up without asking us.

Of everything I did in those weeks, it's the piece I'd most like to still be maintaining in three years. The proof that it works would be a modest one: a collection point like the one on Calle 43 showing the same status in two different applications. Two is enough to start.

---

## Resources

- [Cabuya, the protocol](https://cabuya.org/)
- [The v0.1 specification](https://cabuya.org/developers/spec/) and [the JSON schemas](https://cabuya.org/developers/schemas/)
- [The publisher registry](https://cabuya.org/registry/)
- [Why it has that name](https://cabuya.org/about/)
- [The agent skill](https://cabuya.org/developers/skill/) and [its repository](https://github.com/Cabuya/cabuya-skill)
- [The founding record](https://github.com/Cabuya/cabuya.org/tree/main/docs/context), with the analysis of the twenty applications
