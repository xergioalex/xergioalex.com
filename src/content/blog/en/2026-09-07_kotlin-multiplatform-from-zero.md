---
title: 'Kotlin Multiplatform from scratch: what it is, what you share'
description: 'What I understood about Kotlin Multiplatform before building with it: what Android and iOS share, what stays native, and what is still hard in 2026.'
pubDate: '2026-09-07'
heroImage: "/images/blog/posts/kotlin-multiplatform-from-zero/hero-en.webp"
heroLayout: "side-by-side"
tags: ["tech", "mobile", "kotlin", "flutter"]
keywords: ['what is Kotlin Multiplatform', 'Kotlin Multiplatform vs Flutter', 'share code between Android and iOS', 'Kotlin expect actual', 'Compose Multiplatform iOS', 'is Kotlin Multiplatform production ready 2026', 'learn KMP from scratch']
series: 'learning-mobile-development'
seriesOrder: 2
draft: true
---

One of the first phone apps I ever made was, underneath, a web page in a costume. It was called [KDoSensei](https://kdosensei.xergioalex.com/), it helped you review karate, and we built it at university with PhoneGap. Later I tried Ionic, Meteor and a bit of React Native, and each attempt showed me the ceiling of the one before.

In [the previous chapter](/blog/mobile-development-landscape-2026/) I walked through the options in 2026 and ended with two paths on the table: Flutter and Kotlin Multiplatform. Flutter appeals to me for its community and how fast you can build with it. But the one that hooked me, as I said in [a talk in Pereira](/blog/mobile-dev-meetup-pereira/) in April, was Kotlin Multiplatform (KMP, to spare my keyboard), because it starts from a more modest question: out of your whole app, which piece is worth writing only once?

Kotlin is the language Google prefers for Android apps. Kotlin Multiplatform is a technology from JetBrains, its creators, for writing the common part of an app in that language and using it on iOS, desktop, the web and a server too. The screens can stay native, built separately for each system.

A warning before we go on. I'm no mobile expert: my world has been backend, web and infrastructure. This is what I understood from reading, before building anything with KMP. If you've shipped apps with it and you spot a mistake, I'd like to know.

## The bug you fix twice

Picture an app with an Android version and an iOS version, each built the way its platform wants: two projects, two languages. One day somebody finds that the discount comes out wrong when the cart holds a single product. It gets fixed on Android. On iOS it gets fixed two weeks later, or fixed differently, or nobody remembers.

Drawing a button twice is tedious, but you can see it. Duplicated business rules drift apart without anyone noticing: a validation that accepts accents on one side and rejects them on the other, a calculation that rounds up on one phone and down on the phone next to it.

<figure>
<img src="/images/blog/posts/kotlin-multiplatform-from-zero/same-leak.webp" alt="Cutaway of two lighthouses, one round and one square, with the same pipe. In the round one, a woman finishes fixing a leak; in the square one, a man reads calmly while the water reaches his boots." width="1400" height="933" loading="lazy" />
<figcaption>Fixed on Android. iOS hasn't heard yet.</figcaption>
</figure>

The classic answer is to write one app for both platforms, interface included. It works, and in exchange you accept the language and the way of drawing that came with the tool you picked. KMP cuts the problem somewhere else.

## What you share and what stays native

Think of two lighthouses with different architecture on the same mountain. From the outside they look nothing alike, and that's fine. Inside the rock they share the staircase and the generator.

The mountain is a module written in Kotlin: models, validations, business rules, network calls, storage. The lighthouses are the two apps. Android keeps drawing its screens with Jetpack Compose and iOS with SwiftUI, each with its house tools, and both call the same code underneath.

<figure>
<img src="/images/blog/posts/kotlin-multiplatform-from-zero/shared-and-native-en.webp" alt="Diagram with two blocks on top, the Android app with Jetpack Compose and the iOS app with SwiftUI, resting on a common Kotlin base with models, validations, business rules, network and storage. Between them, a dashed band marks the shared interface as optional." width="1600" height="900" loading="lazy" />
<figcaption>There is one base. The dashed band is up to you, and it can stay empty.</figcaption>
</figure>

What if the common code needs something each system does its own way? There's a fairly direct mechanism for that: in the shared code you declare what you expect (`expect`), and on each platform you write how it's fulfilled (`actual`). This example is condensed from [JetBrains' sample project](https://github.com/kotlin-hands-on/get-started-with-kmp):

```kotlin
// commonMain: what the shared code needs
interface Platform {
    val name: String
}

expect fun getPlatform(): Platform
```

```kotlin
// androidMain: how Android fulfills it
import android.os.Build

class AndroidPlatform : Platform {
    override val name: String = "Android ${Build.VERSION.SDK_INT}"
}

actual fun getPlatform(): Platform = AndroidPlatform()
```

```kotlin
// iosMain: how iOS fulfills it, with UIKit and without leaving Kotlin
import platform.UIKit.UIDevice

class IOSPlatform : Platform {
    override val name: String =
        UIDevice.currentDevice.systemName() + " " + UIDevice.currentDevice.systemVersion
}

actual fun getPlatform(): Platform = IOSPlatform()
```

Forget one of the two versions and [the compiler complains](https://kotlinlang.org/docs/multiplatform/multiplatform-expect-actual.html). Seen from the backend, it looks a lot like an interface with two implementations.

## From 2017 to 2025: eight years to reach the screen

KMP didn't show up this year out of nowhere. JetBrains introduced multiplatform projects in 2017 as an experimental feature of [Kotlin 1.2](https://blog.jetbrains.com/kotlin/2017/09/kotlin-1-2-beta-is-out/), and back then the idea was to share code between the JVM (the Java virtual machine) and JavaScript. That same year Google [made Kotlin an official Android language](https://android-developers.googleblog.com/2017/05/android-announces-support-for-kotlin.html).

Phones came in 2020, with the [alpha of Kotlin Multiplatform Mobile](https://blog.jetbrains.com/kotlin/2020/08/kotlin-multiplatform-mobile-goes-alpha/): the same business logic on Android and iOS. The [beta](https://blog.jetbrains.com/kotlin/2022/10/kmm-beta/) arrived in October 2022, with Netflix, Philips and Baidu among the early adopters. In November 2023 JetBrains declared it [stable and production-ready](https://blog.jetbrains.com/kotlin/2023/11/kotlin-multiplatform-stable/), by then without "Mobile" in the name, because it also targets desktop, web and server.

Up to that point the advice was clear: share the logic and keep the interface native. Then the other half turned up. Compose Multiplatform takes Jetpack Compose's declarative way of building screens to other platforms, and in May 2025 its version 1.8.0 [became stable on iOS](https://blog.jetbrains.com/kotlin/2025/05/compose-multiplatform-1-8-0-released-compose-multiplatform-for-ios-is-stable-and-production-ready/). According to JetBrains, startup time is comparable to a native app, and over 96% of the teams it surveyed reported no major performance concerns. Those numbers come from the people who make the tool, and should be read that way.

With that, the [official page](https://kotlinlang.org/multiplatform/) offers three doors in: share one isolated piece of logic, share all the logic with a native interface, or share the screens too.

## So why not Flutter?

Because they answer different questions. With Flutter you share the whole app, interface included, and React Native has a similar idea. With KMP you share the logic and decide separately what to do about the interface. If you're starting from zero and want the same interface everywhere, Flutter is a very good answer.

KMP wins in another scenario. An Android team has two years of business rules written in Kotlin and now needs iOS. They can start by moving one part into the shared module and calling it from Swift, without redoing a single screen. Flutter and React Native can also be added to an existing app in pieces ([Flutter](https://docs.flutter.dev/add-to-app) calls it add-to-app, and [React Native](https://reactnative.dev/docs/integration-with-existing-apps) has its own guide), but what goes in is Dart or JavaScript code. What the team already had in Kotlin doesn't travel on its own.

I have neither that team nor those two years of code. What draws me is being able to start small. And the Kotlin I learn along the way is the same one native Android uses.

## Is it production-ready? What's still hard

As of December 2026, JetBrains presents KMP as production-ready on Android, iOS, desktop, web and server. Compose Multiplatform is stable on Android, iOS and desktop, and [still in beta on the web](https://kotlinlang.org/multiplatform/), although the compiler piece that takes it to the browser, Kotlin/Wasm, was declared stable with [Kotlin 2.5.0](https://kotlinlang.org/docs/whatsnew25.html) on December 2. Google, for its part, [officially supports it](https://developer.android.com/kotlin/multiplatform) for sharing logic between Android and iOS.

Stable doesn't mean simple. Two hills remain, and both are moving.

The first is setup. In the previous chapter I wrote about how my urge to learn mobile kept dying among certificates, emulators and errors from Gradle, the program that builds Android projects. In October, JetBrains began [recommending its Kotlin Toolchain](https://blog.jetbrains.com/kotlin/2026/10/start-your-next-kmp-app-with-kotlin-toolchain-0-13/) for most new KMP projects: a single command-line tool that sets up the environment, creates the app, builds it and tests it. It's at [version 0.15](https://blog.jetbrains.com/kotlin/2026/12/kotlin-toolchain-0-15-kotlin-2-5-and-kar-format-support/), and that leading zero is worth reading.

The second is the border with Swift, Apple's language. Until recently, shared code reached the iOS app by way of Objective-C, the one before it, with odd names and conversions by hand. Kotlin 2.5.0 moved [Swift export](https://blog.jetbrains.com/kotlin/2026/12/swift-export-goes-beta/) to beta, which exposes it directly as a Swift API. It needs Xcode 16 or later and iOS 18 as a minimum, and it still trips over generics.

There's one more hill that no release will flatten: deciding what to share. A common abstraction in the wrong place can be harder to maintain than two separate implementations. It happens with any shared code, and phones have no reason to be the exception.

## What I want to find out by building

The eternal comparison of Flutter, React Native and KMP runs dry fast if you don't write code. I'm more curious about which kind of app becomes easy when the logic is shared and the native part stays. I'm thinking of small things: internal tools, experiments, apps for a community, projects that need Android and iOS but don't justify doing all the work twice.

I don't know yet how much of what I read survives the first project. The documentation doesn't cover that.
