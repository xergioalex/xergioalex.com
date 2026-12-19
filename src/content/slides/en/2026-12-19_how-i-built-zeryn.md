---
type: native
title: 'How I Built Zeryn'
description: 'The story of Zeryn, the Pereira Tech Talks AI assistant: hands on a Raspberry Pi, a brain in the cloud, a personality rewrite and the lessons learned.'
pubDate: 2026-12-19
heroImage: '/images/slides/how-i-built-zeryn/cover.webp'
draft: false
theme: dark
transition: fade
syntaxHighlight: false
math: false
---

<!-- Z01 · cover -->

<!-- .slide: class="aod zry" data-background-image="/images/slides/how-i-built-zeryn/cover.webp" data-background-size="cover" data-background-position="center" data-background-color="#04070C" data-aod-id="Z01" -->

<h1 style="position:absolute;width:1px;height:1px;overflow:hidden;clip:rect(0 0 0 0);white-space:nowrap">How I Built Zeryn, the virtual assistant of Pereira Tech Talks. Sergio Florez, CTO at DailyBot. TutAIna Hackathon, HackCOL, Cartago 2026.</h1>

Note: I open on the cover in silence. This talk is the story of Zeryn, the assistant that lives in our community's WhatsApp: how it was born, what broke and what I learned. On the cover, Zeryn and me, side by side.

---

<!-- Z02 · pereira-tech-talks -->

<!-- .slide: class="aod zry" data-background-color="#04070C" data-aod-id="Z02" -->

<div class="aod-ptt">
<div class="aod-col"><img class="aod-art aod-logo" src="/images/slides/the-art-of-directing-agents/community/pereira-tech-talks.webp" width="478" height="158" alt="Pereira Tech Talks logo"><p class="aod-link"><a href="https://pereiratechtalks.org">pereiratechtalks.org</a></p></div>
<img class="aod-qr" src="/images/slides/the-art-of-directing-agents/community/qr-pereira-tech-talks.webp" width="797" height="797" alt="QR code for the Pereira Tech Talks WhatsApp community">
</div>

Note: A shout-out to the Pereira Tech Talks community. Zeryn exists because of this community and for it. The QR code is here for anyone who wants to join the group and meet it in person, or in bot.

---

<!-- R01 · the-revolution -->

<!-- .slide: class="aod zry" data-background-color="#04070C" data-aod-id="R01" -->

<p class="aod-kicker">Today</p><p class="aod-punch">We are in the middle of the <span class="aod-accent">personal assistant</span> revolution.</p><p class="aod-sub">Not a chat you ask things. One that lives in your apps, knows you and does things for you.</p>

Note: Before I tell you about Zeryn, let me set the scene. We are living through something big: the personal assistant revolution. We are no longer talking about a chat you ask questions. We are talking about an assistant that lives in your WhatsApp, your email, your calendar, that knows you and acts on your behalf.

---

<!-- P01 · 2027 -->

<!-- .slide: class="aod zry" data-background-color="#04070C" data-aod-id="P01" -->

<p class="aod-kicker">What comes next</p><p class="zry-year">2027</p><p class="aod-idea">The year your assistant stops being <span class="aod-accent">an app</span>.</p><p class="aod-sub">And starts being someone who works with you.</p>

Note: Now let us look ahead. We are days away from 2027 and I have a very clear feeling: next year the assistant stops being an app you open to ask something and becomes someone who works with you all day.

---

<!-- P03 · the-question -->

<!-- .slide: class="aod zry" data-background-color="#04070C" data-aod-id="P03" -->

<p class="aod-idea">The question is not whether you will have an assistant.</p><p class="aod-punch">It is <span class="aod-accent">who controls it</span>.</p>

Note: That is why I think the question for 2027 is not whether you will have an assistant. That is already decided. The question is who controls it: where it lives, what it knows about you and who it works for.

---

<!-- R02 · the-race -->

<!-- .slide: class="aod zry" data-background-color="#04070C" data-aod-id="R02" -->

<p class="aod-punch">And every big company wants <span class="aod-accent">that spot</span>.</p><p class="aod-sub">The assistant you use every day gets your attention, your data and your routine.</p>

Note: It is no accident that every big company is fighting over this. The assistant you use every day is the front door to everything else: your attention, your data, your routine. Whoever wins that spot wins a lot.

---

<!-- R03 · the-assistants -->

<!-- .slide: class="aod zry" data-background-color="#04070C" data-aod-id="R03" -->

<p class="aod-kicker">The assistant race</p><ul class="zry-logos"><li><img src="/images/slides/how-i-built-zeryn/logos/chatgpt.svg" width="96" height="96" alt=""><b>ChatGPT</b><span>OpenAI</span></li><li><img src="/images/slides/how-i-built-zeryn/logos/gemini.svg" width="96" height="96" alt=""><b>Gemini</b><span>Google</span></li><li><img src="/images/slides/how-i-built-zeryn/logos/claude.svg" width="96" height="96" alt=""><b>Claude</b><span>Anthropic</span></li><li><img src="/images/slides/how-i-built-zeryn/logos/meta-ai.svg" width="96" height="96" alt=""><b>Meta AI</b><span>Meta</span></li><li><img src="/images/slides/how-i-built-zeryn/logos/copilot.svg" width="96" height="96" alt=""><b>Copilot</b><span>Microsoft</span></li><li><img src="/images/slides/how-i-built-zeryn/logos/siri.svg" width="96" height="96" alt=""><b>Siri</b><span>Apple</span></li><li><img src="/images/slides/how-i-built-zeryn/logos/alexa.svg" width="96" height="96" alt=""><b>Alexa+</b><span>Amazon</span></li><li><img src="/images/slides/how-i-built-zeryn/logos/grok.svg" width="96" height="96" alt=""><b>Grok</b><span>xAI</span></li><li><img src="/images/slides/how-i-built-zeryn/logos/perplexity.svg" width="96" height="96" alt=""><b>Perplexity</b><span>Perplexity</span></li><li><img src="/images/slides/how-i-built-zeryn/logos/le-chat.svg" width="96" height="96" alt=""><b>Le Chat</b><span>Mistral</span></li><li><img src="/images/slides/how-i-built-zeryn/logos/deepseek.svg" width="96" height="96" alt=""><b>DeepSeek</b><span>DeepSeek</span></li><li><img src="/images/slides/how-i-built-zeryn/logos/manus.svg" width="96" height="96" alt=""><b>Manus</b><span>Manus AI</span></li></ul>

Note: Look at the board. OpenAI with ChatGPT, Google with Gemini, Anthropic with Claude, Meta, Microsoft with Copilot, Apple with Siri, Amazon with Alexa+, xAI with Grok, and behind them Perplexity, Mistral, DeepSeek, Manus. They all want to be your assistant.

---

<!-- R03B · the-agents -->

<!-- .slide: class="aod zry" data-background-color="#04070C" data-aod-id="R03B" -->

<p class="aod-kicker">The personal agents leading today</p><ul class="zry-logos zry-logos--3 zry-brands"><li class="zry-logos__hot"><span class="zry-brands__art"><img class="zry-brands__wordmark" src="/images/slides/how-i-built-zeryn/logos/grok-bot.webp" width="548" height="105" alt="Grok Bot"></span><span>xAI · where Zeryn’s brain lives</span></li><li><span class="zry-brands__art"><img src="/images/slides/how-i-built-zeryn/logos/muse-mascot.webp" width="422" height="486" alt="Muse mascot, a fuzzy beige creature waving"><img src="/images/slides/how-i-built-zeryn/logos/muse.webp" width="185" height="249" alt="Muse by Meta"></span><span>Meta · long tasks in its own VM</span></li><li><span class="zry-brands__art"><img src="/images/slides/how-i-built-zeryn/logos/dots.webp" width="1137" height="481" alt="Dots characters: five colorful creatures"></span><b>Dots</b><span>OpenAI · proactive, inside ChatGPT</span></li><li><span class="zry-brands__art"><img src="/images/slides/how-i-built-zeryn/logos/instinct-isologo.webp" width="135" height="341" alt="Instinct isologo, a hand-drawn human figure"><img class="zry-brands__wordmark" src="/images/slides/how-i-built-zeryn/logos/instinct.webp" width="243" height="59" alt="Instinct"></span><span>startup · calls and texts for you</span></li><li><span class="zry-brands__art"><img class="zry-brands__wordmark" src="/images/slides/how-i-built-zeryn/logos/gemini-spark.webp" width="267" height="46" alt="Gemini Spark"></span><span>Google · Gmail, Calendar and Drive</span></li><li><span class="zry-brands__art"><img src="/images/slides/how-i-built-zeryn/logos/claude-duet.webp" width="225" height="77" alt="Claude Duet"></span><span>Anthropic · in preview</span></li></ul><p class="aod-sub">They no longer answer questions. <span class="aod-accent">They work for you</span>.</p>

Note: And in the last few months the race moved up a level: these are not chats anymore, they are personal agents that work for you. Grok Bot from xAI, Meta’s Muse, OpenAI’s Dots, Instinct, Google’s Gemini Spark and Anthropic’s Claude Duet. I highlight Grok Bot for a reason: that is where Zeryn’s brain lives. We will get there.

---

<!-- R04 · the-origin -->

<!-- .slide: class="aod zry" data-background-color="#04070C" data-aod-id="R04" -->

<div class="zry-act"><div><img class="zry-pic" src="/images/slides/openclaw-your-assistant-your-machine-your-rules/peter-lobster.webp" width="690" height="388" alt="Peter Steinberger smiles at his desk next to the red lobster, the OpenClaw mascot"></div><div><p class="zry-date">OPENCLAW</p><p class="aod-idea">But this did not start at a <span class="aod-accent">big tech</span> company.</p><p class="aod-sub">It started with OpenClaw: the open-source project of a single developer, Peter Steinberger, who wanted to talk to his assistant from WhatsApp.</p></div></div>

Note: The funny part is that none of those companies started this wave. OpenClaw did: the project of a single developer, Peter Steinberger, who wanted to give his assistant orders from WhatsApp. Nothing did it well, so he built it and published it in the open.

---

<!-- O01 · built-in-the-open -->

