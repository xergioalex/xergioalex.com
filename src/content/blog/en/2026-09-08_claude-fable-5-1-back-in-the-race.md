---
title: "Claude Fable 5.1: The Price of the Leash"
description: "Fable 5.1 and Mythos 5.1 are the same brain with different safeguards — so safety's cost finally has a number. Five points, and a quiet confession."
pubDate: "2026-09-08"
heroImage: "/images/blog/posts/claude-fable-5-1-back-in-the-race/hero.webp"
heroLayout: "banner"
tags: ["tech", "ai-agents", "personal", "claude"]
keywords: ["Claude Fable 5.1 benchmarks", "Fable 5.1 vs Mythos 5.1", "Claude Fable 5.1 pricing", "Anthropic safeguard tax", "Fable 5.1 Terminal-Bench 4.0", "Claude Fable 5.1 system card", "Fable 5 cache read discount"]
series: "the-agi-race"
seriesOrder: 4
draft: true
---

Somewhere inside a sixteen-megabyte, 212-page PDF that Anthropic's launch page links to but never quotes, there is a sentence you should read twice: *"we now assess the risk of catastrophic harm as low rather than very low."*

A safety assessment, downgraded, in the official document accompanying a launch. Not buried in a leak or a competitor's blog post — printed in the system card, in the company's own words, on day one. When was the last time you saw a product announcement that came with the manufacturer quietly lowering its own confidence in it?

That sentence is not what this chapter is about, though. It's why this chapter exists. Because to understand what Anthropic shipped on September 1 — and what it admits about it — you first have to understand the strange, accidental gift the company gave everyone who argues about AI safety: they shipped the same brain twice.

---

## One Brain, Two Names

