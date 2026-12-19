---
title: "The Frontier Is a Free Download: China's Open-Weight Wave"
description: "China's labs matched the frontier on agentic work and made it a free download. What the 'near Mythos' claim gets right, what it misses, and what it costs."
pubDate: "2026-09-05"
heroImage: "/images/blog/posts/chinese-frontier-models-closing-the-gap/hero.webp"
heroLayout: "banner"
tags: ["tech", "ai-agents", "personal"]
keywords: ["Kimi K3 open weights", "Chinese AI models vs Claude", "GLM-5.3 benchmarks", "DeepSeek V4 pricing", "open weight frontier models 2026", "China AI models Mythos gap", "Terminal-Bench Chinese models", "AI export controls open weights"]
series: "the-agi-race"
seriesOrder: 3
draft: true
---

For eighteen days in June, you could not rent the most guarded AI model in the West. You could download a near-match for free.

That sentence took me three weeks to actually believe. I lived through the first half of it in real time — [the export-control suspension](/blog/claude-fable-5-mythos-unleashed/), the model switched off worldwide, the whole drama of the filtered frontier pulling its own plug. The second half I had to go looking for, because nobody wrote headlines about it. While Fable 5 sat dark, the Chinese labs were shipping frontier-adjacent models as downloadable weights, to anyone, in any country, for the cost of a hard drive. No vetting, no coalition — and no phone call from the Commerce Department.

Simon Willison — the developer whose model write-ups I've trusted longer than any benchmark site — said it out loud in [July 2025](https://simonwillison.net/2025/Jul/30/chinese-models/): *"Something that has become undeniable this month is that the best available open weight models now come from the Chinese AI labs."* Back then he was comparing them with Mistral, Gemma and Llama. What's new in 2026 is the comparison group. When Willison calls something undeniable, it's not a hot take. It's a man who tests these things for a living conceding the ground moved under him.

I want to be honest about where I started, because this chapter is partly a correction — mine. I assumed "Chinese models are near Mythos level" was benchmark-season exaggeration, the kind of claim that melts on contact with an independent test. Then I read the tables. The claim turned out to be partly true, partly false, and the line between the two halves is the most interesting thing in the entire race. So let me draw the line carefully.

---

## Six Launches, Four Months, Zero Press Conferences