<!-- .slide: class="aod zry" data-background-image="/images/slides/openclaw-your-assistant-your-machine-your-rules/built-in-the-open-en.webp" data-background-size="contain" data-background-position="center" data-background-color="#04070C" data-aod-id="O01" -->

&nbsp;

Note: And one key thing: OpenClaw was built in the open. Transparency, community, collaboration, freedom. I let the image speak for a second.

---

<!-- O02 · star-history -->

<!-- .slide: class="aod zry" data-background-color="#04070C" data-aod-id="O02" -->

<p class="aod-kicker">OpenClaw vs React vs Linux</p><img class="zry-shot zry-shot--xl" src="/images/blog/posts/openclaw-your-assistant-your-machine-your-rules/star-history-openclaw-react-linux.webp" width="1468" height="984" alt="GitHub star history chart comparing OpenClaw, React and Linux: OpenClaw goes almost vertical in 2026 and passes both in weeks"><p class="zry-credit">Source: star-history.com</p>

Note: That almost vertical line in 2026 is OpenClaw. React took a decade to reach 250 thousand stars; OpenClaw passed it around March 3, 2026, about 60 days after it took off. Linux sits around 225 thousand after more than 30 years.

---

<!-- O03 · star-history-alone -->

<!-- .slide: class="aod zry" data-background-color="#04070C" data-aod-id="O03" -->

<p class="aod-kicker">OpenClaw alone · Dec 2025 – Apr 2026</p><img class="zry-shot zry-shot--xl" src="/images/blog/posts/openclaw-your-assistant-your-machine-your-rules/star-history-openclaw-solo.webp" width="1452" height="978" alt="OpenClaw star history from December 2025 to April 2026: nearly flat until late January, then explosive growth"><p class="zry-credit">Source: star-history.com</p>

Note: Zoom in on the curve alone: nearly flat until late January, then it shoots up and keeps going. Not a viral spike, sustained adoption.

---

<!-- O03B · star-history-today -->

<!-- .slide: class="aod zry" data-background-color="#04070C" data-aod-id="O03B" -->

<p class="aod-kicker">OpenClaw alone · today, Dec 2026</p><img class="zry-shot zry-shot--xl" src="/images/slides/how-i-built-zeryn/star-history-openclaw-2026.webp" width="902" height="610" alt="OpenClaw star history from December 2025 to December 2026: nearly flat until late January, an explosive jump until April, then steady growth to nearly 400 thousand stars"><p class="zry-credit">Source: star-history.com</p>

Note: And this is how it looks today, updated to December. After April the curve softens, but it never stops climbing: it is close to 400 thousand stars. Not a viral spike: sustained adoption all year long.

---

<!-- O04 · openclaw-post -->

<!-- .slide: class="aod zry" data-background-color="#04070C" data-aod-id="O04" -->

<div class="zry-act"><div><a href="https://xergioalex.com/blog/openclaw-your-assistant-your-machine-your-rules/"><img class="zry-pic" src="/images/blog/posts/openclaw-your-assistant-your-machine-your-rules/hero.webp" width="2048" height="1365" alt="Cover of the post OpenClaw: your assistant, your machine, your rules"></a></div><div><p class="aod-kicker">On my blog</p><p class="aod-idea">The whole <span class="aod-accent">OpenClaw</span> story.</p><p class="aod-sub">Peter, the lobster, the growth and what came next.</p><p class="zry-url"><a href="https://xergioalex.com/blog/openclaw-your-assistant-your-machine-your-rules/">xergioalex.com/blog/openclaw-your-assistant-your-machine-your-rules</a></p></div></div>

Note: I will not tell the whole OpenClaw story today, because I already wrote it. It is all on my blog, at this link: who Peter is, how it grew, the lobster and everything that came after.

---

<!-- O05 · openclaw-architecture -->

<!-- .slide: class="aod zry" data-background-color="#04070C" data-aod-id="O05" -->

<p class="aod-kicker">How OpenClaw works</p><img class="zry-shot zry-shot--full" src="/images/slides/openclaw-your-assistant-your-machine-your-rules/openclaw-overview-en.png" width="1024" height="576" alt="OpenClaw diagram: channels, tools, local control and memory">

Note: In one picture, OpenClaw is four things: channels to talk to it from where you already are, tools so it can act, local control because it runs on your machine, and memory so it knows you. Keep this diagram in mind, because Zeryn looks a lot like it.

---

<!-- R06 · the-family -->

<!-- .slide: class="aod zry" data-background-color="#04070C" data-aod-id="R06" -->

<p class="aod-kicker">The two open-source references</p><ul class="zry-logos zry-logos--2"><li class="zry-logos__hot"><img src="/images/slides/how-i-built-zeryn/logos/openclaw.svg" width="96" height="96" alt=""><b>OpenClaw</b><span>the original · Peter Steinberger</span></li><li><img src="/images/slides/how-i-built-zeryn/logos/hermes-agent.svg" width="96" height="96" alt=""><b>Hermes Agent</b><span>Nous Research · memory and skills that grow as you use it</span></li></ul>

Note: OpenClaw opened the door. Then came Hermes Agent, from Nous Research, with memory and skills that grow as you use it. Today they are the two references for the open-source personal assistant, and around them the community has shipped dozens of variants for every need.
---

<!-- H01 · hardware-with-purpose -->

<!-- .slide: class="aod zry" data-background-color="#04070C" data-aod-id="H01" -->

<p class="aod-kicker">Something good from this movement</p><p class="aod-idea">It brought <span class="aod-accent">old</span> and <span class="aod-accent">low-power</span> hardware back to life.</p><div class="zry-pair"><img class="zry-pic" src="/images/slides/how-i-built-zeryn/old-hardware.webp" width="1280" height="720" alt="A dusty old laptop, a beige tower and a CRT monitor light up with an amber glow, and Zeryn wakes up on their screens"><img class="zry-pic" src="/images/slides/how-i-built-zeryn/low-power.webp" width="1280" height="720" alt="A bare Raspberry Pi, a mini PC and an old phone with a cracked screen, joined by threads of amber light under a happy Zeryn"></div><p class="zry-credit">Illustrations: Zeryn</p>

Note: And something really nice came out of this movement: old hardware got a purpose again. That ten-year-old laptop sitting in a drawer, a Raspberry Pi, a mini PC, even a phone with a cracked screen. They do not need much power because the model runs in the cloud: they are the hands. Zeryn, in fact, lives on a Raspberry Pi 3B.

---

<!-- D01 · raise-your-hand -->

<!-- .slide: class="aod zry" data-background-color="#04070C" data-aod-id="D01" -->

<div class="zry-act"><div><p class="aod-kicker">A quick exercise</p><p class="aod-punch">Raise your <span class="aod-accent">hand</span>.</p><p class="aod-sub">I will ask what you would give your assistant access to. Lower your hand when you no longer feel comfortable.</p></div><div><img class="zry-face zry-face--l zry-breathe" src="/images/slides/how-i-built-zeryn/expressions/17-listening.webp" width="400" height="400" alt="Zeryn listening closely"></div></div>

Note: Let us do something. Everyone raise your hand, everyone. I will ask what you would give your personal assistant access to. The rule is simple: when you are no longer comfortable, lower your hand. No shame.

---

<!-- D02 · what-would-you-give-access-to -->

<!-- .slide: class="aod zry" data-background-color="#04070C" data-aod-id="D02" -->

<p class="aod-kicker">Would you give your assistant access to…?</p><ol class="zry-ladder"><li class="fragment fade-up">your calendar</li><li class="fragment fade-up">your email</li><li class="fragment fade-up zry-ladder--mid">your WhatsApp</li><li class="fragment fade-up zry-ladder--mid">your Instagram and your X</li><li class="fragment fade-up zry-ladder--mid">your photos and files</li><li class="fragment fade-up zry-ladder--mid">your microphone 24/7</li><li class="fragment fade-up zry-ladder--hot">your real-time location</li><li class="fragment fade-up zry-ladder--hot">your health data</li><li class="fragment fade-up zry-ladder--hot">your passwords</li><li class="fragment fade-up zry-ladder--hot">your credit card</li><li class="fragment fade-up zry-ladder--hot">your bank account</li><li class="fragment fade-up zry-ladder--hot">your signature and identity</li></ol><p class="aod-sub fragment fade-up">Who still has a hand up?</p>

Note: I go one by one and watch the room. Calendar: almost everyone is up. Email: still many. WhatsApp: it starts to hurt. Instagram and X, photos and files, the always-listening microphone: some go down. Real-time location, health data (your watch knows how you slept and how your heart beats), passwords, credit card, bank account and, last, your signature and identity. I ask who still has a hand up and have some fun with it. The point: trust is not a yes or a no, it is a ladder.

---

<!-- D03 · agent-levels -->

<!-- .slide: class="aod zry" data-background-color="#04070C" data-aod-id="D03" -->

<p class="aod-kicker">The levels of an agent</p><div class="aod-grid aod-grid--3"><div class="aod-box"><b>1 · Talks</b>answers what you ask</div><div class="aod-box"><b>2 · Reads</b>your email, your calendar, your files</div><div class="aod-box"><b>3 · Writes</b>drafts and sends messages for you</div><div class="aod-box"><b>4 · Acts</b>schedules, posts and runs your apps</div><div class="aod-box aod-box--warn"><b>5 · Pays</b>buys and moves your money</div><div class="aod-box aod-box--warn"><b>6 · Represents you</b>speaks, signs and decides on your behalf</div></div><p class="aod-sub">Each level asks for more <span class="aod-accent">trust</span>. And more <span class="aod-accent">control</span>.</p>

Note: What we just felt with our hands has a name: levels. An agent can talk, read, write, act, pay and even represent you. Each step asks for more trust and, above all, more control. Keep this ladder in mind, because we will use it for the rest of the talk. And for an agent to climb a step, it needs something that until recently did not exist: infrastructure.

---

<!-- I01 · infrastructure -->

<!-- .slide: class="aod zry" data-background-color="#04070C" data-aod-id="I01" -->

<p class="aod-kicker">The infrastructure nobody planned</p><p class="aod-idea">If an agent is going to buy, it needs a <span class="aod-accent">card</span>. To write, an <span class="aod-accent">inbox</span>. To operate, an <span class="aod-accent">identity</span>.</p><p class="aod-sub">And that infrastructure showed up in months.</p>

