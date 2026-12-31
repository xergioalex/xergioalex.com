---
title: 'Jev: el modelo de IA que decide sin escribir una palabra'
description: 'Un modelo que no genera texto resolvió 15 decisiones de soporte en 2.5 segundos por una centésima de centavo. Lo medí, me equivoqué y monté un laboratorio.'
pubDate: '2026-09-19'
heroImage: '/images/blog/posts/jev-decisions-without-writing/hero.webp'
heroLayout: 'side-by-side'
tags: ['portfolio', 'tech', 'ai', 'ai-agents', 'javascript', 'python']
keywords: ['qué es jev typesafe', 'modelo de ia que no genera texto', 'jev system one modelo', 'árboles de decisión con ia baratos', 'api noul choice score', 'jev vs llm diferencias', 'enrutamiento con ia barata']
author: 'sergio-florez'
draft: true
---

```javascript
if (message.includes("urgent"))
```

Con líneas como esa hemos decidido durante años a quién se atiende primero. Funciona hasta que alguien escribe "llevo tres días sin poder entrar a mi cuenta" y no usa la palabra mágica. El juicio que hacía falta (qué equipo atiende esto, si esta cuenta es sospechosa, si aquí tiene que entrar una persona) nunca cupo en un `if`.

Después llegaron los LLMs (los modelos de lenguaje que hay detrás de ChatGPT o Claude) y nos fuimos al otro extremo. Para saber si un mensaje es urgente contratamos a un ensayista que leyó medio internet, le pedimos que conteste sí o no, y le pagamos por palabra.

Jev es un modelo de IA de una startup llamada TypeSafe, y está hecho para ese hueco. No escribe. Lee un ticket, un correo o un documento, contesta las preguntas que le hagas y devuelve números: una opción, un puntaje, una probabilidad. Con cinco tickets de soporte y tres preguntas por ticket, acertó las quince respuestas en 2.5 segundos. La cuenta completa fue de una centésima de centavo de dólar.

Eso fue en el segundo intento. En el primero le fue pésimo, y la culpa era mía.

