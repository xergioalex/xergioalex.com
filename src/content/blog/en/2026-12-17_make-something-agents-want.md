---
title: "Make Something AI Agents Want"
description: "AI agents crowd online stores, but they barely buy. Why that happens, who shuts the door on them, and how to get a normal website ready for their visits."
pubDate: "2026-12-17"
heroImage: "/images/blog/posts/make-something-agents-want/hero.webp"
heroLayout: "banner"
tags: ["tech", "personal", "ai-agents", "cloudflare"]
keywords: ["make something agents want", "AI shopping agents", "what is agentic commerce", "agentic commerce 2026", "how to make a website agent ready", "AI agent traffic 2026", "x402 agent payments", "what is WebMCP"]
series: "working-with-agents"
seriesOrder: 9
draft: true
---

In October, Maia Bittner urgently needed new windshield wipers. Bittner runs product at a fintech, and instead of going out to find them, asked Muse, Meta's personal agent, to buy them from AutoZone. About 17 hours later, Muse came back with news: AutoZone had canceled the order over an unspecified error. It also had some advice: *"Honestly, the most reliable path now is you ordering on Amazon yourself."*

A shopping agent telling its owner to do the shopping. And it pointed to Amazon, which had shut Muse out in September. [CNBC told the story](https://www.cnbc.com/2026/11/27/ai-shopping-agents-retailer-blocks.html) on Black Friday itself.

Six months earlier, that shopper was the future of the internet.

## The motto, with one word changed

On April 27, Y Combinator published one of its requests for startups, "Software for Agents", written by [Aaron Epstein](https://www.ycombinator.com/people/aaron-epstein). It opens like this: *"The next trillion users on the internet won't be people. They'll be AI agents."*

I [went through YC](/blog/how-we-got-into-y-combinator/), so I recognized the house motto in there. The original is *"Make something people want"*, and Paul Graham says [they came up with it](https://paulgraham.com/good.html) about a month after starting. In Epstein's video, one word is different.

<figure>
  <img src="/images/blog/posts/make-something-agents-want/figure-yc-tweet.webp" alt="Screenshot of Y Combinator's post on X from April 27, 2026, titled 'Software for Agents' and crediting Aaron Epstein, with a video still captioned 'make something agents want.'" width="960" height="1058" loading="lazy" />
  <figcaption>YC's request, with the motto in the video's subtitle. <a href="https://x.com/ycombinator/status/2048834309994565832">Original post</a>, April 27, 2026.</figcaption>
</figure>

Two days later, Cloudflare announced that agents could be its customers: open an account, pay for a subscription, register a domain and walk out with a token to deploy code. The human grants permission and accepts the terms of service. The agent does the rest, with [a default limit of $100 a month per provider](https://blog.cloudflare.com/agents-stripe-projects/), in case it gets excited.

<figure>
  <img src="/images/blog/posts/make-something-agents-want/figure-cloudflare-tweet.webp" alt="Screenshot of Cloudflare's April 29, 2026 post on X announcing that agents can now be Cloudflare customers: they can create an account, start a paid subscription, register a domain and get an API token to deploy code." width="960" height="908" loading="lazy" />
  <figcaption>Two days later, Cloudflare. <a href="https://x.com/Cloudflare/status/2049545195914498139">Original post</a>, April 29, 2026.</figcaption>
</figure>

That was eight months ago, and since then plenty of big companies have shipped a wallet, a protocol or an agent that shops. I could list them all, but I'm more interested in something else: what agents have wanted so far, and what they've had trouble getting. The short version: they're already customers of developer tools, and in stores they look a lot and buy almost nothing.

## Where the agent is already a customer

In the terminal, the text window where programmers work, they've won. Wrangler is Cloudflare's command-line tool. In March 2026 agents already accounted for a quarter of its use; a year before, it was under 10%. By late September, [48%](https://blog.cloudflare.com/cloudflare-cf-cli-launch/).

Stripe sees something similar: in June, agents were already [nearly 40% of the traffic to its docs](https://stripe.com/blog/stripe-projects-adds-new-agents-providers-developer-controls). You write a guide picturing a developer with a coffee next to the keyboard, and four in ten visits don't drink coffee.

The clearest example is also the smallest. Since November, an agent can use [Brave's search API](https://brave.com/blog/search-api-agentic-payments/) without an account. It makes the request, the server answers with a 402 code ("payment required") and a price, the agent pays half a cent and repeats the request with the receipt. The protocol is called x402, and it involves no signup, no confirmation email and no Pro plan. In March [I wrote about that 402 code](/blog/the-agent-economy/), which had spent more than thirty years reserved for future use. It has a use now.

There is a simple explanation for why developer tools are ahead: they were already text. A command, a page of docs and an error that explains what went wrong work as well for a program as for a person. Nobody had to invent a new shop for agents. They walked into the one that was there.

Buying windshield wipers is another story.

## They look a lot and buy a little

When an agent searches, chooses or pays for you, people call it *agentic commerce*. Salesforce measured Cyber Week, the week of Black Friday, and found that [nearly a third of visits](https://www.salesforce.com/news/press-releases/2026/12/03/cyber-week-results-2026/) to brand websites weren't human. That covers bots of every kind, not only agents with a shopping list. Still, it's a lot of people on the street, or a lot of something.

Bain, meanwhile, estimates that purchases made by agents are [0.4% of transactions](https://www.cnbc.com/2026/11/27/ai-shopping-agents-retailer-blocks.html) in global e-commerce, and 0.2% of the value.

<figure>
  <img src="/images/blog/posts/make-something-agents-want/diagram-visits-vs-purchases-en.webp" alt="Three bars on the same scale from zero to one hundred percent: nearly a third of visits to brand websites are not human, against 0.4% of transactions and 0.2% of purchase value made by agents." width="1600" height="900" loading="lazy" />
  <figcaption>Three measurements from different sources, on the same scale. The first is from Cyber Week; the other two are Bain's estimate for global e-commerce.</figcaption>
</figure>

It's clearer in dollars. From Black Friday to Cyber Monday, agents placed [about $20 million in orders](https://qz.com/ai-agents-placed-20-million-orders-black-friday-cyber-monday-120126) through Link, Stripe's wallet. Over the same days a year earlier, more than $40 billion went through Stripe. That's five cents for every hundred dollars. Stripe's head of economic research called it *"a three-month-old technology"*.

<figure>
  <img src="/images/blog/posts/make-something-agents-want/window-shoppers.webp" alt="Dozens of small robots press their faces against the lit windows of a night market while a shopkeeper looks into an almost empty cash box." width="1400" height="933" loading="lazy" />
  <figcaption>A full street, and one coin in the box.</figcaption>
</figure>

Why so much looking and so little buying? I see three reasons, and the first two are easy to understand.

They still get it wrong. Visa sent 22 agents to find a TV, a laptop and a hair appliance, 15 trips each, and [they got it right about 57% of the time](https://fortune.com/2026/11/05/ai-agents-shopping-ranking-best-agent/). That's finding the right product; paying for it is a separate problem. A friend who gets half your errands right is a good friend, but you don't hand over your card.

And people aren't handing over the card. In [Visa's own survey](https://investor.visa.com/news/news-details/2026/New-Visa-Research-Finds-Consumer-Trust-is-Accelerating-the-Path-to-Agentic-Commerce/default.aspx) of US consumers, 72% had used an AI assistant and only 23% trusted generative AI to handle their payments.

The third reason is that a lot of shops won't let them in.

## Who shuts the door on agents, and who opens it

Amazon blocked Muse in September and Grok Bot, xAI's agent, in October. Its fight with Perplexity goes back further: in March it won [a temporary court order](https://www.cnbc.com/2026/03/10/amazon-wins-court-order-to-block-perplexitys-ai-shopping-agent.html) to keep Comet, the browser with an agent inside, off its site, and in August [an appeals court threw it out](https://www.engadget.com/2230471/perplexity-has-successfully-overturned-amazons-injunction-on-its-ai-shopping-bot/). The case is still open, but the court's reasoning is worth a long think: the one entering Amazon isn't Perplexity, it's the person using Comet.

That's the whole argument. If my agent walks into your shop, did I walk in, or did a robot? To the site owner, [it all shows up as automated traffic](https://blog.cloudflare.com/personal-agents-visibility-control/). Some doors are even closed by accident: when OpenAI introduced its wallet in November, it warned that some sites [might block purchases unintentionally](https://openai.com/index/introducing-chatgpt-wallet/). Years of bot defenses, working the way we set them up.

<figure>
  <img src="/images/blog/posts/make-something-agents-want/closed-shutter.webp" alt="A robot with a backpack and a shopping list waits in front of a closed shutter, while at the next stall a shopkeeper opens up for another robot." width="1400" height="933" loading="lazy" />
  <figcaption>Same market, same night. It depends on which stall you walk up to.</figcaption>
</figure>

On WhatsApp, the regulators have already stepped in. Meta had shut out other companies' assistants while giving its own a prominent spot. The European Commission [ordered it to open up in June](https://thenextweb.com/news/eu-meta-whatsapp-ai-rivals-interim-order), and on December 14 the UK's competition authority [did the same for the United Kingdom](https://www.gov.uk/government/news/cma-orders-meta-to-allow-rival-ai-agents-access-to-whatsapp). These are interim measures and the investigations go on, but there are now authorities defending a bot's way into a chat.

Others opened up without being told to. In October, Commerce.com turned on WebMCP across [almost 100,000 storefronts](https://blog.cloudflare.com/webmcp-commerce/). WebMCP is a browser standard, still experimental, that lets a page tell an agent what it can do there ("this is how you search for a product") instead of leaving it to guess which button is which. The announcement opens by poking a little fun at the whole thing: AI can write code and pass the bar exam, *"but it still struggles to buy a pair of shoes online."*

## And who gets the bill?

Those of us who sell software by subscription have our own version of this problem. The normal thing has been to charge by the seat: this many people, this much a month. In August, Cloudflare wrote that *"seat-based models do not work when the user is a program"*, in [a post](https://blog.cloudflare.com/the-agentic-internet) that also sells the alternative. Microsoft sees it differently: Agent 365, its product for managing agents, [is licensed per user](https://www.microsoft.com/licensing/faqs/122), and the agents don't need a license of their own.

One of them is going to be wrong. I would charge for usage, because an agent can do in an hour what a person does in a month, or never come back. I'll give Microsoft this much: you can explain a seat to a finance manager. Try explaining eleven thousand calls.

## How to get a normal website ready for agents

This blog is my stall in the market. It doesn't sell anything, so my version is modest: an agent should be able to come in, read, and understand what's here. In April, [isitagentready.com](https://isitagentready.com/), the Cloudflare tool that checks for this, gave it [33 out of 100](/blog/aeo-reaching-100-isitagentready/). I worked until it said 100, and then they changed the exam. It went from 8 checks to 24. On December 16 I ran it again: 15 pass, 6 count as neutral and 3 fail. One of the failures checks for something that was three weeks old.

The score will keep moving. The order of the work, not so much. If you have a normal website and a free afternoon, I'd go in this order:

1. **See who's visiting.** Separate agents from people in your logs. Without that, everything else is faith.
2. **Give them text.** A Markdown version of each page, and errors that say what went wrong and what to do.
3. **Put up a sign.** The [`.well-known/` folder](/blog/aeo-well-known-field-guide/) is where an agent looks for what you offer and how to use it.
4. **Give them a small key.** A token with limited permissions and a spending cap, instead of a signup form.
5. **Charge by the call**, if you charge.

The first three are good for people too. If agents go out of fashion tomorrow, you're left with a better documented site.

## Before the street fills up

By YC's [Fall list](https://web.archive.org/web/20261004192128/https://www.ycombinator.com/rfs), "Software for Agents" was gone. In [the Winter 2027 one](https://www.ycombinator.com/rfs), agents get a single sentence, inside an idea about government benefits. Maybe the fashion passed, or maybe nobody needs to ask for it anymore.

To me, the distance between how much they look and how much they buy is good news for those of us who build. If agents already bought at the rate they visit, every stall in the market would have an owner. They don't yet. There's time to learn what this customer wants, and the method is as old as shopkeeping: see what they're trying to do, where they get stuck, and fix that.

Windshield wipers would be a start.

---

## Resources

- [CNBC: AI shopping agents hit retailer blocks](https://www.cnbc.com/2026/11/27/ai-shopping-agents-retailer-blocks.html), with the windshield wipers and Bain's estimate.
- [YC: Software for Agents](https://web.archive.org/web/20260610115739/https://www.ycombinator.com/rfs), the original request, archived in June 2026.
- [Paul Graham: Be Good](https://paulgraham.com/good.html), where "Make something people want" is explained.
- [Cloudflare: The Internet has a second audience](https://blog.cloudflare.com/agentic-web), its 2026 measurement: more than half of internet traffic is no longer human.
- [TRM Labs: Who's Actually Paying?](https://www.trmlabs.com/trm-tech-blog/whos-actually-paying-measuring-ai-agent-payments-onchain), on why counting x402 payments isn't the same as counting agents.
- [UK competition authority: AI agents and consumer law](https://www.gov.uk/government/publications/complying-with-consumer-law-when-using-ai-agents), for anyone putting an agent in front of customers.