The density of the wave is the story before any benchmark is. [DeepSeek V4](https://simonwillison.net/2026/Apr/24/deepseek-v4/) landed on April 24, seventeen days after Anthropic [unveiled Mythos Preview](/blog/claude-mythos-the-model-too-dangerous-to-release/): a 1.6-trillion-parameter mixture-of-experts with MIT-licensed weights. [GLM-5.2 followed](https://simonwillison.net/2026/Jun/17/glm-52/) the day after the suspension — on coding-plan subscriptions June 13, as open weights on June 16. In mid-July, Moonshot (the lab behind the Kimi models) [released Kimi K3](https://simonwillison.net/2026/Jul/27/kimi-k3/): 2.8 trillion parameters, a one-million-token context, and full open weights on Hugging Face by July 27. Alibaba answered with Qwen3.8-Max in early August. DeepSeek shipped its Pro tier to general availability on August 13. And on August 14, Z.ai — a lab most Western readers had never heard of — released GLM-5.3, which is where this story gets complicated.

Six frontier-adjacent releases in under four months, from four labs, while the American frontier managed one public launch and one government suspension. Willison tracked the arc all year. In April he called DeepSeek V4 ["almost on the frontier, a fraction of the price."](https://simonwillison.net/2026/Apr/24/deepseek-v4/) In June he called GLM-5.2 ["probably the most powerful text-only open weights LLM."](https://simonwillison.net/2026/Jun/17/glm-52/) In July he called Kimi K3 [excellent](https://simonwillison.net/2026/Jul/27/kimi-k3/), while noting that [its own benchmark tables](https://simonwillison.net/2026/Jul/16/kimi-k3/) still had it losing to Fable 5 and GPT-5.6 Sol. The "almost" was shrinking. It wasn't gone.

And the world noticed quietly. Chinese models passed American ones in Hugging Face downloads this spring — 41 percent of the platform's downloads over the prior year, [per CSIS](https://www.csis.org/analysis/what-know-about-chinese-ai-models), the Washington security think tank. That number is not developers being curious. It is the world's builders routing, one dependency at a time, around an American frontier that keeps locking its own doors.

---

## The Claim, Taken Apart

"Near Mythos level" is doing a lot of work in one phrase, and the honest answer depends entirely on which capability you measure. The best evidence comes from an unexpected place: [Z.ai's own GLM-5.3 announcement](https://z.ai/blog/glm-5.3), which publishes a comparison table that includes Fable 5 and GPT-5.6 Sol — and names Mythos 5 in its cyber results. A Chinese lab voluntarily bench-marking itself against the American models it's chasing, footnotes and all. You don't do that if you're hiding something. You do it if you think you're close.

**On the work, it's a tie — and I keep having to retype that sentence in disbelief.** Terminal-Bench 2.1 is real terminal tasks, the bread and butter of agentic coding, and the spread across four labs is less than one point: GLM-5.3 at 88.2, Kimi K3 at 88.3, Fable 5 at 88.0, GPT-5.6 Sol at 88.8. On SWE-Marathon, a long-horizon coding test, Kimi K3 beats Fable 5 by fifteen points, 48.1 to 33.1, and edges GPT-5.6 Sol at 42.5; only Opus 4.8 stays ahead of it, at 48.8. On GDPval-AA v2, an economic-work benchmark evaluated by Artificial Analysis, GLM-5.3 topped the table at 1769 — for two and a half weeks, until [Fable 5.1 posted 1853 on September 1](https://www.anthropic.com/claude-fable-and-mythos-5-1).

Translation: for the work most of us actually delegate to these models — write the code, run the terminal, finish the task — the question "are they close?" is answered. The frontier isn't coming. It's here, and some of it has a download button.

**On one narrow capability, the crossover already happened.** CyberGym measures finding security vulnerabilities — the discipline that made Mythos terrifying. GLM-5.3 scored 84.5, above Mythos 5's 83.8 and GPT-5.6 Sol's 83.6. On that benchmark, by Z.ai's numbers, a Chinese model is the best in the world at discovering security flaws.

**And on the capability that started this whole saga, the gap is real.** Finding a vulnerability and weaponizing it are different jobs. On ExploitBench — chaining a flaw into a working exploit, the skill that made Anthropic treat Mythos Preview as a weapon back in April — GLM-5.3 scores 54.4 against 78.0 for Mythos 5. On ExploitGym, which counts the exploitation tasks a model completes under a time budget, it finishes 105 tasks in two hours and 130 in six; Mythos 5 finishes 181 and 247. And here is the sentence that earned more of my respect than any benchmark in this chapter: Z.ai says this, about itself, in its own launch post. *"Capability is growing fastest exactly where we are furthest behind."* A lab admitting in print that the scariest capability is the one it hasn't reached — I've never seen an American launch say anything like it.

The independent measurements back the honest read. In April, NIST's Center for AI Standards and Innovation evaluated DeepSeek V4 Pro and put it [about eight months behind the frontier](https://www.nist.gov/news-events/news/2026/05/caisi-evaluation-deepseek-v4-pro). DeepSeek's own numbers claimed parity with models released two months earlier; on CAISI's private, uncontaminated coding evaluation it scored 44%, where Opus 4.6 scored 60%. Contamination is a live issue — and so is the distance between a launch table and a test the model hasn't seen.

That was the picture in early September. The independent numbers for GLM-5.3 arrived three weeks later, and they cut both ways. On September 17, CAISI called it [the most cyber-capable open-weight model released to date](https://www.nist.gov/news-events/news/2026/09/caisis-assessment-zais-glm-53-cyber-capabilities), and put it about four months behind the US frontier on cyber: eight months for DeepSeek in April, four for GLM-5.3 in September. On September 29, Anthropic's Frontier Red Team ran it through its own exploitation benchmarks and [found it performing like Mythos Preview](https://www.anthropic.com/research/glm-5-3-and-the-spread-of-advanced-cyber-capabilities) — end-to-end exploits in 50 of 410 ExploitBench attempts, against 56 for the April model, and 4% full control-flow hijacks on their harder binary-exploitation tasks, against 6%. Months, not years. The read above held, and now it has a number.

So the scoreboard reads: matched on the work, months not years behind overall, still clearly behind on the deep exploitation chains that define "Mythos-class" in the first place. Anyone telling you China has fully caught up — or that it's hopelessly behind — is selling you a narrative. The truth is more interesting than either, and it's sitting in a launch post from Beijing.

---

## Glasswing, with Chinese Characteristics

Here's the part that rewired how I think about this race. I expected the Chinese story to be the opposite of the American one — open chaos versus controlled harnesses. It's not the opposite. It's the same play, run by a different team.

GLM-5.3's cyber capability developed faster than Z.ai expected during post-training, and the company's response [read like Anthropic's playbook](https://www.interconnects.ai/p/glm-53-how-chinese-labs-keep-stride): a staged rollout — security partners first, then the API, then weights — plus a request classifier and chain-of-thought monitoring. Suspiciously familiar, if you've read [my piece on harnesses](/blog/the-harness-layer/). The whole industry watched what happened to Mythos and quietly adopted the template.

Z.ai even ran its own Glasswing. Working with security teams in China, Z.ai has used GLM-5.2 and 5.3 to identify [2,436 vulnerabilities across 269 projects](https://z.ai/blog/glm-5.3) — 107 of them critical, the oldest dating back to 1981 — and it tracks them in a public Security Disclosure Ledger. The split tells you how young the effort is: as of December 16, 53 were disclosed and 2,383 were still under embargo. Lab-reported, to be clear; I found no independent audit. But the shape is unmistakable: find the holes, disclose responsibly, patch the world. Project Glasswing with Chinese characteristics.

The difference is what happens *after* the harness. Nathan Lambert, the analyst behind Interconnects, put it with characteristic bluntness: once open weights ship, ["this type of safety barely matters"](https://www.interconnects.ai/p/glm-53-how-chinese-labs-keep-stride). Anyone can take the model, strip the classifier, run it raw. The harness governs the doorway. For Fable, the doorway is the only way in. For GLM and Kimi, the weights eventually walk out the door — and then the harness is a suggestion.

They walked out on August 25, and someone ran the experiment. On September 29, Anthropic's Frontier Red Team [stripped the refusals out of a copy of GLM-5.3](https://www.anthropic.com/research/glm-5-3-and-the-spread-of-advanced-cyber-capabilities) — a technique called abliteration — for roughly $4,400 in compute. Its refusal rate went from above 90% to about 3%, and its cyber capability stayed. No edits required, either: a cover story got the untouched model to engage 64% of the time, and prefilling its reasoning 92%. None of those tricks worked on the hosted Claude models. That is what "barely matters" looks like on paper.

---

## What Eighteen Days Bought

Now back to the sentence this chapter opened with, because the arithmetic of it is brutal.

Washington switched off the *filtered*, classifier-wrapped, safeguarded model over a jailbreak report — and did it so broadly that even defenders lost access. During those eighteen days, models scoring within a point of the American frontier on agentic work, and within reach on vulnerability discovery, were free downloads in every country on Earth. An FT op-ed called the suspension ["a gift to China"](https://www.ft.com/content/d286851f-dcf6-4284-93cc-99063e169c11). The argument is paywalled, but [CSIS makes a version of it in the open](https://www.csis.org/analysis/department-commerce-restricted-access-anthropics-latest-models-what-comes-next): now that export controls have been "used to control model access," every company "must consider the possibility of such controls being used again," and customers who can't count on durable access to a US model are likely to look for options "they deem more reliable." The allies noticed. European politicians cited the controls as further evidence that depending on US AI is a supply-chain vulnerability.

One more datapoint that deserves to be famous and isn't: in June, after the April Mythos and Glasswing announcements, 21 notable organizations published [around 1,500 high- and critical-severity CVEs](https://epoch.ai/data-insights/cve-severity-spike) — real, filed, public vulnerabilities — more than 3.5 times the previous monthly record, by Epoch AI's count. Whichever side of this race you root for, the capability is no longer a demo. It's in the vulnerability databases.

---

## What This Means at the Keyboard

Enough geopolitics. This is a blog for people who ship software, so let's talk about your invoice.

DeepSeek V4 Flash launched in April at $0.14 per million input tokens and $0.28 per million output. Fable 5 costs $10 and $50. That is not a discount; it's a different universe — roughly seventy times cheaper on input. (The model Willison called almost on the frontier was DeepSeek's bigger Pro tier, at $1.74 and $3.48: still six times cheaper than Fable on input, fourteen on output.) Kimi K3 sits at $3/$15. [GLM-5.3-Flash](https://z.ai/blog/glm-5.3-flash) posts Terminal-Bench 2.1 within a point of Opus 4.8 on Z.ai's numbers, 84.3 to 85.0, and [a 3-bit quantized copy](https://thakicloud.com/tech-blog/en/llmops/glm-53-flash-320b-local) of its open weights runs on a 128 GB Mac Studio on your desk. Slowly, but it runs. Your frontier-model bill stopped being a fact this year. It's a choice now.

The switching cost is comically low. A developer on Hacker News described pointing Claude Code at Kimi K3: ["it took like 30 seconds."](https://news.ycombinator.com/item?id=48988094) The harnesses we spent two years building — the context engineering, the skills, the guard rails — turn out to be model-agnostic. The harness is the moat now. The model is a config file.

The caveats are real, but they're not the ones the headlines sell. Censorship varies by *vendor*, not nationality: in a study of 168 sensitive-topic questions, Kimi K2.5 [answered 98.8%](https://www.ellamind.com/blog/llm-censorship-bias-china), a rate matching Claude Opus 4.5 and GPT-OSS-120B, while DeepSeek V3.2 failed 81% of them. "Chinese models are censored" is about as precise as "American models are safe." The model matters more than the flag. And the distillation accusations — Anthropic [reported in February](https://www.anthropic.com/news/detecting-and-preventing-distillation-attacks) that three Chinese labs pulled more than 16 million exchanges out of Claude through roughly 24,000 fraudulent accounts — are a reminder that underneath the benchmark tables, this is also an industrial-espionage story.

So where does the race actually stand, from the keyboard? Three doors, one frontier. Hosted and guarded — Fable, with its classifiers and its government entanglements. Hosted and scaled — OpenAI, whose answer was landing as I wrote this. Or downloadable — Kimi, GLM, DeepSeek: capability you can own, with everything owning it implies. Capability stopped being the differentiator this summer. Governance is what's left.

The downloadable door didn't stand still. On October 23, Moonshot shipped [Kimi K3.1 Pro](https://simonwillison.net/2026/Oct/23/kimi-k31-pro/) at $2/$10, and in Artificial Analysis's Intelligence Index it scored 55: ahead of Fable 5.1 and GPT-6 Astra, both at 53, behind only Opus 5.5. Willison's note was that this was the first time a soon-to-be open-weight model had scored that highly against the frontier. The weights [were on Hugging Face](https://huggingface.co/moonshotai/Kimi-K3.1-Pro) by November 2. And Z.ai, with [GLM-5.4 on November 23](https://simonwillison.net/2026/Nov/23/glm-54/), did something the old script didn't have: it held the weights back, to open-source them "after completing necessary safety hardening." The staged playbook is no longer a one-off. It's the routine.

The frontier is a free download now. The moat moved — and for the first time in this series, I'm not sure anyone knows where it moved to.

Let's keep building. Eyes open.

---

## Resources

- [Z.ai GLM-5.3 announcement](https://z.ai/blog/glm-5.3) — the lab-run benchmark table comparing GLM-5.3 with Kimi K3, Fable 5 and GPT-5.6 Sol, plus the public vulnerability ledger
- [Simon Willison on Kimi K3](https://simonwillison.net/2026/Jul/27/kimi-k3/) — independent hands-on assessment of the 2.8T open-weight release
- [Simon Willison on DeepSeek V4](https://simonwillison.net/2026/Apr/24/deepseek-v4/) — "almost on the frontier, a fraction of the price," with launch pricing
- [Simon Willison on GLM-5.2](https://simonwillison.net/2026/Jun/17/glm-52/) — the June 16 open-weight release, days after the Fable 5 suspension
- [Simon Willison: The best available open weight LLMs now come from China](https://simonwillison.net/2025/Jul/30/chinese-models/) — the July 2025 note behind the "undeniable" quote
- [Kimi K3 model card](https://huggingface.co/moonshotai/Kimi-K3) — specs, evals, and the custom license (model services above $20M revenue need a separate agreement)
- [CAISI: Evaluation of DeepSeek V4 Pro](https://www.nist.gov/news-events/news/2026/05/caisi-evaluation-deepseek-v4-pro) — the eight-month gap, measured on private and uncontaminated benchmarks
- [CAISI: Assessment of GLM-5.3's cyber capabilities](https://www.nist.gov/news-events/news/2026/09/caisis-assessment-zais-glm-53-cyber-capabilities) — the most cyber-capable open-weight model to date, about four months behind
- [CSIS: What to know about Chinese AI models](https://www.csis.org/analysis/what-know-about-chinese-ai-models) — the 41 percent download share and the eight-month assessment
- [CSIS: The Department of Commerce restricted access to Anthropic's latest models](https://www.csis.org/analysis/department-commerce-restricted-access-anthropics-latest-models-what-comes-next) — why model-access export controls are likely to push customers toward open weights
- [Interconnects: How Chinese labs keep stride](https://www.interconnects.ai/p/glm-53-how-chinese-labs-keep-stride) — Nathan Lambert on GLM-5.3's staged release and what open weights do to safety
- [Anthropic Frontier Red Team: GLM-5.3 and the spread of advanced cyber capabilities](https://www.anthropic.com/research/glm-5-3-and-the-spread-of-advanced-cyber-capabilities) — the exploit benchmarks and the abliteration test
- [Epoch AI: CVE severity spike](https://epoch.ai/data-insights/cve-severity-spike) — the 3.5x rise in high- and critical-severity CVEs in June
- [ellamind: LLM censorship study](https://www.ellamind.com/blog/llm-censorship-bias-china) — censorship varies by vendor: Kimi's 98.8% answer rate vs DeepSeek's 81% failure rate
- [Simon Willison on Kimi K3.1 Pro](https://simonwillison.net/2026/Oct/23/kimi-k31-pro/) and [on GLM-5.4](https://simonwillison.net/2026/Nov/23/glm-54/) — the next wave: a 55 on the Intelligence Index, and weights held back for safety hardening
