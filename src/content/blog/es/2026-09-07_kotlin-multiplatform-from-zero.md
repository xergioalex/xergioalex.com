---
title: 'Kotlin Multiplatform desde cero: qué es y qué se comparte'
description: 'Lo que entendí de Kotlin Multiplatform antes de construir algo con él: qué se comparte entre Android e iOS, qué se queda nativo y qué cuesta en 2026.'
pubDate: '2026-09-07'
heroImage: "/images/blog/posts/kotlin-multiplatform-from-zero/hero-es.webp"
heroLayout: "side-by-side"
tags: ["tech", "mobile", "kotlin", "flutter"]
keywords: ['qué es Kotlin Multiplatform', 'Kotlin Multiplatform vs Flutter', 'compartir código entre Android e iOS', 'expect y actual en Kotlin', 'Compose Multiplatform en iOS', 'Kotlin Multiplatform en producción 2026', 'aprender KMP desde cero']
series: 'learning-mobile-development'
seriesOrder: 2
draft: true
---

Una de las primeras apps que hice para un celular era, en el fondo, una página web disfrazada. Se llamaba [KDoSensei](https://kdosensei.xergioalex.com/), servía para repasar karate y la hicimos en la universidad con PhoneGap. Después probé Ionic, Meteor y algo de React Native, y cada intento me enseñó el techo del anterior.

En [el capítulo pasado](/es/blog/mobile-development-landscape-2026/) recorrí las opciones de 2026 y terminé con dos caminos sobre la mesa: Flutter y Kotlin Multiplatform. Flutter me atrae por su comunidad y su velocidad de desarrollo. Pero el que me enganchó, y así lo conté en [una charla en Pereira](/es/blog/mobile-dev-meetup-pereira/) en abril, fue Kotlin Multiplatform (KMP, para no gastar el teclado), porque arranca con una pregunta más modesta: de toda tu app, ¿qué pedazo vale la pena escribir una sola vez?

Kotlin es el lenguaje que Google prefiere para programar apps de Android. Kotlin Multiplatform es la tecnología de JetBrains, sus creadores, para escribir en ese lenguaje la parte común de una app y usarla también en iOS, en escritorio, en la web y en un servidor. Las pantallas pueden seguir siendo nativas, hechas aparte para cada sistema.

Una advertencia antes de seguir. No soy experto en móvil: mi mundo ha sido el backend, la web y la infraestructura. Esto es lo que entendí leyendo, antes de construir algo con KMP. Si ya publicaste apps con él y ves un error, me sirve saberlo.

## El bug que se arregla dos veces

Imagina una app con versión para Android y versión para iOS, hechas como manda cada plataforma: dos proyectos, dos lenguajes. Un día alguien descubre que el descuento se calcula mal cuando el carrito tiene un solo producto. Se arregla en Android. En iOS se arregla dos semanas después, o se arregla distinto, o nadie se acuerda.

Dibujar un botón dos veces cansa, pero se ve. Las reglas de negocio duplicadas se van separando sin que nadie lo note: una validación que acepta tildes en un lado y en el otro no, un cálculo que redondea hacia arriba en un teléfono y hacia abajo en el de al lado.

<figure>
<img src="/images/blog/posts/kotlin-multiplatform-from-zero/same-leak.webp" alt="Corte de dos faros, uno redondo y uno cuadrado, con la misma tubería. En el redondo, una mujer termina de reparar una fuga; en el cuadrado, un hombre lee tranquilo mientras el agua le llega a las botas." width="1400" height="933" loading="lazy" />
<figcaption>En Android ya quedó. En iOS todavía no se enteran.</figcaption>
</figure>

La respuesta clásica a ese problema es escribir una sola app para las dos plataformas, interfaz incluida. Funciona, y a cambio aceptas la forma de dibujar y el lenguaje de la herramienta que elegiste. KMP parte el problema por otro lado.

## Qué se comparte y qué se queda nativo

Piensa en dos faros de arquitectura distinta sobre la misma montaña. Por fuera no se parecen, y está bien que no se parezcan. Por dentro de la roca comparten la escalera y el generador.

La montaña es un módulo escrito en Kotlin: modelos, validaciones, reglas de negocio, llamadas a la red, almacenamiento. Los faros son las dos apps. La de Android sigue dibujando sus pantallas con Jetpack Compose y la de iOS con SwiftUI, las herramientas de cada casa, y las dos llaman al mismo código de abajo.

<figure>
<img src="/images/blog/posts/kotlin-multiplatform-from-zero/shared-and-native-es.webp" alt="Diagrama con dos bloques arriba, la app de Android con Jetpack Compose y la de iOS con SwiftUI, apoyados en una base común de Kotlin con modelos, validaciones, reglas de negocio, red y almacenamiento. Entre ambos, una franja punteada marca la interfaz compartida como opcional." width="1600" height="900" loading="lazy" />
<figcaption>La base es una sola. La franja punteada la decides tú, y puede quedarse vacía.</figcaption>
</figure>

¿Y cuando el código común necesita algo que cada sistema hace a su manera? Para eso existe un mecanismo bastante directo: en el código compartido declaras lo que esperas (`expect`) y en cada plataforma escribes cómo se cumple (`actual`). Este ejemplo sale, resumido, del [proyecto de muestra de JetBrains](https://github.com/kotlin-hands-on/get-started-with-kmp):

```kotlin
// commonMain: lo que el código compartido necesita
interface Platform {
    val name: String
}

expect fun getPlatform(): Platform
```

```kotlin
// androidMain: cómo lo cumple Android
import android.os.Build

class AndroidPlatform : Platform {
    override val name: String = "Android ${Build.VERSION.SDK_INT}"
}

actual fun getPlatform(): Platform = AndroidPlatform()
```

```kotlin
// iosMain: cómo lo cumple iOS, con UIKit y sin salir de Kotlin
import platform.UIKit.UIDevice

class IOSPlatform : Platform {
    override val name: String =
        UIDevice.currentDevice.systemName() + " " + UIDevice.currentDevice.systemVersion
}

actual fun getPlatform(): Platform = IOSPlatform()
```

Si se te olvida una de las dos versiones, [el compilador reclama](https://kotlinlang.org/docs/multiplatform/multiplatform-expect-actual.html). Visto desde el backend, se parece mucho a una interfaz con dos implementaciones.

## De 2017 a 2025: ocho años para llegar a la pantalla

KMP no salió de la nada este año. JetBrains mostró los proyectos multiplataforma en 2017, como función experimental de [Kotlin 1.2](https://blog.jetbrains.com/kotlin/2017/09/kotlin-1-2-beta-is-out/), y en ese momento la idea era compartir código entre la JVM (la máquina virtual de Java) y JavaScript. Ese mismo año Google [adoptó Kotlin como lenguaje oficial de Android](https://android-developers.googleblog.com/2017/05/android-announces-support-for-kotlin.html).

Los teléfonos llegaron en 2020, con la [alfa de Kotlin Multiplatform Mobile](https://blog.jetbrains.com/kotlin/2020/08/kotlin-multiplatform-mobile-goes-alpha/): la misma lógica de negocio en Android y en iOS. La [beta](https://blog.jetbrains.com/kotlin/2022/10/kmm-beta/) salió en octubre de 2022, con Netflix, Philips y Baidu entre las primeras empresas en probarlo. En noviembre de 2023 JetBrains lo declaró [estable y listo para producción](https://blog.jetbrains.com/kotlin/2023/11/kotlin-multiplatform-stable/), ya sin el "Mobile" en el nombre, porque también apunta a escritorio, web y servidor.

Hasta ahí el consejo era claro: comparte la lógica y deja la interfaz nativa. Entonces apareció la otra mitad. Compose Multiplatform lleva a otras plataformas la forma declarativa de hacer pantallas de Jetpack Compose, y en mayo de 2025 su versión 1.8.0 [quedó estable en iOS](https://blog.jetbrains.com/kotlin/2025/05/compose-multiplatform-1-8-0-released-compose-multiplatform-for-ios-is-stable-and-production-ready/). Según JetBrains, el tiempo de arranque es comparable al de una app nativa, y más del 96 % de los equipos que encuestó no reportaba problemas grandes de rendimiento. Son números de quien hace la herramienta, y conviene leerlos así.

Con eso, la [página oficial](https://kotlinlang.org/multiplatform/) te ofrece tres puertas de entrada: compartir un pedazo suelto de lógica, compartir toda la lógica con interfaz nativa, o compartir también las pantallas.

## ¿Y por qué no Flutter?

Porque responden preguntas distintas. Con Flutter compartes la app completa, interfaz incluida, y con React Native la idea es parecida. Con KMP compartes la lógica y decides aparte qué hacer con la interfaz. Si empiezas de cero y quieres la misma interfaz en todas partes, Flutter es una respuesta muy buena.

KMP gana en otro caso. Un equipo de Android tiene dos años de reglas de negocio escritas en Kotlin y ahora necesita iOS. Puede empezar por pasar una parte al módulo compartido y usarla desde Swift, sin rehacer una sola pantalla. Flutter y React Native también se pueden meter por partes en una app que ya existe ([Flutter](https://docs.flutter.dev/add-to-app) lo llama *add-to-app*, y [React Native](https://reactnative.dev/docs/integration-with-existing-apps) tiene su propia guía), pero lo que entra es código en Dart o en JavaScript. Lo que el equipo ya tenía en Kotlin no viaja solo.

Yo no tengo ese equipo ni esos dos años de código. Lo que me atrae es poder empezar pequeño. Y el Kotlin que aprenda por el camino es el mismo del Android nativo.

## ¿Está listo para producción? Lo que todavía cuesta

A diciembre de 2026, JetBrains presenta KMP como listo para producción en Android, iOS, escritorio, web y servidor. Compose Multiplatform es estable en Android, iOS y escritorio, y [en la web sigue en beta](https://kotlinlang.org/multiplatform/), aunque la pieza del compilador que lo lleva al navegador, Kotlin/Wasm, ya se declaró estable con [Kotlin 2.5.0](https://kotlinlang.org/docs/whatsnew25.html), el 2 de diciembre. Google, por su lado, [lo soporta oficialmente](https://developer.android.com/kotlin/multiplatform) para compartir lógica entre Android e iOS.

Estable no quiere decir sencillo. Quedan dos cuestas, y las dos se están moviendo.

La primera es la configuración. En el capítulo pasado conté que el impulso de aprender móvil se me iba entre certificados, emuladores y errores de Gradle, el programa que compila los proyectos de Android. En octubre, JetBrains empezó a [recomendar su Kotlin Toolchain](https://blog.jetbrains.com/kotlin/2026/10/start-your-next-kmp-app-with-kotlin-toolchain-0-13/) para la mayoría de los proyectos nuevos de KMP: un solo comando que prepara el entorno, crea la app, la compila y la prueba. Va por la [versión 0.15](https://blog.jetbrains.com/kotlin/2026/12/kotlin-toolchain-0-15-kotlin-2-5-and-kar-format-support/), y ese cero de adelante conviene leerlo.

La segunda es la frontera con Swift, el lenguaje de Apple. Hasta hace poco, el código compartido llegaba a la app de iOS pasando por Objective-C, el lenguaje anterior, con nombres raros y conversiones a mano. Kotlin 2.5.0 puso en beta el [Swift export](https://blog.jetbrains.com/kotlin/2026/12/swift-export-goes-beta/), que lo expone directamente como una API de Swift. Pide Xcode 16 o superior y iOS 18 como mínimo, y todavía tropieza con los genéricos.

Hay una cuesta más que no arregla ninguna versión: decidir qué compartir. Una abstracción común mal puesta puede ser más difícil de mantener que dos implementaciones separadas. Pasa en cualquier código que se comparte, y el teléfono no tiene por qué ser la excepción.

## Lo que quiero averiguar construyendo

La comparación eterna entre Flutter, React Native y KMP se agota rápido si uno no escribe código. Me interesa más saber qué tipo de app se vuelve fácil cuando la lógica se comparte y lo nativo se queda. Pienso en cosas pequeñas: herramientas internas, experimentos, apps para una comunidad, proyectos que necesitan Android e iOS y no justifican hacer todo el trabajo dos veces.

No sé todavía cuánto de lo que leí aguanta el primer proyecto. Eso no sale en la documentación.
