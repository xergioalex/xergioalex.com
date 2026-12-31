---
title: "WebAssembly: The Quiet Guest in Your Browser"
description: "What WebAssembly is, why it's inside Figma, Photoshop and the code colors on this blog, and when JavaScript beats it. Starting with a 41-byte program."
pubDate: "2026-12-25"
heroImage: "/images/blog/posts/why-webassembly-matters/hero.webp"
heroLayout: "side-by-side"
tags: ["tech", "web-development", "javascript"]
keywords: ["what is WebAssembly", "what is WebAssembly used for", "WebAssembly vs JavaScript performance", "how WebAssembly works explained simply", "when to use WebAssembly", "WebAssembly outside the browser WASI", "WebAssembly examples in production"]
draft: true
---

Open your browser console, right here, and paste this:

```javascript
const bytes = Uint8Array.from(
  atob('AGFzbQEAAAABBwFgAn9/AX8DAgEABwcBA2FkZAAACgkBBwAgACABags='),
  (c) => c.charCodeAt(0),
);
const { instance } = await WebAssembly.instantiate(bytes);
instance.exports.add(2, 40);
```

It should answer `42`.

(F12 usually opens the console. If your browser gets paranoid and asks for permission to paste, good for it: don't paste things in there because a stranger on the internet told you to. Let's make an exception, and in a minute we'll read that whole program so you can see I didn't steal anything.)

What you just ran isn't JavaScript. JavaScript was only the doorman. It's a complete program, with its header, its types and its function, and it weighs **41 bytes**. This paragraph weighs more.

It's called WebAssembly, Wasm to its friends: a very compact program format that every modern browser runs, and that languages like C, C++ and Rust can compile to. It has been living in your browser for years, and chances are you used it this week without anybody mentioning it.

---

## Let's read all 41 bytes

A program this small can be read end to end. This is the one above, with nothing left out:

```text
00 61 73 6d               "\0asm", so everyone knows what this is
01 00 00 00               version 1

01 07 01 60 02 7f 7f 01 7f    there is a function: takes two integers, returns one
03 02 01 00                   the first function is of that type
07 07 01 03 61 64 64 00 00    the outside world calls it "add"
0a 09 01 07 00                and this is what it does:
   20 00                        take the first
   20 01                        take the second
   6a                           add them
   0b                           done
```

That's it. No classes, no `import`, no `node_modules`. The instructions are almost as simple as a processor's, except that this processor doesn't exist: the browser translates them into the ones yours understands, whether it's in a phone, a Mac, or your aunt's computer.

Nobody writes those numbers by hand (fine, I just showed you some, but nobody does it *for a living*). Normally you write C, C++, Rust or Go, and ask the compiler to output Wasm. That's the trick: it's a language almost nobody speaks and almost everybody can translate into.

---

## A kitchen with no doors

Picture a kitchen with no doors. It has one serving window.

Inside there's a very fast cook. The cook can't leave, doesn't know what street this is, has no phone, and can't peek into your living room. All they get is what you pass through the window, and the plate comes back through the same gap.

That's a WebAssembly module. It [runs isolated](https://webassembly.org/docs/security/), with its own memory, and it touches nothing you don't hand over: not the page, not the network, not your files. The 41-byte program couldn't steal anything because there was no window leading to your things.

One detail is missing, and it explains almost everything that comes next: **only numbers fit through the window.**

<figure>
  <img src="/images/blog/posts/why-webassembly-matters/diagram-kitchen-en.webp" alt="JavaScript and a WebAssembly module are two closed rooms. Numbers cross one window, and text and images are left in the shared pantry. The module has no direct access to the page." width="1600" height="900" loading="lazy" />
  <figcaption>Numbers through the window, everything else in the pantry.</figcaption>
</figure>

Want to pass it some text? Doesn't fit. You turn it into numbers, leave it in the pantry (the module's memory), and say through the window which shelf it's on and how long it is. To pick up the answer, the same trip backwards. Further down we're going to put a stopwatch on all that fuss.

---

## Four rivals agree on something

The strangest thing about WebAssembly is that it exists.

