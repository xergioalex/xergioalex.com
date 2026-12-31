---
title: "La fiebre de Rust: por qué todos reescriben todo en Rust"
description: "Este sitio no tiene una sola línea de Rust y no se construye sin él. Qué problema resuelve este lenguaje, cuánto cuesta y cuándo no vale la pena reescribir."
pubDate: "2026-12-25"
heroImage: "/images/blog/posts/the-rust-fever/hero-es.webp"
heroLayout: "side-by-side"
tags: ["tech", "web-development"]
keywords: ["por qué Rust es tan popular", "qué es ownership en Rust explicado fácil", "para qué sirve Rust", "cuándo no usar Rust", "reescribir en Rust vale la pena", "Rust y seguridad de memoria", "herramientas web escritas en Rust", "Rust y agentes de IA"]
draft: true
---

Este sitio tiene cero líneas de Rust. Las conté: le pregunté a git por los archivos `.rs` y respondió `0`.

Después abrí el lockfile, la lista de todo lo que hay que descargar para construirlo. El compilador que convierte mis páginas en HTML es de Rust. El que procesó el párrafo que estás leyendo, también. El que empaqueta el JavaScript. El que comprime el CSS. El que busca errores en mi código, que revisa 700 archivos en lo que tardas en parpadear.

Un día [prendí una opción experimental en Astro](/es/blog/migrating-to-astro-6/) (la herramienta con la que está hecho este sitio) y mi servidor de desarrollo pasó de once segundos a menos de tres. Otro día me cansé de pelear con ESLint y [me pasé a Biome](/es/blog/why-i-ditched-eslint-prettier-for-biome/). Ninguna de esas veces estaba eligiendo un lenguaje. Estaba eligiendo no esperar.

Así se contagia la fiebre de Rust: cuando te das cuenta, ya la tienes.

