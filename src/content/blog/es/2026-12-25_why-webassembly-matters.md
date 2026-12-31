---
title: "WebAssembly: el invitado silencioso de tu navegador"
description: "Qué es WebAssembly, por qué está en Figma, en Photoshop y en los colores del código de este blog, y cuándo JavaScript le gana. Con un programa de 41 bytes."
pubDate: "2026-12-25"
heroImage: "/images/blog/posts/why-webassembly-matters/hero-es.webp"
heroLayout: "side-by-side"
tags: ["tech", "web-development", "javascript"]
keywords: ["qué es WebAssembly", "para qué sirve WebAssembly", "WebAssembly vs JavaScript rendimiento", "cómo funciona WebAssembly explicado fácil", "cuándo usar WebAssembly", "WebAssembly fuera del navegador WASI", "ejemplos de WebAssembly en producción"]
draft: true
---

Abre la consola de tu navegador, aquí mismo, y pega esto:

```javascript
const bytes = Uint8Array.from(
  atob('AGFzbQEAAAABBwFgAn9/AX8DAgEABwcBA2FkZAAACgkBBwAgACABags='),
  (c) => c.charCodeAt(0),
);
const { instance } = await WebAssembly.instantiate(bytes);
instance.exports.add(2, 40);
```

Te debería responder `42`.

(La consola suele abrirse con F12. Si tu navegador se pone paranoico y te pide permiso para pegar, hace bien: no pegues ahí cosas que te manda un desconocido en internet. Hagamos una excepción, y en un minuto vamos a leer ese programa completo para que veas que no te robé nada.)

Lo que acabas de ejecutar no es JavaScript. JavaScript solo hizo de portero. Es un programa entero, con su encabezado, sus tipos y su función, y pesa **41 bytes**. Este párrafo pesa más.

Se llama WebAssembly, Wasm para los amigos: un formato de programas muy compacto que corren todos los navegadores modernos, y al que se pueden compilar lenguajes como C, C++ o Rust. Lleva años metido en tu navegador, y lo más probable es que lo hayas usado esta semana sin que nadie te avisara.

---

## Leamos los 41 bytes

Un programa así de pequeño se puede leer completo. Este es el de arriba, sin quitarle nada:

```text
00 61 73 6d               "\0asm", para que todos sepan qué es
01 00 00 00               versión 1

01 07 01 60 02 7f 7f 01 7f    hay una función: recibe dos enteros, devuelve uno
03 02 01 00                   la primera función es de ese tipo
07 07 01 03 61 64 64 00 00    hacia afuera se llama "add"
0a 09 01 07 00                y esto es lo que hace:
   20 00                        toma el primero
   20 01                        toma el segundo
   6a                           súmalos
   0b                           fin
```

Eso es todo. No hay clases, no hay `import`, no hay `node_modules`. Son instrucciones casi tan simples como las de un procesador, pero de un procesador que no existe: el navegador las traduce a las del tuyo, sea el de un teléfono, el de un Mac o el del computador de tu tía.

Nadie escribe esos números a mano (bueno, yo te acabo de mostrar unos, pero nadie *en su trabajo*). Lo normal es escribir en C, en C++, en Rust, en Go, y pedirle al compilador que la salida sea Wasm. Ese es el truco: es un idioma que casi nadie habla y al que casi todos saben traducir.

---

## Una cocina sin puertas

Imagina una cocina sin puertas. Tiene una sola ventanilla.

Adentro hay un cocinero muy rápido. No puede salir. No sabe en qué calle está, no tiene teléfono y no puede asomarse a tu sala. Solo recibe lo que le pasas por la ventanilla y devuelve un plato por el mismo hueco.

