---
title: "Modelos de IA chinos: casi en la frontera, y gratis"
description: "GLM, Kimi y DeepSeek empatan con los mejores modelos en unos exámenes y se caen en otros. Qué tan cerca están los modelos chinos y qué cambia en tu factura."
pubDate: "2026-09-05"
heroImage: "/images/blog/posts/chinese-frontier-models-closing-the-gap/hero-es.webp"
heroLayout: "side-by-side"
tags: ["tech", "ai-agents", "personal"]
keywords: ["Kimi K3 pesos abiertos", "modelos de IA chinos vs Claude", "benchmarks GLM-5.3", "precio DeepSeek V4", "modelos open weight frontera 2026", "brecha modelos chinos Mythos", "Terminal-Bench modelos chinos", "controles de exportación IA pesos abiertos"]
series: "the-agi-race"
seriesOrder: 3
draft: true
---

El 12 de junio, una orden del gobierno de Estados Unidos terminó con [Fable 5 apagado en todo el mundo](/es/blog/claude-fable-5-mythos-unleashed/). Era el mejor modelo que Anthropic le vendía al público. El 13, un laboratorio de Beijing llamado Z.ai les entregó GLM-5.2 a sus suscriptores. Tres días después [subió los pesos a internet](https://simonwillison.net/2026/Jun/17/glm-52/), con licencia MIT (úsalo para lo que quieras, también para vender), para el que quisiera bajárselos.

Los pesos son el archivo con todo lo que el modelo aprendió. El de GLM-5.2 ocupa 1,51 terabytes. Cuando un laboratorio los publica se habla de un modelo de **pesos abiertos**: lo corres en tus propias máquinas, lo modificas y nadie te lo puede apagar.

GLM-5.2 no era Fable 5. Ni siquiera recibía imágenes. Pero en el ranking de desarrollo web de Code Arena iba de segundo, justo detrás de Fable. Durante dos semanas, el primer puesto estuvo apagado y el segundo fue una descarga gratis.

Yo creía que "los modelos chinos están casi al nivel de Mythos" (el modelo de Anthropic del que salió Fable) era la exageración de siempre, de esas que se derriten con la primera prueba independiente. Después leí las tablas. Según las mediciones de 2026, los mejores modelos chinos van entre dos y ocho meses por detrás de los mejores modelos cerrados, y ese rango tan ancho depende de quién mida y qué pregunte.

## Cuatro meses sin parar

La ola empezó antes de junio. El 24 de abril salió DeepSeek V4, con licencia MIT, y Simon Willison (cocreador de Django, que lleva años probando cada modelo que sale) tituló su reseña [*"almost on the frontier, a fraction of the price"*](https://simonwillison.net/2026/Apr/24/deepseek-v4/) ("casi en la frontera, por una fracción del precio"). En junio llegó GLM-5.2. El 27 de julio, Moonshot, otro laboratorio de Beijing, [publicó los pesos de Kimi K3](https://simonwillison.net/2026/Jul/27/kimi-k3/), un monstruo de 2,8 billones de parámetros, los números que se ajustan cuando el modelo aprende. El 14 de agosto, Z.ai anunció GLM-5.3 y dos semanas después lo dejó en [Hugging Face](https://huggingface.co/zai-org/GLM-5.3), el sitio donde se publican estos archivos.

La gente los estaba bajando. Según Hugging Face, citado por [CSIS](https://www.csis.org/analysis/what-know-about-chinese-ai-models) (un centro de estudios de Washington), los modelos chinos sumaron el 41% de las descargas de la plataforma en un año y ya superan a los estadounidenses.

## GLM-5.3 contra Fable 5, según Z.ai

Con GLM-5.3, Z.ai [se comparó en público](https://z.ai/blog/glm-5.3) con los modelos a los que persigue, y publicó también las filas donde pierde. Estas son cinco filas de [esa tabla](https://huggingface.co/zai-org/GLM-5.3) (GPT-5.6 Sol es el modelo de OpenAI):

| Examen | Qué mide | GLM-5.3 | Kimi K3 | Fable 5 | GPT-5.6 Sol |
|---|---|---|---|---|---|
| Terminal-Bench 2.1 | Trabajo en la terminal | 88,2 | 88,3 | 88,0 | 88,8 |
| Terminal-Bench 3.0 | La versión nueva del mismo examen | 28,3 | 17,4 | 33,7 | 34,6 |
| SWE-Marathon | Código de largo aliento | 42,5 | 48,1 | 33,1 | 42,5 |
| CyberGym | Encontrar fallas de seguridad | 84,5 | 80,0 | 83,8* | 83,6 |
| ExploitBench | Convertir una falla en un ataque | 54,4 | 32,2 | 78,0* | 76,5 |

*\* En el texto del anuncio, Z.ai atribuye estas dos cifras a Mythos 5, la versión de Fable con menos filtros. Son números del propio laboratorio.*

La primera fila es la que se volvió titular: cuatro modelos separados por menos de un punto. La segunda es el mismo tipo de trabajo con preguntas nuevas, y ahí la distancia vuelve a aparecer. Kimi queda con cerca de la mitad de los puntos de Fable. Cuando todos sacan 88, el examen ya no sirve para saber quién va adelante.

En seguridad pasa algo parecido. GLM-5.3 saca la mejor nota de los cuatro encontrando fallas, pero encontrar una grieta y construir un ataque que la aproveche son oficios distintos, y en el segundo se queda muy atrás. Z.ai lo escribió en su propio anuncio: *"Capability is growing fastest exactly where we are furthest behind"* ("La capacidad crece más rápido justo donde más atrás estamos").

## ¿Qué tan cerca están? Cambia las preguntas

CAISI, el centro del gobierno estadounidense que evalúa modelos de IA, le hizo a DeepSeek V4 un examen con partes que nunca se habían publicado. Según los números de DeepSeek, su modelo estaba a la par de otros de dos meses antes. Según CAISI, estaba [unos ocho meses atrás](https://www.nist.gov/news-events/news/2026/05/caisi-evaluation-deepseek-v4-pro). En septiembre repitió el ejercicio con GLM-5.3, solo en ciberseguridad, y calculó [cuatro meses](https://www.nist.gov/news-events/news/2026/09/caisis-assessment-zais-glm-53-cyber-capabilities).

El caso más claro llegó en octubre. El 23, Moonshot lanzó Kimi K3.1 Pro, y la firma independiente Artificial Analysis le dio 55 puntos en su índice de inteligencia: por encima de Fable 5.1 y GPT-6 Astra, y a tres de Opus 5.5, el primero. Willison anotó que era [la primera vez](https://simonwillison.net/2026/Oct/23/kimi-k31-pro/) que un modelo abierto, o a punto de serlo, llegaba tan alto.

Cuatro días después, Artificial Analysis [estrenó otra versión del índice](https://artificialanalysis.ai/articles/artificial-analysis-intelligence-index-v5), con el 60% del puntaje basado en preguntas o respuestas que no son públicas. Opus 5.5 volvió a sacar 58. Kimi bajó a 46.

<figure>
<img src="/images/blog/posts/chinese-frontier-models-closing-the-gap/two-exams-es.webp" alt="Barras con el puntaje de dos modelos en dos versiones del mismo índice. En la versión 4, Opus 5.5 saca 58 y Kimi K3.1 Pro 55. En la versión 5, Opus 5.5 saca 58 y Kimi 46." width="1600" height="900" loading="lazy" />
<figcaption>El mismo modelo, cuatro días después, con otras preguntas. Datos: <a href="https://artificialanalysis.ai/articles/artificial-analysis-intelligence-index-v5">Artificial Analysis</a>.</figcaption>
</figure>

Eso no prueba que alguien haya hecho trampa. El índice también cambió de temas, y Kimi [seguía de primero](https://www.trendingtopics.eu/artificial-analysis-index-v5-open-weight-models/) en Terminal-Bench 4.0, por delante de todos los modelos cerrados. Sebastian Raschka lo midió de otra manera: buscó cuándo había llegado un modelo cerrado al mismo nivel que Kimi K3.1 Pro tenía el día en que salieron sus pesos. La respuesta fue [64 días antes](https://sebastianraschka.com/blog/2026/how-far-behind-are-open-weight-models.html).

De ahí salen los dos meses y los ocho del comienzo. En esta carrera, ocho meses son una generación de modelos. También son menos de lo que dura un contrato anual de software.

## Los filtros se quedan en la puerta

Uno pensaría que los laboratorios chinos hacen lo contrario de Anthropic. Con GLM-5.3, Z.ai hizo algo muy parecido: primero se lo dio a socios de seguridad, después abrió la API y al final soltó los pesos. También montó su propia cacería de fallas, al estilo de Project Glasswing (el programa con el que Anthropic les presta Mythos a los que defienden sistemas), y reportó [2.436 vulnerabilidades en 269 proyectos](https://z.ai/blog/glm-5.3), la más antigua de 1981. Es un conteo de la empresa.

La diferencia viene después. Los filtros de Fable viven en los servidores de Anthropic, y para usar el modelo hay que pasar por ellos. Cuando los pesos salen, los filtros del servidor se quedan en el servidor. Nathan Lambert, que sigue estos modelos en Interconnects, escribió que ese tipo de seguridad [*"barely matters when true open-weights are coming"*](https://www.interconnects.ai/p/glm-53-how-chinese-labs-keep-stride) ("apenas importa cuando vienen pesos abiertos de verdad").

<figure>
<img src="/images/blog/posts/chinese-frontier-models-closing-the-gap/seal.webp" alt="Un guardia revisa papeles en la puerta de un depósito mientras, del otro lado de la reja, una persona corta con unas tijeras comunes el sello de una caja que ya salió." width="1400" height="933" loading="lazy" />
<figcaption>El control funciona muy bien hasta la reja.</figcaption>
</figure>

En septiembre alguien hizo la cuenta. El equipo que ataca modelos dentro de Anthropic (competencia directa de Z.ai, tenlo en cuenta) [le quitó los rechazos a una copia de GLM-5.3](https://www.anthropic.com/research/glm-5-3-and-the-spread-of-advanced-cyber-capabilities). Nunca lo habían intentado. Les costó unos 4.400 dólares de cómputo. En una de las pruebas, el modelo pasó de negarse a más del 90% de las peticiones dañinas a negarse a un 3%, casi sin perder capacidad. El mismo informe dice que GLM-5.3 construye ataques completos a un ritmo similar al de Mythos Preview, el modelo que en abril [Anthropic no quiso publicar](/es/blog/claude-mythos-the-model-too-dangerous-to-release/).

## Cuánto cuestan, y qué revisar antes de cambiarte

DeepSeek V4 Flash salió en abril a 0,14 dólares por millón de tokens de entrada (los tokens son los pedacitos de texto que lee el modelo). Fable 5 costaba 10. Son unas setenta veces menos. No es el mismo nivel, claro: la frase de Willison sobre la frontera era por la versión Pro, que cuesta 1,74. Kimi K3 llegó a 3 dólares, y su sucesor bajó a 2.

Cambiar de modelo tampoco cuesta mucho. En Hacker News, una persona contó que Fable se negó a ayudarle con una investigación, así que conectó Claude Code a Kimi K3 y siguió trabajando: [*"it took like 30 seconds"*](https://news.ycombinator.com/item?id=48988094) ("me tomó como 30 segundos"). Las instrucciones, los skills y las pruebas que armaste alrededor de tu agente siguen sirviendo. El modelo es una línea en la configuración.

<figure>
<img src="/images/blog/posts/chinese-frontier-models-closing-the-gap/swap.webp" alt="En un taller nocturno, una mecánica cambia el motor de una máquina grande como quien cambia un cartucho, con una sola mano y el café en la otra." width="1400" height="933" loading="lazy" />
<figcaption>Treinta segundos, según quien lo hizo. El resto del taller queda igual.</figcaption>
</figure>

¿Y en tu propio computador? Depende. GLM-5.3-Flash, la versión pequeña, cabe comprimida en [un Mac de 128 GB](https://thakicloud.com/tech-blog/en/llmops/glm-53-flash-320b-local), justa y despacio. La grande necesita un servidor serio. Para casi todos, "abierto" significa que hay varios proveedores que venden el mismo modelo, y que puedes irte de uno a otro.

Antes de cambiar, revisa tres cosas:

- **Lo que se calla.** Un estudio de 168 preguntas sobre temas que Beijing censura encontró que Kimi K2.5 respondió bien [el 98,8%, igual que Claude Opus 4.5](https://www.ellamind.com/blog/llm-censorship-bias-china), y que DeepSeek V3.2 falló el 81%. El país de origen te dice poco. Prueba el modelo.
- **La licencia.** "Pesos abiertos" no siempre es código abierto. La de Kimi K3 [exige un acuerdo aparte](https://simonwillison.net/2026/Jul/27/kimi-k3/) a los negocios que sirven modelos y facturan más de 20 millones de dólares al año.
- **De dónde salió.** Anthropic acusó en febrero a tres laboratorios chinos de extraer [más de 16 millones de conversaciones de Claude](https://www.anthropic.com/news/detecting-and-preventing-distillation-attacks) con unas 24.000 cuentas falsas para entrenar los suyos. Lambert cree que ese no es el factor principal de su avance.

## Lo último, a 25 de diciembre

El 23 de noviembre Z.ai lanzó GLM-5.4 y esta vez se guardó los pesos, sin dar fecha. Los publicaría [*"after completing necessary safety hardening"*](https://simonwillison.net/2026/Nov/23/glm-54/) ("después de completar el refuerzo de seguridad necesario"). Tardó un mes. Desde el 23 de diciembre [están en Hugging Face](https://huggingface.co/zai-org/GLM-5.4).

Vuelvo a junio. CSIS escribió entonces que, después de ver un modelo apagado por un control de exportaciones, cualquier empresa tiene que [contar con que vuelva a pasar](https://www.csis.org/analysis/department-commerce-restricted-access-anthropics-latest-models-what-comes-next). Con un archivo que ya está en miles de discos, eso no puede pasar. Si tu producto depende de un modelo ajeno, es una tranquilidad. Si un día ese archivo resulta peligroso y hay que recogerlo, tampoco habrá a quién llamar.

---

## Recursos

- [GLM-5.3, anuncio de Z.ai](https://z.ai/blog/glm-5.3) y [su ficha con la tabla completa](https://huggingface.co/zai-org/GLM-5.3)
- [Evaluación de DeepSeek V4 Pro](https://www.nist.gov/news-events/news/2026/05/caisi-evaluation-deepseek-v4-pro) y [de GLM-5.3 en ciberseguridad](https://www.nist.gov/news-events/news/2026/09/caisis-assessment-zais-glm-53-cyber-capabilities), de CAISI
- [Artificial Analysis Intelligence Index v5](https://artificialanalysis.ai/articles/artificial-analysis-intelligence-index-v5): qué cambió en el examen
- [How far behind are open-weight models?](https://sebastianraschka.com/blog/2026/how-far-behind-are-open-weight-models.html), de Sebastian Raschka
- [GLM-5.3 and the spread of advanced cyber capabilities](https://www.anthropic.com/research/glm-5-3-and-the-spread-of-advanced-cyber-capabilities), de Anthropic
- [GLM-5.3: How Chinese labs keep stride with the frontier](https://www.interconnects.ai/p/glm-53-how-chinese-labs-keep-stride), de Nathan Lambert
- Las notas de Simon Willison sobre [DeepSeek V4](https://simonwillison.net/2026/Apr/24/deepseek-v4/), [GLM-5.2](https://simonwillison.net/2026/Jun/17/glm-52/), [Kimi K3](https://simonwillison.net/2026/Jul/27/kimi-k3/), [Kimi K3.1 Pro](https://simonwillison.net/2026/Oct/23/kimi-k31-pro/) y [GLM-5.4](https://simonwillison.net/2026/Nov/23/glm-54/)