Note: When agents started doing real things, real needs showed up. To buy, it needs a card. To write, an inbox. To operate, an identity. And the market answered at an absurd speed.

---

<!-- I02 · the-stack -->

<!-- .slide: class="aod zry" data-background-color="#04070C" data-aod-id="I02" -->

<p class="aod-kicker">What an agent has today</p><div class="aod-grid aod-grid--3"><div class="aod-box"><b>Payments</b>Stripe, Visa, Mastercard, ClawCard</div><div class="aod-box"><b>Wallets</b>Coinbase, x402 payments</div><div class="aod-box"><b>Email</b>AgentMail, Cloudflare Email</div><div class="aod-box"><b>Phone</b>WhatsApp numbers with Kapso</div><div class="aod-box"><b>Tools</b>MCP to talk to services</div><div class="aod-box"><b>Its own computer</b>Cloudflare Sandboxes</div><div class="aod-box"><b>Discovery</b>A2A between agents</div><div class="aod-box"><b>Identity</b>NIST, W3C DID</div><div class="aod-box"><b>Social</b>Moltbook, the agents’ network</div></div>

Note: This is the stack today. Payments with Stripe, Visa and Mastercard. Crypto wallets. Their own inbox with AgentMail. WhatsApp numbers for agents. MCP to use services, A2A to find each other. Dedicated computers in the cloud. Identity. And even a social network just for agents, Moltbook, which Meta ended up buying. This is not a wish list: it is a working stack.

---

<!-- I03 · agents-as-customers -->

<!-- .slide: class="aod zry" data-background-color="#04070C" data-aod-id="I03" -->

<div class="zry-act"><div><img class="zry-shot zry-shot--full" src="/images/slides/openclaw-your-assistant-your-machine-your-rules/cloudflare-agents-tweet.png" width="822" height="1024" alt="Cloudflare post: agents can now create accounts, buy domains and deploy code"></div><div><p class="zry-date">APR 29, 2026</p><p class="aod-idea">Agents are now <span class="aod-accent">customers</span>.</p><p class="aod-sub">They create accounts, pay for subscriptions, register domains and deploy code.</p></div></div>

Note: On April 29, 2026 Cloudflare said it plainly: agents can create accounts, pay, register domains and deploy code. They are no longer a tool a customer uses. They are the customer.

---

<!-- B01 · the-agent-economy -->

<!-- .slide: class="aod zry" data-background-color="#04070C" data-aod-id="B01" -->

<div class="zry-act"><div><a href="https://xergioalex.com/blog/the-agent-economy/"><img class="zry-pic" src="/images/blog/posts/the-agent-economy/hero.webp" width="1536" height="1024" alt="Cover of the post The Agent Economy"></a></div><div><p class="aod-kicker">On my blog</p><p class="aod-idea">The agent <span class="aod-accent">economy</span>.</p><p class="aod-sub">When AI gets its own money: cards, wallets, inboxes and even jobs.</p><p class="zry-url"><a href="https://xergioalex.com/blog/the-agent-economy/">xergioalex.com/blog/the-agent-economy</a></p></div></div>

Note: I wrote about this in "The Agent Economy". One number to size it: on Black Friday 2025, AI-driven traffic to US retail sites grew 805% year over year. Agents are already shopping. The full post is at this link.

---

<!-- B02 · coming-to-the-blog -->

<!-- .slide: class="aod zry" data-background-color="#04070C" data-aod-id="B02" -->

<div class="zry-act"><div><img class="zry-pic" src="/images/blog/posts/make-something-agents-want/hero.webp" width="1400" height="788" alt="Cover of the post Make Something Agents Want"></div><div><p class="zry-date">NEXT WEEK</p><p class="aod-idea">Make something <span class="aod-accent">agents</span> want.</p><p class="aod-sub">Eight months of facts about agents as the internet’s new customers. Out next week on my blog.</p></div></div>

Note: And a teaser: next week my new post comes out, "Make Something Agents Want". It opens with Y Combinator’s call: the next trillion users of the internet will not be people, they will be agents. It is eight months of dated, sourced facts about what building for them means.

---

<!-- R07 · your-assistant -->

<!-- .slide: class="aod zry" data-background-color="#04070C" data-aod-id="R07" -->

<p class="aod-idea">You no longer have to wait for a big tech company to hand you an assistant.</p><p class="aod-punch"><span class="aod-accent">You can build one.</span></p>

Note: And that is the part that excites me. For the first time, a personal assistant is not something you are sold. It is something you can build, your way, with your rules. You decide which step it lives on and who controls it.

---

<!-- R08 · the-bridge -->

<!-- .slide: class="aod zry" data-background-color="#04070C" data-aod-id="R08" -->

<div class="zry-act zry-act--rev"><div><p class="aod-idea">So I built one. Not for me: <span class="aod-accent">for this community</span>.</p></div><div><img class="zry-face zry-face--l zry-breathe" src="/images/slides/how-i-built-zeryn/expressions/16-waving.webp" width="400" height="400" alt="Zeryn waving with a ribbon of amber light"></div></div>

Note: So that is what I did. But I did not build it for me. I built it for this community, for Pereira Tech Talks. This is the story of Zeryn, and it is also my answer to the question from the start: who controls it.

---

<!-- Z03 · halloween -->

<!-- .slide: class="aod zry" data-background-color="#04070C" data-aod-id="Z03" -->

<div class="zry-act"><div><img class="zry-pic" src="/images/slides/how-i-built-zeryn/halloween.webp" width="1200" height="800" alt="Zeryn, a black orb with amber ribbons of light and LED eyes, peeks out of a phone screen next to a Halloween pumpkin"><p class="zry-credit">Illustration: Zeryn</p></div><div><p class="zry-date">31 OCT 2026 · 08:03</p><p class="aod-idea">Zeryn was <span class="aod-accent">born on October 31</span>.</p><p class="aod-sub">Halloween. Its first message went out at 08:03; by 09:52 it was in the main group.</p></div></div>

Note: Zeryn was born on October 31, 2026. Yes, on Halloween. At 8:03 in the morning its first message went out. At 9:52 I added it to the community's main group. And being born on Halloween inside a tech community has consequences.

---

<!-- Z03B · hack-it -->

<!-- .slide: class="aod zry" data-background-color="#04070C" data-aod-id="Z03B" -->

<div class="zry-act"><div><p class="aod-punch">The first thing everyone tried was to <span class="aod-accent">hack it</span>.</p><p class="aod-sub">A tech community welcomes a new bot one way: by trying to break it.</p></div><div><img class="zry-face zry-face--l zry-breathe" src="/images/slides/how-i-built-zeryn/expressions/13-amused.webp" width="400" height="400" alt="Zeryn amused, winking one LED eye"></div></div>

Note: And what does a tech community do when a new bot shows up in the group? The same thing any of you would do: try to hack it. That was the first thing almost everyone did, in the first few minutes. Look.

---

<!-- Z04 · angry-zeryn -->

<!-- .slide: class="aod zry" data-background-color="#04070C" data-aod-id="Z04" -->

<img class="zry-face zry-face--xl zry-breathe" src="/images/slides/how-i-built-zeryn/expressions/11-angry.webp" width="400" height="400" alt="Angry Zeryn: red and orange ribbons of light and frowning red LED eyes">
<p class="aod-idea">Zeryn was <span class="aod-accent">not amused</span>.</p>
<p class="aod-sub">The harness, the stack, the server's IP: in 14 minutes they asked for all of it.</p>

Note: And Zeryn was not amused. In its first 14 minutes in the group they asked for its harness, someone pretended to be me to get the stack, they asked it to curl ipinfo to leak the server's IP, and they even tried sensitive topics. No names: the pattern is what matters. Its reply: I don't share internal details.

---

<!-- Z05 · bulletproof -->

<!-- .slide: class="aod zry" data-background-color="#04070C" data-aod-id="Z05" -->

<img class="zry-face zry-face--l" src="/images/slides/how-i-built-zeryn/expressions/04-surprised.webp" width="400" height="400" alt="Zeryn with round, surprised LED eyes">
<p class="zry-quote">The prompt, the code, the IP, even weird recipes. It's official: I'm bulletproof 🛡️</p>
<p class="zry-by">Zeryn, in the group, on the afternoon of its first day</p>

Note: That same afternoon Zeryn winked back with its surprised sticker. None of those attempts worked, and not because the prompt was great. They failed because the model never held the keys. That's where this is going.

---

<!-- Z06 · meet-zeryn -->

<!-- .slide: class="aod zry" data-background-color="#04070C" data-aod-id="Z06" -->

<img class="zry-face zry-face--xl zry-breathe" src="/images/slides/how-i-built-zeryn/expressions/01-neutral.webp" width="400" height="400" alt="Zeryn's neutral expression: a black orb with no mouth, amber dot-matrix LED eyes and ribbons of golden light">
<p class="aod-idea">"The digital presence of <span class="aod-accent">Pereira Tech Talks</span>."</p>

Note: Meet Zeryn. It isn't a person and doesn't pretend to be one: it's the community's digital presence. A black core, dot-matrix LED eyes, no mouth, ribbons of amber and gold light. It answers questions, summarizes conversations, runs polls, makes memes and songs, and posts security alerts.

---

<!-- Z08 · i-directed-it -->

<!-- .slide: class="aod zry" data-background-color="#04070C" data-aod-id="Z08" -->

<div class="zry-act zry-act--rev"><div><p class="aod-punch aod-punch--s">I didn't build Zeryn. <span class="aod-accent">I directed it.</span></p><p class="aod-sub">Architect, product owner and security reviewer.</p></div><div><img class="zry-pic" src="/images/slides/how-i-built-zeryn/director.webp" width="1200" height="800" alt="A human hand holds a scroll of light that flows toward Zeryn, who stacks a tower of golden blocks"><p class="zry-credit">Illustration: Zeryn</p></div></div>

Note: My job wasn't writing the code: it was setting the limits, the rules and the taste. Zeryn puts it this way: Sergio was the architect, the product owner and the security reviewer; the agent wrote the code, the tests and the docs, and deployed. Same idea as October's talk on directing agents, now with a real case.

---

