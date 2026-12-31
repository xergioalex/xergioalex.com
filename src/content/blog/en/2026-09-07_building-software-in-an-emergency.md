---
title: 'Building Software in an Emergency: The Earthquake Apps'
description: 'Within a week of the earthquake there were more than twenty aid tools. Why so many appeared, what I learned building one, and what still bothers me.'
pubDate: '2026-09-07'
heroImage: "/images/blog/posts/building-software-in-an-emergency/hero-en.webp"
heroLayout: "side-by-side"
tags: ['tech', 'civic-tech', 'colombia', 'ai-agents', 'mcp', 'web-development']
keywords: ['Colombia earthquake apps', 'earthquake aid apps', 'why are there so many emergency apps', 'civic tech disaster response', 'building software in a disaster', 'what is idempotency in an API', 'public API without authentication', 'MCP server for emergencies', 'missing persons data privacy']
series: 'colombia-earthquake-2026'
seriesOrder: 2
draft: true
---

On the first day there was nothing to build. Much of Pereira had no power and no signal, and people went out into the street to look for each other on foot.

Two days later, a company run by a designer and anthropologist from Risaralda, which until that week had worked in rural tourism, had turned its mapping platform into an emergency tool. [It took them 42 hours](https://www.elcolombiano.com/tecnologia/plataforma-ia-organiza-ayudas-voluntarios-recursos-terremoto-colombia-KC39918222). Within a week there were more than twenty aid tools that on August 9 either didn't exist or did something else. I was working on one of them, [Corag](https://corag.org/), which connects people who want to help with people who need it.

I wrote this chapter in early September 2026, with all of that still on top of us, and the version you're reading is current as of December 25. Anything that changed along the way carries its date.

---

## For the first few days there was nowhere to open an app

In the [previous chapter](/blog/pereira-colombia-earthquake-2026/) I wrote that [3,403 base stations (the antennas cell phones connect to) went out of service](https://www.eltiempo.com/colombia/otras-ciudades/terremoto-que-sacudio-a-colombia-golpea-la-senal-movil-3-403-estaciones-quedan-fuera-de-servicio-en-siete-departamentos-3577513), 46.1% of the ones checked across seven departments. That number shapes everything below. In much of the city, information moved by radio, by paper taped to a wall, and because somebody walked over to where you were and told you.

<figure>
<img src="/images/blog/posts/building-software-in-an-emergency/paper-wall.webp" alt="Sepia illustration of a group of neighbors in front of a wall covered with handwritten sheets, while a volunteer tapes up another one and a man listens to a battery radio" width="1400" height="933" loading="lazy" />
<figcaption>The first database of the emergency was paper and tape.</figcaption>
</figure>

Where there was signal, WhatsApp groups carried everything. Someone posts that a collection point on Avenida 30 de Agosto needs water. Forty people forward it. Two hours later the place is full, but the message is already in nine other groups and will keep going around for two more days. In the same thread there's a voice note saying a bridge is about to fail; nobody knows who recorded it. And a woman trying to find out whether the shelter closest to her mother is still taking people finds, as the most recent thing available, a screenshot of a list with no date.

There was goodwill to spare. What we didn't have was a way to know which of those things were still true.

---

## "Isn't this just another app?"

It's the obvious criticism, and a fair one. There were damage maps, collection-point boards, shelter directories, missing-person matching, lost-pet classifieds, rentals and a city government portal. Several overlapped. Some were built by people who didn't know the others existed.

The skeptical reading is that it was ego: everyone wanted their own thing instead of helping with someone else's. I don't think that's what happened, though I'll admit there's a version of the story where it is.

Look at what four of them did. SismoVision took photos of cracks and gave preliminary guidance. Alluda tracked what each collection point was short on and what it had too much of. Encontrados.co compared a photo taken by a rescue worker with missing-person reports. SOS Pereira was the city's own portal, with building reports, public lists and a census of affected business owners. The data is different, the users are different, and a mistake in each one costs something very different. Asking a single app to do all of it would have taken months, and people needed it that week.

So there were more than twenty apps because they solved different problems, and because some teams didn't know about the others. The first part seems right to me. What failed is that they couldn't read each other.

---

## The time goes first

If I had to keep a single design decision, it would be this one: the tool says when each piece of information was last true.

Everything operational expired in hours. A collection point stops taking donations, a shelter fills up, a road clears, a building that looked sound in the morning takes an aftershock. When you're moving fast, the instinct is to render the data clean and move on. But "updated six hours ago" is more useful than a pretty card with no date, because the pretty card is convincing, and it can send someone across a city with rationed fuel to a closed door.

[Unidos por Pereira](https://unidosporpereira.com/) and [Pereira Ayuda](https://pereiraayuda.com/) got this right from the start. I noticed it before I copied it.

As of December 25, many of the records in Unidos por Pereira were still from August, and the page said so next to each one: "hace 130 días" (130 days ago), "Desactualizado" (out of date). Four months later, with nobody touching them, they weren't misleading anyone.

---

## What you shouldn't do, even when you can

The list of things a developer shouldn't do in an emergency turned out more specific than I expected.

- **Don't copy personal data from other sites.** A list of missing people is public in one context and for one purpose. Taking it into another database because "it helps with matching" creates a record nobody agreed to.
- **Don't publish phone numbers without explicit permission**, even if they're in a WhatsApp group. A group of four hundred people is not the public internet. Corag's API, for example, makes you declare in a field, `publishContact`, that the person agreed to have their contact shown.
- **Don't promise what you can't sustain.** If your app implies that someone will show up, someone has to show up.
- **Don't invent trust badges.** You don't have the authority to hand them out, and the police were already dealing with [people impersonating relief agencies and officials](https://www.elcolombiano.com/colombia/terremoto-alerta-por-estafadores-policia-suplantacion-director-sanidad-damnificados-EG39953869).
- **Don't put up a button to a channel you haven't checked that same day.**

The example I keep going back to is Encontrados.co. A rescue worker uploaded a photo of someone in their care, the system compared it and deleted it right away. That's a good instinct, and they had it within a week and under pressure. It wasn't a complete answer either: [by its own policy](https://github.com/Cabuya/cabuya.org/blob/main/docs/context/apps/APP_encontrados.md), the derived facial data was kept, and the reports filed by families, with name and photo, were public. I don't know how you search for a person without publishing that you're searching for them. I do know that each of those pieces of data needs a date on which it stops existing. (As of December 25, 2026 the site wasn't loading.)

---

## An open API, the decision I'm least sure about

An API is the door one program uses to ask another for data, or to send it some. Corag documented [a public one with no authentication](https://corag.org/developers/): anyone could read the needs database, and anyone could write to it without asking for a key. The reasoning was simple: if another team is trying to integrate at two in the morning, sending them off for a permission that nobody is there to grant is the same as having no API.

I think it was right for the first few weeks. It's also the one I'd have the hardest time defending with a clear head. Nothing structural stops spam, or someone filling the map with fake needs so a neighborhood looks neglected. Those defenses get built later, usually once something has already gone wrong.

Now I'd leave reads open and put writes behind something cheap and automatic: a token (a password for programs) per source, which you issue to yourself and which gets revoked if that source misbehaves. I didn't push for it in the first week because it wasn't the week for it. I don't know whether that was good judgment or a rationalization.

---

## Idempotency: the same need, five times

This one I am sure about, and it's the least glamorous thing on the list.

If five clients can write the same need to the same database, you'll end up with five needs unless the API refuses. Corag's asks for a `source` (who is sending it) and an `externalId` (what that record is called in their system) on every write. That pair always identifies the same record. If the network drops halfway and the client retries, no duplicate appears. That's called idempotency: repeating an operation leaves everything as if you'd done it once.

<figure>
<img src="/images/blog/posts/building-software-in-an-emergency/idempotency-en.webp" alt="Diagram with two rows. On top, three deliveries of the same need without an identifier end up as three records. Below, the same three deliveries carry source and externalId and end up as a single record" width="1600" height="900" loading="lazy" />
<figcaption>Two required fields separate a safe retry from a duplicate.</figcaption>
</figure>

With that, an aggregator can sync every ten minutes without fear, and a team that was down for a day can resend everything it missed. On the first day it costs almost nothing. A month later it costs a migration and a cleanup script.

It has a limit: it recognizes a retry from the same source. If two different apps report the same collection point, each with its own identifier, those are still two records. For that the apps have to agree on something, which is where [Cabuya](/blog/cabuya-the-fibre-that-ties/) came from.

---

## When the one asking is an agent

Corag also documented an MCP server, the protocol an AI agent uses to discover and call tools. It has three: list emergencies, post a request and post an offer.

The reason is that far more people could use a needs database than could program against an API. A volunteer coordinator with an agent can ask what's needed in Dosquebradas without anyone building her a dashboard. It's the newest and least proven piece of the lot, and the one I'm most likely overrating.

A note from December, because the rule about dates applies to my own work too: on December 25, 2026 the addresses in that documentation weren't returning data. Corag had moved from corag.app to corag.org, and the API address was answering with the application's web page.

---

## Gravitas: five people and eleven hundred reports

The platform built in 42 hours is called [Gravitas](https://mapa.gravitasworld.com/). By August 13 it had about 250 reports from citizens and another 850 taken from social media, official systems and other sources. The team was five people.

[Juan Camilo Garzón, its creator, explained to El Colombiano](https://www.elcolombiano.com/tecnologia/plataforma-ia-organiza-ayudas-voluntarios-recursos-terremoto-colombia-KC39918222) how they went through them. If five people report the same collection point, that weighs more than a single report that looks odd. The AI helps with that filter, and the administrators check that the place is actually operating. The model doesn't decide what's true: it takes volume off a review done by a person.

---

## The last stretch is on foot

If your app assumes a connection, it doesn't work on the day that matters. That forces some concrete things: light pages, caching, an offline mode that at least lets you read, nothing that hangs waiting for somebody else's script.

It also forces you to answer how the information reaches a person with no signal. In almost all of these tools, including the ones I worked on, it doesn't. It reaches someone who does have signal, who walks over and tells them. That's fine, if you design for that messenger: a short text that can be copied onto paper, with the time on it.

<figure>
<img src="/images/blog/posts/building-software-in-an-emergency/last-hop.webp" alt="Sepia illustration of a volunteer in a vest reading aloud from a notebook to several families sitting at the entrance of a sports hall used as a shelter" width="1400" height="933" loading="lazy" />
<figcaption>The end user often isn't holding the phone. Someone is reading it to them.</figcaption>
</figure>

---

## Listing without endorsing

In the first 48 hours, integrating with somebody's half-finished project feels slower than starting from scratch. But four teams with four collection-point maps produce four incomplete lists. AquíAyuda went the other way: it gathered collection points across the country from other sources, and named them. You can only do that if the layer below can be read, which is why something as boring as [Pereira Responde's documented API](https://pereiraresponde.co/api/docs) made me so happy.

I put most of my hours into [a directory](https://corag.org/ecosystem/) of all of them: what each one says about itself, its link, and whether we could confirm it had an API. I insisted on two things. First, that **listing is not endorsing**, and that the page say so. Describing a tool is not vouching for it. Second, that "no confirmed API" mean that we couldn't confirm one, and not that the team didn't have it. These were exhausted people doing the same work I was.

In September I closed this section with a doubt: I didn't know which of them would still be running in three months. As of December 16, eleven of the twenty-one were still doing what the directory said. What happened to the other ten is in [the next chapter](/blog/what-comes-next-after-the-earthquake/).

---

## What the AI did

There was a lot of talk about the speed, and it's true: whole applications appeared in a matter of hours. AI shortened the distance between someone thinking of a tool and the tool existing.

But nobody can prove that any of this software saved a life. Not Corag, not the others. Between August 15 and 16 the national count of missing people dropped from 320 to 143, and I'd love to claim a share of that. I can't. [The UNGRD, Colombia's national disaster agency, explained](https://www.infobae.com/colombia/2026/08/17/terremoto-en-colombia-ungrd-explica-la-reduccion-en-el-registro-de-fallecidos-y-desaparecidos/) that it was a cleanup: they cross-checked the reports against records from the prosecutor's office, the forensic institute and the rescue agencies, and duplicates came out. It did not mean that 177 people had been found alive. By that same evening the figure was a different one: 194.

Deciding what to build, what was true and who would answer for it if it was wrong stayed with us. Writing the code was the easy part.

---

## Resources

- [Corag's directory of aid tools](https://corag.org/ecosystem/)
- [Corag developer documentation: API, OpenAPI and MCP server](https://corag.org/developers/)
- [Pereira Responde API documentation](https://pereiraresponde.co/api/docs)
- [Cabuya, the protocol that lets aid apps read each other](https://cabuya.org/)
- [El Colombiano: how Gravitas organized and verified its reports](https://www.elcolombiano.com/tecnologia/plataforma-ia-organiza-ayudas-voluntarios-recursos-terremoto-colombia-KC39918222)
- [El País: nearly half the mobile antennas out of service](https://www.elpais.com.co/colombia/terremoto-en-colombia-casi-la-mitad-de-las-antenas-moviles-estan-fuera-de-servicio-estos-son-los-departamentos-mas-afectados-1143.html)
- [Colombian National Police: how to avoid scams during emergencies](https://www.eluniversal.com.co/sucesos/2026/08/14/terremoto-en-colombia-evite-estafas-en-emergencias-y-desastres-policia-da-estas-recomendaciones/)
