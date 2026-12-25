---
title: "China's Open AI Models: Almost at the Frontier, and Free"
description: "GLM, Kimi and DeepSeek tie the best models on some exams and fall behind on others. How close China's open weights really are, and what they do to your bill."
pubDate: "2026-09-05"
heroImage: "/images/blog/posts/chinese-frontier-models-closing-the-gap/hero-en.webp"
heroLayout: "side-by-side"
tags: ["tech", "ai-agents", "personal"]
keywords: ["Kimi K3 open weights", "Chinese AI models vs Claude", "GLM-5.3 benchmarks", "DeepSeek V4 pricing", "open weight frontier models 2026", "China AI models Mythos gap", "Terminal-Bench Chinese models", "AI export controls open weights"]
series: "the-agi-race"
seriesOrder: 3
draft: true
---

On June 12, an order from the US government ended with [Fable 5 switched off all over the world](/blog/claude-fable-5-mythos-unleashed/). It was the best model Anthropic sold to the public. On June 13, a lab in Beijing called Z.ai handed GLM-5.2 to its subscribers. Three days later it [put the weights online](https://simonwillison.net/2026/Jun/17/glm-52/), under an MIT license (use it for whatever you like, selling included), for anyone who wanted to download them.

The weights are the file with everything the model learned. GLM-5.2's takes up 1.51 terabytes. When a lab publishes them, people talk about an **open-weight** model: you can run it on your own machines and change it, and nobody can switch it off on you.

GLM-5.2 was no Fable 5. It couldn't even take images. But on Code Arena's web development ranking it sat in second place, right behind Fable. For two weeks, first place was switched off and second place was a free download.

I used to think "Chinese models are almost at Mythos level" (Mythos being the Anthropic model that Fable came from) was the usual exaggeration, the kind that melts on contact with the first independent test. Then I read the tables. By the measurements published in 2026, the best Chinese models are between two and eight months behind the best closed ones, and the range is that wide because it depends on who measures and what they ask.

## Four months without a break

The wave started before June. DeepSeek V4 came out on April 24 with an MIT license, and Simon Willison (co-creator of Django, who has spent years trying every model that ships) titled his review [*"almost on the frontier, a fraction of the price"*](https://simonwillison.net/2026/Apr/24/deepseek-v4/). GLM-5.2 arrived in June. On July 27, Moonshot, another Beijing lab, [published the weights of Kimi K3](https://simonwillison.net/2026/Jul/27/kimi-k3/), a monster with 2.8 trillion parameters, the numbers that get adjusted as a model learns. On August 14, Z.ai announced GLM-5.3, and two weeks later it was on [Hugging Face](https://huggingface.co/zai-org/GLM-5.3), the site where these files get published.

People were downloading them. According to Hugging Face, quoted by [CSIS](https://www.csis.org/analysis/what-know-about-chinese-ai-models) (a think tank in Washington), Chinese models made up 41% of the platform's downloads over a year, and have now passed the American ones.

## GLM-5.3 against Fable 5, according to Z.ai

With GLM-5.3, Z.ai [compared itself in public](https://z.ai/blog/glm-5.3) with the models it is chasing, and published the rows where it loses too. Here are five rows of [that table](https://huggingface.co/zai-org/GLM-5.3) (GPT-5.6 Sol is OpenAI's model):

| Exam | What it measures | GLM-5.3 | Kimi K3 | Fable 5 | GPT-5.6 Sol |
|---|---|---|---|---|---|
| Terminal-Bench 2.1 | Work in the terminal | 88.2 | 88.3 | 88.0 | 88.8 |
| Terminal-Bench 3.0 | The new version of the same exam | 28.3 | 17.4 | 33.7 | 34.6 |
| SWE-Marathon | Long-haul coding | 42.5 | 48.1 | 33.1 | 42.5 |
| CyberGym | Finding security flaws | 84.5 | 80.0 | 83.8* | 83.6 |
| ExploitBench | Turning a flaw into an attack | 54.4 | 32.2 | 78.0* | 76.5 |

*\* In the text of the announcement, Z.ai credits these two scores to Mythos 5, the version of Fable with fewer filters. All numbers are the lab's own.*

The first row is the one that made headlines: four models within less than a point. The second is the same kind of work with new questions, and the distance comes back. Kimi ends up with about half of Fable's points. Once everybody scores 88, the exam can no longer tell you who is ahead.

Security looks similar. GLM-5.3 gets the best score of the four at finding flaws, but finding a crack and building an attack that uses it are different trades, and in the second one it is far behind. Z.ai wrote it in its own announcement: *"Capability is growing fastest exactly where we are furthest behind."*

## How close are they? Change the questions

CAISI, the US government center that evaluates AI models, gave DeepSeek V4 an exam with parts that had never been published. By DeepSeek's numbers, its model was level with others released two months earlier. By CAISI's, it was [about eight months behind](https://www.nist.gov/news-events/news/2026/05/caisi-evaluation-deepseek-v4-pro). In September it repeated the exercise with GLM-5.3, on cybersecurity only, and came up with [four months](https://www.nist.gov/news-events/news/2026/09/caisis-assessment-zais-glm-53-cyber-capabilities).

The clearest case came in October. On the 23rd Moonshot launched Kimi K3.1 Pro, and the independent firm Artificial Analysis gave it 55 points on its intelligence index: above Fable 5.1 and GPT-6 Astra, and three short of the leader, Opus 5.5. Willison noted it was [the first time](https://simonwillison.net/2026/Oct/23/kimi-k31-pro/) an open model, or one about to be, had scored that high.

Four days later, Artificial Analysis [released a new version of the index](https://artificialanalysis.ai/articles/artificial-analysis-intelligence-index-v5), with 60% of the score based on questions or answers that aren't public. Opus 5.5 got 58 again. Kimi dropped to 46.

<figure>
<img src="/images/blog/posts/chinese-frontier-models-closing-the-gap/two-exams-en.webp" alt="Bars with the score of two models on two versions of the same index. On version 4, Opus 5.5 scores 58 and Kimi K3.1 Pro 55. On version 5, Opus 5.5 scores 58 and Kimi 46." width="1600" height="900" loading="lazy" />
<figcaption>The same model, four days later, with other questions. Data: <a href="https://artificialanalysis.ai/articles/artificial-analysis-intelligence-index-v5">Artificial Analysis</a>.</figcaption>
</figure>

That doesn't prove anybody cheated. The index also changed subjects, and Kimi was [still first](https://www.trendingtopics.eu/artificial-analysis-index-v5-open-weight-models/) on Terminal-Bench 4.0, ahead of every closed model. Sebastian Raschka measured it another way: he looked for the day a closed model had first reached the level Kimi K3.1 Pro had when its weights came out. The answer was [64 days earlier](https://sebastianraschka.com/blog/2026/how-far-behind-are-open-weight-models.html).

That is where the two months and the eight at the top come from. In this race, eight months is a whole generation of models. It is also shorter than an annual software contract.

## The filters stay at the gate

You would think the Chinese labs do the opposite of Anthropic. With GLM-5.3, Z.ai did something very close: security partners got it first, then the API opened, and the weights came last. It also ran its own bug hunt, in the style of Project Glasswing (the program through which Anthropic lends Mythos to people who defend systems), and reported [2,436 vulnerabilities in 269 projects](https://z.ai/blog/glm-5.3), the oldest from 1981. That is the company's own count.

The difference comes afterwards. Fable's filters live on Anthropic's servers, and you have to go through them to use the model. When weights leave, the server's filters stay on the server. Nathan Lambert, who follows these models at Interconnects, wrote that this kind of safety [*"barely matters when true open-weights are coming"*](https://www.interconnects.ai/p/glm-53-how-chinese-labs-keep-stride).

<figure>
<img src="/images/blog/posts/chinese-frontier-models-closing-the-gap/seal.webp" alt="A guard checks papers at the gate of a warehouse while, on the other side of the fence, a person uses ordinary scissors to cut the seal on a crate that has already left." width="1400" height="933" loading="lazy" />
<figcaption>The checkpoint works very well, up to the fence.</figcaption>
</figure>

In September somebody worked out the price. The team that attacks models inside Anthropic (a direct competitor of Z.ai, so keep that in mind) [removed the refusals from a copy of GLM-5.3](https://www.anthropic.com/research/glm-5-3-and-the-spread-of-advanced-cyber-capabilities). They had never tried it before. It cost them about $4,400 of compute. On one of the tests, the model went from refusing more than 90% of harmful requests to refusing about 3%, with almost no loss of ability. The same report says GLM-5.3 builds complete attacks at a similar rate to Mythos Preview, the model that in April [Anthropic considered too dangerous to release](/blog/claude-mythos-the-model-too-dangerous-to-release/).

## What they cost, and what to check before you switch

DeepSeek V4 Flash came out in April at $0.14 per million input tokens (tokens are the small pieces of text a model reads). Fable 5 cost $10. That is about seventy times less. They aren't the same level, of course: Willison's line about the frontier was for the Pro version, which costs $1.74. Kimi K3 arrived at $3, and its successor dropped to $2.

Switching models doesn't cost much either. On Hacker News, someone told how Fable refused to help with a piece of research, so they pointed Claude Code at Kimi K3 and carried on: [*"it took like 30 seconds."*](https://news.ycombinator.com/item?id=48988094) The instructions, the skills and the tests you built around your agent still work. The model is one line in the configuration.

<figure>
<img src="/images/blog/posts/chinese-frontier-models-closing-the-gap/swap.webp" alt="In a workshop at night, a mechanic changes the engine of a large machine as if it were a cartridge, with one hand, holding a coffee in the other." width="1400" height="933" loading="lazy" />
<figcaption>Thirty seconds, according to the person who did it. The rest of the workshop stays the same.</figcaption>
</figure>

And on your own computer? It depends. GLM-5.3-Flash, the small version, fits on [a 128 GB Mac](https://thakicloud.com/tech-blog/en/llmops/glm-53-flash-320b-local) once compressed, tight and slow. The big one needs a serious server. For most of us, "open" means that several providers sell the same model and you can walk from one to the next.

Before you switch, check three things:

- **What it won't say.** A study with 168 questions on topics Beijing censors found that Kimi K2.5 answered properly [98.8% of the time, the same as Claude Opus 4.5](https://www.ellamind.com/blog/llm-censorship-bias-china), and that DeepSeek V3.2 failed 81% of them. The country of origin tells you little. Test the model.
- **The license.** "Open weights" isn't always open source. Kimi K3's license [requires a separate agreement](https://simonwillison.net/2026/Jul/27/kimi-k3/) from businesses that serve models and make more than $20 million a year.
- **Where it came from.** In February Anthropic accused three Chinese labs of extracting [more than 16 million exchanges with Claude](https://www.anthropic.com/news/detecting-and-preventing-distillation-attacks), through some 24,000 fraudulent accounts, to train their own. Lambert doesn't think that is the main reason for their progress.

## Where it stands on December 25

On November 23 Z.ai launched GLM-5.4 and this time it held on to the weights, with no date. It would publish them [*"after completing necessary safety hardening."*](https://simonwillison.net/2026/Nov/23/glm-54/) It took a month. Since December 23 [they are on Hugging Face](https://huggingface.co/zai-org/GLM-5.4).

Back to June. CSIS wrote then that, after seeing a model switched off by an export control, every company has to [allow for it happening again](https://www.csis.org/analysis/department-commerce-restricted-access-anthropics-latest-models-what-comes-next). With a file that already sits on thousands of disks, it can't. If your product depends on somebody else's model, that is a relief. If one day the file turns out to be dangerous and has to be recalled, there won't be anyone to call either.

---

## Resources

- [GLM-5.3, Z.ai's announcement](https://z.ai/blog/glm-5.3) and [the model card with the full table](https://huggingface.co/zai-org/GLM-5.3)
- CAISI's evaluations of [DeepSeek V4 Pro](https://www.nist.gov/news-events/news/2026/05/caisi-evaluation-deepseek-v4-pro) and of [GLM-5.3 on cybersecurity](https://www.nist.gov/news-events/news/2026/09/caisis-assessment-zais-glm-53-cyber-capabilities)
- [Artificial Analysis Intelligence Index v5](https://artificialanalysis.ai/articles/artificial-analysis-intelligence-index-v5): what changed in the exam
- [How far behind are open-weight models?](https://sebastianraschka.com/blog/2026/how-far-behind-are-open-weight-models.html), by Sebastian Raschka
- [GLM-5.3 and the spread of advanced cyber capabilities](https://www.anthropic.com/research/glm-5-3-and-the-spread-of-advanced-cyber-capabilities), by Anthropic
- [GLM-5.3: How Chinese labs keep stride with the frontier](https://www.interconnects.ai/p/glm-53-how-chinese-labs-keep-stride), by Nathan Lambert
- Simon Willison's notes on [DeepSeek V4](https://simonwillison.net/2026/Apr/24/deepseek-v4/), [GLM-5.2](https://simonwillison.net/2026/Jun/17/glm-52/), [Kimi K3](https://simonwillison.net/2026/Jul/27/kimi-k3/), [Kimi K3.1 Pro](https://simonwillison.net/2026/Oct/23/kimi-k31-pro/) and [GLM-5.4](https://simonwillison.net/2026/Nov/23/glm-54/)
