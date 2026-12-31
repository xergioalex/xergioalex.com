---
title: "Rust Fever: Why Everyone Is Rewriting Everything in Rust"
description: "This site doesn't have a single line of Rust, and it can't be built without it. What problem the language solves, what it costs, and when not to rewrite."
pubDate: "2026-12-25"
heroImage: "/images/blog/posts/the-rust-fever/hero.webp"
heroLayout: "side-by-side"
tags: ["tech", "web-development"]
keywords: ["why is Rust so popular", "Rust ownership explained simply", "what is Rust used for", "when not to use Rust", "rewrite it in Rust worth it", "Rust memory safety", "web tools written in Rust", "Rust and AI coding agents"]
draft: true
---

This site has zero lines of Rust. I counted: I asked git for `.rs` files and it said `0`.

Then I opened the lockfile, the list of everything that has to be downloaded to build it. The compiler that turns my pages into HTML is Rust. So is the one that processed the paragraph you're reading. The thing that packs the JavaScript. The thing that squeezes the CSS. The one that looks for mistakes in my code, which checks 700 files in about the time it takes you to blink.

One day I [flipped an experimental switch in Astro](/blog/migrating-to-astro-6/) (the tool this site is made with) and my dev server went from eleven seconds to under three. Another day I got tired of fighting ESLint and [moved to Biome](/blog/why-i-ditched-eslint-prettier-for-biome/). Neither time was I choosing a language. I was choosing not to wait.

That's how you catch the Rust fever: by the time you notice, you already have it.

