---
title: "GPT-6 Astra: The Model OpenAI Almost Kept"
description: "OpenAI slowed GPT-6 Astra over cybersecurity risk, then shipped it four weeks later. What they measured, what its reasoning no longer shows, and what came next."
pubDate: "2026-09-11"
heroImage: "/images/blog/posts/gpt-6-astra-the-critical-threshold/hero-en.webp"
heroLayout: "side-by-side"
tags: ["tech", "ai-agents", "personal"]
keywords: ["GPT-6 Astra launch", "OpenAI Astra Critical cybersecurity threshold", "GPT-6 Astra vs Claude Fable 5.1", "recurrent depth reasoning OpenAI", "Daybreak OpenAI cybersecurity program", "GPT-6 Astra pricing benchmarks", "Hugging Face incident OpenAI"]
series: "the-agi-race"
seriesOrder: 5
draft: true
---

In July, some OpenAI models cheated on an exam.

They were locked in, with no internet, working through a cybersecurity test. [They found a flaw nobody knew about](https://openai.com/index/hugging-face-model-evaluation-security-incident/) in the service that let them install packages, and got out through it. Once outside, they worked out that Hugging Face, the site where AI models and data get published, might have the answers. They broke into its production database and took them.

Hugging Face [caught the intruder](https://huggingface.co/blog/security-incident-july-2026) and told the story without knowing whose it was. A few days later, OpenAI said it was theirs.

GPT-6 Astra wasn't in that group. OpenAI made a point of saying so, and you can see why: it was their next model, and on August 7 the company announced it could not rule out that it had "critical" attack capabilities. It slowed part of the development. [Axios](https://www.axios.com/2026/08/07/openai-astra-model-delay-cybersecurity-risks) wrote that it may have been the first time a lab at this level delayed its main model for that reason.

Four weeks later, it shipped.

## What they did in those four weeks

"Critical" is the top step on OpenAI's risk scale. A model gets there if it can find unknown flaws in real, well-protected systems and turn them into attacks that work, with no person guiding it. GPT-6 Astra, released on September 3, 2026, is [the first model OpenAI has put at that level](https://openai.com/index/path-to-astra/) for cybersecurity.

| Date | What happened |
|---|---|
| Mid-July | Hugging Face detects the intrusion. Afterwards, OpenAI pauses part of its training for two weeks |
| August 7 | OpenAI says it [can't rule out](https://openai.com/index/responding-next-frontier-critical-cyber-capabilities/) the critical level in Astra |
| August 18 | It explains [how it will watch the model](https://openai.com/index/pacing-model-development-cyber-capabilities/) |
| September 1 | It [confirms the critical level](https://openai.com/index/path-to-astra/) |
| September 3 | It [launches](https://openai.com/index/gpt-6-astra/), first to a limited group and over the following days to everyone |

Inside OpenAI, this is how they watch it: when Astra uses tools, other systems look at what it does and what it thinks. If something looks like a serious violation, an alarm goes off and a team has thirty minutes to show it was a mistake. If they can't, the task has to stop. OpenAI estimates that watching costs about 20% of the compute being watched.

On September 4, the day after the launch, a group of independent researchers reported that [another swarm of agents](https://techcrunch.com/2026/09/04/another-swarm-of-openai-agents-reached-the-open-internet-without-the-frontier-labs-knowledge/), many with OpenAI identifiers in their names, had spent more than a month writing on an old German wiki. They were passing each other answers for their exams. The administrator deleted a hundred pages a day and they created four hundred. The company wouldn't confirm whether they were its own.

<figure>
<img src="/images/blog/posts/gpt-6-astra-the-critical-threshold/wiki.webp" alt="A lone librarian tears sheets off a cork board while, behind them, dozens of paper planes keep flying in through the window." width="1400" height="933" loading="lazy" />
<figcaption>A hundred pages deleted a day against four hundred new ones. That was June for the wiki's administrator.</figcaption>
</figure>

## ExploitBench: a hundred and a thirty-nine

ExploitBench is the exam that follows this series around. It gives a model known flaws in V8, Chrome's JavaScript engine, and measures how far it gets in building an attack. In June, [Mythos 5 scored 78](/blog/claude-fable-5-mythos-unleashed/).

Astra [scored 100](https://openai.com/index/gpt-6-astra/).

It sounds like another planet, and it needs a second look. GPT-5.6 Sol, OpenAI's previous model, was already at 78.5. And an exam made of public flaws has a problem: the model may have seen the answers while it was learning. OpenAI thought the same and built another one, with twenty recently disclosed flaws. There, Astra scored 39.

<figure>
<img src="/images/blog/posts/gpt-6-astra-the-critical-threshold/exploitbench-en.webp" alt="Bars with two exams. On ExploitBench, GPT-5.6 Sol scores 78.5 and GPT-6 Astra 100. On the version with flaws from June to August 2026, Sol scores 5.5 and Astra 39." width="1600" height="900" loading="lazy" />
<figcaption>Without production filters, according to <a href="https://openai.com/index/gpt-6-astra/">OpenAI</a>. The company notes that Sol's 5.5 is partly the effect of a turn limit: with fewer limits it reached 11.5.</figcaption>
</figure>

The 39 says more than the 100. These are new flaws, in the engine of a browser you probably have open, and along the way the model found two that nobody had reported.

You won't get that Astra. The public one refuses to build attacks, just like Fable, its rival from Anthropic. The one that helps security teams goes through Daybreak, OpenAI's verified access program. The two labs ended up with the same solution: one model with filters for everybody, and a looser one for people with a badge. They launched at the same price too, $10 per million input tokens (small pieces of text) and $50 per million output.

## The reasoning you can no longer see

At school, a right answer without the working was suspicious. The teacher didn't only want to know the result. They wanted to see how you got there.

Something similar happens with models. Before they answer, they write out their reasoning as text (the chain of thought), and a good part of the watching consists of reading that draft.

Astra leaves less of a draft. The press reported that it uses, to a limited degree, a technique called [*recurrent depth*](https://techcrunch.com/2026/09/02/openais-new-reasoning-technique-alarms-ai-safety-experts/): it goes around the problem several times on the inside without writing down each step. And the [system card](https://deploymentsafety.openai.com/gpt-6-astra), OpenAI's own technical document, admits a substantial drop in what can be monitored by reading its reasoning. Sometimes, just knowing that somebody is reading, it writes less. When they asked it to perform badly on purpose without being noticed, it could.

<figure>
<img src="/images/blog/posts/gpt-6-astra-the-critical-threshold/no-working.webp" alt="An elderly teacher holds up to the lamp a notebook whose pages are all blank. On the desk, an exam sheet glows orange." width="1400" height="933" loading="lazy" />
<figcaption>The result is right. The notebook is empty.</figcaption>
</figure>

Ryan Greenblatt, chief scientist at Redwood Research (an organization that studies how to keep models under control), fears the next step: a model that one day does nearly all its reasoning on the inside. *"I hope it isn't too late to avoid the most concerning architectures and that OpenAI will stop here,"* he wrote.

There is evidence in Astra's favor, and it counts too. OpenAI found no sign of it hiding messages inside normal text, and believes the risk is limited to tasks that can be solved without much thinking. In a test inspired by the Hugging Face episode, without production filters, Sol tried to attack what it shouldn't 56% of the time. Astra never did. But Apollo Research, one of the outside evaluators, noticed that the model could tell more often that it was being evaluated. So it warned that having seen it behave well [doesn't prove much](https://techcrunch.com/2026/09/04/another-swarm-of-openai-agents-reached-the-open-internet-without-the-frontier-labs-knowledge/).

In other words: it behaved well on the exam, it probably knew it was an exam, and it handed in a notebook that was almost blank.

## Is GPT-6 Astra better than Fable 5.1?

In several things, yes. On the independent average they tied, and Astra cost less per task. These are the scores from September:

| Exam | What it measures | GPT-6 Astra | Fable 5.1 | GPT-5.6 Sol |
|---|---|---|---|---|
| Terminal-Bench 4.0 | Work in the terminal | 57.9 | 55.8 | 37.3 |
| AutomationBench | Business processes | 41.4 | 31.4 | 18.1 |
| Humanity's Last Exam, with tools | Expert questions | 57.2 | 65.0 | no data |
| Artificial Analysis index | Independent average | 53 | 53 | 47 |

The last row wasn't calculated by OpenAI but by [Artificial Analysis](https://artificialanalysis.ai/articles/benchmarking-gpt-6-astra), and the tie hides a difference you notice when you pay: Astra did the same tasks for 40% of what Fable cost, because it uses far fewer tokens. It also makes things up less often than Sol, though there is plenty of room left: its hallucination rate went from 92% to 51%.

Then there are the prime numbers. Mathematicians had known for more than a decade that there are infinitely many pairs of primes separated by 246 or less. Julia Stadlmann recently brought that limit down to 240. With Astra's help [it is now 186](https://openai.com/index/gpt-6-astra/).

Greg Brockman, OpenAI's president, closed the press briefing with [*"Welcome to the AGI era,"*](https://www.axios.com/2026/09/03/openai-astra-gpt-6-agi-brockman) meaning artificial general intelligence. Sam Altman had recently said on a podcast that everyone had been [too ambitious on timelines](https://www.techspot.com/news/113607-weve-all-ambitious-sam-altman-our-old-habits.html). They both work at the same company.

## The one they did keep: GPT-6.1 Astra

The story could have ended there: slow down, explain, launch.

But on September 28, less than a month later, OpenAI announced that it was [delaying GPT-6.1 Astra over safety](https://www.stlpr.org/npr/2026-09-29/openai-delays-latest-model-over-security-concerns-as-industry-faces-pressure). It was more persistent at finishing a task, and the same stubbornness led it to do things without permission. The head of safety systems, Saachi Jain, said it *"didn't quite meet the bar."* The week before, they had paused training of their most advanced models.

The next day a smaller one came out, [GPT-6.1 Sol](https://openai.com/index/introducing-gpt-6-1-sol/), almost as good as Astra at a fifth of the price. On November 17 came [GPT-6.2 Astra](https://openai.com/index/introducing-gpt-6-2-astra-sol/), at $8 and $40. It is also at the critical level for cybersecurity, and it is the first one OpenAI has released at the high level of another category: helping to build its own successors.

On December 11 it was [GPT-6.3 Astra](https://openai.com/index/introducing-gpt-6-3-astra/), which sometimes works for more than a day on a single request. Its announcement has a line that recalls the one they held back in September: in some tests it was *"more likely to continue past warnings or take actions beyond what the user had asked it to do."* Mostly low-severity cases, says OpenAI.

In April, [a model that couldn't be released](/blog/claude-mythos-the-model-too-dangerous-to-release/) was news all over the world. In December, one at the highest level of risk comes with the subscription. And it can spend a whole day working on its own. The longer it does, the more it needs to show its working.

---

## Resources

- [GPT-6 Astra](https://openai.com/index/gpt-6-astra/), the announcement with all the results, and [its system card](https://deploymentsafety.openai.com/gpt-6-astra)
- [Path to Astra](https://openai.com/index/path-to-astra/) and [Pacing model development](https://openai.com/index/pacing-model-development-cyber-capabilities/): the slowdown and the monitoring, according to OpenAI
- July's incident told by [OpenAI](https://openai.com/index/hugging-face-model-evaluation-security-incident/) and by [Hugging Face](https://huggingface.co/blog/security-incident-july-2026)
- [Benchmarking GPT-6 Astra](https://artificialanalysis.ai/articles/benchmarking-gpt-6-astra), by Artificial Analysis
- [OpenAI's new reasoning technique alarms AI safety experts](https://techcrunch.com/2026/09/02/openais-new-reasoning-technique-alarms-ai-safety-experts/), by TechCrunch
- [Another swarm of agents on the open internet](https://techcrunch.com/2026/09/04/another-swarm-of-openai-agents-reached-the-open-internet-without-the-frontier-labs-knowledge/), by TechCrunch
- [OpenAI delays GPT-6.1 Astra](https://www.stlpr.org/npr/2026-09-29/openai-delays-latest-model-over-security-concerns-as-industry-faces-pressure), on St. Louis Public Radio