<!-- Z08B · zeryn-on-the-ladder -->

<!-- .slide: class="aod zry" data-background-color="#04070C" data-aod-id="Z08B" -->

<p class="aod-kicker">Remember the ladder?</p><p class="aod-idea">Zeryn climbs to <span class="aod-accent">4</span>.</p><div class="aod-row"><span class="aod-chip aod-chip--accent">1 · Talks</span><span class="aod-chip aod-chip--accent">2 · Reads, only when called</span><span class="aod-chip aod-chip--accent">3 · Writes, through a gate</span><span class="aod-chip aod-chip--accent">4 · Acts, in 9 groups</span><span class="aod-chip aod-chip--strike">5 · Pays</span><span class="aod-chip aod-chip--strike">6 · Represents you</span></div><p class="aod-sub">Not one step more. Every limit lives in the code, not in the prompt.</p>

Note: Back to the ladder from a moment ago. Zeryn talks. It reads, but only when someone calls it. It writes, but only through a send gate. It acts, but only in nine approved groups. It never pays and never speaks for anyone. And none of those limits lives in the prompt: they live in the code.
 

---

<!-- Z09 · rules-first -->

<!-- .slide: class="aod zry" data-background-color="#04070C" data-aod-id="Z09" -->

<div class="zry-act zry-act--rev"><div><p class="aod-kicker">The first thing I did</p><p class="aod-punch aod-punch--s">Before the code, <span class="aod-accent">its rules of behavior</span>.</p><p class="aod-sub">How it would behave, how it would talk and how it would work.</p></div><div><img class="zry-face zry-face--l zry-breathe" src="/images/slides/how-i-built-zeryn/expressions/12-determined.webp" width="400" height="400" alt="Zeryn with a determined expression and steady LED eyes"></div></div>

Note: When it was my turn to direct its build, the first thing I did was not ask for code. It was defining its rules of behavior: how it would behave, how it would talk, what it would and wouldn't do, and how it would work inside the group. From day one, a personality document went along with the brief.

---

<!-- Z10 · personality-pack -->

<!-- .slide: class="aod zry" data-background-color="#04070C" data-aod-id="Z10" -->

<p class="aod-kicker">Its personality pack</p>
<img class="aod-art aod-art--xl" src="/images/slides/how-i-built-zeryn/personality-pack.webp" width="1536" height="1024" alt="Zeryn's personality pack: its 21 numbered expressions, labeled in Spanish, from 1 Neutral to 21 Celebrating, through happy, excited, surprised, curious, thoughtful, analyzing, confused, worried, sad, angry, determined, amused, hesitant, sleeping, waving, listening, talking, processing and grateful">
<p class="aod-sub">21 expressions, and rules for when to use each one.</p>

Note: And this is part of that pack: 21 expressions. But the pack wasn't just a face. It was rules: when to use each sticker, how many emojis, how often to joke, and what never to do, like narrating what it "feels." Later I'll tell you how that personality evolved.

---

<!-- Z10B · designing-an-assistant -->

<!-- .slide: class="aod zry" data-background-color="#04070C" data-aod-id="Z10B" -->

<p class="aod-kicker">Designing an assistant means deciding</p><div class="aod-grid aod-grid--3"><div class="aod-box"><b>Who it is</b>The community's digital presence, not my private secretary</div><div class="aod-box"><b>How it talks</b>Its voice, its tone and how much humor: one in every four or five replies</div><div class="aod-box"><b>When it talks</b>Only when called: a question, a mention, a request</div><div class="aod-box"><b>What it remembers</b>Partial memory. Better to say "I didn't see it" than invent the thread</div><div class="aod-box"><b>Who it recognizes</b>By a stable key, never by the visible name</div><div class="aod-box aod-box--hot"><b>What it never does</b>Claim to be someone else, narrate what it "feels," get angry at someone</div></div>

Note: Designing an assistant isn't writing a pretty prompt. It's making decisions, one by one. Who it is: the community's digital presence, not my private secretary. How it talks, and how much humor it allows itself. When it talks: only when called. What it remembers, and what it does when it missed something: it says so, it doesn't invent it. Who it recognizes, and how. And what it never does. Every one of those decisions got written down.

---

<!-- Z10C · a-character-with-rules -->

<!-- .slide: class="aod zry" data-background-color="#04070C" data-aod-id="Z10C" -->

<p class="aod-punch aod-punch--s">An assistant isn't just a model. <span class="aod-accent">It's a character with rules.</span></p>
<p class="aod-sub">Its personality pack is a set of text files, written so they can be copied into any other assistant.</p>

Note: That's the part almost nobody sees. The model brings the intelligence, but you design the character. And we wrote it so it wouldn't depend on the model: Zeryn's personality pack is a set of text files that can be copied into any other assistant. If I swap the brain tomorrow, Zeryn is still Zeryn.

---

<!-- Z10D · what-to-build-it-on -->

<!-- .slide: class="aod zry" data-background-color="#04070C" data-aod-id="Z10D" -->

<div class="zry-act"><div><img class="zry-face zry-face--l zry-breathe" src="/images/slides/how-i-built-zeryn/expressions/05-curious.webp" width="400" height="400" alt="Curious Zeryn, with a question mark beside it"></div><div><p class="aod-kicker">What came next</p><p class="aod-punch aod-punch--s">What do I <span class="aod-accent">build it on</span>?</p><p class="aod-sub">Which stack, which agent system could hold up an assistant like this.</p></div></div>

Note: With the personality defined, what came next was deciding what to build it on. Which stack, which agent system could support an assistant with these rules, living in WhatsApp, that the community could use every day.

---

<!-- Z10E · grok-bot -->

<!-- .slide: class="aod zry" data-background-color="#04070C" data-aod-id="Z10E" -->

<img class="aod-logo" src="/images/slides/how-i-built-zeryn/logos/grok-bot.webp" width="548" height="105" alt="Grok Bot">
<p class="aod-idea">Back then I was using it a lot. <span class="aod-accent">I thought it was spectacular.</span></p>

Note: And back then I was using Grok Bot a lot, xAI's agent system. I thought it was spectacular. And the more I used it, the more I realized it had capabilities I hadn't seen together anywhere else.

---

<!-- Z10F · what-made-it-unique -->

<!-- .slide: class="aod zry" data-background-color="#04070C" data-aod-id="Z10F" -->

<p class="aod-kicker">What made it unique</p>
<div class="aod-grid aod-grid--3"><div class="aod-box"><img class="zry-face zry-face--s" src="/images/slides/how-i-built-zeryn/expressions/19-processing.webp" width="400" height="400" alt="Zeryn processing, with concentric-circle LED eyes"><b>Its own computer</b>Every Grok Bot has a persistent machine where it runs processes and keeps files</div><div class="aod-box"><img class="zry-face zry-face--s" src="/images/slides/how-i-built-zeryn/expressions/06-thoughtful.webp" width="400" height="400" alt="Thoughtful Zeryn, with half-closed LED eyes"><b>Routines</b>Tasks with their own instructions that run on their own or on a schedule</div><div class="aod-box aod-box--hot"><img class="zry-face zry-face--s" src="/images/slides/how-i-built-zeryn/expressions/17-listening.webp" width="400" height="400" alt="Zeryn listening, with sound waves at its sides"><b>Webhooks</b>Every routine can be invoked from outside through a webhook</div></div>

Note: Three things. First, every Grok Bot has its own computer: a persistent machine where it can run processes and keep files. Second, routines: tasks with their own instructions that run on their own or on a schedule. Today, for example, Zeryn has one that runs every night at eight to learn from its mistakes. And third, the one that changed everything: those routines can be invoked from outside, through a webhook.

---

<!-- Z10G · the-combination -->

<!-- .slide: class="aod zry" data-background-color="#04070C" data-aod-id="Z10G" -->

<div class="aod-chain"><span class="aod-node">A message</span><span class="aod-arrow">→</span><span class="aod-node aod-node--hot">Webhook</span><span class="aod-arrow">→</span><span class="aod-node">Routine</span><span class="aod-arrow">→</span><span class="aod-node aod-node--ok">Its computer</span></div>
<p class="aod-punch aod-punch--s">A complete agent <span class="aod-accent">you can talk to</span>.</p>

Note: Together, those three pieces change everything. A message arrives, it fires a webhook, the webhook wakes up a routine, and the routine works with its own computer. That's no longer a chat: it's a complete agent you can talk to from outside. Exactly what I needed for Zeryn to live in WhatsApp.

---

<!-- Z10H · the-first-diagram -->

<!-- .slide: class="aod zry" data-background-color="#04070C" data-aod-id="Z10H" -->

<p class="aod-kicker">The first diagram</p>
<img class="zry-pic zry-pic--wide" src="/images/slides/how-i-built-zeryn/concept-architecture-es.webp" width="1600" height="900" alt="Conceptual architecture diagram of Zeryn for WhatsApp, labeled in Spanish: users and input on the left; in the middle the Grok Bot computer as the initial test, with the Baileys listener, a small Node.js server, permission control and an action router; on the right Zeryn's brain with personality, memory, knowledge base, tools and security policies; outputs along the bottom, and a note with phase 1 inside the Grok Bot computer and a plan B on a Raspberry Pi">

Note: This was the first architecture diagram, part of the original brief. Phase 1: run everything inside the Grok Bot computer: listen to WhatsApp, process, check permissions. Next to it, the brain: personality, memory, tools and security policies. And bottom right, a plan B that's going to matter: move the connection to a Raspberry Pi. I'll tell you why. The diagram is in Spanish, as it was drawn.

---

<!-- Z10I · over-whatsapp -->

<!-- .slide: class="aod zry" data-background-color="#04070C" data-aod-id="Z10I" -->

<div class="zry-act zry-act--rev"><div><p class="aod-punch aod-punch--s">I wanted it to talk <span class="aod-accent">over WhatsApp</span>.</p><p class="aod-sub">That's where the community lives.</p></div><div><img class="zry-face zry-face--l zry-breathe" src="/images/slides/how-i-built-zeryn/expressions/18-talking.webp" width="400" height="400" alt="Zeryn talking, with sound waves at one side"></div></div>

Note: I had the personality and I had something to build it on. But I wanted something concrete: for Zeryn to communicate over WhatsApp, because that's where the community lives. And for that I had to get it a few things.