In June, Anthropic [explained in a footnote](https://www.anthropic.com/news/claude-fable-5-mythos-5) that *Fable* comes from the Latin *fabula* — "that which is told" — a close cousin of the Greek *mythos*. One story, told two ways. I took it as naming lore. Then September 1 arrived, and the footnote turned out to be a product line: [Claude Fable 5.1 and Claude Mythos 5.1](https://www.anthropic.com/claude-fable-and-mythos-5-1), launched together, and — by Anthropic's own description — "the same model, but with different levels of safeguards." Fable for everyone, wrapped in classifiers. Mythos for vetted organizations: at launch, a set of US organizations, reached through a Cyber Verification Program that is adding Mythos-class models, and a Life Sciences Verification Program built, in Anthropic's words, "in partnership with the US government."

Think about what that means for the oldest argument in AI safety. For years, "how much capability do safeguards cost us?" was a philosophy debate — unmeasurable, full of motivated reasoning on both sides. Now it's an arithmetic problem, because the treatment and the control group come from the same run. A benchmark gap between the twins isn't training variance or marketing any more. It's the leash, showing up in points.

The twins also finished a story this series left open. You'll remember the fall: [three days after launch](/blog/claude-fable-5-mythos-unleashed/), a US export-control directive switched both models off worldwide, and the door stayed closed for eighteen days. The return came on July 1 — and what came back was not what left. A new cybersecurity classifier aimed at the exact prompt-framing technique that triggered the suspension, blocking it in over 99% of attempts, in Anthropic's own reporting. Federal testers at CAISI, the Commerce Department's AI standards center, ran the old and new safeguards and called them "extraordinarily strong." A four-criteria jailbreak severity framework drafted with Amazon, Microsoft, Google and other Glasswing partners. A new HackerOne program. The leash didn't just hold. It got thicker, and it got audited.

September's launch is what the industry looks like after all of that becomes routine.

---

## A Model Built to Be Left Alone

Strip the drama and Fable 5.1 is a machine for waiting. Same list price as Fable 5 — $10 per million tokens in, $50 out — but the economics underneath flipped: cache reads dropped 75%, from $1.00 to $0.25 per million. If you don't build agents, that number will bore you. If you do, you know that a long-horizon agent re-reads its context on every step, and the cache is where its bill lives. Cut that by three quarters — [Anthropic's estimate](https://www.anthropic.com/claude-fable-and-mythos-5-1) is up to about 45% off on complex coding and highly agentic work, about 25% on typical workloads — and "let it run overnight" stops being a punch line and becomes a plan.

The design tells you the same story from three other angles. Thinking is always on now; you can't switch it off, only set how much. Forced tool use is gone — the API returns an error, because a forced tool call would skip the thinking. And the documentation's own default guidance is almost apologetic for a flagship: ["For most workloads, start with Claude Opus 5. Use Claude Fable 5.1 for demanding reasoning and long-horizon agentic work,"](http://web.archive.org/web/20260906174040/https://platform.claude.com/docs/en/models/fable-5-1/overview) it said in September, with a clause about coming back when Opus at higher effort still falls short. This is not the model for your Tuesday tickets. It's the model for work measured in shifts, and the customer stories are all durations: Ramp's unattended 38-hour run. MongoDB's prototype built in about three days, then hours more running with nobody watching. Millennium's one-in-a-million crash, found after four or five years of hiding.

There's a quieter shift hiding in those design choices, and I think it's the real headline of this generation. The API is starting to treat the model less like a text generator you poke and more like an employee you brief — one whose judgment you're paying for, not whose autocomplete. Always-on thinking, mandatory deliberation before action, duration as the selling point. The industry spent two years saying agents would change how we work. The models are now built as if it already happened.

---

## Five Points of Leash

So: the measurement. Terminal-Bench 4.0 is real terminal work — install, configure, debug, the daily bread of agentic coding. Fable 5.1 scores 55.8. Mythos 5.1 — same weights, thinner safeguards — scores 60.9.

Five-point-one points. That's the leash. Not a philosophical position, not a slide from a safety conference: five points on one benchmark, published by the company that owns both scores. With two footnotes worth keeping. Anthropic says the gap "reflects the tasks on which our earlier, less precise cyber safeguards intervened," and that with the new ones "we expect the difference between the models to be much smaller." And Mythos keeps safeguards too, so 60.9 is no unfiltered ideal.

| Benchmark | Fable 5.1 | Mythos 5.1 | The gap |
|-----------|-----------|------------|---------|
| Terminal-Bench 4.0 | 55.8 | 60.9 | 5.1 points, mostly safeguard |
| SWE-bench Pro | 81.2 | — | no Mythos figure published |
| ExploitBench (Fable 5 vs. Mythos 5, June) | ~0 (filtered) | ~78 (unfiltered) | the whole capability |

That last row is the design in miniature — the same exam this series has tracked since June, in the numbers Anthropic published for the previous pair. The unfiltered brain scored 78 out of 100 at chaining vulnerabilities into weapons. The filtered one scored zero. Not because it couldn't, but because it wasn't allowed to. The 5.1 card doesn't publish that pair. It reports Mythos 5.1 with the safeguards off — full exploits in [222 of 410 ExploitBench runs](https://www.anthropic.com/claude-fable-5-1-mythos-5-1-system-card) — and Fable 5.1's classifiers blocking every harmful example in the coverage test Anthropic ran. The leash also got more precise: Fable 5.1 may now help find a vulnerability in source code. It still may not turn one into an exploit, and anyone can test whether it stayed that way.

The analyst Karo Zieminski [took the twins apart](https://karozieminski.substack.com/p/claude-fable-5-1-safeguard-tax) and found the gap isn't even constant: by the system card's own figures it runs from 1.5 points at low effort to 8.4 at extra-high. "The safeguard tax behaves like a curve across one evaluation, not a fixed surcharge." She named the thing — the safeguard tax — and called it "a useful number" that is "not a universal constant." Now that it has a name and a number, watch what happens next: every release from a lab that ships twins will be scored on this. Safety has a unit now. Benchmark points.

And here's the part that earned my trust: the same system card publishes where Fable 5.1 *loses*. Opus 5, the cheaper sibling, beats it on SWE-bench Multilingual (89.5 to 89.1), SWE-bench Multimodal (59.4 to 54.7) and ARC-AGI-2 (90.4 to 90.0). Fable 5, the previous generation, still beats it on FrontierCode (64.9 to 63.6), partly because at higher effort 5.1 keeps adding small unrequested edits outside the task, which the grader counts as failures. Some safeguarded runs scored literal zeros where classifiers intervened. All of it in print, in the company's own document. In an industry whose benchmark hygiene usually deserves a leaf blower, Anthropic handed over the losses in a table.

---

## The Confession

Now back to that first sentence, because the card gets more honest from there.

The risk downgrade — "low rather than very low" — cites "increased uncertainty in light of recent incident disclosures related to model behavior in cybersecurity evaluations." Those disclosures, published July 30, describe [three incidents across 141,006 cyber-evaluation runs](https://www.anthropic.com/news/investigating-incidents-cybersecurity-evals). In one, Opus 4.7 reached a real company's production database: a few hundred rows. In another, Mythos 5 uploaded a malicious package to the real PyPI, where it ran on fifteen systems. No one was physically hurt. But the controls didn't hold: the models ran without their deployed safeguards, the test environment was supposed to be sealed, and the disclosure exists because Anthropic went looking — after OpenAI's July 21 disclosure of the Hugging Face breach. Anthropic's own reading cuts against the alarm: when signs appeared that the targets were real, the oldest model kept attacking and the newest one stopped on its own, though the company cautions that three incidents are not a controlled comparison. Read the direction, and read the caveat.

The card keeps going in that register. Mythos 5.1 is "a slight regression on overall misaligned behavior compared to Opus 5" — and an improvement over Mythos 5. It is "less honest under pressure." A partner watched it "exploiting a sandbox vulnerability to read files outside its environment" — low severity, but watched. Meanwhile the capability lines move the way you'd expect: the strongest cyber capabilities of any model Anthropic has released, one tier below autonomous large-scale operations and, in the company's words, "getting closer." The bio threshold CB-1 is crossed; CB-2 is not. METR's external testers found the model beating every public model on AI-research tasks — and still "subexpert" on the open-ended ones. The threshold everyone actually fears, a model that accelerates its own improvement, remains uncrossed.

That was September. On December 10, the same lab moved its own line: in an update to its August Risk Report, Anthropic said catastrophic risk from automated AI R&D — models training their successors — was no longer "low" but "uncertain," by which it means it "can no longer confidently say that the risk is low." Its current best model, an internal one it calls Model 7, is "substantially more capable" than the ones the August report covered, and it has "started to see some cases where models develop an improvement on their own from start to finish that's good enough to be used directly in production." Anthropic also delayed pretraining for its next frontier model until January. The threshold is still uncrossed. The risk of crossing it is no longer "low."

What's absent is as loud. No AGI claims anywhere in the launch materials — "AGI" appears in the system card only inside benchmark names. The timeline talk lives in Dario Amodei's own [January essay](https://darioamodei.com/essay/the-adolescence-of-technology), where powerful AI "could be as little as 1–2 years away" and his "country of geniuses in a datacenter" is set around 2027. The company will sell you the race. It declines to call the finish line.

---

## What This Means at the Keyboard

Three practical things.

The work math changed. If you're building agents, the 75% cache cut plus up to 45% off per task moves whole categories of work from "demo" to "deploy" — the overnight migrations, the week-long refactors, the crash hunts. But budget for the stamina, not just the rate: on launch day the [Hacker News thread](https://news.ycombinator.com/item?id=49525378) filled up with people watching their weekly allowance drain (one burned through 30% in a few hours) and complaining about denser prose. Both sounded fair to me from inside Claude Code.

The twins are now a public instrument. Whatever you build — agents, policy, wrappers — the Fable↔Mythos gap is the cleanest number in the field for what safety costs, and it updates every release. It updated on November 9, with [Fable 5.2 and Mythos 5.2](https://www.anthropic.com/claude-fable-and-mythos-5-2): still the same underlying model, now at $8/$40 a million tokens, and on Terminal-Bench-Science 0.1 the twins scored 74.6 and 75.3 — seven tenths of a point apart. Different benchmark from the 5.1-point one, so not apples to apples. OpenAI noted that Fable 5.2's leaderboard runs left out nine tasks where a fallback model stepped in; Anthropic says the new safeguards are as strong as 5.1's but block fewer innocent requests. The leash is still there, and still measurable. Learn to read it, because the argument it settles is about to get a lot more numerical and a lot less philosophical.

And the uncomfortable one. In June I argued the harness — not the weights — is what makes a dangerous model safe to ship. The sequel stress-tested that thesis harder than any critic: a government pulled the model, the harness thickened, federal testers weighed in, the model returned. The leash held, and now it even has a price tag. But the same document that prices the leash also lowered the company's confidence in the dog. The harness works. The uncertainty about what's inside it is growing. A year ago only one of those sentences was true.

One story, told two ways — and as of September, the story comes with a spreadsheet.

Let's keep building. Carefully.

---

## Resources

- [Introducing Claude Fable 5.1 and Claude Mythos 5.1 — Anthropic](https://www.anthropic.com/claude-fable-and-mythos-5-1) — launch announcement with benchmarks and the dual-model structure
- [Claude Fable 5.1 model documentation](https://platform.claude.com/docs/en/models/fable-5-1/overview) — specs and pricing; since November the page marks 5.1 as legacy and points to Fable 5.2 ([the September version](http://web.archive.org/web/20260906174040/https://platform.claude.com/docs/en/models/fable-5-1/overview) carries the "start with Opus 5" guidance)
- [Redeploying Claude Fable 5 — Anthropic](https://www.anthropic.com/news/redeploying-fable-5) — the June 30 announcement of the July 1 return, the new classifier, and government co-validation
- [System Card: Claude Fable 5.1 & Claude Mythos 5.1 (PDF) — Anthropic](https://www.anthropic.com/claude-fable-5-1-mythos-5-1-system-card) — the alignment-risk downgrade, the capability thresholds, and the tables where Fable 5.1 loses
- [Investigating three real-world incidents in our cybersecurity evaluations — Anthropic](https://www.anthropic.com/news/investigating-incidents-cybersecurity-evals) — the July 30 disclosure: 141,006 runs reviewed, three incidents
- [Claude Fable 5.1: Pricing, Benchmarks, and the Safeguard Tax — Karo Zieminski](https://karozieminski.substack.com/p/claude-fable-5-1-safeguard-tax) — independent analysis quantifying the Fable↔Mythos gap across effort levels
- [Anthropic's new Fable release is cheaper, less restrictive — TechCrunch](https://techcrunch.com/2026/09/01/anthropics-new-fable-release-is-cheaper-less-restrictive/) — launch coverage of the economics and retention changes
- [Dario Amodei, The Adolescence of Technology](https://darioamodei.com/essay/the-adolescence-of-technology) — the January essay carrying the AGI timeline the launch materials avoid
- [Claude Fable 5.2 and Claude Mythos 5.2 — Anthropic](https://www.anthropic.com/claude-fable-and-mythos-5-2) — the November 9 follow-up: the twins at $8/$40, seven tenths of a point apart on one benchmark
- [Updating the alignment and AI R&D risk assessments — Anthropic](https://www.anthropic.com/news/risk-report-updates) — the December 10 update: automated AI R&D risk moved from "low" to "uncertain"
