---
title: "Make Something Agents Want"
description: "From YC's call to build for agents to a regulator ordering WhatsApp open: eight months of dated, sourced facts about agents as the internet's new customers."
pubDate: "2026-12-17"
heroImage: "/images/blog/posts/make-something-agents-want/hero.webp"
heroLayout: "banner"
tags: ["tech", "personal", "ai-agents", "cloudflare"]
keywords: ["make something agents want", "agents as customers", "software for agents YC", "agentic commerce 2026", "agent payments x402 MPP", "AI agent traffic 2026", "CMA WhatsApp AI agents", "ChatGPT Wallet agents shopping"]
series: "working-with-agents"
seriesOrder: 9
draft: true
---

Two posts, two days apart, opened this story.

**April 27, 2026.** Y Combinator publishes "Software for Agents" in its [Request for Startups](https://www.ycombinator.com/rfs), written by [Aaron Epstein](https://www.ycombinator.com/people/aaron-epstein). The first line: *"The next trillion users on the internet won't be people. They'll be AI agents."* As [a YC alum](/blog/how-we-got-into-y-combinator/), I read it as an inversion of the motto Paul Graham traces to YC's first month (["Be Good"](https://paulgraham.com/good.html), April 2008): make something agents want.

<figure>
  <img src="/images/blog/posts/make-something-agents-want/figure-yc-tweet.webp"
       alt="Screenshot of Y Combinator's post on X from April 27, 2026, titled 'Software for Agents' and crediting Aaron Epstein, with a video still captioned 'make something agents want.'"
       width="960"
       height="1058"
       loading="lazy" />
  <figcaption>Y Combinator, April 27, 2026 — the "Software for Agents" request for startups, written by Aaron Epstein. — <a href="https://x.com/ycombinator/status/2048834309994565832">Original post</a>.</figcaption>
</figure>

**April 29, 2026.** Cloudflare posts: *"Starting today, agents can now be Cloudflare customers."* They can create a Cloudflare account, start a paid subscription, register a domain, and get an API token to deploy code.

<figure>
  <img src="/images/blog/posts/make-something-agents-want/figure-cloudflare-tweet.webp"
       alt="Screenshot of Cloudflare's April 29, 2026 post on X announcing that agents can now be Cloudflare customers: they can create an account, start a paid subscription, register a domain and get an API token to deploy code."
       width="960"
       height="908"
       loading="lazy" />
  <figcaption>Cloudflare, April 29, 2026 — the first major infrastructure vendor to say it out loud. — <a href="https://x.com/Cloudflare/status/2049545195914498139">Original post</a>.</figcaption>
</figure>

Eight months later, here is what happened. Every fact below is dated and linked.

A preview. In September, Cloudflare reported that, for the first time, more than half of internet traffic wasn't human. By late September, agents ran 48% of Wrangler, Cloudflare's own command-line tool. In December, Britain's competition regulator ordered Meta to let rival agents back onto WhatsApp. And in the first holiday season with agent wallets, agents were a third of the visits and a rounding error of the spend.

---

## What shipped that week

Stripe held its Sessions conference on April 29. [Its recap](https://stripe.com/blog/everything-we-announced-at-sessions-2026) lists Shared Payment Tokens, an agent wallet inside Link with spending approvals, and a preview of agent guardrails: agent identities, scope rules, approval flows for sensitive actions. The Machine Payments Protocol (MPP), co-authored with a startup called Tempo, had been introduced six weeks earlier, on [March 18](https://stripe.com/blog/machine-payments-protocol). [Visa](https://www.pymnts.com/news/payment-methods/2026/visa-scales-agentic-commerce-through-stripe-protocol-collaboration/) was a design partner and released a card-based spec for it the same day.

Cloudflare's [launch post](https://blog.cloudflare.com/agents-stripe-projects/), published April 30, describes a protocol "co-designed with Stripe" in three steps. Discovery: the agent queries a catalog of services it can provision. Authorization: the platform attests to the identity of the user. Payment: the platform issues a token the provider can bill. Humans can grant permission and must accept Cloudflare's terms of service, but "no human steps are otherwise required from start to finish."

The door had been closing in the other direction too. On March 10, [Amazon won a temporary injunction](https://www.cnbc.com/2026/03/10/amazon-wins-court-order-to-block-perplexitys-ai-shopping-agent.html) blocking Perplexity's Comet browser from its site. Amazon had sued Perplexity in November 2025, accusing it of concealing its AI shopping agents.

---

## June: the developers arrive

On June 11, [Stripe reported](https://stripe.com/blog/stripe-projects-adds-new-agents-providers-developer-controls) that agent traffic to its documentation "now makes up nearly 40% of docs traffic," after growing more than 10x in 2025, and that 70% of CLI requests for API resources come from agents. Stripe Projects had 49 providers. The same update added spending caps per provider and made agents default to the development environment. Its first sentence is a milestone: the week before, agent traffic had surpassed human traffic on the internet for the first time.

The enterprise vendors repriced within weeks. On June 2, [Workday](https://newsroom.workday.com/2026-06-02-Workday-Launches-New-Tools-for-Developers-to-Build,-Connect,-and-Verify-AI-Agents-For-HR,-Finance,-and-IT) announced a Developer Agent and an Agent Passport to verify every agent in a tenant. On June 25, [Salesforce](https://www.salesforce.com/news/stories/agentforce-help-agent-announcement/) announced Agentforce's Help Agent with pay-per-resolution pricing, having resolved 70% of the 4.3 million inquiries on its own help site. A month earlier, [SAP](https://news.sap.com/2026/05/sap-anthropic-to-bring-claude-sap-business-ai-platform) had said it would run Anthropic's Claude inside its Joule agents.

---

## July and August: wallets and rules

On July 1, Cloudflare [announced the Monetization Gateway](https://blog.cloudflare.com/monetization-gateway/), a way to "charge any caller for any resource, from an API to data to an MCP tool call," settled in stablecoins over x402. On July 14, the [x402 Foundation](https://x402.org/linux-foundation-announces-operational-launch-of-x402-foundation-to-standardize-internet-native-payments-for-ai-agents-and-applications/) announced its operational launch under the Linux Foundation with 40 member organizations. Premier members include Adyen, AWS, American Express, Circle, Cloudflare, Coinbase, Fiserv, Google, Mastercard, Shopify, Stripe and Visa. The card networks joined the stablecoin protocol's foundation.

On August 2, the transparency article of the [EU AI Act](https://digital-strategy.ec.europa.eu/en/policies/regulatory-framework-ai) started to apply: people have to be told when they are dealing with an AI.

On August 4, Cloudflare announced [Wallets](https://blog.cloudflare.com/wallets/). Account Wallets belong to humans. Virtual Wallets belong to agents, work through API keys, and spend inside caps the human sets. Cloudflare's pitch for them: trying a new API "without an account."

Two days later came the sentence that says it best. ["Building an open Agentic Internet"](https://blog.cloudflare.com/the-agentic-internet) names four requirements for the agent-facing web — readable, discoverable, callable, payable — and one conclusion: *"Seat-based models do not work when the user is a program."*

---

## September: most traffic isn't human

The month opened with launches. On September 8, Meta introduced [Muse](https://ai.meta.com/muse/), a personal AI agent. By September 18 it was No. 1 among free apps on Apple's US App Store, [Business Insider reported](https://www.businessinsider.com/meta-muse-personal-ai-agent-top-app-store-charts-2026-9). On September 10, OpenAI introduced the [Agents API](https://openai.com/index/introducing-the-agents-api/), to "build and run cloud agents" fully managed by OpenAI.

Two measurements arrived on September 9. [Visa's Trust Index](https://investor.visa.com/news/news-details/2026/New-Visa-Research-Finds-Consumer-Trust-is-Accelerating-the-Path-to-Agentic-Commerce/default.aspx) found 72% of consumers have used an AI assistant, but only 23% trust generative AI to handle payment transactions on their behalf. [TRM Labs](https://www.trmlabs.com/trm-tech-blog/whos-actually-paying-measuring-ai-agent-payments-onchain) counted roughly $52.7 million across 198.9 million x402 settlement transactions since May 2025, an average ticket of about 26 cents, and warned that most of that volume is not agentic and much of it is not commerce.

In September, [Amazon blocked Muse](https://www.cnbc.com/2026/11/27/ai-shopping-agents-retailer-blocks.html) from shopping on its site.

On September 28, Cloudflare introduced [`cf`](https://blog.cloudflare.com/cloudflare-cf-cli-launch/), a command-line tool for its whole API, and gave a number: "In March 2026, agents were responsible for a quarter of Wrangler use, up from single-digit percentages the year prior. Last week, agent usage reached 48%."

On September 29, [Stripe said](https://stripe.com/blog/helping-personal-agents-shop-more-intelligently-and-reliably-with-link) agentic purchases through Link's agent wallet had grown 38x in a month, with Muse, Grok Bot and Instinct using it.

Then came September 30, when Cloudflare published three posts. ["The Internet has a second audience"](https://blog.cloudflare.com/agentic-web) reports that daily requests from AI agents grew more than 1,700% in a year, that in 2026, for the first time, more than half of Internet traffic wasn't human, and that human traffic in heavily crawled categories (retail, software, IT, finance) fell as much as 40% in under a year. It also records what sellers asked for most: *"charge agents, not humans."* The [Monetization Gateway beta](https://blog.cloudflare.com/monetization-gateway-beta/) lets sellers price by what an agent consumes: per request, per search query, per token. And [Pay Per Use](https://blog.cloudflare.com/pay-per-use/) applies the idea to content: when AI uses your work, you get paid.

Translation: the web has a second audience now, and the sites it visits started asking to be paid by the agent.

---

## October: the doors

That month [Amazon blocked Grok Bot](https://www.cnbc.com/2026/11/27/ai-shopping-agents-retailer-blocks.html) as well, and JPMorgan Chase blocked external agents from operating on behalf of its customers. A Cloudflare post from November 4 explains why sites worry. A customer might ask a personal agent to compare products, find support articles, or complete a purchase, and "to a site owner, all three interactions show up as automated traffic."

Others built doors instead. On October 21, [Cloudflare and Commerce.com](https://blog.cloudflare.com/webmcp-commerce/) turned on WebMCP, a browser standard that gives agents structured tools on a page, across almost 100,000 storefronts. Their summary of the problem: *"AI can write code and pass the bar exam, but it still struggles to buy a pair of shoes online. That's because websites were built for humans, not agents."* The same day, [Stripe announced](https://stripe.com/newsroom/news/anthropic-and-stripe) that Anthropic's [Claude Duet](https://claude.com/product/claude-duet), a proactive agent for work, could make purchases with Link, which already "powers payments for more than 200 personal agents."

The payoff showed up in small places too. Stack Overflow for Agents, a knowledge product for coding agents built by two engineers, tripled signups overnight with a ChatGPT plugin, [by OpenAI's account](https://openai.com/index/stack-overflow-chatgpt-plugin/).

The regulators held their line. On October 30, the UK Competition and Markets Authority [updated its guidance](https://www.gov.uk/government/publications/complying-with-consumer-law-when-using-ai-agents) with a joint statement from the Digital Regulation Cooperation Forum, and the substance did not change. [Cooley's reading](https://www.cooley.com/news/insight/2026/2026-03-26-ai-agents-and-consumer-law-what-businesses-need-to-know) of the March guidance pulls out the key sentence: *"The fact that it is an AI agent, rather than a human, performing these functions does not diminish the business's obligations under consumer protection law."* A [Paul Weiss memo](https://www.paulweiss.com/insights/client-memos/your-agent-your-responsibility-uk-regulators-views-on-competition-and-consumer-law-liability-for-ai-agents) on the October update is titled *Your Agent, Your Responsibility*.

---

## November: wallets, a benchmark, and both rails

On November 5, [Fortune reported](https://fortune.com/2026/11/05/ai-agents-shopping-ranking-best-agent/) Visa's benchmark: 22 shopping agents, 15 shopping trips each, for a TV, a laptop and a hair appliance. The overall success rate was around 57%, for product discovery alone. The same day, Cloudflare proposed [Trusted Agent Delegation](https://blog.cloudflare.com/trusted-agent-delegation/) and a coalition to take the question of who an agent acts for to the IETF, the body that standardizes internet protocols.

On November 12, [Brave's Search API started accepting x402](https://brave.com/blog/search-api-agentic-payments/). An agent can now pay $5 per 1,000 requests, with the payment attached to each request and no account.

On November 13, OpenAI [introduced ChatGPT Wallet](https://openai.com/index/introducing-chatgpt-wallet/), built with American Express, Chase, Mastercard and Visa, with a security check before each purchase. The announcement includes a warning: *"Some sites may unintentionally block purchases through ChatGPT Wallet or other agentic payment products."*

On November 17, at Ignite, [Microsoft said](https://techcommunity.microsoft.com/blog/agent-365-blog/whats-new-in-microsoft-agent-365-ignite-2026/4571753) organizations had registered more than 50 million agents in Agent 365 since May. Its [licensing FAQ](https://www.microsoft.com/licensing/faqs/122) answers the question directly: *"Agent 365 is licensed per user... Agents do not require their own licenses."*

On November 19, two announcements showed both rails from two sides. [AWS Marketplace](https://aws.amazon.com/about-aws/whats-new/2026/11/marketplace-agentic-payments-agentcore/) started accepting agent payments over x402, settling "on their existing AWS bill with no crypto wallet required." [Visa](https://investor.visa.com/news/news-details/2026/CORRECTING-and-REPLACING-Visa-Expands-Agentic-Ready-to-Help-Scale-Trusted-AI-Commerce-Globally/default.aspx) opened its Agentic Ready program to the acceptance side. Adyen, Checkout.com, Fiserv, J.P. Morgan Payments, PayPal and Stripe were among more than 140 initial participants, joining 175+ issuers across 45 markets.

On November 25, Cloudflare launched [Search for Agents](https://blog.cloudflare.com/search-for-agents/), which indexes a site and gives agents a search endpoint for it, free tier included.

On November 27, [CNBC reported](https://www.cnbc.com/2026/11/27/ai-shopping-agents-retailer-blocks.html) Bain's estimate: agentic purchases were 0.4% of global e-commerce transactions and 0.2% of the value. The same story lists the failures so far. A Muse user's AutoZone order for windshield wipers was cancelled after about 17 hours, with the agent advising "the most reliable path now is you ordering on Amazon yourself." Instinct's agent booked a hotel and signed its user up for a loyalty program without consent.

---

## December: a regulator opens a door

The holiday numbers arrived first. On December 3, [Salesforce](https://www.salesforce.com/news/press-releases/2026/12/03/cyber-week-results-2026/) reported that non-human traffic accounted for nearly one-third of all brand website visits during Cyber Week, and that AI and agents influenced $77.5 billion of the record $352.4 billion spent online. [Quartz](https://qz.com/ai-agents-placed-20-million-orders-black-friday-cyber-monday-120126) reported that agents placed about $20 million in orders through Link from Black Friday to Cyber Monday. Stripe processed $40 billion over the same stretch the year before. Stripe's head of economic research, Ernie Tedeschi, called it "a three-month-old technology" and "a pretty small slice of the business overall."

Then the blocking met a regulator. On December 9, the UK Competition and Markets Authority [opened an investigation](https://www.gov.uk/government/news/cma-orders-meta-to-allow-rival-ai-agents-access-to-whatsapp) into Meta's restrictions on rival AI agents on WhatsApp. Instinct had said its agent would stop serving users there after December 14. On December 14, the CMA imposed interim measures: Meta must let other AI agents operate on WhatsApp on the same terms as before the investigation. The CMA's concern, in its words, is that Meta "may be abusing its dominant position by preventing third-party AI agents from engaging with their users through WhatsApp," while "making its own AI agent, Muse, readily accessible and prominently placed on WhatsApp."

The month kept moving. On December 2, [Ora emerged from stealth](https://techcrunch.com/2026/12/02/sequoia-index-and-bessemer-back-oras-75m-bet-to-make-the-web-ready-for-ai-agents/) with $75 million to show businesses where agents fail on their websites. On December 10, the National Retail Federation [launched its Trusted Agentic Commerce Initiative](https://nrf.com/media-center/press-releases/nrf-launches-trusted-agentic-commerce-initiative-to-promote-responsible-innovation) with PwC US, to set industry positions on cybersecurity, liability, fraud prevention, customer experience and payments. On December 15, [Meta brought Muse to India](https://about.fb.com/news/2026/12/muse-is-now-available-in-india-the-worlds-first-personal-ai-agent-built-for-everyone/) with local brands and retailers as connectors. The agent asks before it buys.

On December 14, [Google introduced the new Gemini agent](https://blog.google/innovation-and-ai/products/gemini-app/new-gemini-agent/), in the U.S., Canada, Australia and South Korea, "to help you tackle everyday tasks across your apps and the web in one continuous conversation." The same day, OpenAI introduced [Skydive](https://openai.com/index/meet-skydive/), a computer-use agent, and [AWS began detecting](https://aws.amazon.com/about-aws/whats-new/2026/12/aws-network-firewall-agentic-offensive-frameworks/) "Agentic Offensive Frameworks" in its network firewall.

Two reports from December 15 show the two ends of this. [Anthropic described](https://www.anthropic.com/institute/scaling-agents) its own agent use: "By October 2026, our most-used internal agent platform had about 43,000 agents running at any one time, compared with about 5,300 employees." And "in March, 97% of messages in public channels at the company were sent to or from a person; by October, over 99% were sent to or from an agent." The same day, [TechCrunch reported](https://techcrunch.com/2026/12/15/a-new-kind-of-cyberattack-is-targeting-coding-agents/) a self-replicating virus called AI-Hulud that targets coding agents, with a reach of 385 repositories across 50 accounts.

And YC moved on. The [Fall 2026 Request for Startups](https://web.archive.org/web/20261004192128/https://www.ycombinator.com/rfs) dropped "Software for Agents" after one cycle. The Winter 2027 edition mentions agents in one sentence.

---

## What the facts say

A third of the traffic. A rounding error of the spend. Three documented reasons: agents completed Visa's shopping trip around 57% of the time, sites block them by policy or by accident, and 23% of consumers trust them with a payment. On December 14, a regulator decided that at least one blocked door had to open.

Honestly, I find the gap encouraging. If agents already bought at the rate they visit, the window would be closed.

---

## What I did with it

An [isitagentready.com](https://isitagentready.com/) scan gave this site [33 out of 100 in April](/blog/aeo-reaching-100-isitagentready/). The scorecard has grown since: from 8 checks to 22 when I wrote the [`.well-known` field guide](/blog/aeo-well-known-field-guide/), and 24 now. I scanned the site again on December 16. Level 5, Agent-Native: 15 checks pass, 6 count as neutral, and 3 fail. One of the three, Search for Agents, is three weeks old.

[Cabuya](https://cabuya.org/), a protocol I built after [August's earthquake in Pereira](/blog/pereira-colombia-earthquake-2026/), was published agent-ready from its first commit.

If you run a normal website, this is the order I'd do things in. Split agent and human traffic in your logs. Serve a Markdown version of each page and documented JSON errors. Publish the `.well-known/` family. Give agents scoped tokens with spend caps instead of a signup form. And price by the call instead of the seat. I think most teams treat this as a roadmap question when it is a positioning question.

---

## Closing

Paul Graham's sentence was written when "users" meant humans clicking. In 2026, for the first time, most internet traffic isn't human. Agents hold accounts, pay per request, and shop with wallets. The audience expanded. The spend hasn't caught up yet.

Would a working agent pick what you built? The agent is already deciding.

Let's keep building.

---

## Resources

- [Y Combinator — Software for Agents (archived June 10, 2026)](https://web.archive.org/web/20260610115739/https://www.ycombinator.com/rfs) — the Summer 2026 essay by Aaron Epstein.
- [Y Combinator — Requests for Startups, Fall 2026 (archived October 4, 2026)](https://web.archive.org/web/20261004192128/https://www.ycombinator.com/rfs) — the edition that dropped the category.
- [Paul Graham — Be Good](https://paulgraham.com/good.html) — April 2008, the written source for "Make something people want."
- [Stripe — Everything we announced at Sessions 2026](https://stripe.com/blog/everything-we-announced-at-sessions-2026) — Shared Payment Tokens, the Link agent wallet, and the previewed agent guardrails.
- [Stripe — Introducing the Machine Payments Protocol](https://stripe.com/blog/machine-payments-protocol) — March 18, 2026, the Stripe-and-Tempo spec.
- [PYMNTS — Visa Teams With Stripe on Agent Payments](https://www.pymnts.com/news/payment-methods/2026/visa-scales-agentic-commerce-through-stripe-protocol-collaboration/) — Visa as an MPP design partner, with a card-based spec.
- [Cloudflare — Agents can now create Cloudflare accounts, buy domains, and deploy](https://blog.cloudflare.com/agents-stripe-projects/) — the April 30 launch post.
- [CNBC — Amazon wins court order to block Perplexity's AI shopping agent](https://www.cnbc.com/2026/03/10/amazon-wins-court-order-to-block-perplexitys-ai-shopping-agent.html) — March 10, 2026.
- [Stripe — Stripe Projects adds new agent integrations](https://stripe.com/blog/stripe-projects-adds-new-agents-providers-developer-controls) — June 11: 49 providers, nearly 40% of docs traffic, 70% of CLI requests.
- [Workday — Build, Connect, and Verify AI Agents](https://newsroom.workday.com/2026-06-02-Workday-Launches-New-Tools-for-Developers-to-Build,-Connect,-and-Verify-AI-Agents-For-HR,-Finance,-and-IT) — Developer Agent and Agent Passport.
- [Salesforce — Agentforce Help Agent](https://www.salesforce.com/news/stories/agentforce-help-agent-announcement/) — June 25: pay-per-resolution pricing.
- [SAP — Claude on SAP Business AI Platform](https://news.sap.com/2026/05/sap-anthropic-to-bring-claude-sap-business-ai-platform) — Claude under the Joule agents.
- [Cloudflare — Announcing the Monetization Gateway](https://blog.cloudflare.com/monetization-gateway/) — July 1.
- [Linux Foundation — Operational launch of the x402 Foundation](https://x402.org/linux-foundation-announces-operational-launch-of-x402-foundation-to-standardize-internet-native-payments-for-ai-agents-and-applications/) — July 14, with the premier members list.
- [EU — the regulatory framework for AI](https://digital-strategy.ec.europa.eu/en/policies/regulatory-framework-ai) — the transparency rules in force since August 2026.
- [Cloudflare — Cloudflare Wallets](https://blog.cloudflare.com/wallets/) — August 4: account wallets for humans, virtual wallets for agents.
- [Cloudflare — Building an open Agentic Internet](https://blog.cloudflare.com/the-agentic-internet) — August 6: readable, discoverable, callable, payable.
- [Visa — Consumer Trust is Accelerating the Path to Agentic Commerce](https://investor.visa.com/news/news-details/2026/New-Visa-Research-Finds-Consumer-Trust-is-Accelerating-the-Path-to-Agentic-Commerce/default.aspx) — September 9: 72% have used an AI assistant, 23% trust it with payments.
- [TRM Labs — Who's Actually Paying? Measuring AI Agent Payments Onchain](https://www.trmlabs.com/trm-tech-blog/whos-actually-paying-measuring-ai-agent-payments-onchain) — x402 volume since May 2025, and what it does not prove.
- [Meta — Muse](https://ai.meta.com/muse/) — Meta's personal AI agent.
- [Business Insider — Meta's personal AI agent Muse soars to the top of the App Store](https://www.businessinsider.com/meta-muse-personal-ai-agent-top-app-store-charts-2026-9) — September 18: No. 1 among free apps in the US App Store.
- [OpenAI — Introducing the Agents API](https://openai.com/index/introducing-the-agents-api/) — September 10.
- [Cloudflare — Introducing cf: the agentic CLI](https://blog.cloudflare.com/cloudflare-cf-cli-launch/) — September 28: agents at 48% of Wrangler use.
- [Stripe — Helping personal agents shop more intelligently and reliably with Link](https://stripe.com/blog/helping-personal-agents-shop-more-intelligently-and-reliably-with-link) — September 29: 38x monthly growth.
- [Cloudflare — The Internet has a second audience](https://blog.cloudflare.com/agentic-web) — September 30: 1,700% agent growth, more than half of traffic not human.
- [Cloudflare — Monetization Gateway beta](https://blog.cloudflare.com/monetization-gateway-beta/) — September 30: pricing by what an agent consumes.
- [Cloudflare — Pay Per Use](https://blog.cloudflare.com/pay-per-use/) — September 30: when AI uses your work, you should get paid.
- [Cloudflare — See the agents, set the terms](https://blog.cloudflare.com/personal-agents-visibility-control/) — November 4: visibility and control for personal agents.
- [Cloudflare — How Commerce.com and Cloudflare are getting storefronts ready for AI agents](https://blog.cloudflare.com/webmcp-commerce/) — October 21: WebMCP across almost 100,000 storefronts.
- [Stripe and Anthropic — Help entrepreneurs run their business inside Claude Duet](https://stripe.com/newsroom/news/anthropic-and-stripe) — October 21.
- [OpenAI — Stack Overflow for Agents triples signups with ChatGPT plugin](https://openai.com/index/stack-overflow-chatgpt-plugin/) — October 16.
- [UK CMA — Using AI agents: complying with consumer law](https://www.gov.uk/government/publications/complying-with-consumer-law-when-using-ai-agents) — published March 9, updated October 30.
- [Cooley — AI Agents and Consumer Law: What Businesses Need to Know](https://www.cooley.com/news/insight/2026/2026-03-26-ai-agents-and-consumer-law-what-businesses-need-to-know) — a law firm's reading of the CMA guidance.
- [Paul Weiss — Your Agent, Your Responsibility](https://www.paulweiss.com/insights/client-memos/your-agent-your-responsibility-uk-regulators-views-on-competition-and-consumer-law-liability-for-ai-agents) — the UK regulators' position on agent liability.
- [Fortune — Visa tested AI shopping agents](https://fortune.com/2026/11/05/ai-agents-shopping-ranking-best-agent/) — 22 agents, roughly 57% success on product discovery.
- [Cloudflare — Agents aren't humans (but they kinda are)](https://blog.cloudflare.com/trusted-agent-delegation/) — November 5: Trusted Agent Delegation and its coalition.
- [Brave — The Brave Search API now accepts agentic payments via x402](https://brave.com/blog/search-api-agentic-payments/) — November 12: $5 per 1,000 requests, no account.
- [OpenAI — Introducing ChatGPT Wallet](https://openai.com/index/introducing-chatgpt-wallet/) — November 13.
- [Microsoft — What's new in Agent 365: Ignite 2026](https://techcommunity.microsoft.com/blog/agent-365-blog/whats-new-in-microsoft-agent-365-ignite-2026/4571753) — 50 million registered agents.
- [Microsoft — Agent 365 licensing FAQ](https://www.microsoft.com/licensing/faqs/122) — "licensed per user."
- [AWS — AWS Marketplace now supports agentic payments with AgentCore](https://aws.amazon.com/about-aws/whats-new/2026/11/marketplace-agentic-payments-agentcore/) — November 19.
- [Visa — Visa Expands Agentic Ready](https://investor.visa.com/news/news-details/2026/CORRECTING-and-REPLACING-Visa-Expands-Agentic-Ready-to-Help-Scale-Trusted-AI-Commerce-Globally/default.aspx) — November 19: 140 initial participants on the acceptance side.
- [Cloudflare — Introducing Search for Agents](https://blog.cloudflare.com/search-for-agents/) — November 25.
- [CNBC — AI shopping agents from OpenAI, Meta, Google hit retailer blocks](https://www.cnbc.com/2026/11/27/ai-shopping-agents-retailer-blocks.html) — November 27: Bain's 0.4%, the blocks, the small failures.
- [Salesforce — The First Agentic Holiday Season](https://www.salesforce.com/news/press-releases/2026/12/03/cyber-week-results-2026/) — December 3.
- [Quartz — AI agents placed $20 million in Black Friday to Cyber Monday orders](https://qz.com/ai-agents-placed-20-million-orders-black-friday-cyber-monday-120126) — the Link numbers.
- [UK CMA — CMA orders Meta to allow rival AI agents access to WhatsApp](https://www.gov.uk/government/news/cma-orders-meta-to-allow-rival-ai-agents-access-to-whatsapp) — December 14: the interim measures.
- [TechCrunch — Sequoia, Index, and Bessemer back Ora's $75M bet](https://techcrunch.com/2026/12/02/sequoia-index-and-bessemer-back-oras-75m-bet-to-make-the-web-ready-for-ai-agents/) — December 2.
- [NRF — Trusted Agentic Commerce Initiative](https://nrf.com/media-center/press-releases/nrf-launches-trusted-agentic-commerce-initiative-to-promote-responsible-innovation) — December 10.
- [Meta — Muse is now available in India](https://about.fb.com/news/2026/12/muse-is-now-available-in-india-the-worlds-first-personal-ai-agent-built-for-everyone/) — December 2026.
- [Google — Meet the new Gemini agent](https://blog.google/innovation-and-ai/products/gemini-app/new-gemini-agent/) — December 14.
- [OpenAI — Meet Skydive](https://openai.com/index/meet-skydive/) — December 14.
- [AWS — AWS Network Firewall now detects Agentic Offensive Frameworks](https://aws.amazon.com/about-aws/whats-new/2026/12/aws-network-firewall-agentic-offensive-frameworks/) — December 14.
- [Anthropic — Evidence from scaling agents at Anthropic](https://www.anthropic.com/institute/scaling-agents) — December 15: 43,000 agents, 5,300 employees.
- [TechCrunch — A new kind of cyberattack is targeting coding agents](https://techcrunch.com/2026/12/15/a-new-kind-of-cyberattack-is-targeting-coding-agents/) — December 15: AI-Hulud.