Con PreTeXt aprendí que hay cosas que solo entiendo cuando las toco, así que esta vez hice lo mismo: un [laboratorio con sesenta demos](https://rust.xergioalex.com/) para ver de cerca qué tiene este lenguaje, y también dónde se le cae la máscara. Los demos corren en tu navegador, y varios de los enlaces de este post te llevan a uno. Rómpelos con confianza. Y si prefieres empezar por los fuegos artificiales, hay [seis escenas](https://rust.xergioalex.com/#scenes) que llenan toda la pantalla.

---

## Un ascensor en Vancouver

2006\. Graydon Hoare tiene 29 años, trabaja en Mozilla y vive en un piso 21. Llega a casa y el ascensor está dañado. Otra vez. No se partió un cable ni se quemó un motor: [se cayó el software](https://www.technologyreview.com/2023/02/14/1067869/rust-worlds-fastest-growing-programming-language/).

Hoare sabía más o menos qué pasaba ahí adentro. Esos aparatos suelen llevar programas pequeños en C o C++, lenguajes en los que es muy fácil tocar un pedazo de memoria que no debías. Subió las escaleras pensando que era ridículo que no pudiéramos hacer un ascensor que funcionara sin caerse. Abrió el portátil y empezó un lenguaje.

Eso es Rust: un lenguaje de programación que corre tan rápido como C y C++, con un compilador que rechaza la mayoría de los errores de memoria antes de que el programa exista.

<figure>
  <img src="/images/blog/posts/the-rust-fever/elevator.webp" alt="Una figura diminuta sube las escaleras de un edificio alto junto a un ascensor detenido." width="1536" height="1024" loading="lazy" />
  <figcaption>El ascensor que empezó un lenguaje.</figcaption>
</figure>

Le puso el nombre de unos hongos, las royas, que según Hoare están *"over-engineered for survival"* ("sobrediseñados para sobrevivir"). Le iba a hacer falta: en 2020 Mozilla [despidió a 250 personas](https://en.wikipedia.org/wiki/Rust_%28programming_language%29) y desarmó el equipo de Servo, el motor de navegador que había crecido junto con el lenguaje. Rust se quedó sin casa. Al año siguiente nació la Rust Foundation, y hoy ese proyecto de escalera está en el [kernel de Linux](https://lwn.net/Articles/1049831/), en Android y en el comando con el que construyo este blog.

<figure>
  <img src="/images/blog/posts/the-rust-fever/diagram-timeline-es.webp" alt="Ocho momentos de la historia de Rust, desde un ascensor dañado en 2006 hasta 2026. La línea baja y se vuelve punteada en 2020, cuando Mozilla despidió a 250 personas." width="1600" height="900" loading="lazy" />
  <figcaption>Veinte años, con una caída que casi termina la historia.</figcaption>
</figure>

No sé si el ascensor ya funciona.

---

## Lo que dolía antes

Imagina un servidor que repite lo que le dices. Le mandas "hola" y le avisas: son cuatro letras. Te devuelve "hola".

Ahora mándale "hola" y dile que son noventa.

```c
for (size i = 0; i < declared; i++)
    buffer[i] = memory[i];
```

C hace exactamente lo que le pediste. Lee tus cuatro letras y sigue derecho, porque después de tu palabra siempre hay algo más en la memoria. Un usuario. Una contraseña. En la [escena del crimen](https://rust.xergioalex.com/demos/memory-crime-scene/) del laboratorio puedes hacerlo tú, contra un servidor de mentira con secretos de mentira. Lo que inquieta es la calma: no hay error, no hay advertencia, el programa contesta de lo más amable.

En 2014 ese descuido tuvo nombre propio: [Heartbleed](https://heartbleed.com/), dentro de la librería que protegía buena parte de la web.

Y no es una reliquia. Cerca del [70% de los errores de seguridad graves de Chromium](https://www.chromium.org/Home/chromium-security/memory-safety/) (el proyecto sobre el que se construye Chrome) son problemas de memoria. Son equipos muy buenos, con revisiones, pruebas y herramientas carísimas. Disciplina les sobra. Pero el plan depende de que nadie se distraiga nunca.

Durante mucho tiempo hubo dos salidas:

- **Limpiar a mano**, como en C. Rápido, y el día que limpias dos veces lo mismo, o antes de tiempo, abres un hueco.
- **Pagarle a alguien para que limpie mientras trabajas.** Eso es un recolector de basura, y lo tienen JavaScript, Python, Java y Go. Vives tranquilo, pero de vez en cuando toca quitarse del medio mientras pasa la aspiradora.

Casi nadie nota la aspiradora. Discord sí. En 2020 contó que tenía un servicio en Go con [picos de latencia cada dos minutos](https://discord.com/blog/why-discord-is-switching-from-go-to-rust), puntuales como un reloj: era el recolector revisando una memoria enorme en la que casi nada se podía botar. La versión en Rust no los tenía.

Rust propuso una tercera salida, y se explica con una guitarra.

---

## Una sola guitarra

Hay una guitarra y una persona que responde por ella. Si Ana se la da a Luis, Ana ya no la tiene.

<figure>
  <img src="/images/blog/posts/the-rust-fever/guitar.webp" alt="Muchos amigos pueden mirar una guitarra a la vez, o una sola persona puede afinarla, y un portero cuida la regla." width="1536" height="1024" loading="lazy" />
  <figcaption>Todos pueden mirar, o una sola persona puede afinar. El portero no negocia.</figcaption>
</figure>

Con una guitarra es obvio. En casi todos los lenguajes, no: dos variables te jurarían que es suya. En Rust se escribe así:

```rust
fn main() {
    let ana = String::from("Fender 1974");
    let luis = ana;
    println!("Ana plays {ana}");
    println!("Luis plays {luis}");
}
```

Y esto responde el compilador:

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

Está en inglés y lleno de flechas, pero se deja leer aunque no programes. Te dice en qué línea Ana entregó la guitarra, en qué línea intentó tocarla después y qué puedes hacer si necesitas dos. Parece un estorbo entre tú y tu programa. En Rust, ese estorbo *es* el producto.

La regla completa cabe en tres frases:

1. **Cada cosa tiene un solo dueño.** Cuando el dueño se va, la cosa se va con él. Por eso no hace falta limpiar a mano ni contratar la aspiradora.
2. **Se puede prestar.** Muchas personas pueden mirar la guitarra a la vez, o una sola la puede afinar.
3. **Nunca las dos.** Nadie afina una guitarra que otros están tocando.

<figure>
  <img src="/images/blog/posts/the-rust-fever/diagram-ownership-es.webp" alt="Cuatro paneles con una guitarra: es de Ana; muchos la miran a la vez; una sola persona la afina; mirar y afinar a la vez no compila." width="1600" height="900" loading="lazy" />
  <figcaption>La regla completa, con una guitarra.</figcaption>
</figure>

En el [laboratorio de préstamos](https://rust.xergioalex.com/demos/borrow-playground/) puedes intentar hacer trampa. Otros lenguajes ponen un guardia en la puerta mientras la fiesta avanza. Aquí alguien leyó la lista de invitados la noche anterior, y si algo no cuadraba, no hubo fiesta.

### La misma regla, dos hilos

Un programa puede hacer varias cosas a la vez, repartidas en *hilos*, como cuatro porteros con un solo tablero. Pon a cuatro hilos a contar visitas en C, un millón cada uno. Deberían salir cuatro millones. En nuestras corridas salieron [entre 1,16 y 1,67 millones](https://rust.xergioalex.com/demos/data-race/). Si quieres ver cómo se daña en vivo, [miles de obreros](https://rust.xergioalex.com/scenes/hands/) tratan de armar una palabra entre todos.

¿A dónde se fueron las demás? Dos hilos leen "10" en el tablero al mismo tiempo, cada uno suma uno y los dos escriben "11". Dos visitas, una cuenta. Es un error cruel porque con poco tráfico el resultado suele estar bien, y falla en producción, un viernes.

Rust no tiene ninguna regla especial sobre contadores. Los hilos quieren afinar la misma guitarra a la vez, y eso ya estaba prohibido. El programa ingenuo no llega a existir: no compila.

Traducción: una regla pensada para no perder la memoria resultó sirviendo para que los hilos no se pisen. En Rust le dicen [*fearless concurrency*](https://blog.rust-lang.org/2015/04/10/Fearless-Concurrency/) ("concurrencia sin miedo").

Sin miedo no es sin errores, ojo. Dos hilos correctos todavía pueden quedarse esperándose para siempre, como dos personas muy educadas frente a una puerta.

---

## ¿Y eso se nota en la vida real?

Se nota en Android, y es la evidencia que más me convence.

En 2019, el 76% de las vulnerabilidades de Android eran de memoria. [En 2024, el 24%](https://security.googleblog.com/2024/09/eliminating-memory-safety-vulnerabilities-Android.html). Un año después [bajaron del 20%](https://blog.google/security/rust-in-android-move-fast-fix-things/) por primera vez.

Y no reescribieron Android. Dejaron quieto el código viejo y decidieron que el *nuevo* se escribiera en lenguajes seguros. Los errores de memoria viven sobre todo en el código recién llegado; el viejo lleva años de golpes encima.

<figure>
  <img src="/images/blog/posts/the-rust-fever/diagram-android-es.webp" alt="Parte de las vulnerabilidades de Android que son errores de memoria: 76% en 2019 y 24% en 2024." width="1600" height="900" loading="lazy" />
  <figcaption>Los errores de memoria como parte de las vulnerabilidades de Android, según Google.</figcaption>
</figure>

También cuentan algo que va contra la intuición: los cambios medianos y grandes en Rust [se devuelven unas cuatro veces menos](https://blog.google/security/rust-in-android-move-fast-fix-things/) que los de C++ y pasan alrededor de un 25% menos de tiempo en revisión. Son números de Google sobre Google, tómalos con esa sal. Pero le dan la vuelta al reclamo de siempre, el de "Rust es seguro pero lento de escribir".

El otro caso famoso es Pingora, el intermediario con el que Cloudflare [atiende más de un billón de peticiones al día](https://blog.cloudflare.com/how-we-built-pingora-the-proxy-that-connects-cloudflare-to-the-internet/) (un millón de millones) con un 70% menos de CPU que su servicio anterior. Este va con asterisco, y lo pone la propia Cloudflare: una parte de la mejora viene de haber rediseñado cómo se comparten las conexiones. El lenguaje ayudó. Volver a pensar el problema, también.

Ese asterisco vuelve más adelante.

---

## La fiebre

Hay un chiste viejo en internet: alguien publica cualquier programa, y en los comentarios aparece un desconocido a preguntar si ha pensado en reescribirlo en Rust. La comunidad se burla de sí misma con [la "Rust Evangelism Strike Force"](https://users.rust-lang.org/t/twir-quote-of-the-week/328/389), una supuesta fuerza de choque de evangelizadores. Cuando la terminal fish se pasó de C++ a Rust, un trabajo de unos dos años, la propuesta de cambio se llamaba [*"Rewrite it in Rust"*](https://fishshell.com/blog/rustport/).

El chiste dejó de ser chiste en algún momento. Si haces web, tu [Vite trae Rolldown](https://vite.dev/blog/announcing-vite8). Si usas Next.js, tu código pasa por [SWC](https://swc.rs/). Si haces Python, seguramente ya instalas con [uv](https://github.com/astral-sh/uv). Si buscas texto en un proyecto grande, quizá usas [ripgrep](https://burntsushi.net/ripgrep/) sin saberlo. Todo eso es Rust. Y la mayoría de la gente que lo usa todos los días no ha escrito una línea.

<figure>
  <img src="/images/blog/posts/the-rust-fever/diagram-tools-es.webp" alt="Cuatro grupos de herramientas escritas en Rust alrededor de un portátil: web, Python, terminal y lo que corre por debajo." width="1600" height="900" loading="lazy" />
  <figcaption>Parte del Rust que ya usas sin haberlo elegido.</figcaption>
</figure>

Pero lo de 2026 ya fue delirio. Dos historias.

**TypeScript.** En marzo de 2025, Microsoft anunció que reescribiría su compilador para hacerlo diez veces más rápido. Medio internet esperaba Rust. [Eligieron Go](https://devblogs.microsoft.com/typescript/typescript-native-port/), y con [buenas razones](https://github.com/microsoft/typescript-go/discussions/411): se parecía más al código que ya tenían y el recolector de basura no les estorbaba. Caso cerrado. En octubre de 2026 apareció [un port del compilador a Rust](https://blog.cloudflare.com/typescript-rust-port), con gente de Cloudflare y VoidZero (la empresa detrás de Vite) y de la mano del equipo de TypeScript. Mi parte favorita es que algunas de sus optimizaciones volvieron a la versión de Go, que entre esas y otras mejoras llegó a ser hasta 2,5 veces más rápida que la anterior. Los rivales se copiaron las tareas y ganaron los dos. La versión en Rust [salió estable](https://oxc.rs/blog/2026-12-18-tsrs-7-1) el 18 de diciembre.

**Bun.** Es un programa para correr JavaScript fuera del navegador, y tenía [más de medio millón de líneas de Zig](https://bun.com/blog/bun-in-rust). Pasaron a Rust en unos once días. Las escribieron agentes de IA, trabajando sin parar, mientras el creador de Bun los vigilaba. El creador de Zig [no quedó precisamente encantado](https://www.theregister.com/devops/2026/07/14/zig-creator-calls-buns-claude-rust-rewrite-unreviewed-slop/5270743) y criticó que se publicara un millón de líneas sin revisar. En agosto salió [Bun 1.4](https://bun.com/blog/bun-v1.4), la primera versión en Rust.

(Aviso, porque importa: Bun pertenece a Anthropic y esa reescritura usó Claude. Mi laboratorio también se construyó con Claude. No soy un observador neutral en esta historia, y tú deberías saberlo.)

---

## No es rápido *porque* sea Rust

Aquí vuelve el asterisco.

uv, el instalador de paquetes de Python, es el ejemplo que más se cita. Andrew Nesbitt se sentó a mirar [por qué es tan rápido](https://nesbitt.io/2025/12/26/how-uv-got-so-fast), y buena parte de la respuesta no es el lenguaje: aprovecha estándares nuevos, no carga con compatibilidad vieja y descarga en paralelo. Rust aporta lo suyo, pero la frase "es rápido porque está en Rust" se come lo más interesante.

Y está el viaje contrario. Prisma, la librería de bases de datos, tenía su motor en Rust y [lo devolvió a TypeScript](https://www.prisma.io/blog/from-rust-to-typescript-a-new-chapter-for-prisma-orm). El paquete pasó de unos 14 MB a 1,6 MB, y en una de sus pruebas las consultas quedaron 3,4 veces más rápidas. ¿Cómo va a ser más rápido *quitar* Rust? Porque el tiempo no se iba en calcular. Se iba en traducir: Rust y TypeScript guardan las cosas de maneras distintas, y cada dato necesitaba intérprete de ida y de vuelta.

Eso lo puedes sentir en el [duelo](https://rust.xergioalex.com/demos/duel/), donde Rust y JavaScript compiten en tu propio navegador. En las corridas que hicimos, Rust fue el doble de rápido moviendo planetas. No cien veces, el doble: los motores de JavaScript de ahora son muy buenos. Y en la prueba de frases cortas, JavaScript le ganó por más de *cincuenta* veces. Para correr en el navegador, Rust se convierte en [WebAssembly](/es/blog/why-webassembly-matters/), que no sabe qué es un texto, y hay que traducirle frase por frase.

### Rust ganó la carrera con la respuesta equivocada

En ese mismo duelo hay una prueba de números primos. En la primera versión, Rust llegó de primero. Todas las pruebas estaban en verde. Lo único raro era que los dos resultados no coincidían.

El que estaba mal era el de Rust.

El lenguaje con fama de no dejarte cometer errores multiplicó `n * n`, el resultado no cupo en 32 bits, dio la vuelta como el odómetro de un carro viejo y siguió corriendo sin decir nada. Nuestras pruebas corrían en un computador de 64 bits, donde todo cabe. En la versión final, Rust [no revisa eso por defecto](https://doc.rust-lang.org/book/ch03-02-data-types.html#integer-overflow). El arreglo fue una línea:

```rust
let first = n.checked_mul(n).unwrap_or(limit);
```

Nos enteramos por una sola razón: había un segundo programa, en el lenguaje "inseguro", que decía otra cosa.

Creo que esa es la mejor vacuna contra la fiebre que encontré en todo el laboratorio. Rust elimina una familia entera de errores, una familia horrible. No elimina los errores.

---

## Lo que cuesta

El compilador que lee la lista la noche anterior se toma la noche. En la encuesta del propio proyecto, el [55% espera más de diez segundos](https://blog.rust-lang.org/2025/09/10/rust-compiler-performance-survey-2025-results) cada vez que recompila el proyecto que más le duele, y un 45% de los que se fueron de Rust menciona esa espera como una de las razones.

También cuesta la cabeza. En las [entrevistas que publicó el equipo de Rust](https://blog.rust-lang.org/2026/03/20/rust-challenges) este año, todos los principiantes chocan con lo de los dueños y los préstamos. Los expertos casi no se quejan ya, que es lo que uno diría de cualquier cosa a la que sobrevivió.

Y no te salva de ti. En noviembre de 2025, Cloudflare tuvo [su peor caída desde 2019](https://blog.cloudflare.com/18-november-2025-outage/). Un cambio en una base de datos infló un archivo más allá de su límite, y un pedazo de código en Rust respondió con `unwrap()`, que en español viene siendo "esto no va a fallar, y si falla, tírate al piso". Falló, y se tiró al piso. Rust no causó la caída. Hizo lo que le dijeron.

Hay quien se baja del bus con argumentos. Un estudio de videojuegos de dos personas [dejó Rust después de tres años](https://loglog.games/blog/leaving-rust-gamedev/): hacer un juego es probar veinte ideas malas en una tarde, y este lenguaje te pide que ordenes el cuarto antes de cada una.

---

## Entonces, ¿reescribo mi proyecto en Rust?

Completo, casi nunca. Una pieza, a veces.

Hice [una calculadora](https://rust.xergioalex.com/demos/rewrite-calculator/) para eso. Contestas unas preguntas y te da su veredicto. Hay 810 combinaciones posibles, y en 576 la respuesta es no. Hay un sí rotundo en 14.

No es ciencia, es una opinión escrita como código, y la puedes leer. Las razones que más pesan:

- **Si tu programa espera, va a seguir esperando.** Una página que tarda dos segundos por culpa de su base de datos va a tardar dos segundos en Rust.
- **Sin pruebas no hay reescritura.** Hay un programa nuevo que se parece. Lo de Bun fue posible porque tenía [un millón de verificaciones](https://bun.com/blog/bun-in-rust) escritas en otro lenguaje, que no les importaba qué había debajo.
- **Lo que sabes está en las líneas feas.** Cada `if` raro fue un error que alguien pagó.

Para una página web, la respuesta casi siempre es JavaScript. Este mismo blog, con toda su maquinaria de Rust por debajo, te manda HTML y un poquito de JavaScript.

Donde sí lo pensaría: un pedazo que calcula mucho y te está costando plata o paciencia; algo que lee archivos que mandan desconocidos; una herramienta de línea de comandos; una pieza nueva dentro de un sistema viejo en C o C++. En esa lista casi no hay reescrituras, hay piezas. Es menos heroico y se puede deshacer.

---

## El revisor que no se cansa

Durante años, el compilador estricto fue el precio de Rust. Uno lo pagaba a cambio de lo demás.

La historia de Bun lo voltea. La razón que dieron para pasarse fue que ciertos errores de memoria pasaban a ser errores de compilación, y que *"compiler errors are a better feedback loop than a style guide"* ("los errores del compilador enseñan mejor que una guía de estilo"). A un agente le puedes dejar un documento que diga "por favor, no uses memoria que ya liberaste". O le puedes dar un compilador que no lo deja pasar.

Una persona se aburre del compilador a la décima corrección. Un agente no. Corrige, vuelve, corrige, vuelve, a las tres de la mañana. [Armin Ronacher](https://lucumr.pocoo.org/2026/12/13/a-language-for-nobody/), el creador de Flask, ve lo mismo: gente que se está pasando a Rust porque le permite al agente verificar más cosas por su cuenta. También ve el costo, porque ahora hay mucha más gente esperando esas compilaciones lentas.

No todo es ganancia. [Un estudio de este año](https://arxiv.org/abs/2607.13921) encontró las dos caras: la estrictez da mejores garantías y hace más difícil que el modelo escriba código que compile.

<figure>
  <img src="/images/blog/posts/the-rust-fever/ending.webp" alt="Un inspector pequeño revisa, hoja por hoja, lo que varias máquinas escriben solas." width="1536" height="1024" loading="lazy" />
  <figcaption>El que nunca se cansa de decir que no.</figcaption>
</figure>

Aun así, creo que ahí se volteó la cosa. Cuando casi todo el código lo escribía una persona, un compilador tan exigente era un lujo para algunos proyectos. Ahora que una parte cada vez más grande la escribe algo que no se cansa y que tampoco responde por ella, yo quiero al revisor más quisquilloso que exista.

Y me queda dando vueltas una pregunta. Rust sabe quién es el dueño de cada cosa y quién la tiene prestada. No sabe si una función va a salir a internet, ni si el resultado tiene sentido, ni que `n * n` no cabe. ¿Qué pasaría si el compilador pudiera saber todavía más?

Mientras tanto, volví a contar. Este sitio sigue teniendo cero líneas de Rust. Y sigue sin poder construirse sin él.

Sigamos construyendo.

---

## Recursos

- [Rust Lab](https://rust.xergioalex.com/): las seis escenas, los sesenta demos, y [el código](https://github.com/xergioalex/rust-lab)
- [The Rust Programming Language](https://doc.rust-lang.org/book/): el libro oficial, gratis
- [Rustlings](https://rustlings.rust-lang.org/): ejercicios pequeños para pelear con el compilador en buenos términos
- [Rust in Android: move fast and fix things](https://blog.google/security/rust-in-android-move-fast-fix-things/): los números de Google, contados por Google
- [How uv got so fast](https://nesbitt.io/2025/12/26/how-uv-got-so-fast): por qué el lenguaje es solo una parte
- [Leaving Rust gamedev after 3 years](https://loglog.games/blog/leaving-rust-gamedev/): una crítica larga y justa, escrita por alguien que lo usó en serio
