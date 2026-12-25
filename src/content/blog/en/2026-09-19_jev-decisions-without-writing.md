---
title: "Jev: The AI Model That Decides Without Writing a Word"
description: 'A model that cannot write text got 15 support decisions right in 2.5 seconds for a hundredth of a cent. I measured it, got it wrong first, and built a lab.'
pubDate: '2026-09-19'
heroImage: '/images/blog/posts/jev-decisions-without-writing/hero.webp'
heroLayout: 'side-by-side'
tags: ['portfolio', 'tech', 'ai', 'ai-agents', 'javascript', 'python']
keywords: ['jev typesafe system one model', 'jev model decisions not text', 'noul choice score api', 'cheap ai decision trees', 'ai model that does not generate text', 'jev api example', 'system one vs llm']
author: 'sergio-florez'
draft: true
---

```javascript
if (message.includes("urgent"))
```

Lines like that one have decided for years who gets helped first. It works until somebody writes "I haven't been able to get into my account for three days" and never uses the magic word. The judgment we needed (which team takes this, whether this account looks suspicious, whether a person should step in) never fit inside an `if`.

Then LLMs arrived (the language models behind ChatGPT or Claude) and we went to the other extreme. To find out whether a message is urgent we hire an essayist who has read half the internet, ask for a yes or a no, and pay by the word.

Jev is an AI model from a startup called TypeSafe, and it's built for that gap. It doesn't write. It reads a ticket, an email or a document, answers the questions you ask, and returns numbers: an option, a score, a probability. Given five support tickets and three questions per ticket, it got all fifteen answers right in 2.5 seconds. The whole bill was a hundredth of a cent.

That was the second try. The first one went terribly, and it was my fault.