Eso es un módulo de WebAssembly. [Corre aislado](https://webassembly.org/docs/security/), con su propia memoria, y no toca nada que tú no le entregues: ni la página, ni la red, ni tus archivos. El programa de 41 bytes no me podía robar nada porque no hay ninguna ventanilla que lleve a tus cosas.

Falta un detalle, y es el que explica casi todo lo que viene después: **por la ventanilla solo caben números.**

<figure>
  <img src="/images/blog/posts/why-webassembly-matters/diagram-kitchen-es.webp" alt="JavaScript y un módulo de WebAssembly son dos cuartos cerrados. Los números cruzan una ventanilla, y el texto y las imágenes se dejan en la despensa compartida. El módulo no tiene acceso directo a la página." width="1600" height="900" loading="lazy" />
  <figcaption>Los números por la ventanilla, todo lo demás en la despensa.</figcaption>
</figure>

¿Quieres pasarle un texto? No cabe. Lo conviertes en números, lo dejas en la despensa (la memoria del módulo) y le dices por la ventanilla en qué estante quedó y cuánto mide. Para recoger la respuesta, el camino contrario. Más adelante vamos a cronometrar todo ese trajín.

---

## Cuatro rivales se ponen de acuerdo

Lo más raro de WebAssembly es que exista.

En 2013, gente de Mozilla hizo una travesura llamada [asm.js](https://en.wikipedia.org/wiki/Asm.js): un pedacito de JavaScript tan aburrido y tan predecible que el navegador podía correrlo casi como código compilado. Servía para meter programas de C en una página, disfrazados. Funcionaba, pero era un disfraz.

En junio de 2015, Luke Wagner, de Mozilla, contó que ya estaban trabajando [con ingenieros de Chromium, Edge y WebKit](https://blog.mozilla.org/luke/2015/06/17/webassembly/) en algo sin disfraz. O sea, los equipos de Firefox, Chrome, Edge y Safari, que compiten por la misma ventana de tu computador, sentados en la misma mesa. Para [febrero de 2017](https://lists.w3.org/Archives/Public/public-webassembly/2017Feb/0002.html) los cuatro tenían una primera versión lista para encender. En 2019 el W3C, la organización que cuida los estándares de la web, la declaró [el cuarto lenguaje de la web](https://www.w3.org/2019/12/pressrelease-wasm-rec.html.en), después de HTML, CSS y JavaScript.

<figure>
  <img src="/images/blog/posts/why-webassembly-matters/diagram-timeline-es.webp" alt="La historia de WebAssembly desde asm.js en 2013 hasta WASI 0.3 en 2026." width="1600" height="900" loading="lazy" />
  <figcaption>De una travesura a un estándar, en seis años.</figcaption>
</figure>

Y no se quedó quieta. La [versión 3.0](https://webassembly.org/news/2025-09-17-wasm-3.0/) salió en septiembre de 2025 con recolección de basura incluida, que es el servicio que limpia la memoria que un programa ya no usa. Suena a detalle de plomería, pero les abre la puerta a los lenguajes que dependen de él, como Kotlin o Dart, que antes tenían que cargar con el suyo.

---

## Ya lo usaste

Unos cuantos sitios donde el cocinero está trabajando ahora mismo:

- **Figma.** Su editor es C++. Cuando lo pasaron a Wasm, en 2017, [la carga mejoró más de tres veces](https://www.figma.com/blog/webassembly-cut-figmas-load-time-by-3x/).
- **Photoshop en la web.** No lo reescribieron. [Tradujeron el que ya tenían](https://web.dev/articles/ps-on-the-web).
- **Google Sheets.** El motor que calcula tus fórmulas. La primera versión en Wasm salió *dos veces más lenta* que la de JavaScript. La última es [el doble de rápida](https://web.dev/case-studies/google-sheets-wasmgc). Entre una y otra hay años de trabajo que la frase "lo pasamos a Wasm" no cuenta.
- **Prime Video**, en los televisores baratos. Pasaron de [28 a 18 milisegundos por cuadro](https://www.amazon.science/blog/how-prime-video-updates-its-app-for-more-than-8-000-device-types), que es la diferencia entre un menú que se arrastra y uno que no.
- **[SQLite](https://sqlite.org/wasm/doc/trunk/index.md), [FFmpeg](https://ffmpegwasm.netlify.app/docs/overview), [Python](https://pyodide.org/en/stable/) y [hasta WordPress](https://developer.wordpress.org/playground/)** corriendo completos dentro de una pestaña, sin servidor.
- **Modelos de IA.** Transformers.js, de Hugging Face, corre modelos en tu navegador y [por defecto usa Wasm](https://huggingface.co/docs/transformers.js/index).

Casi ninguno es "hicimos algo nuevo en WebAssembly". Son programas que ya existían, algunos con décadas encima, que por fin pudieron entrar a la web sin que nadie tuviera que volver a escribirlos.

### Y también está en esta página

Buscando ejemplos me puse a escarbar en este sitio. No te mando ni un solo archivo Wasm, eso lo revisé. Pero ¿viste los colores de los bloques de código de arriba?

Los pone [Shiki](https://github.com/shikijs/shiki), la herramienta que trae Astro. Shiki entiende los lenguajes con las mismas reglas de VS Code, esas reglas son expresiones regulares (patrones para buscar texto), y el motor que las ejecuta es Oniguruma, una librería escrita en C. ¿Cómo corre C dentro de una herramienta de JavaScript, en cualquier sistema operativo, sin instalar nada? En un archivo `onig.wasm` de 466 KB que está en mi `node_modules` y que nadie instaló a propósito.

Los colores del programa de 41 bytes los pintó otro programa de Wasm. Eso es lo que quiero decir con silencioso.

---

## El invitado se sale del navegador

Si tienes una cocina donde el cocinero no puede tocar nada, hay un segundo uso que no tiene que ver con la velocidad: **dejar cocinar a extraños.**

Piensa en Shopify. Miles de tiendas quieren sus propias reglas de descuento, y esas reglas las escribe gente que Shopify no conoce. Correr código ajeno en medio de un pago es una idea espantosa, salvo que ese código viva en una cocina sin puertas. [Shopify Functions](https://shopify.dev/docs/apps/build/functions) funciona así: escribes en el lenguaje que quieras, mientras sepa compilar a Wasm.

El mismo truco aparece en todas partes. El editor [Zed](https://zed.dev/docs/extensions/developing-extensions) corre así el código de sus extensiones. [Cloudflare](https://blog.cloudflare.com/webassembly-on-cloudflare-workers/) y [Fastly](https://www.fastly.com/products/edge-compute) lo usan para ejecutar programas de sus clientes cerca de quien visita la página. Y mi favorito, Firefox: agarraron [una librería de C++ de la que desconfiaban](https://hacks.mozilla.org/2020/02/securing-firefox-with-webassembly/), una que dibuja letras, y la encerraron en la cocina *dentro del propio navegador*. Si alguien la hackea con una fuente maliciosa, se queda hackeando la cocina.

<figure>
  <img src="/images/blog/posts/why-webassembly-matters/diagram-where-es.webp" alt="WebAssembly en el navegador, en el borde de la red, dentro de otros programas y en la construcción de esta página." width="1600" height="900" loading="lazy" />
  <figcaption>Algunas de las cocinas en las que ya comiste.</figcaption>
</figure>

De ahí salió la frase más famosa sobre el tema. En 2019, Solomon Hykes, uno de los creadores de Docker, [escribió](https://en.wikipedia.org/wiki/WebAssembly) que si WebAssembly y WASI hubieran existido en 2008, no habrían necesitado crear Docker. (WASI es el acuerdo sobre qué ventanillas adicionales puede tener la cocina cuando no está en un navegador: una para archivos, otra para el reloj, otra para la red.)

La frase se volvió profecía, y las profecías envejecen raro. A diciembre de 2026, el propio Docker Desktop tiene su soporte de Wasm [marcado para eliminar](https://docs.docker.com/desktop/features/wasm/). WASI sigue avanzando (la [0.3](https://bytecodealliance.org/articles/WASI-0.3) salió en junio de 2026), pero el número todavía empieza por cero. Creo que el futuro de Wasm en servidores va a parecerse más a Shopify que a Docker. Menos "reemplaza tus contenedores" y más "deja que otros enchufen código sin que te dé miedo". Puede que me equivoque.

---

## Cronometremos la ventanilla

Hay una idea instalada: Wasm es rápido, JavaScript es lento, pasa todo a Wasm. Preferí medirla. Escribimos las mismas funciones en tres lenguajes: JavaScript, [Rust](/es/blog/the-rust-fever/) y [Blood](https://blood-lang.org/), un lenguaje recién nacido con el que estoy jugando estos días y que también compila a Wasm. Las hicimos correr por turnos en el mismo computador, exigiendo que los tres dieran la misma respuesta.

<figure>
  <img src="/images/blog/posts/why-webassembly-matters/border.webp" alt="Un número pasa por una ventanilla sin esfuerzo; un viajero tiene que volver a empacar cada maleta." width="1536" height="1024" loading="lazy" />
  <figcaption>El número pasa. El equipaje, no.</figcaption>
</figure>

| Prueba | JavaScript | Rust | Blood |
|---|---|---|---|
| Un millón de sumas, cada una con su viaje | **5,7 ms** | 7,1 ms | 7,0 ms |
| Pasar a mayúsculas una frase corta, 20.000 veces | **1,2 ms** | 8,0 ms | 7,5 ms |
| Pasar a mayúsculas 61.600 letras, 200 veces | **2,1 ms** | 10,3 ms | 3,4 ms |
| Un cálculo largo, un solo viaje | 25,7 ms | **17,0 ms** | 18,3 ms |

(Mediana de 15 rondas en Node 26, en un Intel i7-7700. El [código está publicado](https://github.com/xergioalex/wasm-lab/tree/main/experiments/wasm-border), y los números en tu máquina serán otros.)

Un millón de viajes por la ventanilla cuesta poco más de un milisegundo extra. El viaje es casi gratis; [los navegadores arreglaron eso en 2018](https://hacks.mozilla.org/2018/10/calls-between-javascript-and-webassembly-are-finally-fast-%F0%9F%8E%89/).

Con la frase corta, JavaScript gana por más de seis veces. No porque sume letras mejor, sino porque a cada frase hay que convertirla en números, llevarla a la despensa, traer la respuesta y volverla texto otra vez. **El viaje es barato. Lo que cuesta es el equipaje.** Y de paso, el `toUpperCase` de JavaScript no es JavaScript: es código compilado que el navegador ya trae.

Solo en la última fila, un cálculo largo que entra una vez y sale una vez, Wasm se cobra lo suyo: una vez y media más rápido, no diez. Y la primera vuelta la ganó JavaScript.

<figure>
  <img src="/images/blog/posts/why-webassembly-matters/diagram-border-es.webp" alt="Milisegundos de tres trabajos. Un millón de sumas: JavaScript 5,7, Rust 7,1. Una línea corta, 20.000 veces: 1,2 y 8,0. Un cálculo largo: 25,7 y 17,0." width="1600" height="900" loading="lazy" />
  <figcaption>Las mismas tres pruebas, dibujadas a escala.</figcaption>
</figure>

El equipo de OpenUI lo aprendió con su propio producto. Tenían un *parser* (la pieza que lee un texto y entiende su estructura) en Rust compilado a Wasm, [lo reescribieron en TypeScript](https://www.openui.com/blog/rust-wasm-parser) y quedó entre 2,2 y 4,6 veces más rápido por llamada. Las maletas otra vez.

Las dos caras se pueden tocar en el laboratorio que hice para el post de Rust: hay un [Mandelbrot](https://rust.xergioalex.com/demos/mandelbrot/), un fractal que es puro cálculo y donde Wasm está feliz, y un [duelo](https://rust.xergioalex.com/demos/duel/) donde puedes apostar antes de cada ronda. Perder la apuesta enseña más que leer esta tabla.

Para este post hice otro, [con siete escenas](https://wasm.xergioalex.com/). En una de ellas, [un millón de partículas](https://wasm.xergioalex.com/million/) huyen de tu mouse, y un botón cambia quién hace las cuentas. En mi máquina, cada paso tarda 9,9 milisegundos con Rust en WebAssembly y 33 con JavaScript. Hay un truco detrás de esa diferencia: Rust puede usar instrucciones que procesan cuatro números a la vez, y JavaScript no tiene nada parecido. Y otro que ya conoces: el trabajo es largo, y el equipaje se queda en la despensa.

---

## Lo que no te cuentan en el folleto

**Tuvo una adolescencia fea.** En 2019, un grupo de investigadores revisó el millón de sitios más visitados. Uno de cada 600 usaba Wasm, y [más de la mitad de esos lo usaban para algo turbio](https://mlsec.tu-berlin.de/docs/2019a-dimva.pdf): minar criptomonedas con tu batería o esconder código. El invitado silencioso también sabía ser el que se come la nevera de madrugada.

**No arregla los errores de tu programa.** La cocina protege tu casa del cocinero. No protege al cocinero de sí mismo. Un programa en C con [un error de memoria](https://www.usenix.org/conference/usenixsecurity20/presentation/lehmann) lo sigue teniendo adentro, y con menos defensas que en un sistema operativo moderno. En la [escena del crimen](https://rust.xergioalex.com/demos/memory-crime-scene/) del laboratorio puedes robarle una contraseña de mentira a uno que vive en Wasm. La tuya, no.

**No es "casi nativo" siempre.** Con programas grandes, un estudio de 2019 lo midió [entre 45% y 55% más lento](https://www.usenix.org/conference/atc19/presentation/jangda) que el mismo código compilado para tu máquina. Ha mejorado desde entonces, pero desconfía del folleto.

**Puede pesar.** Correr Python en el navegador es una maravilla que empieza por [descargar 6,4 MB](https://pyodide.org/en/stable/project/roadmap.html) y sigue entre 3 y 5 veces más lento que el Python de siempre.

**Y sigue siendo de segunda.** No lo digo yo, lo dice Mozilla, que lo inventó con los demás: [*"WebAssembly is a second-class language on the web"*](https://hacks.mozilla.org/2026/02/making-webassembly-a-first-class-language-on-the-web/) ("WebAssembly es un lenguaje de segunda clase en la web"). Para tocar un botón de la página tiene que pedirle el favor a JavaScript.

Tal vez por eso casi nadie lo ve. En la última medición grande, la de 2025, apenas [el 0,35% de los sitios](https://almanac.httparchive.org/en/2025/webassembly) tenía un módulo a la vista. Suena a fracaso hasta que recuerdas que esa cuenta recorre páginas públicas, sin iniciar sesión en ninguna parte, y que el editor de Figma está detrás de una cuenta. Y que mucho Wasm, como el que pintó los colores de esta página, trabaja antes de que tú llegues.

---

## ¿Y yo cuándo lo uso?

Antes de preguntar si es más rápido, pregunta esto: **¿cuántas veces tiene que cruzar la ventanilla, y con cuántas maletas?**

Vale la pena cuando:

- Ya existe una librería buenísima en C, C++ o Rust y no quieres reescribirla. Es el caso más común y el más sensato. Un [lector de imágenes](https://rust.xergioalex.com/demos/image-darkroom/), un compresor, un [compilador de CSS](https://rust.xergioalex.com/demos/css-compiler/).
- El trabajo es largo y entra una vez: video, audio, simulaciones, criptografía.
- Vas a ejecutar código de gente en la que no confías.
- Quieres que los datos no salgan del navegador. Si la foto se procesa en tu pestaña, nadie más la ve.

Déjalo pasar cuando vas a mover botones, validar un formulario o transformar textos cortos. Ahí gana JavaScript.

Y si llegas hasta allá, empieza por medir. Yo escribiría primero la versión aburrida en JavaScript. Con suerte, ahí se acaba el proyecto.

---

## Lo que viene

Hay [varias propuestas en camino](https://github.com/WebAssembly/proposals). La que más me gusta es la más modesta: poder escribir `import` y el nombre de un archivo `.wasm`, igual que con cualquier otro. Por ahora hace falta un pequeño ritual, como el que pegaste en la consola. El día que desaparezca el ritual, desaparece también la última pista de que el invitado estaba ahí.

Hay otra cosa que me tiene pensando. Cada vez más código lo escribe un agente, y a veces lo quieres ejecutar *ya*, sin haberlo leído. Llevamos años buscando dónde correr código de alguien en quien no confías del todo, y hay una cocina sin puertas instalada en casi todos los navegadores del planeta.

No sé si ese va a ser su gran momento. Sería muy de WebAssembly que lo fuera y que nadie se diera cuenta.

---

## Recursos

- [Wasm Lab](https://wasm.xergioalex.com/): siete escenas que corren en tu procesador, con su código
- [WebAssembly.org](https://webassembly.org/): el sitio oficial, con las versiones y las propuestas
- [WebAssembly en MDN](https://developer.mozilla.org/en-US/docs/WebAssembly): la mejor puerta de entrada si vienes de JavaScript
- [Rust Lab](https://rust.xergioalex.com/): decenas de demos en Wasm para tocar
- [El experimento de la ventanilla](https://github.com/xergioalex/wasm-lab/tree/main/experiments/wasm-border): el código y cómo se midió
- [Making WebAssembly a first-class language on the web](https://hacks.mozilla.org/2026/02/making-webassembly-a-first-class-language-on-the-web/): Mozilla sobre lo que falta
- [What happened to WebAssembly](https://emnudge.dev/blog/what-happened-to-webassembly/): por qué parece que desapareció