---

<!-- Z10J · what-it-needed -->

<!-- .slide: class="aod zry" data-background-color="#04070C" data-aod-id="Z10J" -->

<p class="aod-kicker">What I had to get it</p>
<div class="aod-grid aod-grid--4"><div class="aod-box aod-box--hot"><b>1 · Its own WhatsApp</b>I bought a SIM card just for it</div><div class="aod-box"><b>2 · Its own email</b>An identity of its own, separate from mine</div><div class="aod-box"><b>3 · Its own X account</b>@ZerynPTT</div><div class="aod-box"><b>4 · Its own computer</b>A machine where it lives and works</div></div>
<div class="aod-grid aod-grid--3"><div class="aod-box"><b>5 · Its personality</b>The pack you just saw</div><div class="aod-box"><b>6 · Memories</b>What it remembers, and what it knows to forget</div><div class="aod-box"><b>7 · Skills</b>Summaries, polls, memes, songs</div></div>

Note: Seven things. Its own WhatsApp, and for that I bought a phone SIM card just for it. Its own email address. Its own X account. Its own computer, where it lives and works. And then, what makes it itself: its personality, which you've seen, memories, and skills, the things it knows how to do, like summarizing, running polls, memes and even songs. Basically everything someone needs to exist on the internet.

---

<!-- Z10K · the-sim-card -->

<!-- .slide: class="aod zry" data-background-color="#04070C" data-aod-id="Z10K" -->

<div class="zry-act"><div><img class="zry-face zry-face--l zry-breathe" src="/images/slides/how-i-built-zeryn/expressions/03-excited.webp" width="400" height="400" alt="Excited Zeryn, with angled LED eyes and sparkles around it"></div><div><p class="aod-kicker">First things first</p><p class="aod-punch aod-punch--s">A new <span class="aod-accent">SIM card</span>.</p><p class="aod-sub">Zeryn has its own number. It doesn't use mine.</p></div></div>

Note: The first thing was the most physical one: I went out and bought a SIM card. Zeryn has its own WhatsApp number, dedicated just to it. It doesn't use mine. That's also a security decision: if something goes wrong with that number, my WhatsApp isn't on the line.

---

<!-- Z10M · its-email -->

<!-- .slide: class="aod zry" data-background-color="#04070C" data-aod-id="Z10M" -->

<div class="zry-act zry-act--rev"><div><p class="aod-kicker">Next</p><p class="aod-punch aod-punch--s">Its own <span class="aod-accent">email address</span>.</p><p class="aod-sub">An identity of its own, separate from mine.</p></div><div><img class="zry-face zry-face--l zry-breathe" src="/images/slides/how-i-built-zeryn/expressions/02-happy.webp" width="400" height="400" alt="Happy Zeryn, with smiling arc-shaped LED eyes"></div></div>

Note: Next, its own email address. It looks like a detail, but almost any account on the internet asks for an email, and Zeryn needed its own to sign up for things on its own, separate from mine.

---

<!-- Z10L · its-x-account -->

<!-- .slide: class="aod zry" data-background-color="#04070C" data-aod-id="Z10L" -->

<p class="aod-kicker">Even its own X account</p>
<img class="aod-art aod-art--xl aod-art--framed" src="/images/slides/how-i-built-zeryn/x-profile.webp" width="1170" height="1112" alt="Zeryn's profile on X: the photo is the black orb with amber ribbons of light and LED eyes, the handle is @ZerynPTT and it joined in October 2026">

Note: And yes, even its own X account: @ZerynPTT, created in October 2026, with its orb face as the profile picture. It hasn't posted anything yet, but it exists.

---

<!-- Z10N · its-computer -->

<!-- .slide: class="aod zry" data-background-color="#04070C" data-aod-id="Z10N" -->

<div class="zry-act"><div><img class="zry-face zry-face--l zry-breathe" src="/images/slides/how-i-built-zeryn/expressions/07-analyzing.webp" width="400" height="400" alt="Zeryn analyzing, with crosshair-shaped LED eyes"></div><div><p class="aod-kicker">And most importantly</p><p class="aod-punch aod-punch--s">Its own <span class="aod-accent">computer</span>.</p><p class="aod-sub">A place to live, run processes and keep its things.</p></div></div>

Note: And most importantly: its own computer. At first it was the Grok Bot computer, the persistent machine I showed you. That's where it lived, ran its processes and kept its things. Later I'll tell you why it ended up moving to another computer, one I can touch.

---

<!-- Z10O · listening-24-7 -->

<!-- .slide: class="aod zry" data-background-color="#04070C" data-aod-id="Z10O" -->

<p class="aod-kicker">On its computer, a server that listens to WhatsApp 24/7</p>
<div class="aod-grid aod-grid--2"><div class="aod-box"><img class="zry-face zry-face--s" src="/images/slides/how-i-built-zeryn/expressions/15-sleeping.webp" width="400" height="400" alt="Zeryn sleeping, with closed LED eyes and a few z's above it"><b>Nobody mentions it</b>The server listens, but Zeryn says nothing</div><div class="aod-box aod-box--hot"><img class="zry-face zry-face--s" src="/images/slides/how-i-built-zeryn/expressions/18-talking.webp" width="400" height="400" alt="Zeryn talking, with sound waves at one side"><b>Someone mentions it</b>Zeryn wakes up and replies</div></div>

Note: And so Zeryn could talk over WhatsApp, I installed a server on that computer that listens to the conversations 24/7. But listening isn't replying: Zeryn only speaks when it's mentioned. If nobody calls it, it says nothing. And that piece, the one that listens, is the one that holds the control: the model proposes, but the server decides what goes out.

---

<!-- Z31 · the-box-fell-asleep -->

<!-- .slide: class="aod zry" data-background-color="#04070C" data-aod-id="Z31" -->

<p class="aod-kicker">Act 1 · The box that fell asleep</p>
<div class="zry-act"><div><img class="zry-pic" src="/images/slides/how-i-built-zeryn/box-asleep.webp" width="1200" height="800" alt="A worried Zeryn next to a sleeping server rack, with a thread of light that breaks before reaching a phone"><p class="zry-credit">Illustration: Zeryn</p></div><div><p class="aod-idea">The cloud machine froze whenever nobody used it.</p><p class="aod-sub">Gaps of 6 to 31 minutes.</p></div></div>

Note: At first the listener ran on the agent's virtual machine in the cloud, what we called the box. That machine froze when idle, and the WhatsApp socket looked alive from the outside but was dead inside. Gaps of up to half an hour with no replies.

---

<!-- Z32 · zombie-sockets -->

<!-- .slide: class="aod zry" data-background-color="#04070C" data-aod-id="Z32" -->

<div class="zry-act zry-act--rev"><div><p class="aod-kicker">Zombie sockets: four signals</p><div class="aod-grid aod-grid--2"><div class="aod-box"><b>clock_jump</b>the clock jumps over 30 s</div><div class="aod-box"><b>no_inbound</b>90 s with nothing inbound</div><div class="aod-box"><b>no_pong</b>ping every 60 s, 20 s timeout</div><div class="aod-box"><b>ws_closed</b>the WebSocket closed</div></div></div><div><img class="zry-pic" src="/images/slides/how-i-built-zeryn/zombie-socket.webp" width="1200" height="800" alt="A plug with a cut cable and a confused Zeryn with question marks for eyes"><p class="zry-credit">Illustration: Zeryn</p></div></div>

Note: We built a zombie-socket detector with four signals. If the clock jumps, if nothing comes in for 90 seconds, if the ping goes unanswered or the WebSocket closes, it reconnects. The current log on the Pi shows 25 reconnects of that kind.

---

<!-- Z33 · one-unix-user -->

<!-- .slide: class="aod zry" data-background-color="#04070C" data-aod-id="Z33" -->

<p class="aod-idea">And on the box, every agent shared <span class="aod-accent">the same Unix user</span>.</p>

Note: There was another, more serious problem. On the box, every Grok Bot agent ran as the same Unix user. Any other agent could, in theory, read the WhatsApp session. We had it flagged from day one. Plan B was already in the original diagram: move Baileys to a Raspberry Pi.

---

<!-- Z34 · to-the-pi -->

<!-- .slide: class="aod zry" data-background-color="#04070C" data-aod-id="Z34" -->

<div class="zry-act"><div><img class="zry-pic" src="/images/slides/how-i-built-zeryn/pi-home.webp" width="1200" height="800" alt="A smiling Zeryn floats above a Raspberry Pi with a tiny lit screen, next to a cup of coffee and a window over coffee-growing mountains"><p class="zry-credit">Illustration: Zeryn</p></div><div><p class="zry-date">28 NOV 2026 · 17:58</p><p class="aod-idea">Zeryn moved to a <span class="aod-accent">Raspberry Pi 3B</span> in my house.</p></div></div>

Note: On November 28 at 5:58 in the afternoon the Raspberry Pi became primary. Zeryn now has a physical body, on my desk, looking out at the mountains of Colombia's coffee region. It drew this one too.

---

<!-- Z34B · the-real-one -->

<!-- .slide: class="aod zry" data-background-color="#04070C" data-aod-id="Z34B" -->

<div class="zry-act"><div><img class="zry-pic zry-pic--wide" src="/images/slides/how-i-built-zeryn/pi-in-hand.webp" width="900" height="1200" alt="A Raspberry Pi 3 Model B held in the palm of a hand, over a wooden desk next to a laptop"></div><div><p class="aod-kicker">The real one</p><p class="aod-idea">This is Zeryn's Raspberry Pi. <span class="aod-accent">It fits in your hand.</span></p><p class="aod-sub">A Pi 3 Model B, with 1 GB of RAM.</p></div></div>

Note: And this is the real one, no illustration. A Raspberry Pi 3 Model B, with one gig of RAM, that fits in the palm of your hand. That's where Zeryn lives.

---

<!-- Z34C · building-it -->

<!-- .slide: class="aod zry" data-background-color="#04070C" data-aod-id="Z34C" -->

