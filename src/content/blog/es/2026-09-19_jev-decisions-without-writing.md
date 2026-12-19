---
title: 'Jev: el modelo que toma decisiones sin escribir una sola palabra'
description: 'Un modelo que no genera texto resolvió 15 decisiones de soporte en 2.5 segundos por una centésima de centavo. Corrí los experimentos y monté un laboratorio.'
pubDate: '2026-09-19'
heroImage: '/images/blog/posts/jev-decisions-without-writing/hero.webp'
heroLayout: 'side-by-side'
tags: ['portfolio', 'tech', 'ai', 'ai-agents', 'javascript', 'python']
keywords: ['qué es jev typesafe', 'modelo de ia que no genera texto', 'jev system one modelo', 'árboles de decisión con ia baratos', 'api noul choice score', 'jev vs llm diferencias', 'enrutamiento con ia barata']
author: 'sergio-florez'
draft: true
---

¿Cuánto le cuesta a un software evaluar si algo es urgente? Responder esa pregunta requiere razonamiento, y hoy delegamos esa tarea a una herramienta avanzada: un modelo generalista entrenado para escribir código y ensayos complejos.

Usamos a los mejores programadores y escritores del mundo para decir sí o no. Esa es la factura que nadie mira. Y no empezó así. La pregunta es vieja: ¿esto va al principio de la cola o al final? Casi cualquier sistema de software necesita esa respuesta por cada mensaje que recibe, y ningún `if` sabe hacer esa pregunta. Al inicio lo resolvíamos a lo arcaico, con regex o ifs sencillos como:

```javascript
if (message.includes("urgent"))
```

Esa línea no evalúa nada: reza para que la palabra justa llegue en el mensaje justo, y con ella la intención correcta. El juicio real —qué equipo atiende este ticket, si esta transacción es sospechosa, si este mensaje necesita un humano— nunca cupo ahí. Una década de palabras clave y expresiones regulares fingiendo que sí. Cuando las condicionales arcaicas dejaron de ser suficientes, le dimos ese trabajo a un ensayista de mil millones de parámetros que cobra por palabra.

Una startup llamada TypeSafe existe por ese desajuste. Su modelo insignia, Jev, no genera texto —no es que le cueste: está diseñado para no hacerlo—. Lee un estado: un ticket de soporte, un correo, un documento. Responde preguntas tipadas sobre ese estado y devuelve números: una elección, una puntuación, una probabilidad. Nada que parsear, nada que suavizar: números sobre los que tu código puede ramificar. Apuntado a una cola de soporte real, calificó quince juicios correctamente en 2.5 segundos. La factura completa: una centésima de centavo.