In 2013, some people at Mozilla pulled a stunt called [asm.js](https://en.wikipedia.org/wiki/Asm.js): a slice of JavaScript so boring and so predictable that the browser could run it almost like compiled code. It let you smuggle C programs into a page, in costume. It worked, but it was a costume.

In June 2015 Luke Wagner, from Mozilla, wrote that they were already working [with engineers from Chromium, Edge and WebKit](https://blog.mozilla.org/luke/2015/06/17/webassembly/) on something without the costume. That is, the teams behind Firefox, Chrome, Edge and Safari, who compete for the same window on your computer, sitting at the same table. By [February 2017](https://lists.w3.org/Archives/Public/public-webassembly/2017Feb/0002.html) all four had a first version ready to switch on. In 2019 the W3C, the organization that looks after web standards, declared it [the fourth language for the web](https://www.w3.org/2019/12/pressrelease-wasm-rec.html.en), after HTML, CSS and JavaScript.

<figure>
  <img src="/images/blog/posts/why-webassembly-matters/diagram-timeline-en.webp" alt="The history of WebAssembly from asm.js in 2013 to WASI 0.3 in 2026." width="1600" height="900" loading="lazy" />
  <figcaption>From a prank to a standard, in six years.</figcaption>
</figure>

And it didn't sit still. [Version 3.0](https://webassembly.org/news/2025-09-17-wasm-3.0/) came out in September 2025 with garbage collection built in, the service that cleans up memory a program no longer uses. It sounds like a plumbing detail, but it opens the door to languages that depend on it, like Kotlin or Dart, which used to carry their own.

---

## You've already used it

A few places where the cook is at work right now:

- **Figma.** Its editor is C++. When they moved it to Wasm, in 2017, [load time improved more than three times](https://www.figma.com/blog/webassembly-cut-figmas-load-time-by-3x/).
- **Photoshop on the web.** They didn't rewrite it. [They translated the one they had](https://web.dev/articles/ps-on-the-web).
- **Google Sheets.** The engine that computes your formulas. The first Wasm version came out *two times slower* than the JavaScript one. The latest is [twice as fast](https://web.dev/case-studies/google-sheets-wasmgc). Between those two there are years of work that the phrase "we moved it to Wasm" leaves out.
- **Prime Video**, on cheap TVs. They went from [28 to 18 milliseconds per frame](https://www.amazon.science/blog/how-prime-video-updates-its-app-for-more-than-8-000-device-types), which is the difference between a menu that drags and one that doesn't.
- **[SQLite](https://sqlite.org/wasm/doc/trunk/index.md), [FFmpeg](https://ffmpegwasm.netlify.app/docs/overview), [Python](https://pyodide.org/en/stable/), and [even WordPress](https://developer.wordpress.org/playground/)**, running whole inside a tab, with no server.
- **AI models.** Transformers.js, from Hugging Face, runs models in your browser and [uses Wasm by default](https://huggingface.co/docs/transformers.js/index).

Hardly any of these is "we made something new in WebAssembly." They're programs that already existed, some with decades on them, that could finally get onto the web without anybody having to write them again.

### It's in this page, too

Looking for examples, I went digging in this site. I don't send you a single Wasm file, I checked. But did you see the colors in the code blocks above?

They come from [Shiki](https://github.com/shikijs/shiki), the tool Astro ships with. Shiki understands languages with the same rules VS Code uses, those rules are regular expressions (patterns for finding text), and the engine that runs them is Oniguruma, a library written in C. How does C run inside a JavaScript tool, on any operating system, without installing anything? In a 466 KB file called `onig.wasm`, sitting in my `node_modules`, that nobody installed on purpose.

The colors of the 41-byte program were painted by another Wasm program. That's what I mean by quiet.

---

## The guest leaves the browser

If you have a kitchen where the cook can't touch anything, there's a second use that has nothing to do with speed: **letting strangers cook.**

Take Shopify. Thousands of stores want their own discount rules, and those rules are written by people Shopify doesn't know. Running somebody else's code in the middle of a payment is a dreadful idea, unless that code lives in a kitchen with no doors. That's how [Shopify Functions](https://shopify.dev/docs/apps/build/functions) works: write it in any language you like, as long as it compiles to Wasm.

The same trick shows up all over. The [Zed](https://zed.dev/docs/extensions/developing-extensions) editor runs the code of its extensions this way. [Cloudflare](https://blog.cloudflare.com/webassembly-on-cloudflare-workers/) and [Fastly](https://www.fastly.com/products/edge-compute) use it to run their customers' programs close to whoever visits the page. And my favorite, Firefox: they took [a C++ library they didn't fully trust](https://hacks.mozilla.org/2020/02/securing-firefox-with-webassembly/), one that draws letters, and locked it in the kitchen *inside the browser itself*. If somebody hacks it with a malicious font, they've hacked the kitchen.

<figure>
  <img src="/images/blog/posts/why-webassembly-matters/diagram-where-en.webp" alt="WebAssembly in the browser, at the edge of the network, inside other programs, and in the construction of this page." width="1600" height="900" loading="lazy" />
  <figcaption>Some of the kitchens you've already eaten from.</figcaption>
</figure>

That's where the most famous line on the subject comes from. In 2019 Solomon Hykes, one of the creators of Docker, [wrote](https://en.wikipedia.org/wiki/WebAssembly) that if WebAssembly and WASI had existed in 2008, they wouldn't have needed to create Docker. (WASI is the agreement on which extra windows the kitchen can have when it isn't in a browser: one for files, one for the clock, one for the network.)

The line turned into a prophecy, and prophecies age in odd ways. As of December 2026, Docker Desktop itself has its Wasm support [marked for removal](https://docs.docker.com/desktop/features/wasm/). WASI keeps moving ([0.3](https://bytecodealliance.org/articles/WASI-0.3) came out in June 2026), but the number still starts with a zero. I think the future of Wasm on servers will look more like Shopify than like Docker. Less "replace your containers," more "let other people plug in code without being scared of it." I could be wrong.

---

## Let's time the window

There's an idea going around: Wasm is fast, JavaScript is slow, move everything to Wasm. I'd rather measure it. We wrote the same functions in three languages: JavaScript, [Rust](/blog/the-rust-fever/), and [Blood](https://blood-lang.org/), a newborn language I'm playing with these days that also compiles to Wasm. They took turns on the same computer, and all three had to give the same answer.

<figure>
  <img src="/images/blog/posts/why-webassembly-matters/border.webp" alt="A number goes through a small window with ease; a traveler has to repack every suitcase." width="1536" height="1024" loading="lazy" />
  <figcaption>The number walks through. The luggage doesn't.</figcaption>
</figure>

| Test | JavaScript | Rust | Blood |
|---|---|---|---|
| A million additions, one trip each | **5.7 ms** | 7.1 ms | 7.0 ms |
| Upper-case a short line, 20,000 times | **1.2 ms** | 8.0 ms | 7.5 ms |
| Upper-case 61,600 letters, 200 times | **2.1 ms** | 10.3 ms | 3.4 ms |
| One long calculation, a single trip | 25.7 ms | **17.0 ms** | 18.3 ms |

(Median of 15 rounds on Node 26, on an Intel i7-7700. The [code is published](https://github.com/xergioalex/wasm-lab/tree/main/experiments/wasm-border), and your machine will give you other numbers.)

A million trips through the window cost a little over one extra millisecond. The trip is nearly free; [browsers fixed that in 2018](https://hacks.mozilla.org/2018/10/calls-between-javascript-and-webassembly-are-finally-fast-%F0%9F%8E%89/).

With the short line, JavaScript wins by more than six times. Not because it handles letters better, but because every line has to be turned into numbers, carried to the pantry, and its answer brought back and turned into text again. **The trip is cheap. The luggage is what costs.** And by the way, JavaScript's `toUpperCase` isn't JavaScript: it's compiled code the browser already brings.

Only in the last row, a long calculation that goes in once and comes out once, does Wasm earn its keep: one and a half times faster, not ten. And JavaScript won the first lap.

<figure>
  <img src="/images/blog/posts/why-webassembly-matters/diagram-border-en.webp" alt="Milliseconds for three jobs. A million additions: JavaScript 5.7, Rust 7.1. A short line, 20,000 times: 1.2 and 8.0. One long calculation: 25.7 and 17.0." width="1600" height="900" loading="lazy" />
  <figcaption>The same three tests, drawn to scale.</figcaption>
</figure>

The OpenUI team learned it on their own product. They had a *parser* (the piece that reads a text and works out its structure) in Rust compiled to Wasm, [rewrote it in TypeScript](https://www.openui.com/blog/rust-wasm-parser), and each call got between 2.2 and 4.6 times faster. The suitcases again.

You can poke at both sides in the lab I built for the Rust post: there's a [Mandelbrot](https://rust.xergioalex.com/demos/mandelbrot/), a fractal that is pure arithmetic and where Wasm is happy, and a [duel](https://rust.xergioalex.com/demos/duel/) where you can place a bet before each round. Losing the bet teaches more than reading this table.

For this post I built another one, [with seven scenes](https://wasm.xergioalex.com/). In one of them, [a million particles](https://wasm.xergioalex.com/million/) run away from your mouse, and a button changes who does the math. On my machine, each step takes 9.9 milliseconds with Rust in WebAssembly and 33 with JavaScript. There's a trick behind that gap: Rust is allowed to use instructions that process four numbers at once, and JavaScript has nothing like it. And a second one you already know: the work is long, and the luggage stays in the pantry.

---

## What the brochure leaves out

**It had an ugly adolescence.** In 2019 a group of researchers went through the million most visited sites. One in 600 used Wasm, and [more than half of those used it for something shady](https://mlsec.tu-berlin.de/docs/2019a-dimva.pdf): mining cryptocurrency on your battery, or hiding code. The quiet guest could also be the one emptying your fridge in the middle of the night.

**It doesn't fix the bugs in your program.** The kitchen protects your house from the cook. It doesn't protect the cook from themselves. A C program with [a memory bug](https://www.usenix.org/conference/usenixsecurity20/presentation/lehmann) still has it in there, with fewer defenses than on a modern operating system. In the lab's [crime scene](https://rust.xergioalex.com/demos/memory-crime-scene/) you can steal a fake password from one that lives in Wasm. Not yours, though.

**It isn't always "near native."** With large programs, a 2019 study measured it [45% to 55% slower](https://www.usenix.org/conference/atc19/presentation/jangda) than the same code compiled for your machine. It has improved since, but be suspicious of the brochure.

**It can be heavy.** Running Python in the browser is a marvel that starts with [a 6.4 MB download](https://pyodide.org/en/stable/project/roadmap.html) and goes on 3 to 5 times slower than regular Python.

**And it's still second class.** I'm not the one saying it, Mozilla is, and they invented it with the others: [*"WebAssembly is a second-class language on the web."*](https://hacks.mozilla.org/2026/02/making-webassembly-a-first-class-language-on-the-web/) To touch a button on the page, it has to ask JavaScript for a favor.

Maybe that's why hardly anybody sees it. In the last big count, from 2025, only [0.35% of sites](https://almanac.httparchive.org/en/2025/webassembly) had a module in plain view. That sounds like failure until you remember that the count walks through public pages without logging in anywhere, and that Figma's editor sits behind an account. And that plenty of Wasm, like the one that painted the colors on this page, does its work before you arrive.

---

## So when do I use it?

Before asking whether it's faster, ask this: **how many times does it have to cross the window, and with how many suitcases?**

It's worth it when:

- There's already an excellent library in C, C++ or Rust and you don't want to rewrite it. This is the most common case and the most sensible one. An [image reader](https://rust.xergioalex.com/demos/image-darkroom/), a compressor, a [CSS compiler](https://rust.xergioalex.com/demos/css-compiler/).
- The work is long and goes in once: video, audio, simulations, cryptography.
- You're going to run code from people you don't trust.
- You want the data to stay in the browser. If the photo is processed in your tab, nobody else sees it.

Let it go when you're moving buttons, validating a form, or transforming short strings. JavaScript wins there.

And if you do get that far, start by measuring. I'd write the boring JavaScript version first. With some luck, that's where the project ends.

---

## What comes next

There are [several proposals on the way](https://github.com/WebAssembly/proposals). The one I like best is the most modest: being able to write `import` and the name of a `.wasm` file, like any other. For now it takes a small ritual, like the one you pasted into the console. The day the ritual goes away, so does the last clue that the guest was ever there.

There's something else on my mind. More and more code is written by an agent, and sometimes you want to run it *now*, without having read it. We've spent years looking for a place to run code from somebody you don't entirely trust, and there's a kitchen with no doors installed in nearly every browser on the planet.

I don't know if that will be its big moment. It would be very WebAssembly if it were, and nobody noticed.

---

## Resources

- [Wasm Lab](https://wasm.xergioalex.com/): seven scenes that run on your processor, with their code
- [WebAssembly.org](https://webassembly.org/): the official site, with the versions and proposals
- [WebAssembly on MDN](https://developer.mozilla.org/en-US/docs/WebAssembly): the best way in if you come from JavaScript
- [Rust Lab](https://rust.xergioalex.com/): dozens of Wasm demos to poke at
- [The window experiment](https://github.com/xergioalex/wasm-lab/tree/main/experiments/wasm-border): the code, and how it was measured
- [Making WebAssembly a first-class language on the web](https://hacks.mozilla.org/2026/02/making-webassembly-a-first-class-language-on-the-web/): Mozilla on what's missing
- [What happened to WebAssembly](https://emnudge.dev/blog/what-happened-to-webassembly/): why it looks like it vanished
