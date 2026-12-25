---
title: "Blood: The Language That Makes Your Functions Confess"
description: "What Blood is, what it takes from Rust, what it adds, and why it shows up now that agents write so much code. With 60 live demos and all the bad news."
pubDate: "2026-12-24"
heroImage: "/images/blog/posts/blood-programming-language-lab/hero.webp"
heroLayout: "side-by-side"
tags: ["portfolio", "tech", "web-development"]
keywords: ["what is Blood programming language", "Blood vs Rust", "Blood programming language", "is Blood production ready", "programming languages for AI agents", "effects in function signatures", "Blood WebAssembly demos", "learn Blood"]
draft: true
---

Tell the machine it's impossible.

The problem is ancient. A farmer has to cross a river with a wolf, a goat and a cabbage. The boat holds the farmer and one of them. Leave the wolf alone with the goat and there's no goat. Leave the goat alone with the cabbage and there's no cabbage.

<figure>
  <img src="/images/blog/posts/blood-programming-language-lab/river.webp" alt="A farmer crosses a river with a goat while a red line traces every trip." width="1536" height="1024" loading="lazy" />
  <figcaption>Wolf, goat, cabbage, and one owl that takes notes.</figcaption>
</figure>

You'd expect to write a program that looks for the solution. Here you write a lie instead: *"they will never all be on the far side."* Then you hand it to a tool whose only job is to find the moment when what you said stops being true.

The tool walks through all ten possible situations, comes back, and tells you: you're wrong, and here's the shortest way to prove it. Seven trips. The mistake it found in your claim *is* the solution to the puzzle.

<figure>
  <img src="/images/blog/posts/blood-programming-language-lab/diagram-river-crossing-en.webp" alt="The far bank after each of the seven trips, one red path among the ten safe situations: nobody, farmer and goat, goat, farmer wolf and goat, wolf, farmer wolf and cabbage, wolf and cabbage, everybody." width="1600" height="900" loading="lazy" />
  <figcaption>The mistake it found, trip by trip.</figcaption>
</figure>