El lanzamiento le ganó una comparación con el salto de la CPU a la GPU en X —de los LLMs a Jev es como pasar de la CPU a la GPU, como dice [Sayed Allam](https://x.com/Sayedevv)— y un [hilo de Hacker News](https://news.ycombinator.com/item?id=49717558) de casi 2,000 puntos, y ambas cosas se quedan cortas frente a lo que está pasando. Sobre el papel hay muy poco aquí: leer contexto y responder preguntas de selección múltiple es el trabajo menos glamoroso del aprendizaje automático, un clasificador zero-shot como lo resumió más de un comentarista. Lo que hay debajo no lo es: una arquitectura no autorregresiva que emite todas las probabilidades en paralelo, un objetivo de entrenamiento construido para incertidumbre calibrada en lugar de prosa persuasiva, y un precio ($42 por mil millones de tokens, salida gratis) que solo tiene sentido si toda la pila que hay debajo es, en realidad, diferente. La distancia entre lo que Jev parece ser y lo que cuesta construir uno es la historia real.

Así que hice lo que hice con [PreTeXt](/es/blog/pretext-programmable-text-layout/), otro lanzamiento que parecía trivial hasta que dejó de serlo: leí la documentación completa y luego apunté mi terminal a la API en vivo y corrí mis propios números en lugar de citar los de ellos. Seis experimentos y un laboratorio de 16 módulos después (ambos abiertos como [jev-lab](https://github.com/xergioalex/jev-lab)), tengo una respuesta defendible, y empieza con la honestidad de TypeSafe. Su post de lanzamiento nombra los sesgos de sus benchmarks; su documentación incluye una página que enumera exactamente en qué es malo el modelo.

---

## La idea completa, en un párrafo

Jev es un modelo "System One", nombrado así por el pensamiento rápido e intuitivo que Daniel Kahneman describe en *Thinking, Fast and Slow*. Le envías dos cosas: un **estado** (cualquier texto o JSON: un ticket de soporte, un correo, una cláusula de contrato) y una lista de **preguntas** tipadas. Devuelve respuestas tipadas. Eso es todo. Sin texto generado, nada que parsear. De la [documentación](https://docs.typesafe.ai/introduction): *"No text generation, no parsing. You get typed values and probability distributions that your code can branch on, sort by, and route with."* ("Sin generación de texto ni parsing. Recibes valores tipados y distribuciones de probabilidad con las que tu código puede ramificar, ordenar y enrutar.")

Había exactamente tres tipos de pregunta cuando corrí estas pruebas:

| Tipo | Pregunta | Devuelve |
|------|----------|----------|
| **Choice** | ¿Cuál opción es? | `choice`, `probabilities`, `confidence` |
| **Score** | Califícalo de 0–3 en esta rúbrica | `score`, `probabilities`, `confidence` |
| **Noul** | ¿Esto es cierto? (0–1) | `noul` |

"Noul" es su palabra para el chequeo instintivo de sí/no: la probabilidad de que la respuesta sea sí. Jev 1.14 (14 de octubre de 2026) sumó un cuarto tipo, **Box**, que devuelve el cuadro delimitador de algo dentro de una imagen. Aquí va una llamada real con el SDK de JavaScript:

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

<figure>
  <img src="/images/blog/posts/jev-decisions-without-writing/diagram-01.webp" alt="Diagrama del flujo de Jev: un documento de estado y burbujas de preguntas alimentan carriles de evaluación paralela, que producen fichas de respuesta choice, score y noul con distribuciones de probabilidad" loading="lazy" width="1200" height="675" />
  <figcaption>El flujo completo: un estado y muchas preguntas entran, respuestas tipadas con distribuciones salen, una sola llamada.</figcaption>
</figure>

Las tres preguntas viajan en una sola llamada. Cada una se evalúa **en paralelo y en aislamiento** contra el mismo estado: la pregunta 12 nunca ve la respuesta de la 11, así que no hay pudrición de contexto cuando la lista crece. Las respuestas las combinas en tu propio código: `if urgent AND refund → priority lane`.

---

## La parte vergonzosamente simple

Cada ingrediente de esto existía antes de que Jev existiera. Los LLMs exponen logprobs. "Clasificador zero-shot" es una idea de hace décadas (un comentarista en Hacker News le llamó a Jev exactamente eso, y no estaba equivocado). Routers, guardrails, puntuaciones semánticas: la gente lleva años forzando modelos con forma de GPT a emitir JSON, y luego validando, reintentando y pagando la factura.

La gracia es que TypeSafe lo sabe. Su [post de lanzamiento](https://typesafe.ai/blog/introducing-system-one-models-and-jev) describe a Jev como *"a frontier-intelligence function call: unstructured state in, typed probabilistic decisions out."* ("Una llamada a función con inteligencia de frontera: estado no estructurado entra, decisiones probabilísticas tipadas salen"). El modelo es **no autorregresivo** (emite todas las probabilidades en paralelo en vez de generar token a token) y está entrenado con algo que llaman RLCD, aprendizaje por refuerzo para decisiones calibradas, en lugar del RLHF (aprendizaje por refuerzo con retroalimentación humana) que hace que los chatbots suenen seguros de sí mismos. El fundador, Diogo Almeida, [coescribió el paper de InstructGPT](https://arxiv.org/abs/2203.02155), el trabajo de OpenAI con RLHF para seguir instrucciones, y luego pasó dos años trabajando en secreto construyendo la versión que optimiza la *calibración* en vez de *sonar convincente*. Cuando algo así viene de alguien que ayudó a construir lo que está reemplazando, le presto atención.

Y está el nombre. Jev, por la **paradoja de Jevons**: la observación de 1865 de que usar el carbón con más eficiencia hizo que su consumo subiera, porque la eficiencia genera demanda. Esa es toda la apuesta de negocio, impresa en el nombre del modelo: creen que la inteligencia está a punto de volverse tan barata que la demanda explotará. Su post de lanzamiento lo resume en una línea: *"Every order of magnitude drop in the cost of intelligence unlocks orders of magnitude more use cases."* ("Cada orden de magnitud que baja el costo de la inteligencia desbloquea órdenes de magnitud más casos de uso.") Y el dinero entró: el 9 de octubre de 2026, [TypeSafe anunció](https://typesafe.ai/blog/series-ai) una ronda Serie A de $870 millones a una valuación de $7.5 mil millones, liderada por Andreessen Horowitz.

Lo que nos lleva a los números.

---

## Así que corrí los números

Todo en esta sección es reproducible: cada script, cada salida cruda y cada gráfico viven en [jev-lab](https://github.com/xergioalex/jev-lab), el laboratorio que construí mientras escribía este post.

Sus benchmarks (40–200x más rápidos que LLMs de frontera en lo que ellos llaman consultas con forma de System One) los califican ellos mismos. Su propio post lo admite, lo cual respeto; también es la razón por la que no cito esas cifras. Medí lo que podía medir yo mismo: mi portátil, la API en vivo, scripts publicados. Todo corrió contra Jev 1.13 el 19 de septiembre de 2026. Desde entonces salieron Jev 1.14 (14 de octubre de 2026) y Jev 1.16 (16 de diciembre de 2026), y el [changelog](https://docs.typesafe.ai/changelog) de TypeSafe advierte que las respuestas y las probabilidades cambian entre versiónes, así que vuelve a correr el laboratorio antes de reutilizar un umbral. El precio es público: **$42 por mil millones de tokens de entrada, salida gratis** (*"too cheap to meter"*, en sus palabras: demasiado barato para medirlo; seguía siendo el precio de lista en diciembre de 2026). Mi primera llamada de prueba consumió 370 tokens de entrada. Eso son $0.0000155.

**Experimento 1 — ¿la latencia es realmente plana?** La documentación dice que agregar preguntas casi no cambia el tiempo de respuesta. Le lancé hasta 64 preguntas a un solo ticket de soporte:

<figure>
  <img src="/images/blog/posts/jev-decisions-without-writing/chart-e1-latency.svg" alt="Gráfico de línea que muestra la latencia de Jev plana alrededor de 500ms mientras el número de preguntas crece de 1 a 64" loading="lazy" width="720" height="400" />
  <figcaption>De 1 a 64 preguntas en una sola llamada: 502ms → 518ms. El p95 (línea punteada) sube una vez a 755ms y fue mi red, no el modelo.</figcaption>
</figure>

Sesenta y tres preguntas extra costaron dieciséis milisegundos. Esa es la afirmación de "paralelo y aislado", verificada — y es la llave de todo lo que viene abajo.

**Experimento 2 — las mismas decisiones, Jev contra un LLM real.** Cinco tickets de soporte, tres decisiones cada uno (enrutar el ticket, si es urgente, qué tan frustrado está el cliente). Jev respondió con una llamada por ticket. Grok 4.3 respondió con 15 llamadas secuenciales usando un prompt estricto de JSON, que es como la mayoría de agentes hace el enrutamiento.

Jev: 2.5 segundos en total, 2,381 tokens, $0.0001, **5/5 correctas**. Grok: 75 segundos, ~5,000 tokens, 2/5 en mi prueba estricta de los tres campos (en el enrutamiento también acertó 5/5; los fallos fueron urgencia y bandas de frustración). Mismo juez, mismos tickets.

Ahora la parte que casi no escribo. Mi **primera** corrida de Jev sacó 1/5. El error era mío: había preguntado *"Does the customer consider this time-sensitive or urgent?"* ("¿El cliente considera esto urgente o algo que no puede esperar?") y el modelo respondió sí en los cinco tickets, incluyendo "necesito actualizar mi tarjeta antes de la renovación la próxima semana", que un humano llamaría no urgente. La documentación tiene una [página de jaggedness](https://docs.typesafe.ai/model-jaggedness) que lo dice sin rodeos: *"Jev answers the question you wrote, not the one you meant."* ("Jev responde la pregunta que escribiste, no la que quisiste decir.") Cuando reescribí la pregunta a *"Does the message express that the matter cannot wait until the next business day?"* ("¿El mensaje expresa que el asunto no puede esperar al siguiente día hábil?"): 5/5. Una línea, de mi lado. Ese es el flujo de trabajo: el bug vivía en mi pregunta, no en un prompt que pulir.

**Experimento 3 — ¿se puede confiar en su índice de confianza?** Repetí evaluaciones 20 veces cada una sobre ocho tickets. Los tickets fáciles: la misma respuesta siempre, confianza 1.0. El interesante era uno que mezcla dos temas ("su actualización rompió mi flujo de trabajo, además mi tarjeta venció"). Jev respondió **technical 20 de 20 veces** — y reportó confianza 0.395. Misma respuesta, y aun así la confianza por el suelo. La confianza sigue lo turbio de la pregunta, no la consistencia de la respuesta. Eso es exactamente lo que "calibrado" debe significar.

**Experimento 4 — el árbol de decisión.** Este es el caso de uso que más me importaba, así que tiene su propia sección.

---

## Árboles de decisión, de vuelta de entre los muertos

La apuesta del inicio es la forma más común del software: si es urgente enruta aquí, si es reembolso enruta allá, escala el resto. Por una década no pudimos poner criterio dentro de esos árboles sin pagar precios de LLM por nodo, así que lo fingimos. El diagrama de flujo de cada documento de arquitectura tenía un recuadro punteado que decía "aquí pasa la magia".

Con Jev, los nodos del árbol pueden ser criterio. Mi [jev-lab](https://github.com/xergioalex/jev-lab) tiene un motor de árboles de decisión donde el árbol es un archivo JSON: los nodos noul evalúan condiciones, los choice ramifican, los score agrupan en bandas, y cada nodo puede tener su propia compuerta de confianza:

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

Este es el árbol real corriendo en vivo sobre un ticket de cobro duplicado (la captura viene de la corrida del laboratorio):

<figure>
  <img src="/images/blog/posts/jev-decisions-without-writing/jev-lab-live-run.webp" alt="Captura de terminal del motor de árboles de decisión de jev-lab enrutando un ticket a cobros con prioridad de reembolso y valores de confianza" loading="lazy" width="860" height="1600" style="background:#0d1117;border-radius:12px" />
  <figcaption>Módulos 13 y 14 de jev-lab contra la API en vivo: una cola de 20 tickets triada por $0.0007 en total.</figcaption>
</figure>

Mi primera versión hacía lo obvio: evaluar un nodo, seguir la rama, evaluar el siguiente, una llamada a la API por nodo. Funciona, y es **1.8 veces más caro de lo necesario**, porque cada llamada reenvía el estado. La forma barata es el patrón propio de TypeSafe llamado "speculative fan-out": lanzar *todas* las preguntas del árbol en una sola llamada y hacer la ramificación en el código, ignorando las respuestas que no necesites. Mismas respuestas, 20/20 tickets, la mitad de los tokens:

<figure>
  <img src="/images/blog/posts/jev-decisions-without-writing/chart-e4-cost.svg" alt="Gráfico de barras comparando costos de árboles de decisión: secuencial a 34 dólares por millón de decisiones contra 19 dólares con fan-out especulativo" loading="lazy" width="720" height="400" />
  <figcaption>Una decisión completa de árbol cuesta $18.83 por millón (cerca de 0.002 centavos) cuando agrupas las preguntas y ramificas en código. El recorrido secuencial cuesta $34.13 por respuestas idénticas.</figcaption>
</figure>

Un árbol de decisión completo con IA: dos milésimas de centavo por decisión. Veinte tickets triados, clasificados y priorizados por menos de una milésima de dólar. No es un error de tipeo, es la aritmética verificada sobre mis propias corridas.

---

## Por qué esto cambia las cosas

**Tu próximo router puede no ser un LLM.** Medí un patrón de escalado con compuerta de confianza: Jev enruta todo barato; los casos de baja confianza escalan a un modelo grande. En mis ocho tickets, el hallazgo honesto es que la escalada *empeoró* las cosas. Las respuestas dubitativas de Jev eran correctas; en el único ticket donde "escalé" a la respuesta que el LLM dio con plena seguridad, el LLM estaba equivocado. Las compuertas de confianza compran previsibilidad y auditabilidad, no precisión automática. Mide tu propio punto de equilibrio. (La compuerta igual ganó en lo que importa operacionalmente: sabes exactamente qué 12% del tráfico necesita el modelo caro.) Una prueba más grande cae del otro lado: en una evaluación de 1,000 identidades publicada el 4 de noviembre de 2026, [Hightouch](https://hightouch.com/blog/llm-judges-identity-resolution) hizo que Jev pasara sus casos de baja confianza a Claude Opus, e igualó a Opus solo a un costo más de cuatro veces menor.

**Los agentes están sentados sobre un montón de decisiones pequeñas que salen caras.** Un agente de código toma docenas de juicios pequeños por tarea: qué herramienta usar, si este paso es seguro, si esta salida se ve cuerda, si este PR merece revisión completa. Por ahora esos juicios cuestan llamadas a LLM: la mayor parte de la factura de tokens de un agente es esta plomería, no la escritura de código. El módulo 16 de mi laboratorio es esa idea convertida en herramienta: entra una descripción de PR, sale un veredicto de esfuerzo de revisión, ~500 tokens. En mis 20 PRs sintéticos atrapó 18/20 de los de riesgo alto/crítico. Si Anthropic y OpenAI conectaran este tipo de modelo a las rutas de decisión de sus agentes, las curvas de costo se moverían. Construí un modelo de escenario (supuestos a la vista, no es una medición): una flota de agentes que toma 40,000 decisiones internas al día cuesta ~$634/mes como llamadas secuenciales a LLM, ~$1.80 como preguntas agrupadas de Jev.

**Y sí — todos lo van a copiar.** Eso no es un riesgo para la tesis, es la tesis. La idea es vergonzosamente simple: juzgar, no generar; evaluar en paralelo; calibrar las probabilidades. Las partes difíciles son las que no se pueden fingir: el objetivo de entrenamiento que hace honesta la confianza, la arquitectura no autorregresiva que la hace barata. A PreTeXt lo reimplementaron en cuestión de semanas; el valor duradero estuvo en entender qué desbloqueaba la medición de texto. Espero que aquí se repita la historia. Tardó dos días: [Kev](https://github.com/jaredpalmer/kev), una familia open source de modelos estilo Jev construida sobre Qwen3.5, apareció en GitHub el 17 de septiembre de 2026. OpenAI siguió con su [Decisions API](https://openai.com/index/decisions-api), disponible de forma general desde el 22 de octubre de 2026: GPT-6 Luna acotado a respuestas de probabilidad, elección y puntuación, a $0.10 por millón de tokens de entrada contra los $0.042 de Jev.

---

## El turno de los escépticos

Tres objeciones merecen algo mejor que un gesto de mano, porque yo mismo tuve las tres.

<figure>
  <img src="/images/blog/posts/jev-decisions-without-writing/diagram-02.webp" alt="Diagrama que contrasta el camino secuencial de tokens de un LLM con los carriles paralelos de decisiones de Jev abriéndose en un árbol de decisión" loading="lazy" width="1200" height="675" />
  <figcaption>La analogía, dibujada: el LLM se desenrolla token a token; Jev dispara todas las preguntas a la vez y deja que el código elija.</figcaption>
</figure>

*"Es solo un clasificador."* A nivel de idea, claro — ese es el contenido real de la comparación de la CPU con la GPU, y la razón por la que es una buena analogía: una GPU es "solo" operaciones simples en paralelo. Lo nuevo no es el concepto, es el paquete: criterio al nivel de los modelos de frontera, calibración como objetivo de entrenamiento, con precio para millones de llamadas. Que yo sepa, nadie había lanzado eso como producto insignia antes. Una GPU también es "solo" un montón de unidades aritméticas: el empaquetado era la revolución. La objeción ya tiene números: el 2 de octubre de 2026, el [equipo de seguridad de IA de Red Hat](https://developers.redhat.com/articles/2026/10/02/benchmarking-ai-decision-models-against-traditional-guardrails) comparó a Jev 1.13 con otros ocho guardrails y obtuvo el primer lugar en seguridad de contenido (86.2%) pero el cuarto en inyección de prompts (86.4%), por detrás de un clasificador de 200 millones de parámetros que corre en una CPU. Su veredicto: *"pre-trained predictive models remain extremely competitive."* ("los modelos predictivos preentrenados siguen siendo extremadamente competitivos")

*"Los benchmarks los califica el propio vendedor."* Correcto, y su post de lanzamiento lo dice — por eso corrí mis propios seis experimentos y publiqué todos los scripts. Mis números son un portátil en un día; están en [el laboratorio](https://github.com/xergioalex/jev-lab), son reproducibles, y fueron suficientes para moverme de escéptico a constructor.

*"'No puede alucinar' es marketing."* Parcialmente correcto — una respuesta de Jev puede estar equivocada con seguridad; lo que no puede es inventar un texto que no esté en tu lista de opciones. Pero la mitad de type-safety de esa afirmación es medible, y TypeSafe la midió. En sus propias evaluaciones de tasas de error, la tasa de salidas inválidas de Jev fue del **0%** (cero por construcción, porque el esquema coincide o directamente no hay respuesta), mientras que los modelos de frontera con los que los compararon iban del 0.6% a un doloroso 45.5%, con errores en tool calls que subían hasta el 17%. Aplícales la misma desconfianza que a todo lo demás: las líneas base de los LLM vinieron del tráfico de OpenRouter (sesgo de enrutamiento, admitido), y un cero garantizado por construcción no es el mismo tipo de resultado que una victoria de benchmark. Lo que la gráfica prueba en realidad es algo más estrecho y más útil: los modos de fallo son de *otra naturaleza*. Una tool call alucinada es, en sus palabras, *"an absolute deal-breaker if it's part of a system with latency guarantees or it's buried several layers deep in a dependency chain"* ("un problema absoluto si forma parte de un sistema con garantías de latencia o está enterrado varias capas abajo en una cadena de dependencias"); una respuesta equivocada pero con confianza calibrada es un fallo *detectable*, y mi experimento 3 sugiere que esa calibración es real. "Sigue pudiendo estar equivocado, solo que no puede inventar datos" — ese no es un defecto del pitch, ese es el pitch.

<figure>
  <img src="/images/blog/posts/jev-decisions-without-writing/type-safety-es.webp" alt="Gráficas de barras del post de lanzamiento de TypeSafe comparando la tasa de error de salidas estructuradas y de tool calls: Jev en 0 por ciento contra modelos de frontera entre 0.58 y 45.5 por ciento" loading="lazy" width="1400" height="433" />
  <figcaption>Mediciones propias de TypeSafe: tasas de error en salidas estructuradas y tool calls. El 0% está garantizado por el contrato de salida, no ganado empíricamente. La advertencia honesta está en su post. (Fuente: [blog de lanzamiento de TypeSafe](https://typesafe.ai/blog/introducing-system-one-models-and-jev).)</figcaption>
</figure>

---

## Cuándo tiene sentido — y cuándo no

Úsalo cuando la forma del trabajo sea una **decisión**, a alto volumen, con apuestas bajas por llamada o apuestas con compuerta de confianza, y sensible a la latencia: enrutamiento, clasificación, puntuación, compuertas, moderación, triaje. El mapa de casos de uso de su documentación es honesto con los puntos dulces y mis resultados coinciden con él.

No lo uses cuando necesites **texto generado**: respuestas, código, resúmenes, cualquier cosa abierta. Esta es la parte que la analogía de CPU-a-GPU tiene bien si la empujas: una GPU no reemplazó a la CPU, se encargó de las cargas de trabajo que eran secretamente paralelas. Jev no reemplazará a tu LLM; se encarga de la rebanada con forma de decisión de tu factura de LLM. La propia página de jaggedness lo dice sin rodeos — para generar, "usa un modelo generativo". Conoce también los bordes. El texto era el único input cuando lo probé; desde el 14 de octubre de 2026 Jev también lee imágenes PNG y JPEG, detrás de un header opcional que TypeSafe clasifica bajo una bandera de "danger zone". El inglés era su idioma más fuerte (mis tickets en español igual enrutaron bien), y Jev 1.14, lanzado ese mismo día, es donde TypeSafe espera la mayor ganancia: el soporte multilingüe. No cuenta de forma confiable, así que mantén la aritmética en tu código.

Si quieres jugar con ello tú mismo, el laboratorio está en [github.com/xergioalex/jev-lab](https://github.com/xergioalex/jev-lab): 16 módulos, cero dependencias, toda la suite de pruebas corre sin API key, y cada módulo tiene su bandera `--live`. Empieza en el módulo 13 y rómpeme el árbol de decisión. Hay un [playground](https://console.typesafe.ai/playground) si quieres probar la API sin escribir nada (requiere iniciar sesión).

Empecé a investigar Jev medio esperando que un modelo que no puede escribir fuera una contradicción. Salgo del otro lado con un router, un guardrail, un pipeline de triaje y dos herramientas que voy a seguir usando — todos corriendo sobre juicios que cuestan milésimas de centavo. El carbón acaba de abaratarse.

Sigamos construyendo.

---

## Recursos

- [Introducción y documentación de Jev](https://docs.typesafe.ai/introduction) — conceptos System One, primitivas, patrones
- [Post de lanzamiento de TypeSafe](https://typesafe.ai/blog/introducing-system-one-models-and-jev) — las afirmaciones, y sus propias advertencias
- [Model jaggedness](https://docs.typesafe.ai/model-jaggedness) — la página de modos de fallo que debería tener todo proveedor
- [Changelog de modelos](https://docs.typesafe.ai/changelog) — lo que cambió en Jev 1.14 (14 de octubre de 2026) y Jev 1.16 (16 de diciembre de 2026)
- [jev-lab](https://github.com/xergioalex/jev-lab) — mi laboratorio de 16 módulos; cada experimento de este post es reproducible desde él
- [SDK de JavaScript](https://www.npmjs.com/package/@typesafe-ai/sdk) · [SDK de Python](https://pypi.org/project/typesafe-sdk/) — `choice()`, `score()`, `noul()`
- [Confianza y calibración](https://docs.typesafe.ai/confidence) — cómo fijar umbrales, y por qué "no sé" es una señal
- [Sayed Allam](https://x.com/Sayedevv) en X — la analogía de la CPU con la GPU que empezó todo esto