El lanzamiento, el 15 de septiembre, llegó a casi 2.000 puntos [en Hacker News](https://news.ycombinator.com/item?id=49717558). Sobre el papel no parece gran cosa, un modelo que contesta preguntas de selección múltiple. Así que hice lo mismo que con [PreTeXt](/es/blog/pretext-programmable-text-layout/): leí la documentación completa, apunté la terminal a la API y medí por mi cuenta. De ahí salieron este post y [jev-lab](https://github.com/xergioalex/jev-lab), un laboratorio de 16 módulos que puedes correr sin pagar nada.

---

## Qué es Jev: preguntas en vez de prompts

TypeSafe llama a Jev un modelo "System One", por el pensamiento rápido e intuitivo que Daniel Kahneman describe en *Thinking, Fast and Slow*. Le mandas dos cosas: un **estado**, que es cualquier texto o JSON, y una lista de **preguntas** con tipo. Cuando corrí las pruebas había tres tipos:

| Tipo | Pregunta | Devuelve |
|------|----------|----------|
| **Choice** | ¿Cuál opción es? | `choice`, `probabilities`, `confidence` |
| **Score** | Califícalo de 0 a 3 con esta rúbrica | `score`, `probabilities`, `confidence` |
| **Noul** | ¿Esto es cierto? (0 a 1) | `noul` |

"Noul" es la palabra que se inventaron para la probabilidad de que la respuesta sea sí. (En octubre, Jev 1.14 sumó un cuarto tipo, **Box**, que ubica algo dentro de una imagen.) Así se ve una llamada con el SDK de JavaScript:

```javascript
import { choice, noul, score, TypeSafeClient } from "@typesafe-ai/sdk";

const client = new TypeSafeClient();

const response = await client.systemOne({
  state: { ticket: "I was charged twice for order A-104. Refund the duplicate, this is urgent." },
  questions: {
    department: choice("Which team should handle this?", {
      billing: "Charges, invoices, refunds, payment problems",
      technical: "Bugs, crashes, errors, integration",
      orders: "Delivery, shipping, tracking, cancellations",
    }),
    urgent: noul("Does the message express that the matter cannot wait until the next business day?"),
    frustration: score("How frustrated does the customer appear?", [
      "0: calm or neutral", "1: mildly annoyed", "2: frustrated", "3: angry or threatening",
    ]),
  },
});

response.answers.department.choice        // "billing"
response.answers.department.confidence    // 1.0
response.answers.urgent.noul              // 0.96
response.answers.frustration.score        // 2.0
```

No hay texto que interpretar ni JSON que se rompa a la mitad. Y las tres preguntas viajan juntas: cada una se evalúa en paralelo contra el mismo ticket, sin enterarse de lo que respondieron las otras. Juntarlas es trabajo de tu código: si es urgente y además pide reembolso, va primero.

<figure>
  <img src="/images/blog/posts/jev-decisions-without-writing/diagram-01.webp" alt="Diagrama del flujo de Jev: un documento de estado y tres preguntas entran a carriles de evaluación en paralelo, y salen respuestas de tipo choice, score y noul con sus distribuciones de probabilidad" loading="lazy" width="1200" height="675" />
  <figcaption>Un estado y muchas preguntas entran; salen números. Todo en una sola llamada.</figcaption>
</figure>

---

## En qué se diferencia de un LLM

Ninguna de las piezas es nueva. Los LLMs ya calculan probabilidades por dentro, y clasificar texto sin entrenar para cada caso es una idea vieja. Más de un comentario en Hacker News lo despachó así.

Lo que TypeSafe cambió fue el objetivo. Un chatbot se entrena para que a la gente le guste su respuesta. Jev se entrena para que, cuando dice 0.8, acierte más o menos ocho de cada diez veces. Eso es estar **calibrado**, y a su método lo llaman RLCD, aprendizaje por refuerzo para decisiones calibradas. Además saca todas las probabilidades en paralelo, en vez de escribir una palabra detrás de otra. Su [post de lanzamiento](https://typesafe.ai/blog/introducing-system-one-models-and-jev) lo describe como *"a frontier-intelligence function call"* ("una llamada a función con inteligencia de frontera").

El fundador, Diogo Almeida, es [coautor del paper de InstructGPT](https://arxiv.org/abs/2203.02155), el trabajo de OpenAI que enseñó a los modelos a seguir instrucciones con retroalimentación humana. Ayudó a construir la máquina de sonar convincente y después pasó dos años, sin hacer ruido, en una que no habla. Le presto atención a alguien con esa hoja de vida.

El nombre viene de William Stanley Jevons, el economista que en 1865 notó que las máquinas de vapor más eficientes hacían que se quemara más carbón, no menos. TypeSafe apuesta a que con la inteligencia barata va a pasar lo mismo. Los inversionistas compraron la idea: el 9 de octubre [anunciaron una Serie A](https://typesafe.ai/blog/series-ai) de 870 millones de dólares.

---

## Lo que medí: velocidad, costo y aciertos

TypeSafe dice que Jev es entre 40 y 200 veces más rápido que los modelos de frontera en este tipo de consultas. Esas pruebas las hicieron ellos, y su post enumera los sesgos que pueden tener. Preferí hacer las mías.

Son pequeñas: mi portátil, un solo día (el 19 de septiembre de 2026), Jev 1.13 y datos sintéticos. Desde entonces salieron la 1.14 y la 1.16, y el [changelog](https://docs.typesafe.ai/changelog) advierte que las respuestas pueden moverse entre versiones. El precio de lista era y sigue siendo de **42 dólares por mil millones de tokens de entrada**, con la salida gratis. Mi primera llamada gastó 370 tokens: $0.0000155.

### Muchas preguntas cuestan casi lo mismo que una

Le mandé el mismo ticket con una pregunta, con dos, con cuatro, hasta llegar a 64.

<figure>
  <img src="/images/blog/posts/jev-decisions-without-writing/chart-e1-latency.svg" alt="Gráfico de línea que muestra la latencia de Jev plana alrededor de 500 ms mientras el número de preguntas crece de 1 a 64" loading="lazy" width="720" height="400" />
  <figcaption>De 502 a 518 ms. La línea punteada es el p95 (el tiempo que cumplen 95 de cada 100 llamadas), y ese pico de 755 ms se lo atribuyo a mi red.</figcaption>
</figure>

Sesenta y tres preguntas más costaron dieciséis milisegundos. De ese número depende todo lo que viene después.

### Quince decisiones, dos modelos

Cinco tickets, tres decisiones por ticket: a qué equipo va, si es urgente y qué tan frustrada está la persona. Jev las resolvió con una llamada por ticket. A Grok 4.3 le hice una llamada por decisión, quince seguidas, con un prompt estricto que pedía JSON.

| | Jev 1.13 | Grok 4.3 |
|---|---|---|
| Tiempo total | 2.5 s | 75 s |
| Tokens | 2.381 | ~5.000 |
| Equipo correcto | 5 de 5 | 5 de 5 |
| Las tres decisiones correctas | 5 de 5 | 2 de 5 |

No es una pelea del todo justa. Con las tres preguntas en un mismo prompt, Grok habría hecho cinco llamadas en vez de quince. Mide dos formas de trabajar más que dos cerebros, y cinco tickets no son un benchmark.

Tampoco le salió a la primera. En mi primera corrida, Jev sacó **1 de 5**. Yo había preguntado *"Does the customer consider this time-sensitive or urgent?"* ("¿El cliente considera esto urgente o sensible al tiempo?") y contestó que sí en los cinco, incluido el que quería actualizar su tarjeta antes de la renovación de la semana siguiente. Que, si lo lees con calma, sí es sensible al tiempo. La página donde TypeSafe reúne [las debilidades del modelo](https://docs.typesafe.ai/model-jaggedness) ya lo advertía: *"Jev answers the question you wrote, not the one you meant"* ("Jev responde la pregunta que escribiste, no la que querías hacer").

Cambié la pregunta por "¿el mensaje expresa que el asunto no puede esperar al siguiente día hábil?" y acertó todo. El bug estaba en mi pregunta.

### Un 0.395 que me gustó

Repetí ocho tickets veinte veces cada uno, para ver si la confianza que reporta significa algo. En los fáciles, siempre la misma respuesta y confianza de 1.0. El interesante mezclaba dos temas: "su actualización me rompió el flujo de trabajo, y además se me venció la tarjeta".

Jev respondió "técnico" las veinte veces, con una confianza de **0.395**. No dudaba de su respuesta: te avisaba que la pregunta tenía dos. Con ese número tu código puede decidir que ahí mejor mira alguien. Ocho tickets no prueban que esté calibrado, pero es la señal que uno esperaría.

---

## Un árbol de decisiones con criterio

Casi todo sistema de soporte es un árbol: si es urgente, por aquí; si pide reembolso, por allá; el resto, a la cola. Lo difícil siempre fueron los nodos, porque cada uno necesita criterio, y ponerle un LLM a cada uno sale caro.

En el laboratorio armé un motor donde el árbol es un archivo JSON y los nodos son preguntas para Jev:

```json
{
  "entry": "urgency",
  "nodes": {
    "urgency": { "type": "noul", "instructions": "Is this ticket time-sensitive?",
                 "threshold": 0.6, "true": "department", "false": "frustration" },
    "department": { "type": "choice", "instructions": "Which team should handle this?",
                    "criteria": { "billing": "Charges, refunds, invoices",
                                  "orders": "Delivery, tracking" },
                    "branches": { "billing": "refund_check", "default": "frustration" } },
    "refund_check": { "type": "noul", "instructions": "Explicit refund request?",
                      "threshold": 0.6, "true": "act_refund_priority", "false": "act_billing_normal" }
  }
}
```

(Es un fragmento; el [árbol completo](https://github.com/xergioalex/jev-lab/blob/main/src/13_decision_tree_engine/trees/support_triage.json) está en el repositorio. Y sí, en el primer nodo quedó casi la misma pregunta que me había salido mal.) Aquí está corriendo contra la API, primero con un ticket de cobro doble y después con una cola de veinte:

<figure>
  <img src="/images/blog/posts/jev-decisions-without-writing/jev-lab-live-run.webp" alt="Captura de terminal de jev-lab: el árbol de decisión manda un ticket a cobros con prioridad de reembolso, y debajo una cola de 20 tickets clasificados con el costo de cada uno" loading="lazy" width="920" height="1600" style="background:#0d1117;border-radius:12px" />
  <figcaption>Los módulos 13, 14 y 16 contra la API. Los veinte tickets costaron $0.000714 en total.</figcaption>
</figure>

Ese motor recorre el árbol como uno lo dibujaría: pregunta, sigue la rama, vuelve a preguntar. Cada paso es una llamada nueva y cada llamada reenvía el ticket completo. Resulta que hay una forma más barata, y suena a desperdicio: mandar **todas** las preguntas del árbol de una vez, incluso las de ramas que no vas a visitar, y decidir en el código cuáles te importan. TypeSafe la llama [*speculative fan-out*](https://docs.typesafe.ai/patterns/fan-out). Comparé las dos con veinte tickets. Llegaron a la misma decisión en los veinte:

<figure>
  <img src="/images/blog/posts/jev-decisions-without-writing/chart-e4-cost.svg" alt="Gráfico de barras con el costo de un millón de decisiones de árbol: 34.13 dólares con recorrido secuencial, 18.86 con todas las preguntas en una llamada y 18.83 con fan-out especulativo" loading="lazy" width="720" height="400" />
  <figcaption>Un millón de tickets por el árbol: $34.13 paso a paso, $18.83 preguntando todo de una vez.</figcaption>
</figure>

No es un error de tipeo. Son unos 448 tokens por ticket, a 42 dólares los mil millones.

---

## Mandar las dudas al modelo grande

Con un modelo que avisa cuándo duda, la idea que sigue es obvia: que Jev resuelva lo fácil y que lo dudoso suba a un modelo grande.

En mis ocho tickets eso **empeoró** el resultado. Solo uno tenía la confianza tan baja como para escalar, la respuesta de Jev era correcta, y el modelo grande se equivocó con total seguridad. Un caso no demuestra nada, pero alcanza para no dar por hecho que más grande significa mejor.

A otros les funcionó, y con más datos. [Hightouch](https://hightouch.com/blog/llm-judges-identity-resolution) probó en noviembre con 1.000 identidades de clientes: Jev le pasaba a Claude Opus los casos dudosos, un 22%. El combo acertó el 98.8%, contra el 99.0% de Opus solo, y costó unas cuatro veces menos. En una prueba más difícil el ahorro fue menor: pagaron poco más de la mitad.

Donde más me interesa ver esto es dentro de los agentes, en [el harness](/es/blog/the-harness-layer/), el sistema que rodea al modelo. Un agente de código decide todo el tiempo cosas pequeñas: qué herramienta usar, si un paso es peligroso, si un cambio merece revisión a fondo. El módulo 16 del laboratorio juega con eso: entra la descripción de un pull request y sale cuánta revisión necesita. De veinte PRs sintéticos, coincidió con mi etiqueta de riesgo en 18, con unos 500 tokens por PR.

---

## ¿Es para tanto?

**"Es solo un clasificador."** En la idea, sí. En X, [Sayed Allam](https://x.com/Sayedevv) lo comparó con el paso de la CPU a la GPU, y la comparación me sirve por algo menos épico: una GPU también es "solo" un montón de operaciones simples hechas al mismo tiempo.

<figure>
  <img src="/images/blog/posts/jev-decisions-without-writing/diagram-02.webp" alt="Diagrama que contrasta el camino de un LLM, una sola línea sinuosa de tokens en secuencia, con los carriles paralelos de Jev que se abren en un árbol de decisión" loading="lazy" width="1200" height="675" />
  <figcaption>Arriba, un token detrás de otro. Abajo, todas las preguntas a la vez y el código eligiendo.</figcaption>
</figure>

Pero la objeción tiene números. En octubre, el [equipo de seguridad de IA de Red Hat](https://developers.redhat.com/articles/2026/10/02/benchmarking-ai-decision-models-against-traditional-guardrails) puso a Jev 1.13 a competir con otros ocho filtros. Quedó primero detectando contenido dañino (86.2%) y cuarto detectando inyección de prompts, los textos que esconden órdenes para el modelo (86.4%), por detrás, entre otros, de un clasificador de unos 200 millones de parámetros que corre en la CPU de un portátil. Si tu problema ya tiene un clasificador especializado, pruébalo primero.

**"Lo de que no alucina es marketing."** A medias. Jev se puede equivocar, y con confianza alta. Lo que no puede hacer es responder algo que no esté en tu lista de opciones. TypeSafe publicó una gráfica con su 0% de salidas inválidas al lado de los errores de los demás:

<figure>
  <img src="/images/blog/posts/jev-decisions-without-writing/type-safety-es.webp" alt="Gráficas de barras del post de lanzamiento de TypeSafe con la tasa de error en salidas estructuradas y en llamadas a herramientas: Jev en 0 por ciento y los modelos de frontera entre 0.58 y 45.5 por ciento" loading="lazy" width="1400" height="467" />
  <figcaption>Mediciones de TypeSafe. Fuente: <a href="https://typesafe.ai/blog/introducing-system-one-models-and-jev">post de lanzamiento</a>.</figcaption>
</figure>

Ese cero no lo midieron, y ellos mismos lo aclaran: sale de cómo está hecho el modelo. También avisan que los números de los LLMs vienen de OpenRouter y casi seguro tienen sesgo. Me quedo con algo más modesto que la gráfica: un error de Jev siempre tiene la forma que tu código espera.

**"Lo van a copiar."** Ya lo hicieron. Dos días después del lanzamiento apareció en GitHub [Kev](https://github.com/jaredpalmer/kev), una familia abierta de modelos del mismo estilo que puedes correr en tu máquina. Y desde el 22 de octubre OpenAI tiene su [Decisions API](https://openai.com/index/decisions-api): probabilidad, elección y puntaje, a $0.10 por millón de tokens de entrada contra los $0.042 de Jev. No sé si TypeSafe va a ganar. Creo que la idea ya ganó.

---

## Cuándo usaría Jev y cuándo no

Lo usaría donde el trabajo termina en una decisión, hay muchas y equivocarse en una no es grave: enrutar, clasificar, priorizar, moderar, filtrar.

No lo usaría para escribir nada, porque no puede. Tampoco para contar: la documentación dice que no lo hace de forma confiable, así que la aritmética se queda en tu código. Mis pruebas fueron solo con texto, casi todo en inglés; los pocos tickets en español también encontraron su cola. Las imágenes existen, pero hay que activarlas con un encabezado en la petición que se llama, literalmente, `TypeSafe-Danger-Zone-Images`.

Si quieres probarlo, [jev-lab](https://github.com/xergioalex/jev-lab) no tiene dependencias y corre sin API key, con respuestas simuladas. Con una key y la opción `--live`, los mismos módulos le hablan al modelo. Ahí puedes repetir versiones pequeñas de lo que conté aquí: la latencia en el módulo 5, la confianza en el 6, el costo en el 12. Yo empezaría por el 13, y por tratar de romper el árbol.

Empecé medio convencido de que un modelo que no escribe era una contradicción. Terminé con un árbol que decide un millón de veces por menos de veinte dólares, y con una lección sobre mis propias preguntas.

Sigamos construyendo.

---

## Recursos

- [Documentación de Jev](https://docs.typesafe.ai/introduction): conceptos, tipos de pregunta y patrones
- [Post de lanzamiento](https://typesafe.ai/blog/introducing-system-one-models-and-jev): lo que prometen, con sus advertencias
- [Debilidades del modelo](https://docs.typesafe.ai/model-jaggedness): la página que debería tener todo proveedor
- [Confianza](https://docs.typesafe.ai/confidence): cómo leerla y cómo fijar umbrales
- [Modelos y precios](https://docs.typesafe.ai/models): versiones, límites y costo actual
- [jev-lab](https://github.com/xergioalex/jev-lab): los 16 módulos
- SDK de [JavaScript](https://www.npmjs.com/package/@typesafe-ai/sdk) y de [Python](https://pypi.org/project/typesafe-sdk/)
