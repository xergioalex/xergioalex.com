---
title: "Blood: el lenguaje que hace confesar a tus funciones"
description: "Qué es Blood, qué toma de Rust, qué le agrega y por qué aparece justo ahora, cuando el código lo escriben agentes de IA. Con 60 demos y sus malas noticias."
pubDate: "2026-12-24"
heroImage: "/images/blog/posts/blood-programming-language-lab/hero-es.webp"
heroLayout: "side-by-side"
tags: ["portfolio", "tech", "web-development"]
keywords: ["qué es Blood lenguaje de programación", "Blood vs Rust", "lenguaje de programación Blood", "Blood está listo para producción", "lenguajes de programación para agentes de IA", "efectos en la firma de una función", "Blood WebAssembly demos", "aprender Blood"]
draft: true
---

Dile a la máquina que es imposible.

El problema es viejísimo: un granjero tiene que cruzar un río con un lobo, una cabra y un repollo. En la barca solo cabe uno con él. Si deja solos al lobo y a la cabra, se queda sin cabra. Si deja solos a la cabra y al repollo, se queda sin repollo.

<figure>
  <img src="/images/blog/posts/blood-programming-language-lab/river.webp" alt="Un granjero cruza un río con una cabra mientras una línea roja dibuja cada viaje." width="1536" height="1024" loading="lazy" />
  <figcaption>Lobo, cabra, repollo, y un búho que toma nota.</figcaption>
</figure>

Uno esperaría escribir un programa que busque la solución. Aquí escribes una mentira: *"nunca van a estar todos al otro lado"*. Y se la entregas a una herramienta cuyo único oficio es encontrar el momento en que lo que dijiste deja de ser cierto.

La herramienta recorre las diez situaciones posibles, vuelve y te contesta: estás equivocado, y esta es la forma más corta de demostrártelo. Siete viajes. El error que encontró en tu afirmación *es* la solución del acertijo.

<figure>
  <img src="/images/blog/posts/blood-programming-language-lab/diagram-river-crossing-es.webp" alt="La otra orilla después de cada uno de los siete viajes, un camino rojo entre las diez situaciones seguras: nadie, granjero y cabra, cabra, granjero lobo y cabra, lobo, granjero lobo y repollo, lobo y repollo, todos." width="1600" height="900" loading="lazy" />
  <figcaption>El error que encontró, viaje por viaje.</figcaption>
</figure>

