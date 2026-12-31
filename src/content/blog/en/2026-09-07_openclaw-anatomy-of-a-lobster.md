---
title: 'Anatomy of a Lobster: How OpenClaw Works Inside'
description: 'A tour of OpenClaw, organ by organ: the Gateway, the channels, the seven files of its mind (two are already gone), skills, the heartbeat and the sandbox.'
pubDate: '2026-09-07'
heroImage: '/images/blog/posts/openclaw-anatomy-of-a-lobster/hero-en.webp'
heroLayout: 'side-by-side'
tags: ["tech", "ai-agents", "openclaw", "claude"]
keywords: ['OpenClaw architecture', 'how OpenClaw works', 'OpenClaw workspace files', 'OpenClaw Gateway 18789', 'OpenClaw MCP servers', 'SOUL.md AGENTS.md USER.md MEMORY.md', 'HEARTBEAT.md and TOOLS.md retired', 'OpenClaw sandbox']
series: 'mastering-openclaw'
seriesOrder: 2
draft: true
---

In April I wrote that OpenClaw's mind lives in [seven text files](/blog/openclaw-your-assistant-your-machine-your-rules), and I named them one by one. Two of those seven no longer exist.

`TOOLS.md` was retired in July. `HEARTBEAT.md` went in November. Both died while this chapter sat in drafts, so I had to open the lobster again and see what else had moved in there.

If you're new here: OpenClaw is an open-source AI assistant that runs on your own computer and answers you in the chat apps you already use. You choose the model that does the thinking. The rest of the body is what we're about to open.

I mean the lobster part. Whenever I try to explain OpenClaw I end up talking about bodies: there's a shell, some nerves, some organs, two claws and a heartbeat. And every so often the animal climbs out of its own shell and keeps walking. The metaphor isn't perfect, but it keeps things in order better than a UML diagram would (my apologies to the engineers who wanted one).

I checked everything below against the documentation as it stood in late December 2026. With this project, the date is part of the fact.

---

## The shell: what the Gateway is

OpenClaw runs as one long-lived process on your machine: the **Gateway**. It owns the connections to WhatsApp, Telegram and the rest, the sessions, the rules about who talks to whom, and the web page you manage it from. You install it with `openclaw onboard --install-daemon`, it stays in the background, and it listens on `127.0.0.1:18789`, an address only your own computer can reach. If that process dies, the whole body dies.

<figure>
  <img src="/images/blog/posts/openclaw-anatomy-of-a-lobster/body-caparazon.webp" alt="Antique engraving of a scarlet lobster in profile. One plate of its shell stands open like a hinged hatch, showing gears, pipes and a small boiler inside." width="1400" height="933" loading="lazy" />
  <figcaption>One shell, and everything else lives inside it.</figcaption>
</figure>