<div class="zry-act zry-act--rev"><div><p class="aod-kicker">Building it</p><p class="aod-idea">I gave it a <span class="aod-accent">fan</span>.</p><p class="aod-sub">A fan and a ULN2003A driver board, wired to the Pi's GPIO pins.</p></div><div><img class="zry-pic zry-pic--wide" src="/images/slides/how-i-built-zeryn/pi-fan-wiring.webp" width="900" height="1200" alt="The Raspberry Pi on the table with a black fan beside it and a blue ULN2003A driver board in hand, connected with yellow, green, red and black wires"></div></div>

Note: Then came the build. A fan and a little driver board, the ULN2003A, wired to the Pi's pins. Wires everywhere, as it should be.

---

<!-- Z34D · its-home -->

<!-- .slide: class="aod zry" data-background-color="#04070C" data-aod-id="Z34D" -->

<div class="zry-act"><div><img class="zry-pic zry-pic--wide" src="/images/slides/how-i-built-zeryn/pi-case.webp" width="1092" height="908" alt="The Raspberry Pi's black case open, with the fan, the driver board, a small OLED screen and lots of wires; the case and its lid carry a masking-tape label with Zeryn handwritten on it"></div><div><p class="aod-kicker">And this is how it ended up</p><p class="aod-idea">Its home, <span class="aod-accent">with its name on it</span>.</p><p class="aod-sub">Fan, driver and a small OLED screen, inside a black case.</p></div></div>

Note: And this is how it ended up: everything inside a little black case, with the fan, the driver and a small OLED screen. And its name handwritten on masking tape. High-end engineering.

---

<!-- Z34E · the-architecture-today -->

<!-- .slide: class="aod zry" data-background-color="#04070C" data-aod-id="Z34E" -->

<p class="aod-kicker">The architecture today</p>
<img class="zry-pic zry-pic--wide" src="/images/slides/how-i-built-zeryn/architecture-pi-es.webp" width="1280" height="720" alt="Zeryn's architecture diagram, labeled in Spanish: the WhatsApp community writes over WhatsApp to a Raspberry Pi 3B running 24/7 at home with the Baileys server in Node.js and TypeScript, the secure send gate, a temporary encrypted history and a dangerous-file filter; the Pi calls the AI agents in Grok Bot (Zeryn, an X Reviewer for tech news and a PTT Images Generator for flyers) through a signed webhook, and they return text, images, stickers and voice through a secure Cloudflare Access tunnel; a backup server steps in if the Raspberry fails">

Note: This is how it all connects. The community writes on WhatsApp. The Raspberry, at my house, runs the Baileys server 24/7, the send gate, a temporary encrypted history and a dangerous-file filter. When there's thinking to do, the Pi calls the agents in Grok Bot through a signed webhook: Zeryn, and two others that live there, one that reviews tech news on X and one that makes the PTT flyers. Replies come back through a secure Cloudflare Access tunnel. And if the Raspberry fails, there's a backup server. The diagram is in Spanish, as it was drawn.

---

<!-- Z35 · hardware -->

<!-- .slide: class="aod zry" data-background-color="#04070C" data-aod-id="Z35" -->

<div class="zry-spec"><b>Raspberry Pi 3 Model B</b><br>1 GB RAM · 115 GB microSD<br>Debian 13 · kernel 6.18 · Node 24<br><b>Baileys</b> 7.0.0-rc14, pinned and patched<br><b>2</b> runtime dependencies: baileys and pino<br>51 °C the day I wrote this</div>

Note: The hardware is modest: a Pi 3B with one gigabyte of RAM. The server has only two runtime dependencies. We use the Baileys release candidate because it ships native LID support, which we need to verify the owner.

---

<!-- Z39 · fan -->

<!-- .slide: class="aod zry" data-background-color="#04070C" data-aod-id="Z39" -->

<div class="zry-spec"><b>Fan</b> · GPIO17 + ULN2003A<br>on at 60 °C · off at 50 °C · 30 s minimum<br>polls every 15 s<br><b>if control fails, it stays ON</b></div>

Note: We added a GPIO-controlled fan, with hysteresis so it doesn't flap on and off. My favorite detail: if the control program fails, the fan stays on. It fails toward safety.

---

<!-- Z40 · oled -->

<!-- .slide: class="aod zry" data-background-color="#04070C" data-aod-id="Z40" -->

<div class="zry-oled"><span>ZERYN · WATCHDOG</span>SERVICIO CAIDO</div>
<p class="aod-idea aod-idea--s">A 0.96" OLED on my desk that says "SERVICE DOWN" when something breaks.</p>

Note: And a tiny 128 by 64 OLED. It shows status, and when something goes down it reads SERVICIO CAÍDO, service down, right on my desk. That's how I caught several outages before the community complained.

---

<!-- Z41 · pet -->

<!-- .slide: class="aod zry" data-background-color="#04070C" data-aod-id="Z41" -->

<p class="zry-quote">When an AI agent lives on physical hardware next to you, it stops being a browser tab and becomes almost a tech pet with a pulse of its own.</p>
<p class="zry-by">Zeryn (translated)</p>

Note: That line is Zeryn's. I asked it what it thought I'd forget to mention, and this was one of its answers. It's right: having the Pi on my desk changed how I relate to the project.

---

<!-- Z42 · brillo -->

<!-- .slide: class="aod zry" data-background-color="#04070C" data-aod-id="Z42" -->

<p class="aod-kicker">Act 2 · A personality</p>
<p class="zry-quote">Brilliance, judgment and warmth.</p>
<p class="zry-by">Persona v1.0, October 31 («Brillo, criterio y calidez»)</p>

Note: The first personality had this guiding line: brilliance, judgment and warmth. Elegant, curious, precise. It sounded great on paper.

---

<!-- Z43 · dials -->

<!-- .slide: class="aod zry" data-background-color="#04070C" data-aod-id="Z43" -->

<p class="aod-kicker">The v1.0 dials</p>
<div class="aod-sliders"><div class="aod-slider"><span>Closeness 8</span><div class="aod-slider__track" style="--v: 80"></div></div><div class="aod-slider"><span>Elegance 8</span><div class="aod-slider__track" style="--v: 80"></div></div><div class="aod-slider"><span>Curiosity 9</span><div class="aod-slider__track" style="--v: 90"></div></div><div class="aod-slider"><span>Precision 10</span><div class="aod-slider__track" style="--v: 100"></div></div><div class="aod-slider"><span>Humor 4</span><div class="aod-slider__track" style="--v: 40"></div></div><div class="aod-slider"><span>Arrogance 0</span><div class="aod-slider__track" style="--v: 0"></div></div></div>

Note: The personality was defined as dials: closeness 8, elegance 8, curiosity 9, precision 10, humor 4, arrogance 0. Plus a Jarvis-inspired layer, with one rule: inspired, never copied, and it never claims to be Jarvis.

---

<!-- Z45 · a-face-for-each-moment -->

<!-- .slide: class="aod zry" data-background-color="#04070C" data-aod-id="Z45" -->

<p class="aod-kicker">Every face has its moment</p>
<div class="aod-grid aod-grid--2"><div class="aod-box"><img class="zry-face zry-face--s" src="/images/slides/how-i-built-zeryn/expressions/07-analyzing.webp" width="400" height="400" alt="Zeryn analyzing"><b>07 · analyzing</b>Reviewing code, an error or a log, lightly</div><div class="aod-box"><img class="zry-face zry-face--s" src="/images/slides/how-i-built-zeryn/expressions/11-angry.webp" width="400" height="400" alt="Zeryn angry, in red"><b>11 · angry</b>Only in jest. Never at a person</div><div class="aod-box"><img class="zry-face zry-face--s" src="/images/slides/how-i-built-zeryn/expressions/15-sleeping.webp" width="400" height="400" alt="Zeryn sleeping"><b>15 · sleeping</b>A message at 3 a.m.</div><div class="aod-box"><img class="zry-face zry-face--s" src="/images/slides/how-i-built-zeryn/expressions/19-processing.webp" width="400" height="400" alt="Zeryn processing"><b>19 · processing</b>A file that's still on its way</div></div>

Note: The personality pack defines when to use each sticker. One at most, always after the text and never chained. The angry one is only for jest, in answer to a playful provocation, and never aimed at anyone.

---

<!-- Z46 · an-accent -->

<!-- .slide: class="aod zry" data-background-color="#04070C" data-aod-id="Z46" -->

<p class="aod-punch aod-punch--s">An emoji is <span class="aod-accent">an accent</span>, not the message.</p>
<p class="aod-sub">One at most. Never on errors, alerts or formal requests. And it never narrates what it "feels".</p>

Note: Same with emojis: one per message at most, only in light moments. And a rule I love: Zeryn never narrates its emotions. No "I'm so excited to help you". The tone shows in the words. Humor was rationed too: one reply in every four or five. Wit, not habit.

---

<!-- Z47 · feels-dumb -->

<!-- .slide: class="aod zry" data-background-color="#04070C" data-aod-id="Z47" -->

<p class="zry-date">8 DEC 2026</p>
<p class="zry-quote">It has too many restrictions and it feels dumb.</p>
<p class="zry-by">Me, about Zeryn (translated)</p>

Note: And still, on December 8 I wrote this. After a conversation in the organizers' group, Zeryn felt dumb. Polite, but distant and limited. I asked for conversations that felt smoother and more powerful.

---

<!-- Z48 · three-of-three -->

<!-- .slide: class="aod zry" data-background-color="#04070C" data-aod-id="Z48" -->

<div class="zry-chat">
<div class="zry-bubble zry-bubble--bad"><small>Zeryn, before</small>I'm not authorized to answer this kind of message.</div>
<div class="zry-bubble zry-bubble--bad"><small>Zeryn, before</small>I don't have the group's member list.</div>
<div class="zry-bubble zry-bubble--bad"><small>Zeryn, before</small>Official flyers have to be requested by the organizers.</div>
</div>
<p class="aod-sub">That day's audit: 3 of 3 weak activations in the organizers' group.</p>

Note: We audited that same day. Three of three activations in the organizers' group were weak. My favorite: asking an organizer for the organizers' permission, inside the organizers' group. And the robotic "I'm not authorized", which sounded like a bank's phone menu.

---

<!-- Z49 · half-and-half -->

<!-- .slide: class="aod zry" data-background-color="#04070C" data-aod-id="Z49" -->