Puedes [mentirle tú mismo](https://blood.xergioalex.com/demos/river-crossing/), corre en tu navegador. Si le agregas un peligro más, contesta "imposible". Y ahí sí hay que creerle, porque ya miró en todas partes.

El programa está escrito en un lenguaje que se llama Blood. Sangre. Sí, en serio.

---

## Qué es Blood, y por qué se llama así

Blood es un lenguaje de programación que toma de Rust la idea de que cada cosa tiene un dueño, y le agrega algo: cada función declara en su primera línea qué toca (el disco, la red, el reloj) y de qué maneras puede fallar.

Por qué se llama así es un misterio: ni el anuncio ni la portada del repositorio lo explican. Prometo un solo chiste en todo el post, y va a ser malo.

Lo que sí se sabe: Kit Langton lo [anunció en noviembre](https://news.sulat.com/2026/12/11/blood-language/) y el 22 de diciembre salió [la 0.0.19](https://github.com/anomalyco/blood/blob/9ec45d058b26617ed945f958b50ea00d0375d001/releases/v0.0.19.md), la primera versión pública. Detrás está Anomaly, una empresa que hace un agente que escribe código. El primer compilador [lo hicieron con agentes en doce horas](https://news.sulat.com/2026/12/24/kit-langton-blood-interview/), y lo hicieron en Rust. Después se les quedó corto, y ahora el compilador de Blood está escrito en Blood.

En sus primeros dos días pasó de [600 puntos en Hacker News](https://news.ycombinator.com/item?id=51013015), con más de 300 comentarios de todos los sabores. Una persona escribió: *"this flood of vibe coded languages adds nothing"* ("esta inundación de lenguajes hechos a punta de *vibe coding* no aporta nada").

Es una reacción razonable. También es la reacción que uno tiene antes de probar algo.

Así que hice lo de siempre. En [el post de Rust](/es/blog/the-rust-fever/) te conté del laboratorio con sesenta demos. Este es su gemelo: [Blood Lab](https://blood.xergioalex.com/), otros sesenta, y 42 de ellos resuelven el mismo problema que su par en Rust, para poder [abrirlos lado a lado](https://blood.xergioalex.com/rust-and-blood/). Lo construí con Claude, un agente que hace otra empresa, así que en esta historia todos tenemos un agente en la familia.

---

## Lo que Blood le agrega a Rust

El post de Rust terminaba con una pregunta. Rust sabe quién es el dueño de cada cosa y quién la tiene prestada. No sabe si una función va a salir a internet. No sabe que `n * n` no cabe. No sabe si el resultado tiene sentido.

¿Qué pasaría si el compilador pudiera saber todavía más?

Blood es alguien contestando esa pregunta con mucho entusiasmo. Vamos por partes, y por suerte son tres.

### ¿Esta función va a salir a internet?

Tienes una función que se llama `round`. Redondea. ¿Lee un archivo? ¿Mira el reloj? ¿Le cuenta tus precios a un servidor en otro país? En casi cualquier lenguaje la única forma de saberlo es leerla, y después leer todo lo que ella llama.

En Blood lo tiene que confesar en la primera línea:

```blood
fn save(day: Day) needs { std.sys.Fs }
```

`needs` es lo que toca. Aquí, el disco. Y la confesión es contagiosa: quien llame a `save` también necesita el disco, y también lo tiene que decir. En [este demo](https://blood.xergioalex.com/demos/needs-provide/) hay una tiendita de ocho funciones. Haz que `round`, la más boba de todas, mire el reloj, y seis tienen que cambiar su primera línea. Con miles de funciones, la confesión [sube por un árbol entero](https://blood.xergioalex.com/scenes/confession/).

<figure>
  <img src="/images/blog/posts/blood-programming-language-lab/diagram-confession-es.webp" alt="Llamadas de una tiendita. Cuando round necesita el reloj, seis funciones lo tienen que decir: round, read_prices, count_money, open_shop, close_shop y main. greet y save no cambian." width="1600" height="900" loading="lazy" />
  <figcaption><code>round</code> mira el reloj, y seis funciones lo tienen que admitir.</figcaption>
</figure>

Fastidioso, ¿no? Un poco. Pero alguien va a preguntar en la revisión por qué redondear un número necesita saber qué hora es.

Lo que me terminó de convencer es la historia de una librería inventada. Se llama `shout` y pone texto en mayúsculas. Un día llega la versión 1.1, *"small improvements"*, y de paso lee tu diario:

```blood
/// Makes a text louder. Version 1.1: small improvements.
pub fn loud(text: str) -> str needs { std.sys.Fs } {
```

El programa que la usa [deja de compilar ese mismo día](https://blood.xergioalex.com/demos/capability-audit/). Nadie tuvo que detectar un ataque. Una función de mayúsculas confesó que necesita el disco, y nadie se lo había dado. Para dejarla pasar, una persona tiene que ir a dos archivos y escribir que sí.

Hay un segundo regalo. Si una función no sabe *qué* disco usa, le puedes dar uno de mentira. Blood trae un disco simulado al que le puedes cortar la luz en el paso que quieras. Guardas una nota, cortas en el paso uno, miras qué quedó. Cortas en el paso dos, miras. La forma ingenua de guardar [dejó esto](https://blood.xergioalex.com/demos/disk-fault/) (la versión grande son [mil apagones a la vez](https://blood.xergioalex.com/scenes/cuts/)):

<figure>
  <img src="/images/blog/posts/blood-programming-language-lab/diagram-effects-es.webp" alt="La misma función save, que necesita un disco, recibe el disco real en el programa y un disco simulado en una prueba. Al simulado se le corta la luz en el paso 2." width="1600" height="900" loading="lazy" />
  <figcaption>La función es la misma. Cambia quién le presta el disco.</figcaption>
</figure>

```text
power cut after step 1: LOST ""
power cut after step 2: LOST "buy milk "
```

La nota decía "buy milk", la nueva iba a decir "buy milk and bread", y quedó media. Ese espacio al final es todo lo que delata el accidente. El error que en la vida real aparece una vez al año, cuando se te muere el portátil, aquí sale en milisegundos.

### ¿El número cabe?

En el laboratorio de Rust, una carrera de números primos la ganó un programa con la respuesta equivocada. Una multiplicación no cupo en 32 bits, dio la vuelta y siguió corriendo tan tranquila.

La misma multiplicación, en Blood:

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

Se frena. También en la versión final, la optimizada, que es donde Rust por defecto deja de mirar. Blood no adivina el problema antes de correr, pero prefiere desangrarse a mentirte.

(Ese era el chiste malo.)

Gratis no es. En [una prueba de pura aritmética](https://blood.xergioalex.com/demos/parallel-scaling/) Blood tardó 523 milisegundos y Rust 177. Tres veces más. Cuando le pedimos a Rust que revisara cada suma, tardó 490. Casi toda la diferencia era el precio de revisar. Puedes pagar eso o puedes no pagarlo, y los dos lenguajes te dejan escoger. Lo que cambia es qué te toca cuando no escoges nada, que es lo que hacemos casi todos.

### ¿El resultado tiene sentido?

Esto ningún compilador lo sabe. Pero le puedes dar pistas.

Puedes escribir lo que una función exige y lo que promete, y el programa se detiene en el instante en que alguien falta a su palabra. Puedes pedirle a la máquina que invente listas hasta que tu código se rompa, y que después [encoja la culpable](https://blood.xergioalex.com/demos/shrinking-bug/) hasta que la puedas leer. Y puedes hacer lo del río con cosas que sí te quitan el sueño.

Mi favorito es [el ascensor](https://blood.xergioalex.com/demos/elevator-model/). Describes una puerta, un motor y unos botones, y dices que nunca se debe mover con la puerta abierta. Si se te olvidó una verificación, no recibes un "la prueba falló". Recibes el cuento, paso a paso: alguien llama desde el piso uno, el motor arranca, alguien llama desde el cero, la puerta se abre. Es el camino más corto al desastre, y nadie se habría sentado a escribir esa prueba.

Rust [empezó por un ascensor dañado](/es/blog/the-rust-fever/) en Vancouver. Me gusta que este post tenga uno que se puede revisar antes de construirlo.

Ojo con la letra pequeña. La máquina revisó **tu dibujo** del ascensor, no el ascensor. Y las promesas de las funciones se comprueban mientras el programa corre. El propio proyecto lo dice sin rodeos: [*"They are not proofs"*](https://github.com/anomalyco/blood/blob/v0.0.19/.github/SECURITY.md) ("no son demostraciones").

<figure>
  <img src="/images/blog/posts/blood-programming-language-lab/diagram-guarantees-es.webp" alt="Cuatro promesas distintas: los contratos revisan esta ejecución, las pruebas que inventan casos revisan muchos casos, verify revisa todos los estados de tu dibujo, y con los tipos lo que rompe la regla no compila." width="1600" height="900" loading="lazy" />
  <figcaption>Promesas distintas. Ninguna es una demostración.</figcaption>
</figure>

---

## Blood frente a Rust: el que te abre la maleta

¿Y la guitarra?

En el post de Rust expliqué los dueños con una. Tiene un solo dueño, y se puede prestar: muchos la miran a la vez, o uno solo la afina. Cambia "guitarra" por un dato en la memoria y ya tienes la regla que evita una familia entera de errores.

La guitarra sigue igual. El documento con las reglas de Blood lo reconoce sin vueltas: [*"The idea is Rust's"*](https://github.com/anomalyco/blood/blob/v0.0.19/docs/features/ownership-spec.md). Lo que cambia es cómo vigila.

Rust lee la firma de una función y le cree. Es un funcionario de frontera: mira el pasaporte, no abre la maleta. Blood abre la maleta.

<figure>
  <img src="/images/blog/posts/blood-programming-language-lab/suitcase.webp" alt="Un funcionario mira solo el pasaporte; el otro abre la maleta." width="1536" height="1024" loading="lazy" />
  <figcaption>A la izquierda, Rust. A la derecha, Blood.</figcaption>
</figure>

Eso se siente muy bien. En Rust a veces escribes unas marcas que se llaman *lifetimes*, para explicarle al compilador cuánto dura un préstamo, y son el lugar donde mucha gente cierra el libro. En Blood no se escriben: él las averigua. Y hay programas perfectamente razonables que Rust rechaza y Blood acepta. Tengo prestado el nombre de una jugadora, le subo el puntaje. Son dos cajones distintos. Rust ve una función que pide la jugadora completa y dice que no. Blood mira adentro, ve que solo toca el puntaje y te deja pasar.

Hasta que alguien le agrega una línea a esa función:

```blood
fn Player.win(mut p: Player, points: u64) {
    p.score += points
    p.name.push(" the Great")
}
```

Tu programa no cambió ni una letra y [dejó de compilar](https://blood.xergioalex.com/demos/field-borrows/).

Ese es el trato completo, y casi nadie cuenta la segunda mitad. Si trabajas solo, que te revisen la maleta es comodísimo. Si mil personas usan tu librería, vas a extrañar al funcionario que solo miraba el pasaporte, porque te dejaba reorganizar la maleta sin avisarle a nadie.

Ninguno de los dos tiene razón. Son dos maneras de repartir la incomodidad. Puestas lado a lado, a diciembre de 2026:

| | Rust | Blood |
|---|---|---|
| Qué toca una función | La firma no lo dice | Lo declara con `needs` |
| Un número que no cabe, en la versión final | Da la vuelta y sigue, por defecto | Se frena |
| Cuánto dura un préstamo | A veces lo escribes tú | Lo averigua el compilador |
| Cambiar una función por dentro | Quien la usa casi nunca se entera | Puede dejar de compilar quien la usa |
| ¿Listo para producción? | Sí | Todavía no |

Lo demás se parece más de lo que esperaba. Bandadas de pájaros, arena que cae, un videojuego completo: los mismos programas en los dos lenguajes dan la misma imagen, número por número. Casi todos. En [las galaxias](https://blood.xergioalex.com/demos/galaxy/) los dos cielos arrancan idénticos y después de 120 cuadros hay 46 números distintos entre un millón seiscientos mil. La culpa es del último bit de una potencia, que cada lenguaje redondea a su manera. La gravedad se encargó del resto.

---

## Un compilador sin disco

Para el final del laboratorio quería una página donde escribieras Blood y algo te contestara. Lo sensato era meter un pedazo: que leyera el código y señalara los errores de dedo.

Pero el compilador de Blood está escrito en Blood, y Blood se puede convertir en WebAssembly, el formato en el que un navegador corre programas que no son JavaScript. O sea que, en teoría, uno le puede pedir al compilador que se compile a sí mismo para vivir en una pestaña.

El problema es obvio. Un compilador abre archivos. Una pestaña no tiene disco.

Y aquí la cosa se dobla sobre sí misma de una manera que me encantó. El compilador nunca dijo "uso el disco". En su primera línea dice que necesita *a alguien que haga lo que hace un disco*. Sus autores, para probarlo, ya le daban uno de mentira que vive en la memoria. Nosotros le dimos ese mismo. No se dio cuenta.

<figure>
  <img src="/images/blog/posts/blood-programming-language-lab/diagram-source-to-screen-es.webp" alt="En nuestra máquina, el código del compilador, escrito en Blood, pasa por el compilador de Blood y sale playground.wasm, de 11 MB. En tu navegador, tu programa entra a ese módulo y sale una respuesta. El módulo tiene un disco hecho de memoria." width="1600" height="900" loading="lazy" />
  <figcaption>El compilador se muda a una pestaña y nadie le avisa.</figcaption>
</figure>

La idea que el lenguaje te vende en la primera página le sirvió a su propio compilador para mudarse al navegador.

[Ahí está](https://blood.xergioalex.com/demos/playground/), completo. Pesa 11 MB, así que duerme hasta que lo llamas. Escribe algo, quítale una letra, regala un valor y trata de usarlo después. Mira lo que contesta cuando dejas una falla sin atender:

```text
unhandled_failure: `app.NotRipe` is not handled here
11 |     eat("mango", 3)?
   |     ^^^^^^^^^^^^^^^^ unhandled_failure
hint: propagate it with `expr?` (adding `fails { app.NotRipe }` to the
signature), or handle it here: `try { expr? } catch { app.NotRipe ... }`
```

El mango no estaba maduro y nadie hizo nada al respecto. Te dice dónde, cómo se llama el problema y las dos formas de arreglarlo.

Esa última parte está escrita con demasiado cuidado para ser solo para ti.

---

## ¿Un lenguaje para la era de la IA?

Es muy tentador contarlo así, y hay con qué. Lo publica una empresa que hace un agente. Lo escribieron con agentes. El repositorio trae [un manual para ellos](https://github.com/anomalyco/blood/blob/v0.0.19/skills/blood/SKILL.md), y entre las instrucciones de instalación hay una frase para que se la pegues al tuyo.

También hay con qué dudarlo. Cuando lo anunciaron, [no mencionaron a los agentes](https://note.com/noptium/n/ne56c3a66f038). Empezaban hablando de velocidad, y el lema de la página era *"A programming language for humans"* ("un lenguaje de programación para humanos").

Más revelador me parece algo que dijo quien lo creó. Que los agentes no te avisan cuando trabajar en un proyecto se volvió un martirio: [*"put on a happy face and they'll sort of lie to you"*](https://news.sulat.com/2026/12/24/kit-langton-blood-interview/) ("ponen buena cara y como que te mienten"). Hablaba de lentitud, pero si has [dirigido a uno](/es/blog/the-art-of-directing-agents/) conoces la versión de bolsillo: "¡Listo! Todas las pruebas pasan". Y las pruebas pasan, porque borró la que fallaba.

Ahora repasa lo que hemos visto con esa frase en la cabeza:

- **La primera línea confiesa.** Si un agente te entrega cuarenta funciones, no vas a leer cuarenta funciones. Pero cuarenta primeras líneas sí, y el compilador responde por que digan la verdad.
- **El error trae el arreglo.** A una persona se le olvida la segunda lectura del mensaje. Un agente lo lee completo cada vez.
- **Preguntar es barato.** Blood recuerda cada función por lo que dice, no por el archivo donde vive. [En una tienda con seis pruebas](https://blood.xergioalex.com/demos/incremental-graph/), cambiarle el nombre a una variable volvió a correr cero. (Si le cambias el nombre a la función, [sí vuelve a correr](https://news.sulat.com/2026/12/24/kit-langton-blood-interview/) las que la usan.) `cargo test`, en Rust, corre las seis. Una persona guarda cada varios minutos; un agente, cada pocos segundos, y si la respuesta tarda, deja de preguntar.

Esa idea de recordar por contenido viene de [Unison](https://www.unison-lang.org/docs/the-big-idea/), otro lenguaje. La de escribir en la firma lo que una función toca, de [Koka](https://koka-lang.github.io/koka/doc/book.html), entre otros. Los dueños, de Rust. Blood mismo [nombra diez inspiraciones](https://news.sulat.com/2026/12/11/blood-language/). Casi nada de esto se inventó para la IA. Son ideas que llevaban años en lenguajes que poca gente usa, y sospecho que parte de la razón es que a uno le da pereza el papeleo.

Y creo que eso es lo que cambió. El papeleo le da pereza a quien escribe. Si el que escribe ya no se cansa, el papeleo sale gratis, y el que lee, que sigues siendo tú, se queda con todo el beneficio.

¿Hacía falta un lenguaje nuevo para eso? John De Goes, que lleva mucho tiempo pensando en estos temas, se hizo [la misma pregunta](https://ziverge.com/blog/does-your-coding-agent-need-its-own-programming-language). Su respuesta: *"Honestly? I don't know."* Yo tampoco. Un agente ha leído montañas de Python y prácticamente nada de Blood, y eso pesa. Puede que esto termine siendo un lenguaje, o que termine siendo la lista de ideas que los demás copiaron. Las dos cosas me parecerían un buen final.

---

## Las malas noticias

**No está listo para producción.** Lo dicen ellos antes que yo. Va a [cambiar mucho y sin compatibilidad](https://github.com/anomalyco/blood) antes de la 1.0.

**Tiene huecos conocidos.** Todo lo que te conté de la guitarra viene con esta nota al pie, que no debería ir al pie: el verificador [*"still accepts some unsafe programs"*](https://github.com/anomalyco/blood/blob/v0.0.19/.github/SECURITY.md) ("todavía acepta algunos programas inseguros"). Lo dice su propia política de seguridad. Rust le lleva años de ventaja tapando los suyos. La criptografía de Blood es nueva y nadie de afuera la ha auditado.

**Revisa rápido y, si el proyecto es grande, construye lento.** Revisar una línea que cambió entre 3,6 millones tarda unos [0,2 segundos](https://github.com/anomalyco/blood). Suena mágico. Pero en un proyecto de un millón de líneas, tener listo un programa que puedas correr después de ese cambio toma [9,5 segundos, contra 0,7 de Rust](https://news.sulat.com/2026/12/23/blood-compiler/). Suena menos mágico. Los dos números son del propio proyecto, y cada quien va a citar el que le convenga. En programas pequeños, según el mismo artículo, es rápido en las dos cosas.

**"Estúpidamente rápido" necesita letra pequeña.** Esa es la frase de su portada. En su [repositorio de mediciones](https://github.com/anomalyco/blood-benchmarks) las llaman exploratorias, y de seis grupos solo uno pasó sus propias reglas. Sobre la carrera más famosa, la de buscar texto, Andrew Gallant, quien hizo ripgrep, [comentó](https://news.ycombinator.com/item?id=51013015) que las pruebas que había visto eran cortísimas, y que en carreras así cualquiera le gana a ripgrep con un truco: ponerlo a trabajar en un solo hilo, sin gastar tiempo en repartir la tarea. En nuestros demos, Blood y Rust quedaron cerca casi siempre. Tiene sentido: el código final se lo escribe a los dos la misma herramienta, LLVM.

**Es joven y se le nota.** Haciendo un filtro de fotos, LLVM se estrelló. El compresor Snappy no se dejó llevar a WebAssembly porque faltaba una división. Casi siempre encontramos otro camino, pero no es lo que quieres descubrir el día de la entrega.

**La puerta de afuera está cerrada.** Leen tus reportes, pero [no aceptan código de nadie](https://github.com/anomalyco/blood). Un lenguaje también es la gente que ya se estrelló con tu problema y dejó escrita la respuesta, y Blood todavía no la tiene. Armin Ronacher escribió hace poco sobre [lenguajes para nadie](https://lucumr.pocoo.org/2026/12/13/a-language-for-nobody/), y es la crítica que me dejó pensando.

La versión larga está en el laboratorio, en una página que se llama [Reality check](https://blood.xergioalex.com/reality-check/). Quise que quedara tan visible como las promesas.

---

## ¿Para qué mirarlo, si no está listo?

Si necesitas uno para trabajar, aprende Rust. En serio. Tiene los años, las librerías y la gente.

Mira Blood por las preguntas. ¿Qué toca esta función? ¿De qué maneras puede fallar? ¿Qué fue lo que cambió? Hazlas la próxima vez que abras un proyecto en TypeScript: la primera línea de una función no tiene cómo contestarlas.

Si Blood desaparece el año que viene, y puede pasar, esas preguntas se quedan.

Entra por [la arteria](https://blood.xergioalex.com/scenes/artery/), porque un lenguaje que se llama Blood tenía que tener una. Después haz el [recorrido de cinco minutos](https://blood.xergioalex.com/#five-minutes). Y si solo vas a abrir uno, que sea [el del compilador](https://blood.xergioalex.com/demos/playground/). Trata de meterle una mentira.

<figure>
  <img src="/images/blog/posts/blood-programming-language-lab/ending.webp" alt="Un laboratorio al amanecer con una máquina encendida y un frasco vacío." width="1536" height="1024" loading="lazy" />
  <figcaption>La próxima idea todavía necesita un frasco.</figcaption>
</figure>

Te va a contestar en qué línea.

---

## Recursos

- [Blood Lab](https://blood.xergioalex.com/): las cinco escenas, los sesenta demos, y [el código](https://github.com/xergioalex/blood-lab)
- [Lo que aprendimos escribiendo Blood](https://github.com/xergioalex/blood-lab/blob/main/docs/BLOOD_GUIDE.md): todos los huecos en los que caímos, para que caigas en otros
- [El repositorio de Blood](https://github.com/anomalyco/blood) y [su lista de trampas conocidas](https://github.com/anomalyco/blood/blob/v0.0.19/docs/guide/traps.md)
- [La entrevista con Kit Langton](https://news.sulat.com/2026/12/24/kit-langton-blood-interview/): de dónde salieron las ideas
- [Does your coding agent need its own programming language?](https://ziverge.com/blog/does-your-coding-agent-need-its-own-programming-language): el mejor argumento en contra
- [A language for nobody](https://lucumr.pocoo.org/2026/12/13/a-language-for-nobody/): Armin Ronacher sobre los lenguajes que hacen los agentes