The shell is also where trust ends. The docs put it in one line: [*"One trust boundary per Gateway."*](https://docs.openclaw.ai/gateway/security) Inside there's room for one person, or for a team whose members trust each other. If two people don't trust each other, they need two lobsters.

What I got wrong the first time was where the agent lives. I pictured it as another program, with the Gateway passing it messages through a pipe. But the agent that ships with it is [a loop running inside OpenClaw](https://docs.openclaw.ai/concepts/agent-runtimes): it takes the message, calls the model, runs whatever the model asks for, and goes around again. Back in March the docs still said that loop was derived from [pi-mono](https://github.com/openclaw/openclaw/blob/v2026.3.1/docs/concepts/agent.md), Mario Zechner's project; by December it was simply called `openclaw`. You can also swap it: plug in Claude CLI instead, for example, and then there is a separate process.

"Your machine, your rules" has some fine print. By default the Gateway [sends the project's foundation](https://docs.openclaw.ai/gateway/telemetry) a daily version check, an installation count and the outcome of updates. No messages or prompts go out, though an approximate location does get recorded. `update.checkOnStart: false` turns it off, and automatic updates along with it.

---

## The nerves: what happens when you write to it

A lobster doesn't have a brain like ours. It has ganglia, clusters of nerves spread through the body, and some of them form a [ring around the esophagus](https://en.wikipedia.org/wiki/Circumesophageal_nerve_ring). It thinks, quite literally, around its throat.

OpenClaw is uncomfortably similar: it only thinks when something comes in. Here's what happens when you text it "what do I have tomorrow?" on WhatsApp:

1. **The channel picks it up.** An adapter translates the WhatsApp message into something the Gateway understands.
2. **The doorman checks.** Is this number allowed? Is this a group where the agent has to be mentioned before it answers?
3. **Somebody sorts the mail.** One Gateway can host several agents, and a set of [routing rules](https://docs.openclaw.ai/channels/channel-routing) decides whose turn it is. There are nine, in order. I don't know them by heart either.
4. **The agent remembers who it is.** It loads its files, which are the next section, and the conversation so far.
5. **Model, tool, model.** The model asks to see the calendar, OpenClaw looks it up and hands back the result, and so on until there's an answer.
6. **It leaves the way it came in**, and the conversation is saved in that agent's own SQLite database.

<figure>
  <img src="/images/blog/posts/openclaw-anatomy-of-a-lobster/body-sistema-nervioso.webp" alt="Engraving of a lobster's head with very long antennae that end in an old telephone, a bell, a mailbox and a horn. The wires run to a ring of small switchboards around its throat." width="1400" height="933" loading="lazy" />
  <figcaption>Plenty of antennae, and a single ring that decides.</figcaption>
</figure>

The antennae are the channels, and the [catalog](https://docs.openclaw.ai/channels) lists 33: the ones you'd guess (WhatsApp, Telegram, Slack, Discord, iMessage) and some you wouldn't, like Twitch or plain SMS. Most are plugins you install separately.

One of those 33 is different: the chat in the admin page itself, the **Control UI**, which I call the dashboard. Channels show you what the agent tells you; in there you also see what it did without mentioning it. If you've never opened it, you know half of your agent.

---

## The seven files, minus two

The mind is a folder, `~/.openclaw/workspace`, full of Markdown files: plain text with a few marks for headings and lists. Any editor opens them. You could read them out loud.

The five that are [still alive](https://docs.openclaw.ai/concepts/agent-workspace):

**SOUL.md** is the personality: tone, limits, how it talks. The first time I edited it I changed two lines and the agent felt like somebody else, with the same model and the same memory. On Lex Fridman's podcast it was Lex who described it as [inspired by Anthropic's constitutional AI work](https://lexfridman.com/peter-steinberger-transcript/), the idea of giving a model a few written principles instead of a thousand rules.

**IDENTITY.md** is the name, the vibe and an emoji. It took me a while to see why that wasn't part of SOUL. One says how I behave; the other, what I'm called.

**USER.md** is you: your preferences, how you like to be spoken to, what you're working on. It has its own cap of 4,000 characters, so you have to sum yourself up.

**AGENTS.md** holds the working instructions: rules, priorities, what comes first. It's the same file name Codex and Cursor read in a code repository, and it's turning into a standard.

**MEMORY.md** is long-term memory, the curated kind: facts and decisions that should last. It loads only in your main conversation, never in groups, so your private life doesn't end up in a team thread. That makes perfect sense, and it still took me a while to work out why my agent turned forgetful on a Discord server.

<figure>
  <img src="/images/blog/posts/openclaw-anatomy-of-a-lobster/body-siete-organos.webp" alt="Antique plate of an open lobster seen from above. Inside are seven compartments: five hold small mechanical objects in scarlet and two are empty, only a dotted outline." width="1400" height="933" loading="lazy" />
  <figcaption>April's plate showed seven. Two are down to an outline.</figcaption>
</figure>

And the two that are gone.

**TOOLS.md** was always badly named. It didn't decide which tools the agent had (that lives in the configuration); it was notes on how to use them, along the lines of "we use ripgrep here, not grep". Since July 2026 those notes are a section of `AGENTS.md`. I summed it up wrong myself in the first chapter, where I said it held the agent's capabilities.

**HEARTBEAT.md** was the list of things to check when nobody was writing. What happened to it deserves its own section, further down.

---

## The claws: tools, skills and MCP

So far the animal only thinks. To touch the world it has three things.

**Tools** that come in the box: running commands, reading and editing files, browsing, sending messages, making images. There's nothing to install.

**[Skills](/blog/the-skill-layer/)**, which are instructions. A skill is a folder with a `SKILL.md` that explains how to do something, and the agent reads it when it needs to. You write them yourself or download them from [ClawHub](https://clawhub.ai/), the community registry. Careful with the second option. The [docs](https://docs.openclaw.ai/tools/skills) ask you to treat them as untrusted code and read them before enabling them, and that isn't paranoia: the previous chapter covers [ClawHavoc](/blog/openclaw-your-assistant-your-machine-your-rules/), the 341 malicious skills that turned up in that same registry.

**MCP servers**, which are other people's tools. [MCP](https://docs.openclaw.ai/cli/mcp) is a protocol that lets an agent use services it has never met, and connecting one takes a command:

```bash
openclaw mcp add memory --command npx --arg -y --arg @modelcontextprotocol/server-memory
```

It works in the other direction too. With `openclaw mcp serve`, Claude Code or any other client can read and answer your OpenClaw conversations. Your assistant becomes another assistant's tool. I'm not sure, but I think this is the claw that will grow the most; it reminds me of when webhooks showed up and suddenly any service could tell another one something.

<figure>
  <img src="/images/blog/posts/openclaw-anatomy-of-a-lobster/body-pinzas.webp" alt="Engraving of two lobster claws on a workbench. The big one is a screw press and the small one opens like a pocket knife with wrenches, scissors and a magnifying glass. A crab offers it a tool on loan." width="1400" height="933" loading="lazy" />
  <figcaption>Some come in the box, some are learned, and some are borrowed.</figcaption>
</figure>

(Yes, that's three families, and a lobster has two claws. I did say the metaphor wasn't perfect.)

---

## The heartbeat: an agent that wakes itself up

When Peter Steinberger told the story of OpenClaw at TED, he said the agent struck him as incredible and a little bit scary. Then he went on: [*"How can we make it more scary?"*](https://www.ted.com/talks/peter_steinberger_how_i_created_openclaw_the_breakthrough_ai_agent) His answer was the **heartbeat**: the agent would wake up on its own every so often to look at the email, the calendar, whatever was pending.

That's what separates it from a chat. A chat waits. This animal has a pulse.

<figure>
  <img src="/images/blog/posts/openclaw-anatomy-of-a-lobster/body-metabolismo.webp" alt="Engraving of a lobster asleep on a bed of seaweed, wearing a nightcap. In its open abdomen a pendulum clock keeps running, and one of its legs goes through a stack of letters in the dark." width="1200" height="800" loading="lazy" />
  <figcaption>Asleep, but going through the mail.</figcaption>
</figure>

For most of the year it was a special part, with its own file and its own rules, separate from scheduled tasks. In [version 2026.11.5](https://github.com/openclaw/openclaw/releases/tag/v2026.11.5), on November 17, that ended. It's now [one more automation](https://docs.openclaw.ai/gateway/heartbeat): it's called *Proactive check*, it runs every 30 minutes, and if its list is empty it skips the turn so you don't burn tokens.

On a fresh install, it also comes switched off. The feature that made the agent scarier now waits for you to turn it on.

Under the heartbeat sits everyday memory, one file per date (`memory/2026-12-25.md`). The agent doesn't carry them around. It searches them when it needs to, and reads only today's and yesterday's up front, when you start a clean conversation with `/new` or `/reset`.

---

## The molt: updating, and staying soft for a while

Lobsters don't grow little by little. The shell gets too small, they climb out, and they stay soft while the new one hardens, some [two to four weeks according to NOAA](https://www.fisheries.noaa.gov/national/outreach-and-education/fun-facts-about-luscious-lobsters), the US agency that studies the oceans. Meanwhile they eat the old one, to get the calcium back.

OpenClaw has a command for that: `openclaw doctor --fix`. If you have a `TOOLS.md`, it archives the file and moves what's yours into `AGENTS.md`. If you have a `HEARTBEAT.md`, it keeps a copy and turns the instructions into an automation. It eats the old shell.

<figure>
  <img src="/images/blog/posts/openclaw-anatomy-of-a-lobster/body-muda.webp" alt="Engraving of a bright scarlet lobster climbing out of its old shell, which is grey and mended with patches and bolts. On the table there is a plate with a piece of the old shell, a napkin and cutlery." width="1400" height="933" loading="lazy" />
  <figcaption>The old shell doesn't get thrown away. It's dinner.</figcaption>
</figure>

The part that's easy to get backwards is how hard the new one comes. Out of the box, OpenClaw has [the sandbox and command approvals turned off](https://docs.openclaw.ai/start/why-openclaw). The agent runs with your permissions, on your computer. (The sandbox is a separate room for running commands, away from the rest of your machine.) The project doesn't hide it: it describes the default as a trusted assistant for a single operator, and says hardening is configuration you do on purpose.

If anybody else can write to your agent, this is where I'd start:

- **[The sandbox](https://docs.openclaw.ai/gateway/sandboxing) in `non-main` mode.** Your main conversation stays on your machine; every other one, groups included, runs inside a container.
- **Fewer claws for whoever reads strangers' content.** The [permissions guide](https://docs.openclaw.ai/gateway/security/tool-permissions) recommends taking away that agent's automations, its control over the Gateway and its ability to open other sessions.
- **`openclaw security audit`**, which goes over your install and tells you where it's soft.

Even with all of that, it isn't meant for putting strangers in the same Gateway, and it doesn't claim to be. I think that's the right call. A personal assistant that tries to belong to everybody stops being personal.

---

## What I've touched myself

I've been running OpenClaw for a few months, and the first thing I changed was `SOUL.md`, twice. Then I added two skills from ClawHub and wrote one of my own. Then I connected a context7 MCP server, because I got tired of pasting documentation. I open the dashboard once a week, at most.

I haven't touched the sandbox. Yes, I know what the previous section says.

That's what I like about this body: you can operate on it without being a surgeon. Changing its character takes two lines of text. Teaching it something means writing a page. And when the shell gets too small again, because it will, one of these five files will probably be gone too.

At least I know what I'll be correcting.

---

## Resources

- [OpenClaw documentation](https://docs.openclaw.ai/): the starting point
- [Gateway architecture](https://docs.openclaw.ai/concepts/architecture): what connects to what
- [The agent loop](https://docs.openclaw.ai/concepts/agent-loop): what happens on each turn, in detail
- [The workspace files](https://docs.openclaw.ai/concepts/agent-workspace): the full list, including the ones I left out
- [Memory](https://docs.openclaw.ai/concepts/memory): what loads, when, and how it's searched
- [Heartbeat migration](https://docs.openclaw.ai/gateway/heartbeat): if you're coming from a version before November 2026
- [Security](https://docs.openclaw.ai/gateway/security): the trust model and the hardened setups
- [The talk for this series](/slides/openclaw-your-assistant-your-machine-your-rules): the spoken version of the first chapter