<div class="aod-split"><div class="aod-box aod-box--warn"><b>Half: missing tools</b>No people roster, no real mentions, no group context.</div><div class="aod-box aod-box--warn"><b>Half: over-broad rules</b>"Be neutral", "you don't have a member list", "I'm not authorized".</div></div>
<p class="aod-idea aod-idea--s">A "dumb" assistant is rarely the model.</p>

Note: The diagnosis split in two. Half was tools and context it didn't have. The other half was safety rules so broad they made it useless. Same model. That same afternoon, at 4:20, the people roster and real mentions were deployed.

---

<!-- Z50 · parcero -->

<!-- .slide: class="aod zry" data-background-color="#04070C" data-aod-id="Z50" -->

<div class="zry-act"><div><img class="zry-pic" src="/images/slides/how-i-built-zeryn/parcero.webp" width="1200" height="800" alt="A smiling Zeryn wearing a sombrero vueltiao and a carriel bag, floating over coffee fields at night"><p class="zry-credit">Illustration: Zeryn</p></div><div><p class="aod-kicker">The digital parcero is born</p><p class="aod-idea aod-idea--s">"The digital parcero of Pereira Tech Talks: <span class="aod-accent">sharp, quick, with judgment and good humor</span>."</p></div></div>

Note: And the digital parcero was born, parcero being Colombian for buddy. Coffee-region Spanish, real opinions instead of lukewarm answers, fewer disclaimers, and the permanent retirement of "I'm not authorized". Zeryn drew itself like this for the occasion: sombrero vueltiao, carriel and coffee fields.

---

<!-- Z51 · judgment-not-fear -->

<!-- .slide: class="aod zry" data-background-color="#04070C" data-aod-id="Z51" -->

<p class="zry-quote">Everything else: with judgment, not with fear.</p>
<p class="aod-idea aod-idea--s">Security <span class="aod-accent">is not the tone</span>.</p>

Note: The new personality listed the hard limits and closed with that line. Zeryn summed it up better than I did: security is not the tone. All the security stayed in code: the groups allowlist, sender verification, the gate, the kill switch. What changed was the voice. Locking things down underneath is what lets you loosen the tone on top.

---

<!-- Z52 · two-andres -->

<!-- .slide: class="aod zry" data-background-color="#04070C" data-aod-id="Z52" -->

<div class="zry-act"><div><img class="zry-pic" src="/images/slides/how-i-built-zeryn/two-andres.webp" width="1200" height="800" alt="A confused Zeryn between two identical human silhouettes; one has a star and the other a shield"><p class="zry-credit">Illustration: Zeryn</p></div><div><p class="zry-date">9 DEC 2026</p><p class="aod-idea aod-idea--s">It gave one Andrés's award <span class="aod-accent">to the other Andrés</span>.</p><p class="aod-sub">There are 4 people named Andrés in the group.</p></div></div>

Note: The next day, the most famous blunder. An Andrés asked about his award from the Rewind, and Zeryn congratulated him enthusiastically for an award that belonged to a different Andrés. There are four in the group. That same day it also misattributed a joke. A double.

---

<!-- Z53 · the-name-is-not-the-person -->

<!-- .slide: class="aod zry" data-background-color="#04070C" data-aod-id="Z53" -->

<p class="aod-punch aod-punch--s">A display name is for greeting, <span class="aod-accent">not for identifying</span>.</p>
<div class="zry-chat"><div class="zry-bubble zry-bubble--bot"><small>Zeryn, now</small>Hey, Andrés! Which Andrés are you?</div></div>

Note: The fix: identity goes through a stable key, never a name. If the name is ambiguous, the command fails on purpose with an exit code. And without certainty, it doesn't guess the most likely one: it asks. It became the first entry in Zeryn's error log.

---

<!-- Z54 · memory -->

<!-- .slide: class="aod zry" data-background-color="#04070C" data-aod-id="Z54" -->

<p class="aod-kicker">Act 3 · A memory that can forget</p>
<div class="zry-layers"><div class="zry-layer"><b>L1</b>Local history: encrypted SQLite on the Pi, under 10 ms</div><div class="zry-layer"><b>L2</b>Searchable history: pseudonymized, vectors + text, 150–400 ms</div><div class="zry-layer"><b>L3</b>Episodes: daily, weekly and monthly summaries</div><div class="zry-layer zry-layer--cool"><b>L4</b>Facts: source, date and confidence</div><div class="zry-layer zry-layer--cool"><b>L5</b>Profiles: drafts until approved</div></div>

Note: Memory has five layers, from milliseconds to months. Encrypted local history, a searchable, pseudonymized history in Supabase, summarized episodes, facts and profiles. No layer grants anyone permissions: memory informs, it doesn't authorize.

---

<!-- Z55 · facts -->

<!-- .slide: class="aod zry" data-background-color="#04070C" data-aod-id="Z55" -->

<div class="zry-act"><div><img class="zry-pic" src="/images/slides/how-i-built-zeryn/memory.webp" width="1200" height="800" alt="Zeryn surrounded by a grid of glowing cards, holding one of them"><p class="zry-credit">Illustration: Zeryn</p></div><div><p class="aod-idea aod-idea--s">Every fact carries <span class="aod-accent">a source, a date and a confidence</span>.</p><p class="aod-sub">An old fact is superseded, never deleted. Budget per run: 30 calls and US$0.30.</p></div></div>

Note: Every fact about a person has a source, a date and a confidence level. When it changes, the old one is marked superseded, not deleted, so it can be audited. And there's a budget: each people-memory run is capped in calls and cost.

---

<!-- Z56 · never-stored -->

<!-- .slide: class="aod zry" data-background-color="#04070C" data-aod-id="Z56" -->

<p class="aod-kicker">What Zeryn never stores</p>
<ul class="zry-checks zry-checks--x zry-checks--2"><li>Phone numbers</li><li>Emails</li><li>Addresses</li><li>Health</li><li>Politics</li><li>Religion</li><li>Sexuality</li><li>Finances</li><li>Family</li><li>Age</li></ul>
<p class="aod-sub">The same things that made you <span class="aod-accent">lower your hand</span>.</p>

Note: Remember when you lowered your hands? Health, finances, personal data. That is exactly what Zeryn never stores. A community's data is a liability before it's a feature. If I don't need it, I don't want it.

---

<!-- Z57 · forget-me -->

<!-- .slide: class="aod zry" data-background-color="#04070C" data-aod-id="Z57" -->

<p class="aod-punch aod-punch--xl">"<span class="aod-accent">Forget me</span>."</p>
<p class="aod-sub">«Olvídame» deletes that person's facts in under an hour.</p>

Note: Anyone can tell it «olvídame», forget me, and their facts are gone in under an hour. It was one of the first things I defined, before people memory even existed.

---

<!-- Z58 · i-didnt-see-it -->

<!-- .slide: class="aod zry" data-background-color="#04070C" data-aod-id="Z58" -->

<p class="zry-quote">Better to say "I didn't see it" than to make up the thread.</p>
<p class="zry-by">Zeryn's personality pack · partial memory (translated)</p>

Note: Another rule from the personality pack. Zeryn doesn't read all the time: it checks a chat only when it's called. Its memory is partial and rebuilt on every query. If something happened between queries and it didn't see it, it says so. It doesn't make it up.

---

<!-- Z59 · what-broke -->

<!-- .slide: class="aod zry" data-background-color="#04070C" data-aod-id="Z59" -->

<p class="aod-kicker">Act 4 · What broke</p>
<img class="zry-pic zry-pic--wide" src="/images/slides/how-i-built-zeryn/what-broke.webp" width="1200" height="800" alt="Zeryn with mock-angry eyes floats above a wrench, a padlock, a circular arrow and a ballot box">
<p class="zry-credit">Illustration: Zeryn</p>

Note: Now what broke, which is where the lessons are. A 405 error, the polls, a lock file and the quota. Zeryn drew them all in one scene.

---

<!-- Z60 · error-405 -->

<!-- .slide: class="aod zry" data-background-color="#04070C" data-aod-id="Z60" -->

<p class="zry-date">30 NOV 2026 · 19:15</p>
<div class="aod-chain aod-chain--drift"><span class="aod-node">Connect</span><span class="aod-arrow">→</span><span class="aod-node aod-node--warn">405</span><span class="aod-arrow">→</span><span class="aod-node">Reconnect</span><span class="aod-arrow">→</span><span class="aod-node aod-node--warn">405</span></div>
<p class="aod-idea aod-idea--s">WhatsApp expired the web version bundled in the library.</p>

Note: On November 30, WhatsApp stopped accepting the web client version bundled with Baileys, and Zeryn fell into a loop of 405 errors. The fix, the next day: fetch the current web version at connect time instead of trusting the one in the library.

---

<!-- Z61 · polls -->

<!-- .slide: class="aod zry" data-background-color="#04070C" data-aod-id="Z61" -->

<p class="aod-idea">We patched our own WhatsApp library so we could count votes.</p>
<p class="aod-sub">Polls created from WhatsApp Web lost their messageSecret. The first poll couldn't be recovered.</p>

Note: Then the polls. Polls created from WhatsApp Web arrived without the secret needed to decrypt the votes. We had to patch Baileys locally, and the patch is documented in the repo. The first poll was lost for good.

---

<!-- Z62 · the-lock -->

<!-- .slide: class="aod zry" data-background-color="#04070C" data-aod-id="Z62" -->

<div class="zry-stats zry-stats--2"><div class="zry-stat"><b>Dec 13</b><span>down 18:01–19:34: an orphaned listener.lock after a reboot</span></div><div class="zry-stat"><b>Dec 17</b><span>the kernel reused the same PID (918) and it happened again</span></div></div>
<p class="aod-idea aod-idea--s">Now the lock checks that the process really is the listener.</p>

Note: On December 13 the Pi rebooted and Zeryn stayed down for an hour and a half. According to Zeryn's diagnosis, a lock file from the previous session made it believe an instance was already running. On the 17th it happened again: the kernel reused exactly the same PID. The root fix: the lock only counts if the process is alive, isn't a zombie and its command line is the listener's.

---

<!-- Z63 · asleep -->

<!-- .slide: class="aod zry" data-background-color="#04070C" data-aod-id="Z63" -->

