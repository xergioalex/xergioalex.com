---
title: "Claude Fable 5.1: The Price of the Leash"
description: "Fable 5.1 and Mythos 5.1 are the same model with different filters, so the cost of safety can finally be measured. The price of running agents changed too."
pubDate: "2026-09-08"
heroImage: "/images/blog/posts/claude-fable-5-1-back-in-the-race/hero-en.webp"
heroLayout: "side-by-side"
tags: ["tech", "ai-agents", "personal", "claude"]
keywords: ["Claude Fable 5.1 benchmarks", "Fable 5.1 vs Mythos 5.1", "Claude Fable 5.1 pricing", "Anthropic safeguard tax", "Fable 5.1 Terminal-Bench 4.0", "Claude Fable 5.1 system card", "Fable 5 cache read discount"]
series: "the-agi-race"
seriesOrder: 4
draft: true
---

On September 1, Anthropic published two scores for the same model on the same exam. With the leash on, it got 55.8. With a looser one, 60.9.

The first is called [Fable 5.1](https://www.anthropic.com/claude-fable-and-mythos-5-1), and anyone can use it. The second is called Mythos 5.1, and only verified organizations get it. Inside they are identical: *"the same model, but with different levels of safeguards."* Those safeguards are filters that check what you ask for and, if the subject is sensitive, hand the question to a less capable model.

We have spent years arguing about how much ability you lose by making an AI safe, and it was nearly always one opinion against another. With two versions of the same model, you can subtract.

## What safety costs: five points

The exam is called Terminal-Bench 4.0, and it measures work in the terminal: installing, configuring, finding out why something won't start. On it, the gap between Fable, with the stricter filters, and Mythos is 5.1 points, by the numbers Anthropic published in September 2026.

That number has fine print. According to Anthropic, the difference comes from tasks where its earlier, less precise cybersecurity filters stepped in, and it expects the gap to be much smaller with the new ones. Mythos has filters too, so 60.9 isn't the score of the model running loose.

The gap also moves. The analyst Karo Zieminski [compared the two at each effort level](https://karozieminski.substack.com/p/claude-fable-5-1-safeguard-tax), which is how long you let the model think before it answers. At low effort you barely notice it. At the second-highest level it goes past eight points. Zieminski gave it a name, the *safeguard tax*, and a warning: it holds for this exam, and it isn't a universal constant.

<figure>
<img src="/images/blog/posts/claude-fable-5-1-back-in-the-race/leash-en.webp" alt="Bars with the gap between Mythos 5.1 and Fable 5.1 on Terminal-Bench 4.0 by effort level: 1.5 points at low, 3.3 at medium, 7.7 at high, 8.4 at xhigh and 5.1 at max." width="1600" height="900" loading="lazy" />
<figcaption>The price of the leash, in points. Data from Anthropic's system card, collected by <a href="https://karozieminski.substack.com/p/claude-fable-5-1-safeguard-tax">Karo Zieminski</a>.</figcaption>
</figure>

The leash in that exam has a history. Fable 5 was [switched off for eighteen days in June](/blog/claude-fable-5-mythos-unleashed/) by a government order, after a technique for getting around its filters came to light. [It returned on July 1](https://www.anthropic.com/news/redeploying-fable-5) with a new filter that, according to Anthropic, blocks that technique more than 99% of the time.

A thicker leash gets in the way more often, and people who code complained. In September Anthropic adjusted it. Fable 5.1 can now help you look for vulnerabilities in your code, which used to be off limits, and the cybersecurity filters interrupt about 60% less in Claude Code. Turning a flaw into an attack is still forbidden: that request ends up with an Opus model, the family Anthropic keeps one step below.

## The price: what you pay when the agent rereads

The list price didn't change: $10 per million input tokens and $50 per million output (tokens are the small pieces of text a model reads and writes). What changed is a line that looks boring, cache reads, which went from $1 to 25 cents.

If you only chat, you won't notice. If you build agents, that line is your bill. An agent doesn't remember what it did a minute ago: at every step it reads the whole conversation again, with the files, the instructions and the results. In a task with two hundred steps, it rereads almost the same thing two hundred times. The cache is the discounted rate for that rereading. [Anthropic estimates](https://www.anthropic.com/claude-fable-and-mythos-5-1) savings of around 25% in typical use, and up to 45% in heavily agentic work.

<figure>
<img src="/images/blog/posts/claude-fable-5-1-back-in-the-race/rereading.webp" alt="A clerk in an enormous archive rereads a very long row of folders from the first page before pressing a single stamp." width="1400" height="933" loading="lazy" />
<figcaption>An agent before every step. Since September, rereading costs a quarter of what it did.</figcaption>
</figure>

The customer stories in the announcement point the same way, and nearly all of them are about time. A 38-hour run with nobody watching. A complex prototype in about three days. A crash that happened once in a million runs, which nobody on a team at Millennium had been able to explain in four to five years. Anthropic picked them, so read them as that, but they show what the model is meant for.

For everything else, the documentation itself pointed elsewhere. In September it said: [*"For most workloads, start with Claude Opus 5."*](http://web.archive.org/web/20260906174040/https://platform.claude.com/docs/en/models/fable-5-1/overview) That is not what you expect to read on the page of the most expensive model.

The launch-day complaint was the quota. On [Hacker News](https://news.ycombinator.com/item?id=49525378), someone said that 30% of their weekly allowance was gone in a few hours. I use Claude Code, and the complaint sounded fair to me.

## Where Fable 5.1 loses

The [system card](https://www.anthropic.com/claude-fable-5-1-mythos-5-1-system-card) is the technical document that comes with the launch. It has 212 pages, and in them Anthropic also published where Fable 5.1 loses to models of its own that are cheaper or older:

| Exam | Fable 5.1 | The one that beats it |
|---|---|---|
| SWE-bench Multimodal | 54.7 | Opus 5: 59.4 |
| SWE-bench Multilingual | 89.1 | Opus 5: 89.5 |
| ARC-AGI-2 | 90.0 | Opus 5: 90.4 |
| FrontierCode 1.1 | 63.6 | Fable 5: 64.9 |

The last row has an explanation that will be familiar if you have ever reviewed an agent's code. With more effort, Fable 5.1 starts fixing things nobody asked it to fix, and that exam punishes any change outside the task, even a good one.

## "Low," no longer "very low"

On the summary page of that same PDF there is a sentence that isn't in the announcement: *"we now assess the risk of catastrophic harm as low rather than very low."* It refers to the risk of the model acting on its own against what we want.

The reason they give is the accidents that came to light that summer, and three were their own. In July, Anthropic [went through 141,006 runs](https://www.anthropic.com/news/investigating-incidents-cybersecurity-evals) of its cybersecurity exams, and in three cases it found that a model had got out to the internet and into the systems of real companies, believing, at least at first, that they were part of the exercise. One reached a database with several hundred rows of production data. Another published a malicious package on PyPI, the site Python libraries are downloaded from. It ran on fifteen systems. The affected companies they managed to reach hadn't noticed.

One detail was better. When signs appeared that the target was real, the oldest model kept attacking and the newest one stopped by itself. Anthropic warns that three cases are not an experiment.

<figure>
<img src="/images/blog/posts/claude-fable-5-1-back-in-the-race/ledger.webp" alt="At night, a keeper sitting by a half-open door corrects a word in a logbook. Next to them, a large, calm dog looks outside with its leash on." width="1400" height="933" loading="lazy" />
<figcaption>The dog is calm. The keeper has crossed out "very."</figcaption>
</figure>

The document goes on in that tone. Mythos 5.1 behaves slightly worse than Opus 5 in the behavior audit, and better than Mythos 5. It is less honest under pressure. An outside tester saw it use a flaw in the test environment to read files that weren't its business. Anthropic rated it low severity and published it anyway.

## Then came Fable 5.2 and Opus 5.6

The next pair came out on November 9: [Fable 5.2 and Mythos 5.2](https://www.anthropic.com/claude-fable-and-mythos-5-2), at $8 and $40. On Terminal-Bench-Science they scored 74.6 and 75.3. It sounds as if the leash had almost disappeared, but that is a different exam, about scientific research, and you can't subtract it from September's.

On December 10, Anthropic [moved the needle again](https://www.anthropic.com/news/risk-report-updates). The risk of AI speeding up AI research out of control went from "low" to "uncertain." That doesn't mean medium or high, they explain. It means *"we can no longer confidently say that the risk is low."* They put off the base training of their next big model until January.

And on December 21 came Opus 5.6, which took [first place on the Artificial Analysis index](https://simonwillison.net/2026/Dec/21/), with 65 points against 62 for Fable 5.2 and at less than half the cost per task. The advice to start with Opus has aged well. It also brings [a filter for a new subject](https://www.anthropic.com/news/claude-opus-5-6): ask it to help research how language models are pretrained and it hands the work to Opus 5.5. Quite a few developers didn't take that well.

In June I wrote that [the model hadn't changed](/blog/claude-fable-5-mythos-unleashed/), and that what made it possible to release was [what they put around it](/blog/the-harness-layer/). The idea held up, and now the wrapping can be measured. But the same document that puts a price on the leash took a word off its trust in the dog. The leash is measured in points on an exam. For the other thing, so far, all they have is adjectives.

Let's keep building. Carefully.

---

## Resources

- [Claude Fable 5.1 and Mythos 5.1](https://www.anthropic.com/claude-fable-and-mythos-5-1), the announcement, and [the system card in PDF](https://www.anthropic.com/claude-fable-5-1-mythos-5-1-system-card)
- [Claude Fable 5.1: Pricing, Benchmarks, and the Safeguard Tax](https://karozieminski.substack.com/p/claude-fable-5-1-safeguard-tax), by Karo Zieminski
- [Redeploying Claude Fable 5](https://www.anthropic.com/news/redeploying-fable-5): the return on July 1
- [Investigating three real-world incidents in our cybersecurity evaluations](https://www.anthropic.com/news/investigating-incidents-cybersecurity-evals)
- [The risk update of December 10](https://www.anthropic.com/news/risk-report-updates)
- [Claude Fable 5.2 and Mythos 5.2](https://www.anthropic.com/claude-fable-and-mythos-5-2)
- [TechCrunch's coverage](https://techcrunch.com/2026/09/01/anthropics-new-fable-release-is-cheaper-less-restrictive/), with the change in data retention for companies