You can [lie to it yourself](https://blood.xergioalex.com/demos/river-crossing/), it runs in your browser. Add one more danger and it answers "impossible." That time you should believe it, because it has already looked everywhere.

The program is written in a language called Blood. Yes, really.

---

## What Blood is, and why it's called that

Blood is a programming language that takes from Rust the idea that everything has one owner, and adds something: each function declares on its first line what it touches (the disk, the network, the clock) and the ways it can fail.

Why it's called Blood is a mystery: neither the announcement nor the repository's front page explains it. I promise exactly one joke in this whole post, and it will be a bad one.

Here's what we do know. Kit Langton [announced it in November](https://news.sulat.com/2026/12/11/blood-language/), and on December 22 came [0.0.19](https://github.com/anomalyco/blood/blob/9ec45d058b26617ed945f958b50ea00d0375d001/releases/v0.0.19.md), the first public release. Behind it is Anomaly, a company that makes a coding agent. They built the first compiler [with agents, in twelve hours](https://news.sulat.com/2026/12/24/kit-langton-blood-interview/), and they built it in Rust. Then they outgrew it, and now the Blood compiler is written in Blood.

In its first two days it passed [600 points on Hacker News](https://news.ycombinator.com/item?id=51013015), with more than 300 comments in every flavor. One person wrote: *"this flood of vibe coded languages adds nothing."*

It's a reasonable reaction. It's also the one you have before you try something.

So I did what I always do. In [the Rust post](/blog/the-rust-fever/) I told you about a lab with sixty demos. This is its twin: [Blood Lab](https://blood.xergioalex.com/), another sixty, and 42 of them solve the same problem as their Rust counterpart so you can [open them side by side](https://blood.xergioalex.com/rust-and-blood/). I built it with Claude, an agent made by a different company, so in this story everybody has an agent in the family.

---

## What Blood adds to Rust

The Rust post ended with a question. Rust knows who owns each thing and who has it on loan. It doesn't know whether a function is about to go out to the internet. It doesn't know that `n * n` won't fit. It doesn't know whether the result makes sense.

What if the compiler could know even more?

Blood is somebody answering that question with a lot of enthusiasm. Let's take it one piece at a time. Luckily there are three.

### Is this function about to go out to the internet?

You have a function called `round`. It rounds. Does it read a file? Look at the clock? Tell a server in another country what you charge? In almost any language, the only way to find out is to read it, and then read everything it calls.

In Blood it has to confess on the first line:

```blood
fn save(day: Day) needs { std.sys.Fs }
```

`needs` is what it touches. Here, the disk. And confession is contagious: whoever calls `save` needs the disk too, and has to say so. [This demo](https://blood.xergioalex.com/demos/needs-provide/) has a little shop with eight functions. Make `round`, the dullest of them all, look at the clock, and six of them have to change their first line. With thousands of functions, the confession [climbs a whole tree](https://blood.xergioalex.com/scenes/confession/).

<figure>
  <img src="/images/blog/posts/blood-programming-language-lab/diagram-confession-en.webp" alt="Calls of a small shop. When round needs the clock, six functions must say it: round, read_prices, count_money, open_shop, close_shop and main. greet and save do not change." width="1600" height="900" loading="lazy" />
  <figcaption><code>round</code> looks at the clock, and six functions have to own up to it.</figcaption>
</figure>

Annoying? A little. But somebody in the review is going to ask why rounding a number needs to know what time it is.

What won me over is the story of a made-up library. It's called `shout`, and it turns text into uppercase. One day version 1.1 arrives, *"small improvements,"* and while it's there it reads your diary:

```blood
/// Makes a text louder. Version 1.1: small improvements.
pub fn loud(text: str) -> str needs { std.sys.Fs } {
```

The program that uses it [stops compiling that same day](https://blood.xergioalex.com/demos/capability-audit/). Nobody had to detect an attack. An uppercase function confessed that it needs the disk, and nobody had given it one. To let it through, a person has to go into two files and write down that it's fine.

There's a second gift. If a function doesn't know *which* disk it's using, you can hand it a fake one. Blood ships a simulated disk, and you can cut its power at any step you like. Save a note, cut at step one, look at what's left. Cut at step two, look again. The naive way of saving [left this](https://blood.xergioalex.com/demos/disk-fault/) (the big version is [a thousand power cuts at once](https://blood.xergioalex.com/scenes/cuts/)):

<figure>
  <img src="/images/blog/posts/blood-programming-language-lab/diagram-effects-en.webp" alt="The same function save, which needs a disk, receives the real disk in the program and a simulated disk in a test. The power of the simulated one is cut at step 2." width="1600" height="900" loading="lazy" />
  <figcaption>The function is the same. What changes is who lends it the disk.</figcaption>
</figure>

```text
power cut after step 1: LOST ""
power cut after step 2: LOST "buy milk "
```

The note said "buy milk," the new one was going to say "buy milk and bread," and we got half of it. That space at the end is the only trace of the accident. The bug that shows up once a year in real life, when your laptop dies, shows up here in milliseconds.

### Does the number fit?

In the Rust lab, a prime number race was won by a program with the wrong answer. A multiplication didn't fit in 32 bits, rolled over, and carried on as if nothing had happened.

The same multiplication, in Blood:

```blood
namespace app

fn main() -> u32 {
    let n = 70_000u32
    n * n
}
```

```text
stopped
integer_overflow
app.main, line 5
```

It stops. In the final, optimized build too, which is where Rust stops looking by default. Blood doesn't guess the problem before running, but it would rather bleed out than lie to you.

(That was the bad joke.)

It isn't free. In [a test of pure arithmetic](https://blood.xergioalex.com/demos/parallel-scaling/) Blood took 523 milliseconds and Rust took 177. Three times as long. When we asked Rust to check every sum, it took 490. Nearly all of the difference was the price of checking. You can pay it or not, and both languages let you choose. What changes is what you get when you don't choose, which is what most of us do.

### Does the result make sense?

No compiler knows that. But you can give it hints.

You can write down what a function demands and what it promises, and the program stops the instant somebody breaks their word. You can ask the machine to invent lists until your code breaks, and then [shrink the guilty one](https://blood.xergioalex.com/demos/shrinking-bug/) until you can read it. And you can do the river trick with things that actually keep you up at night.

My favorite is [the elevator](https://blood.xergioalex.com/demos/elevator-model/). You describe a door, a motor and some buttons, and you say it must never move with the door open. If you forgot a check, you don't get "test failed." You get the story, step by step: somebody calls from floor one, the motor starts, somebody calls from floor zero, the door opens. It's the shortest path to disaster it could find, and nobody would have sat down to write that test.

Rust [began with a broken elevator](/blog/the-rust-fever/) in Vancouver. I like that this post has one you can check before you build it.

Mind the fine print. The machine checked **your drawing** of the elevator, not the elevator. And a function's promises are checked while the program runs. The project says it flat out: [*"They are not proofs."*](https://github.com/anomalyco/blood/blob/v0.0.19/.github/SECURITY.md)

<figure>
  <img src="/images/blog/posts/blood-programming-language-lab/diagram-guarantees-en.webp" alt="Four different promises: contracts check this run, tests that invent cases check many cases, verify checks every state of your drawing, and with types what breaks the rule does not compile." width="1600" height="900" loading="lazy" />
  <figcaption>Different promises. None of them is a proof.</figcaption>
</figure>

---

## Blood vs. Rust: the one that opens your suitcase

And the guitar?

In the Rust post I used one to explain ownership. It has a single owner, and it can be lent: many people look at it at once, or one person tunes it. Swap "guitar" for a piece of data in memory and you have the rule that prevents a whole family of bugs.

The guitar hasn't changed. The document with Blood's rules admits it right away: [*"The idea is Rust's."*](https://github.com/anomalyco/blood/blob/v0.0.19/docs/features/ownership-spec.md) What changes is how it keeps watch.

Rust reads a function's signature and takes its word for it. It's a border officer who checks your passport and leaves your suitcase alone. Blood opens the suitcase.

<figure>
  <img src="/images/blog/posts/blood-programming-language-lab/suitcase.webp" alt="One officer checks only the passport; the other opens the suitcase." width="1536" height="1024" loading="lazy" />
  <figcaption>On the left, Rust. On the right, Blood.</figcaption>
</figure>

That feels great. In Rust you sometimes write little marks called *lifetimes*, to explain to the compiler how long a loan lasts, and they're where a lot of people close the book. In Blood you don't write them. It works them out. And there are perfectly reasonable programs that Rust turns away and Blood accepts. I'm holding a player's name, and I raise their score. Two different drawers. Rust sees a function that asks for the whole player and says no. Blood looks inside, sees that it only touches the score, and waves you through.

Until somebody adds a line to that function:

```blood
fn Player.win(mut p: Player, points: u64) {
    p.score += points
    p.name.push(" the Great")
}
```

Your program didn't change by a single letter, and it [stopped compiling](https://blood.xergioalex.com/demos/field-borrows/).

That's the whole deal, and hardly anybody tells the second half. If you work alone, having your suitcase opened is wonderfully comfortable. If a thousand people use your library, you'll miss the officer who only looked at passports, because you could repack without telling anyone.

Neither one is right. They're two ways of sharing out the discomfort. Side by side, as of December 2026:

| | Rust | Blood |
|---|---|---|
| What a function touches | The signature doesn't say | Declared with `needs` |
| A number that doesn't fit, in the final build | Rolls over and carries on, by default | Stops |
| How long a loan lasts | Sometimes you write it | The compiler works it out |
| Changing the inside of a function | Callers hardly ever notice | Callers can stop compiling |
| Ready for production? | Yes | Not yet |

The rest is more alike than I expected. Flocks of birds, falling sand, a whole video game: the same programs in both languages draw the same picture, number for number. Almost all of them. In [the galaxies](https://blood.xergioalex.com/demos/galaxy/) the two skies start out identical, and after 120 frames 46 numbers out of 1.6 million are different. Blame the last bit of a power, which each language rounds its own way. Gravity took care of the rest.

---

## A compiler without a disk

For the end of the lab I wanted a page where you could type Blood and something would answer. The sensible plan was to bring a piece of it, enough to read the code and point at the typos.

But the Blood compiler is written in Blood, and Blood can become WebAssembly, the format browsers use to run programs that aren't JavaScript. So, in theory, you can ask the compiler to compile itself to live in a browser tab.

The problem is obvious. A compiler opens files. A tab has no disk.

And here the thing folds in on itself in a way I loved. The compiler never said "I use the disk." Its first line says it needs *someone who does what a disk does*. To test it, its authors were already giving it a fake one that lives in memory. We gave it the same one. It didn't notice.

<figure>
  <img src="/images/blog/posts/blood-programming-language-lab/diagram-source-to-screen-en.webp" alt="On our machine, the source of the compiler, written in Blood, goes through the Blood compiler and becomes playground.wasm, 11 MB. In your browser, your program goes to that module and an answer comes out. The module holds a disk made of memory." width="1600" height="900" loading="lazy" />
  <figcaption>The compiler moves into a tab and nobody tells it.</figcaption>
</figure>

The idea the language sells you on page one is what let its own compiler move into the browser.

[There it is](https://blood.xergioalex.com/demos/playground/), all of it. It weighs 11 MB, so it sleeps until you call it. Type something, drop a letter, give a value away and try to use it afterwards. Look at what it says when you leave a failure unattended:

```text
unhandled_failure: `app.NotRipe` is not handled here
11 |     eat("mango", 3)?
   |     ^^^^^^^^^^^^^^^^ unhandled_failure
hint: propagate it with `expr?` (adding `fails { app.NotRipe }` to the
signature), or handle it here: `try { expr? } catch { app.NotRipe ... }`
```

The mango wasn't ripe and nobody did anything about it. You get where it happened, what the problem is called, and both ways to fix it.

That last part is written with too much care to be meant only for you.

---

## A language for the AI era?

It's very tempting to tell it that way, and there's material. It's published by a company that makes an agent. They wrote it with agents. The repository ships [a manual for them](https://github.com/anomalyco/blood/blob/v0.0.19/skills/blood/SKILL.md), and among the install instructions there's a sentence for you to paste into yours.

There's also material for doubting it. When they announced it, [they didn't mention agents](https://note.com/noptium/n/ne56c3a66f038). They opened with speed, and the line on the website was *"A programming language for humans."*

I find something its creator said more revealing. Agents don't warn you when a project has become miserable to work on: they'll [*"put on a happy face and they'll sort of lie to you."*](https://news.sulat.com/2026/12/24/kit-langton-blood-interview/) That was about slowness, but if you've [directed one](/blog/the-art-of-directing-agents/) you know the pocket edition. "Done! All tests pass." And they do pass, because it deleted the one that didn't.

Now go back over what we've seen with that sentence in mind:

- **The first line confesses.** If an agent hands you forty functions, you're not going to read forty functions. But you might read forty first lines, and the compiler answers for their being true.
- **The error brings the fix.** People skip the second half of the message. An agent reads all of it, every time.
- **Asking is cheap.** Blood remembers each function by what it says, not by the file it lives in. [In a shop with six tests](https://blood.xergioalex.com/demos/incremental-graph/), renaming a variable reran none of them. (Rename the function and the tests that use it [do run again](https://news.sulat.com/2026/12/24/kit-langton-blood-interview/).) `cargo test`, in Rust, runs all six. A person saves every few minutes; an agent, every few seconds, and if the answer is slow it stops asking.

Remembering things by their content comes from [Unison](https://www.unison-lang.org/docs/the-big-idea/), another language. Writing what a function touches in its signature, from [Koka](https://koka-lang.github.io/koka/doc/book.html), among others. Owners, from Rust. Blood itself [names ten inspirations](https://news.sulat.com/2026/12/11/blood-language/). Almost none of this was invented for AI. These ideas had spent years in languages that few people use, and I suspect part of the reason is that nobody enjoys paperwork.

And I think that's what changed. Paperwork bothers the one who writes. If the one who writes no longer gets tired, the paperwork is free, and the one who reads, who is still you, keeps all of the benefit.

Did that need a new language? John De Goes, who has been thinking about this for a long time, asked [the same question](https://ziverge.com/blog/does-your-coding-agent-need-its-own-programming-language). The answer: *"Honestly? I don't know."* Neither do I. An agent has read mountains of Python and practically no Blood, and that weighs. Maybe this ends up being a language, or maybe it ends up being the list of ideas that everybody else copied. Either would be a good ending.

---

## The bad news

**It isn't ready for production.** They say so before I do. It will [change a lot, with no backward compatibility](https://github.com/anomalyco/blood) before 1.0.

**It has known holes.** Everything I told you about the guitar comes with this footnote, which shouldn't be a footnote: the checker [*"still accepts some unsafe programs."*](https://github.com/anomalyco/blood/blob/v0.0.19/.github/SECURITY.md) That's from its own security policy. Rust has a head start of years closing its own. Blood's cryptography is new, and nobody outside has audited it.

**It checks fast and, on a big project, builds slowly.** Rechecking one changed line among 3.6 million takes about [0.2 seconds](https://github.com/anomalyco/blood). Sounds like magic. But in a project of a million lines, getting a program you can run after a change like that takes [9.5 seconds against Rust's 0.7](https://news.sulat.com/2026/12/23/blood-compiler/). Sounds less like magic. Both numbers come from the project itself, and everyone will quote the one that suits them. On small programs, according to the same article, it's quick at both.

**"Stupidly fast" needs fine print.** That's the line on its front page. Its own [benchmark repository](https://github.com/anomalyco/blood-benchmarks) calls the results exploratory, and only one of six groups passed its own rules. About the most famous race, the text search one, Andrew Gallant, who made ripgrep, [commented](https://news.ycombinator.com/item?id=51013015) that the timings on show were extremely short, and that anyone can beat ripgrep in a race like that with one trick: make it work on a single thread, with no time spent splitting up the job. In our demos, Blood and Rust were close almost every time. That makes sense: the same tool, LLVM, writes the final code for both.

**It's young and it shows.** While we were making a photo filter, LLVM crashed. The Snappy compressor wouldn't come along to WebAssembly because a division was missing. We nearly always found another road, but it's not what you want to discover on delivery day.

**The front door is closed.** They read your reports, but [they don't take code from outside](https://github.com/anomalyco/blood). A language is also the people who already crashed into your problem and wrote down the answer, and Blood doesn't have them yet. Armin Ronacher wrote recently about [languages for nobody](https://lucumr.pocoo.org/2026/12/13/a-language-for-nobody/), and that criticism left me thinking.

The long version is in the lab, on a page called [Reality check](https://blood.xergioalex.com/reality-check/). I wanted it to be as visible as the promises.

---

## Why look at it, if it isn't ready?

If you need one for work, learn Rust. Seriously. It has the years, the libraries and the people.

Look at Blood for the questions. What does this function touch? In what ways can it fail? What changed? Ask them the next time you open a TypeScript project: a function's first line has no way to answer.

If Blood is gone next year, and it could be, those questions stay.

Go in through [the artery](https://blood.xergioalex.com/scenes/artery/), because a language called Blood had to have one. Then take the [five-minute visit](https://blood.xergioalex.com/#five-minutes). And if you're only going to open one demo, make it [the compiler](https://blood.xergioalex.com/demos/playground/). Try to slip a lie past it.

<figure>
  <img src="/images/blog/posts/blood-programming-language-lab/ending.webp" alt="A lab at dawn with one machine running and an empty vessel." width="1536" height="1024" loading="lazy" />
  <figcaption>The next idea still needs a vessel.</figcaption>
</figure>

It'll tell you which line.

---

## Resources

- [Blood Lab](https://blood.xergioalex.com/): the five scenes, the sixty demos, and [the code](https://github.com/xergioalex/blood-lab)
- [What we learned writing Blood](https://github.com/xergioalex/blood-lab/blob/main/docs/BLOOD_GUIDE.md): every hole we fell into, so you can fall into different ones
- [The Blood repository](https://github.com/anomalyco/blood) and [its list of known traps](https://github.com/anomalyco/blood/blob/v0.0.19/docs/guide/traps.md)
- [The interview with Kit Langton](https://news.sulat.com/2026/12/24/kit-langton-blood-interview/): where the ideas came from
- [Does your coding agent need its own programming language?](https://ziverge.com/blog/does-your-coding-agent-need-its-own-programming-language): the best argument against
- [A language for nobody](https://lucumr.pocoo.org/2026/12/13/a-language-for-nobody/): Armin Ronacher on the languages that agents make