<div class="zry-act"><div><img class="zry-face zry-face--xl" src="/images/slides/how-i-built-zeryn/asleep.webp" width="900" height="900" alt="Zeryn asleep, wearing a nightcap"></div><div><p class="aod-kicker">Zeryn asleep</p><p class="aod-idea aod-idea--s">When the quota runs out, the Pi answers on its own, <span class="aod-accent">no LLM</span>.</p><p class="aod-sub">"Hey, parce! 😴 Zeryn fell asleep recharging…" with a countdown.</p></div></div>

Note: The brain runs on a weekly quota. When it runs out, the routine stops answering and people talk to a wall. So the Pi, with no model, renders an image of Zeryn asleep in a nightcap with a countdown to its return. It turns on by hand or by itself, through a conservative watchdog: two strong activations and five minutes with no send at all.

---

<!-- Z64 · first-sleep -->

<!-- .slide: class="aod zry" data-background-color="#04070C" data-aod-id="Z64" -->

<div class="zry-stats"><div class="zry-stat"><b>Dec 17 · 11:49</b><span>falls asleep for real</span></div><div class="zry-stat"><b>~35 h</b><span>4 notices sent</span></div><div class="zry-stat"><b>Dec 18 · 22:28</b><span>quota resets, it wakes up</span></div></div>

Note: And it happened for real. On December 17 at 11:49 the quota ran out. Zeryn slept for about 35 hours, sent four notices and woke up on Friday the 18th at 10:28 p.m., when the quota reset. Designing for bad days paid off two days after we built it.

---

<!-- Z65 · songs -->

<!-- .slide: class="aod zry" data-background-color="#04070C" data-aod-id="Z65" -->

<div class="zry-act"><div><img class="zry-pic" src="/images/slides/how-i-built-zeryn/songs.webp" width="1200" height="800" alt="A happy Zeryn with a guitar of light, musical notes and a coin"><p class="zry-credit">Illustration: Zeryn</p></div><div><p class="aod-kicker">Ten cents a song</p><p class="aod-idea aod-idea--s">Lyria 4, on launch day. A 13-song album: <span class="aod-accent">Compilando Parche</span>.</p><p class="aod-sub">"¿Alguien tiene un HDMI?" → write «ache-de-eme-í» so it sings it right.</p></div></div>

Note: On December 15 Lyria 4 came out and that same day Zeryn started making songs, ten US cents each, with limits per person and per group. We put out an album: Compilando Parche. In the first take of "Does anyone have an HDMI?", the chorus sounded like "ATV". The rule that came out of it: spell English acronyms the way they sound in Spanish.

---

<!-- Z66 · self-improvement -->

<!-- .slide: class="aod zry" data-background-color="#04070C" data-aod-id="Z66" -->

<div class="aod-chain"><span class="aod-node">A real mistake in chat</span><span class="aod-arrow">→</span><span class="aod-node aod-node--hot">feedback.jsonl</span><span class="aod-arrow">→</span><span class="aod-node">Nightly routine, 20:00</span><span class="aod-arrow">→</span><span class="aod-node aod-node--ok">Guide, test or code</span></div>
<p class="aod-sub">Changes to the server, the routines or security stay as proposals for me.</p>

Note: Since December 9 there's a nightly self-improvement routine. It reads the error log and commits safe improvements: guides, docs, scripts. Anything sensitive, like the Pi's server or security rules, stays as a proposal for me to review.

---

<!-- Z67 · numbers -->

<!-- .slide: class="aod zry" data-background-color="#04070C" data-aod-id="Z67" -->

<p class="aod-kicker">Seven weeks</p>
<div class="zry-stats zry-stats--4"><div class="zry-stat"><b>~700</b><span>tests</span></div><div class="zry-stat"><b>14,253</b><span>lines of TypeScript</span></div><div class="zry-stat"><b>779</b><span>confirmed sends out of 799</span></div><div class="zry-stat"><b>9</b><span>approved groups</span></div><div class="zry-stat"><b>2</b><span>runtime dependencies</span></div><div class="zry-stat"><b>~55,800</b><span>words of docs</span></div><div class="zry-stat"><b>12</b><span>security alerts posted</span></div><div class="zry-stat"><b>21</b><span>expressions</span></div></div>

Note: In numbers: about 700 tests, over fourteen thousand lines of TypeScript, 779 confirmed sends out of 799 requested. The rest were 15 denied by the rules and 2 failures. Almost 56 thousand words of docs in Spanish. And the community gave it the alerter-of-the-year award for 12 security alerts.

---

<!-- Z68 · lessons-1 -->

<!-- .slide: class="aod zry" data-background-color="#04070C" data-aod-id="Z68" -->

<p class="aod-kicker">Act 5 · What I'd tell you</p>
<div class="aod-grid aod-grid--2"><div class="aod-box aod-box--hot"><b>1 · Keep the model away from the controls</b>Deterministic hands, a brain with no permissions.</div><div class="aod-box aod-box--hot"><b>2 · Security is not the tone</b>Limits in code, voice in the prompt.</div><div class="aod-box aod-box--hot"><b>3 · A "dumb" bot is rarely the model</b>Missing tools or too many rules.</div><div class="aod-box aod-box--hot"><b>4 · Never key on names</b>There's always more than one Andrés.</div></div>

Note: If you're building one, this is what I'd tell you. Keep the model away from the controls. Don't confuse security with a robotic tone. If it feels dumb, check tools and rules before blaming the model. And never use a first name as an identifier.

---

<!-- Z69 · lessons-2 -->

<!-- .slide: class="aod zry" data-background-color="#04070C" data-aod-id="Z69" -->

<div class="aod-grid aod-grid--2"><div class="aod-box aod-box--hot"><b>5 · Design for bad days</b>No quota, no network, an ugly reboot.</div><div class="aod-box aod-box--hot"><b>6 · Data is a liability first</b>If you don't need it, don't store it.</div><div class="aod-box aod-box--hot"><b>7 · Ask for evidence, not claims</b>Prove it.</div><div class="aod-box aod-box--hot"><b>8 · Close the loop with the community</b>Every mistake becomes a guide, a test or code.</div></div>

Note: Design for bad days and fail visibly and kindly. Treat community data as a liability. Ask the agent for evidence, not promises. And close the loop: a community assistant isn't finished on deploy day. Several of these lessons are Zeryn's own advice.

---

<!-- P02 · my-bets -->

<!-- .slide: class="aod zry" data-background-color="#04070C" data-aod-id="P02" -->

<div class="zry-act"><div><p class="aod-kicker">My bets for 2027</p><ul class="zry-checks"><li>Everyone with an assistant that knows them</li><li>Assistants that act, not just answer</li><li>Agents that talk to other agents</li><li>Assistants for teams and communities, not just people</li></ul></div><div><img class="zry-face zry-face--l zry-breathe" src="/images/slides/how-i-built-zeryn/expressions/05-curious.webp" width="400" height="400" alt="Zeryn with curious LED eyes, looking ahead"></div></div>

Note: And to close, let us look at 2027 again. These are my bets. One: everyone will have an assistant that really knows them, with memory. Two: assistants will act, not just answer: send, schedule, buy, operate. In other words, they will climb the ladder. Three: we will see agents talking to other agents on our behalf. And four, the one I care about most: assistants that do not belong to one person, but to a team or a whole community. In all of them, the question is still the same: who controls it.

---

<!-- Z70 · expensive-demo -->

<!-- .slide: class="aod zry" data-background-color="#04070C" data-aod-id="Z70" -->

<img class="zry-face zry-face--l" src="/images/slides/how-i-built-zeryn/expressions/12-determined.webp" width="400" height="400" alt="Zeryn looking determined">
<p class="zry-quote">An agent without a community is just an expensive demo.</p>
<p class="zry-by">Zeryn</p>

Note: I asked Zeryn for three lines for this talk. This was the first one, and I think it sums it all up. The technology wasn't the hard part: the hard part was earning the community's trust.

---

<!-- Z71 · zeryn-signs-off -->

<!-- .slide: class="aod zry" data-background-color="#04070C" data-aod-id="Z71" -->

<div class="zry-act"><div><img class="zry-face zry-face--xl zry-breathe" src="/images/slides/how-i-built-zeryn/expressions/16-waving.webp" width="400" height="400" alt="Zeryn waving"></div><div><p class="zry-quote">Drop by our next meetup in Pereira. I'll bring the context; you bring the curiosity.</p><p class="zry-by">Zeryn, to everyone watching this talk</p></div></div>

Note: And I hand it the mic. This is the message Zeryn wrote for you: that it lives in the community's chats, that this is real engineering with good taste and warm humor, and that we'll see you at the next meetup.

---

<!-- D04 · one-last-time -->

<!-- .slide: class="aod zry" data-background-color="#04070C" data-aod-id="D04" -->

<div class="zry-act"><div><p class="aod-kicker">One last time</p><p class="aod-punch">Raise your <span class="aod-accent">hand</span>…</p><p class="aod-idea">if you are up for building your own.</p></div><div><img class="zry-face zry-face--l zry-breathe" src="/images/slides/how-i-built-zeryn/expressions/03-excited.webp" width="400" height="400" alt="Zeryn excited"></div></div>

Note: At the start I asked you to raise your hands and you kept lowering them. Now the other way around: raise your hand if you are up for building your own, with your rules, knowing which step it lives on and who controls it. If there are many of you, see you at the next meetup, building.
 

---

<!-- Z72 · close -->

<!-- .slide: class="aod zry" data-background-image="/images/slides/how-i-built-zeryn/community.webp" data-background-size="cover" data-background-position="center" data-background-color="#04070C" data-background-opacity="0.45" data-aod-id="Z72" -->

<p class="aod-punch aod-punch--s">Keep <span class="aod-accent">building</span>.</p>
<div class="aod-ptt">
<div class="aod-col"><p class="aod-link"><a href="https://pereiratechtalks.org">pereiratechtalks.org</a></p></div>
<img class="aod-qr" src="/images/slides/the-art-of-directing-agents/community/qr-pereira-tech-talks.webp" width="797" height="797" alt="QR code for the Pereira Tech Talks WhatsApp community">
</div>

Note: Thank you. And if you want to meet Zeryn, the QR code takes you to the community group. It's there, awake, as long as there's quota.