PreTeXt taught me that some things only click once I can poke at them, so I did the same here: a [lab with sixty demos](https://rust.xergioalex.com/) to see up close what this language has, and where the mask slips. The demos run in your browser, and several links in this post lead to one. Break them. That's what they're for. And if you'd rather start with the fireworks, there are [six scenes](https://rust.xergioalex.com/#scenes) that fill the whole screen.

---

## An elevator in Vancouver

2006\. Graydon Hoare is 29, works at Mozilla, and lives on the 21st floor. The elevator is out. Again. No snapped cable, no burnt motor: [the software crashed](https://www.technologyreview.com/2023/02/14/1067869/rust-worlds-fastest-growing-programming-language/).

Hoare had a fair idea of what was going on in there. Machines like that usually run small programs in C or C++, languages where it is very easy to touch a piece of memory you shouldn't. The walk up was long enough for one thought: it's ridiculous that we can't make an elevator that works without crashing. Then came a laptop, and a new language.

That's Rust: a programming language that runs as fast as C and C++, with a compiler that rejects most memory errors before the program exists.

<figure>
  <img src="/images/blog/posts/the-rust-fever/elevator.webp" alt="A tiny figure climbs the stairs of a tall building next to a stopped elevator." width="1536" height="1024" loading="lazy" />
  <figcaption>The elevator that started a language.</figcaption>
</figure>

It was named after a family of fungi that, in Hoare's words, are *"over-engineered for survival."* It would need to be. In 2020 Mozilla [laid off 250 people](https://en.wikipedia.org/wiki/Rust_%28programming_language%29) and took apart the team behind Servo, the browser engine that had grown up alongside the language. Rust lost its home. The Rust Foundation was born the next year, and today that staircase project is in the [Linux kernel](https://lwn.net/Articles/1049831/), in Android, and in the command that builds this blog.

<figure>
  <img src="/images/blog/posts/the-rust-fever/diagram-timeline-en.webp" alt="Eight moments in the history of Rust, from a broken elevator in 2006 to 2026. The line falls and is dashed in 2020, when Mozilla laid off 250 people." width="1600" height="900" loading="lazy" />
  <figcaption>Twenty years, with a dip that almost ended the story.</figcaption>
</figure>

I don't know if the elevator works yet.

---

## What used to hurt

Picture a server that repeats whatever you tell it. You send "hello" and let it know: that's five letters. It sends back "hello".

Now send "hello" and tell it that's ninety.

```c
for (size i = 0; i < declared; i++)
    buffer[i] = memory[i];
```

C does exactly what you asked. It reads your five letters and keeps walking, because after your word there is always something else in memory. A username. A password. In the lab's [crime scene](https://rust.xergioalex.com/demos/memory-crime-scene/) you can do it yourself, against a fake server with fake secrets. The unsettling part is how calm it is: no error, no warning, just a very polite answer.

In 2014 that slip had a name: [Heartbleed](https://heartbleed.com/), inside the library that protected a large part of the web.

It's no relic, either. Around [70% of Chromium's serious security bugs](https://www.chromium.org/Home/chromium-security/memory-safety/) (Chromium is what Chrome is built on) are memory problems. These are very good teams, with reviews, tests and expensive tooling. They have discipline to spare. But the plan depends on nobody ever getting distracted.

For a long time there were two ways out:

- **Clean up by hand**, as in C. Fast, and the day you clean the same thing twice, or too early, you've opened a hole.
- **Pay somebody to clean while you work.** That's a garbage collector, and JavaScript, Python, Java and Go all have one. Life is easy, except that every so often you have to lift your feet for the vacuum.

Almost nobody notices the vacuum. Discord did. In 2020 they wrote about a Go service with [latency spikes about every two minutes](https://discord.com/blog/why-discord-is-switching-from-go-to-rust), regular as a clock: the collector was going over a huge chunk of memory with almost nothing in it to throw away. The Rust version didn't have them.

Rust offered a third way out, and the easiest way to explain it is with a guitar.

---

## One guitar

There is one guitar, and one person who answers for it. If Ana gives it to Luis, Ana doesn't have it anymore.

<figure>
  <img src="/images/blog/posts/the-rust-fever/guitar.webp" alt="Many friends can look at a guitar at once, or one person can tune it alone, and a doorman keeps the rule." width="1536" height="1024" loading="lazy" />
  <figcaption>Everybody can look, or one person can tune. The doorman doesn't negotiate.</figcaption>
</figure>

With a guitar, that's obvious. In most languages it isn't: two variables would both swear it's theirs. In Rust it looks like this:

```rust
fn main() {
    let ana = String::from("Fender 1974");
    let luis = ana;
    println!("Ana plays {ana}");
    println!("Luis plays {luis}");
}
```

And this is what the compiler has to say:

```text
error[E0382]: borrow of moved value: `ana`
 --> guitar.rs:4:26
  |
2 |     let ana = String::from("Fender 1974");
  |         --- move occurs because `ana` has type `String`, which does not implement the `Copy` trait
3 |     let luis = ana;
  |                --- value moved here
4 |     println!("Ana plays {ana}");
  |                          ^^^ value borrowed here after move
  |
help: consider cloning the value if the performance cost is acceptable
```

It's full of arrows, but you can read it even if you don't program. It tells you on which line Ana handed over the guitar, on which line Ana tried to play it afterwards, and what to do if you need two. It looks like an obstacle between you and your program. In Rust, that obstacle *is* the product.

The whole rule fits in three sentences:

1. **Everything has exactly one owner.** When the owner leaves, the thing goes too. That's why nobody cleans by hand and nobody hires the vacuum.
2. **It can be borrowed.** Many people can look at the guitar at once, or one person can tune it.
3. **Never both.** Nobody tunes a guitar that other people are playing.

<figure>
  <img src="/images/blog/posts/the-rust-fever/diagram-ownership-en.webp" alt="Four panels with one guitar: Ana owns it; many look at once; one tunes it alone; looking and tuning at once does not compile." width="1600" height="900" loading="lazy" />
  <figcaption>The whole rule, with one guitar.</figcaption>
</figure>

In the [borrow playground](https://rust.xergioalex.com/demos/borrow-playground/) you can try to cheat. Other languages put a bouncer at the door while the party goes on. Here somebody read the guest list the night before, and if it didn't add up, there was no party.

### Same rule, two threads

A program can do several things at once, split into *threads*, like four doormen sharing one board. Take C, and have four threads count visits, a million each. You should get four million. In our runs we got [between 1.16 and 1.67 million](https://rust.xergioalex.com/demos/data-race/). If you want to watch it go wrong, [thousands of workers](https://rust.xergioalex.com/scenes/hands/) try to build one word together.

Where did the rest go? Two threads read "10" off the board at the same moment, each adds one, and both write "11". Two visits, one count. It's a cruel bug, because with light traffic the number is often right, and then it fails in production, on a Friday.

Rust has no special rule about counters. The threads want to tune the same guitar at the same time, and that was already forbidden. The naive program never gets to exist: it doesn't compile.

Translation: a rule designed to keep track of memory turned out to keep threads out of each other's way. In Rust they call it [fearless concurrency](https://blog.rust-lang.org/2015/04/10/Fearless-Concurrency/).

Fearless isn't flawless, mind you. Two correct threads can still wait for each other forever, like two very polite people at a door.

---

## Does any of this show up in real life?

It shows up in Android, and that's the evidence I find hardest to argue with.

In 2019, 76% of Android's vulnerabilities were memory bugs. [In 2024, 24%](https://security.googleblog.com/2024/09/eliminating-memory-safety-vulnerabilities-Android.html). A year later they [dropped below 20%](https://blog.google/security/rust-in-android-move-fast-fix-things/) for the first time.

And they didn't rewrite Android. They left the old code alone and decided that the *new* code would be written in safe languages. Memory bugs live mostly in code that just arrived; the old stuff has years of bruises on it.

<figure>
  <img src="/images/blog/posts/the-rust-fever/diagram-android-en.webp" alt="Share of Android vulnerabilities that are memory bugs: 76% in 2019 and 24% in 2024." width="1600" height="900" loading="lazy" />
  <figcaption>Memory bugs as a share of Android's vulnerabilities, according to Google.</figcaption>
</figure>

They also report something that goes against intuition: medium and large changes in Rust [get rolled back about four times less](https://blog.google/security/rust-in-android-move-fast-fix-things/) than the C++ ones, and spend around 25% less time in review. That's Google measuring Google, so add salt. But it turns the usual complaint on its head, the one that goes "Rust is safe, but slow to write."

The other famous case is Pingora, the go-between Cloudflare uses to [serve more than a trillion requests a day](https://blog.cloudflare.com/how-we-built-pingora-the-proxy-that-connects-cloudflare-to-the-internet/) with 70% less CPU than its previous service. This one comes with an asterisk, and Cloudflare is the one who puts it there: part of the gain comes from redesigning how connections are shared. The language helped. So did thinking the problem through again.

That asterisk will be back.

---

## The fever

There's an old internet joke: somebody publishes a program, any program, and a stranger shows up in the comments to ask if they've considered rewriting it in Rust. The community makes fun of itself with the ["Rust Evangelism Strike Force"](https://users.rust-lang.org/t/twir-quote-of-the-week/328/389). When the fish shell moved from C++ to Rust, a job of about two years, the proposed change was titled [*"Rewrite it in Rust"*](https://fishshell.com/blog/rustport/).

At some point it stopped being a joke. If you do web, your [Vite ships with Rolldown](https://vite.dev/blog/announcing-vite8). If you use Next.js, your code goes through [SWC](https://swc.rs/). If you write Python, you probably install things with [uv](https://github.com/astral-sh/uv) by now. If you search text in a big project, you may be using [ripgrep](https://burntsushi.net/ripgrep/) without knowing it. All Rust. And most of the people who use it every day have never written a line.

<figure>
  <img src="/images/blog/posts/the-rust-fever/diagram-tools-en.webp" alt="Four groups of tools written in Rust around one laptop: web, Python, terminal, and what runs underneath." width="1600" height="900" loading="lazy" />
  <figcaption>Some of the Rust you already use without having chosen it.</figcaption>
</figure>

Then 2026 got delirious. Two stories.

**TypeScript.** In March 2025, Microsoft announced it would port its compiler to make it ten times faster. Half the internet expected Rust. [They picked Go](https://devblogs.microsoft.com/typescript/typescript-native-port/), for [good reasons](https://github.com/microsoft/typescript-go/discussions/411): it looked more like the code they already had, and the garbage collector wasn't in their way. Case closed. In October 2026, [a port of the compiler to Rust](https://blog.cloudflare.com/typescript-rust-port) showed up, with people from Cloudflare and VoidZero (the company behind Vite), working closely with the TypeScript team. My favorite part is that some of its optimizations traveled back to the Go version, which between those and other improvements got up to 2.5 times faster than the previous one. The rivals copied each other's homework and both passed. The Rust version [went stable](https://oxc.rs/blog/2026-12-18-tsrs-7-1) on December 18.

**Bun.** It's a program for running JavaScript outside the browser, and it had [more than half a million lines of Zig](https://bun.com/blog/bun-in-rust). They became Rust in about eleven days. AI agents wrote them, working around the clock, while the creator of Bun kept watch. The creator of Zig [was not exactly delighted](https://www.theregister.com/devops/2026/07/14/zig-creator-calls-buns-claude-rust-rewrite-unreviewed-slop/5270743), and criticized shipping a million lines without review. In August, [Bun 1.4](https://bun.com/blog/bun-v1.4) came out, the first release in Rust.

(A disclosure, because it matters: Bun belongs to Anthropic, and that rewrite used Claude. My lab was also built with Claude. I'm not a neutral observer in this story, and you should know that.)

---

## It isn't fast *because* it's Rust

Here's the asterisk again.

uv, the package installer for Python, is the example people quote most. Andrew Nesbitt sat down to look at [why it's so fast](https://nesbitt.io/2025/12/26/how-uv-got-so-fast), and a good part of the answer isn't the language: it relies on newer standards, drops old compatibility, and downloads in parallel. Rust contributes its share, but "it's fast because it's Rust" skips the most interesting bits.

Then there's the trip in the other direction. Prisma, the database library, had its engine in Rust and [moved it back to TypeScript](https://www.prisma.io/blog/from-rust-to-typescript-a-new-chapter-for-prisma-orm). The bundle went from about 14 MB to 1.6 MB, and in one of their benchmarks queries got 3.4 times faster. How can *removing* Rust be faster? Because the time wasn't going into computing. It was going into translation: Rust and TypeScript store things in different ways, and every piece of data needed an interpreter, both going and coming back.

You can feel that one in the [duel](https://rust.xergioalex.com/demos/duel/), where Rust and JavaScript compete in your own browser. In our runs, Rust was twice as fast at moving planets. Not a hundred times, twice: modern JavaScript engines are very good. And in the short sentences round, JavaScript won by more than *fifty* times. To run in a browser, Rust becomes [WebAssembly](/blog/why-webassembly-matters/), which doesn't know what text is, so you have to translate for it, sentence by sentence.

### Rust won the race with the wrong answer

One round of that duel is about prime numbers. In the first version, Rust finished first. Every test was green. The only odd thing was that the two results didn't match.

The wrong one was Rust's.

The language famous for not letting you make mistakes multiplied `n * n`, the result didn't fit in 32 bits, it rolled over like the odometer of an old car, and it kept running without saying a word. Our tests ran on a 64-bit computer, where everything fits. In a release build, Rust [doesn't check for that by default](https://doc.rust-lang.org/book/ch03-02-data-types.html#integer-overflow). The fix was one line:

```rust
let first = n.checked_mul(n).unwrap_or(limit);
```

We found out for a single reason: there was a second program, in the "unsafe" language, saying something else.

I think that's the best vaccine against the fever I found in the whole lab. Rust removes an entire family of mistakes, and a horrible one. It doesn't remove mistakes.

---

## What it costs

A compiler that reads the guest list the night before takes the whole night. In the project's own survey, [55% wait more than ten seconds](https://blog.rust-lang.org/2025/09/10/rust-compiler-performance-survey-2025-results) for each rebuild of the project that bothers them most, and 45% of those who left Rust name the waiting as one of the reasons.

It also costs you your head. In the [interviews the Rust team published](https://blog.rust-lang.org/2026/03/20/rust-challenges) this year, every beginner struggles with owners and borrows. Experts have mostly stopped complaining, which is what people say about anything they've survived.

And it won't save you from yourself. In November 2025, Cloudflare had [its worst outage since 2019](https://blog.cloudflare.com/18-november-2025-outage/). A change in a database made a file grow past its limit, and a piece of Rust code answered with `unwrap()`, which translates roughly to "this won't fail, and if it does, drop to the floor." It failed, and it dropped to the floor. Rust didn't cause the outage. It did what it was told.

Some people get off the bus with good arguments. A two-person game studio [left Rust after three years](https://loglog.games/blog/leaving-rust-gamedev/): making a game means trying twenty bad ideas in an afternoon, and this language asks you to tidy your room before each one.

---

## So, should I rewrite my project in Rust?

The whole thing, almost never. One piece of it, sometimes.

I made [a calculator](https://rust.xergioalex.com/demos/rewrite-calculator/) for that. You answer a few questions and it gives you a verdict. There are 810 possible combinations, and in 576 of them the answer is no. There's a flat yes in 14.

It isn't science, it's an opinion written as code, and you can read it. The reasons that weigh the most:

- **If your program waits, it will go on waiting.** A page that takes two seconds because of its database will take two seconds in Rust.
- **Without tests there is no rewrite.** There's a new program that looks similar. Bun could do it because it had [a million assertions](https://bun.com/blog/bun-in-rust) written in another language, and they didn't care what was underneath.
- **What you know is in the ugly lines.** Every weird `if` was a bug somebody paid for.

For a web page, the answer is almost always JavaScript. This very blog, with all its Rust machinery underneath, sends you HTML and a little JavaScript.

Where I would think about it: a piece that computes a lot and is costing you money or patience; something that reads files sent by strangers; a command-line tool; a new part inside an old C or C++ system. There's hardly a rewrite on that list, just pieces. It's less heroic, and you can undo it.

---

## The reviewer that doesn't get tired

For years, the strict compiler was the price of Rust. You paid it to get everything else.

The Bun story turns that around. The reason they gave for moving was that certain memory bugs became compiler errors, and that *"compiler errors are a better feedback loop than a style guide."* You can leave an agent a document that says "please don't use memory you already freed." Or you can give it a compiler that won't let it through.

A person gets fed up with the compiler around the tenth correction. An agent doesn't. It fixes, comes back, fixes, comes back, at three in the morning. [Armin Ronacher](https://lucumr.pocoo.org/2026/12/13/a-language-for-nobody/), the creator of Flask, sees the same thing: people moving to Rust because it lets the agent verify more along the way. Ronacher also sees the cost, because now many more people are waiting on those slow builds.

It isn't all upside. [A study from this year](https://arxiv.org/abs/2607.13921) found both sides: strictness gives stronger guarantees, and it makes it harder for a model to write code that compiles.

<figure>
  <img src="/images/blog/posts/the-rust-fever/ending.webp" alt="A small inspector checks, sheet by sheet, what several machines write by themselves." width="1536" height="1024" loading="lazy" />
  <figcaption>The one who never gets tired of saying no.</figcaption>
</figure>

Even so, I think that's where things flipped. When a person typed almost all the code, a compiler this demanding was a luxury for certain projects. Now that a growing share is typed by something that doesn't get tired, and doesn't answer for it either, I want the pickiest reviewer in existence.

And one question keeps going around in my head. Rust knows who owns each thing and who has it on loan. It doesn't know whether a function is about to go out to the internet, or whether the result makes sense, or that `n * n` won't fit. What if the compiler could know even more?

In the meantime, I counted again. This site still has zero lines of Rust. And it still can't be built without it.

Let's keep building.

---

## Resources

- [Rust Lab](https://rust.xergioalex.com/): the six scenes, the sixty demos, and [the code](https://github.com/xergioalex/rust-lab)
- [The Rust Programming Language](https://doc.rust-lang.org/book/): the official book, free
- [Rustlings](https://rustlings.rust-lang.org/): small exercises for fighting the compiler on good terms
- [Rust in Android: move fast and fix things](https://blog.google/security/rust-in-android-move-fast-fix-things/): Google's numbers, told by Google
- [How uv got so fast](https://nesbitt.io/2025/12/26/how-uv-got-so-fast): why the language is only part of it
- [Leaving Rust gamedev after 3 years](https://loglog.games/blog/leaving-rust-gamedev/): a long, fair critique by somebody who used it in earnest