The launch, on September 15, reached almost 2,000 points [on Hacker News](https://news.ycombinator.com/item?id=49717558). On paper it doesn't look like much, a model that answers multiple-choice questions. So I did what I had done with [PreTeXt](/blog/pretext-programmable-text-layout/): I read all the documentation, pointed my terminal at the API and measured for myself. This post came out of that, and so did [jev-lab](https://github.com/xergioalex/jev-lab), a 16-module lab you can run without paying anything.

---

## What Jev is: questions instead of prompts

TypeSafe calls Jev a "System One" model, after the fast, intuitive thinking Daniel Kahneman describes in *Thinking, Fast and Slow*. You send it two things: a **state**, which is any text or JSON, and a list of typed **questions**. When I ran my tests there were three types:

| Type | Asks | Returns |
|------|------|---------|
| **Choice** | Which option is it? | `choice`, `probabilities`, `confidence` |
| **Score** | Rate it 0 to 3 on this rubric | `score`, `probabilities`, `confidence` |
| **Noul** | Is this true? (0 to 1) | `noul` |

"Noul" is the word they made up for the probability that the answer is yes. (In October, Jev 1.14 added a fourth type, **Box**, which locates something inside an image.) This is what a call looks like with the JavaScript SDK:

```javascript
import { choice, noul, score, TypeSafeClient } from "@typesafe-ai/sdk";

const client = new TypeSafeClient();

const response = await client.systemOne({
  state: { ticket: "I was charged twice for order A-104. Refund the duplicate, this is urgent." },
  questions: {
    department: choice("Which team should handle this?", {
      billing: "Charges, invoices, refunds, payment problems",
      technical: "Bugs, crashes, errors, integration",
      orders: "Delivery, shipping, tracking, cancellations",
    }),
    urgent: noul("Does the message express that the matter cannot wait until the next business day?"),
    frustration: score("How frustrated does the customer appear?", [
      "0: calm or neutral", "1: mildly annoyed", "2: frustrated", "3: angry or threatening",
    ]),
  },
});

response.answers.department.choice        // "billing"
response.answers.department.confidence    // 1.0
response.answers.urgent.noul              // 0.96
response.answers.frustration.score        // 2.0
```

There's no text to interpret and no JSON that breaks halfway through. And the three questions travel together: each one is evaluated in parallel against the same ticket, with no idea of what the others answered. Putting them together is your code's job: if it's urgent and it asks for a refund, it goes first.

<figure>
  <img src="/images/blog/posts/jev-decisions-without-writing/diagram-01.webp" alt="Diagram of the Jev flow: a state document and three questions enter parallel evaluation lanes, and choice, score and noul answers come out with their probability distributions" loading="lazy" width="1200" height="675" />
  <figcaption>One state and many questions go in; numbers come out. All in a single call.</figcaption>
</figure>

---

## How it differs from an LLM

None of the pieces is new. LLMs already compute probabilities inside, and classifying text without training for each case is an old idea. More than one Hacker News comment dismissed it that way.

What TypeSafe changed was the goal. A chatbot is trained so that people like its answer. Jev is trained so that when it says 0.8, it's right about eight times out of ten. That's called being **calibrated**, and they call their method RLCD, reinforcement learning for calibrated decisions. It also produces every probability in parallel, instead of writing one word after another. Their [launch post](https://typesafe.ai/blog/introducing-system-one-models-and-jev) describes it as *"a frontier-intelligence function call"*.

The founder, Diogo Almeida, is a [co-author of the InstructGPT paper](https://arxiv.org/abs/2203.02155), the OpenAI work that taught models to follow instructions using human feedback. They helped build the machine that sounds convincing and then spent two years in stealth on one that doesn't talk. I pay attention to somebody with that résumé.

The name comes from William Stanley Jevons, the economist who noticed in 1865 that more efficient steam engines made people burn more coal, not less. TypeSafe is betting that cheap intelligence will go the same way. Investors bought the idea: on October 9 the company [announced a Series A](https://typesafe.ai/blog/series-ai) of $870 million.

---

## What I measured: speed, cost and accuracy

TypeSafe says Jev is 40 to 200 times faster than frontier models on this kind of query. They ran those tests themselves, and their post lists the biases they might have. I preferred to run mine.

They're small: my laptop, a single day (September 19, 2026), Jev 1.13 and synthetic data. Versions 1.14 and 1.16 have come out since, and the [changelog](https://docs.typesafe.ai/changelog) warns that answers can shift between versions. The list price was, and still is, **$42 per billion input tokens**, with output free. My first call used 370 tokens: $0.0000155.

### Many questions cost almost the same as one

I sent the same ticket with one question, then two, then four, all the way up to 64.

<figure>
  <img src="/images/blog/posts/jev-decisions-without-writing/chart-e1-latency.svg" alt="Line chart showing Jev's latency staying flat around 500 ms as the number of questions grows from 1 to 64" loading="lazy" width="720" height="400" />
  <figcaption>From 502 to 518 ms. The dashed line is the p95 (the time 95 out of 100 calls stay under), and I blame that 755 ms spike on my network.</figcaption>
</figure>

Sixty-three more questions cost sixteen milliseconds. Everything that follows depends on that number.

### Fifteen decisions, two models

Five tickets, three decisions per ticket: which team it goes to, whether it's urgent and how frustrated the person is. Jev handled them with one call per ticket. For Grok 4.3 I made one call per decision, fifteen in a row, with a strict prompt that asked for JSON.

| | Jev 1.13 | Grok 4.3 |
|---|---|---|
| Total time | 2.5 s | 75 s |
| Tokens | 2,381 | ~5,000 |
| Correct team | 5 of 5 | 5 of 5 |
| All three decisions correct | 5 of 5 | 2 of 5 |

It isn't an entirely fair fight. With the three questions in one prompt, Grok would have made five calls instead of fifteen. This measures two ways of working more than two brains, and five tickets are not a benchmark.

Jev didn't get it on the first try either. In my first run it scored **1 out of 5**. I had asked *"Does the customer consider this time-sensitive or urgent?"* and it said yes to all five, including the person who wanted to update their card before the following week's renewal. Which, if you read it calmly, is time-sensitive. The page where TypeSafe collects [the model's weaknesses](https://docs.typesafe.ai/model-jaggedness) had already warned me: *"Jev answers the question you wrote, not the one you meant."*

I changed the question to "Does the message express that the matter cannot wait until the next business day?" and it got everything right. The bug was in my question.

### A 0.395 I liked

I repeated eight tickets twenty times each, to see whether the confidence it reports means anything. On the easy ones, always the same answer and a confidence of 1.0. The interesting one mixed two subjects: "your update broke my workflow, also my card expired".

Jev answered "technical" all twenty times, with a confidence of **0.395**. It wasn't wavering on its answer; it was telling you the question had two of them. With that number, your code can decide that a person should take a look. Eight tickets don't prove it's calibrated, but it's the signal you'd hope for.

---

## A decision tree with judgment

Almost every support system is a tree: urgent goes this way, refunds go that way, everything else joins the queue. The nodes were always the hard part, because each one needs judgment, and putting an LLM in each one gets expensive.

In the lab I built an engine where the tree is a JSON file and the nodes are questions for Jev:

```json
{
  "entry": "urgency",
  "nodes": {
    "urgency": { "type": "noul", "instructions": "Is this ticket time-sensitive?",
                 "threshold": 0.6, "true": "department", "false": "frustration" },
    "department": { "type": "choice", "instructions": "Which team should handle this?",
                    "criteria": { "billing": "Charges, refunds, invoices",
                                  "orders": "Delivery, tracking" },
                    "branches": { "billing": "refund_check", "default": "frustration" } },
    "refund_check": { "type": "noul", "instructions": "Explicit refund request?",
                      "threshold": 0.6, "true": "act_refund_priority", "false": "act_billing_normal" }
  }
}
```

(That's an excerpt; the [full tree](https://github.com/xergioalex/jev-lab/blob/main/src/13_decision_tree_engine/trees/support_triage.json) is in the repository. And yes, the first node still carries nearly the same question that had gone wrong for me.) Here it is running against the API, first with a double-charge ticket and then with a queue of twenty:

<figure>
  <img src="/images/blog/posts/jev-decisions-without-writing/jev-lab-live-run.webp" alt="Terminal screenshot of jev-lab: the decision tree sends a ticket to billing with refund priority, and below it a queue of 20 tickets is sorted with the cost of each one" loading="lazy" width="920" height="1600" style="background:#0d1117;border-radius:12px" />
  <figcaption>Modules 13, 14 and 16 against the API. The twenty tickets cost $0.000714 in total.</figcaption>
</figure>

That engine walks the tree the way you'd draw it: ask, follow the branch, ask again. Each step is a new call, and each call sends the whole ticket again. There turns out to be a cheaper way, and it sounds wasteful: send **every** question in the tree at once, including the ones on branches you'll never visit, and let the code decide which ones matter. TypeSafe calls it [*speculative fan-out*](https://docs.typesafe.ai/patterns/fan-out). I compared both on twenty tickets. They reached the same decision on all twenty:

<figure>
  <img src="/images/blog/posts/jev-decisions-without-writing/chart-e4-cost.svg" alt="Bar chart with the cost of one million tree decisions: 34.13 dollars walking it sequentially, 18.86 with every question in one call and 18.83 with speculative fan-out" loading="lazy" width="720" height="400" />
  <figcaption>A million tickets through the tree: $34.13 step by step, $18.83 asking everything at once.</figcaption>
</figure>

That's not a typo. It's about 448 tokens per ticket, at 42 dollars per billion.

---

## Sending the doubts to the big model

With a model that tells you when it hesitates, the next idea is obvious: let Jev handle the easy cases and pass the doubtful ones up to a big model.

On my eight tickets that made the result **worse**. Only one had a confidence low enough to escalate, Jev's answer was correct, and the big model was wrong with total certainty. One case proves nothing, but it's enough to stop assuming that bigger means better.

It worked for others, with more data. In November [Hightouch](https://hightouch.com/blog/llm-judges-identity-resolution) tested it on 1,000 customer identities: Jev passed the doubtful cases, 22% of them, to Claude Opus. The pair got 98.8% right, against 99.0% for Opus alone, at roughly a quarter of the cost. On a harder test the savings were smaller: they paid a little over half.

The place where I most want to see this is inside agents, in [the harness](/blog/the-harness-layer/), the system around the model. A coding agent makes small decisions all the time: which tool to use, whether a step is dangerous, whether a change deserves a deep review. Module 16 of the lab plays with that: a pull request description goes in, and out comes how much review it needs. Out of twenty synthetic PRs, it agreed with my risk label on 18, at about 500 tokens per PR.

---

## Is it that big a deal?

**"It's just a classifier."** As an idea, yes. On X, [Sayed Allam](https://x.com/Sayedevv) compared it to the move from CPU to GPU, and the comparison works for me for a less epic reason: a GPU is also "just" a lot of simple operations done at the same time.

<figure>
  <img src="/images/blog/posts/jev-decisions-without-writing/diagram-02.webp" alt="Diagram contrasting an LLM's path, a single winding line of tokens in sequence, with Jev's parallel lanes opening into a decision tree" loading="lazy" width="1200" height="675" />
  <figcaption>Above, one token after another. Below, every question at once and the code choosing.</figcaption>
</figure>

But the objection has numbers behind it. In October, [Red Hat's AI safety team](https://developers.redhat.com/articles/2026/10/02/benchmarking-ai-decision-models-against-traditional-guardrails) put Jev 1.13 up against eight other guardrails. It came first at detecting harmful content (86.2%) and fourth at detecting prompt injection, text that hides orders for the model (86.4%), behind, among others, a classifier of about 200 million parameters that runs on a laptop CPU. If a specialized classifier already exists for your problem, try that first.

**"The part about not hallucinating is marketing."** Half true. Jev can be wrong, and wrong with high confidence. What it can't do is answer something that isn't on your list of options. TypeSafe published a chart with its 0% of invalid outputs next to everybody else's errors:

<figure>
  <img src="/images/blog/posts/jev-decisions-without-writing/type-safety.webp" alt="Bar charts from TypeSafe's launch post with the error rate of structured outputs and tool calls: Jev at 0 percent and frontier models between 0.58 and 45.5 percent" loading="lazy" width="1400" height="433" />
  <figcaption>TypeSafe's own measurements. Source: <a href="https://typesafe.ai/blog/introducing-system-one-models-and-jev">launch post</a>.</figcaption>
</figure>

They didn't measure that zero, and they say so themselves: it follows from how the model is built. They also warn that the LLM numbers come from OpenRouter and are almost certainly biased. I'll take something more modest from it than the chart suggests: a mistake by Jev always has the shape your code expects.

**"Everybody will copy it."** They already did. Two days after the launch, [Kev](https://github.com/jaredpalmer/kev) showed up on GitHub, an open family of models in the same style that you can run on your own machine. And since October 22 OpenAI has had its [Decisions API](https://openai.com/index/decisions-api): probability, choice and score, at $0.10 per million input tokens against Jev's $0.042. I don't know if TypeSafe will win. I think the idea already did.

---

## When I'd use Jev, and when I wouldn't

I'd use it where the work ends in a decision, there are lots of them, and getting one wrong isn't serious: routing, sorting, prioritizing, moderating, filtering.

I wouldn't use it to write anything, because it can't. Or to count: the docs say it doesn't do that reliably, so the arithmetic stays in your code. My tests were text only and mostly in English; the few tickets in Spanish found their queue as well. Images exist, but you have to switch them on with a request header that is literally called `TypeSafe-Danger-Zone-Images`.

If you want to try it, [jev-lab](https://github.com/xergioalex/jev-lab) has no dependencies and runs without an API key, on simulated answers. With a key and the `--live` option, the same modules talk to the model. You can repeat small versions of what I described here: latency in module 5, confidence in module 6, cost in module 12. I'd start with 13, and with trying to break the tree.

I started out half convinced that a model that doesn't write was a contradiction. I ended up with a tree that decides a million times for under twenty dollars, and a lesson about my own questions.

Let's keep building.

---

## Resources

- [Jev documentation](https://docs.typesafe.ai/introduction): concepts, question types and patterns
- [Launch post](https://typesafe.ai/blog/introducing-system-one-models-and-jev): what they promise, with their caveats
- [Model weaknesses](https://docs.typesafe.ai/model-jaggedness): the page every vendor should have
- [Confidence](https://docs.typesafe.ai/confidence): how to read it and how to set thresholds
- [Models and pricing](https://docs.typesafe.ai/models): versions, limits and current cost
- [jev-lab](https://github.com/xergioalex/jev-lab): the 16 modules
- [JavaScript](https://www.npmjs.com/package/@typesafe-ai/sdk) and [Python](https://pypi.org/project/typesafe-sdk/) SDKs
