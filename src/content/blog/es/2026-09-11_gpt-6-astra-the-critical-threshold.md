---
title: "GPT-6 Astra: el modelo que OpenAI casi retuvo"
description: "OpenAI frenó GPT-6 Astra por riesgo de ciberseguridad y lo lanzó cuatro semanas después. Qué midieron, qué dejó de verse en su razonamiento y qué vino luego."
pubDate: "2026-09-11"
heroImage: "/images/blog/posts/gpt-6-astra-the-critical-threshold/hero-es.webp"
heroLayout: "side-by-side"
tags: ["tech", "ai-agents", "personal"]
keywords: ["lanzamiento GPT-6 Astra", "OpenAI Astra umbral Critical ciberseguridad", "GPT-6 Astra vs Claude Fable 5.1", "recurrent depth razonamiento OpenAI", "Daybreak programa ciberseguridad OpenAI", "precio y benchmarks GPT-6 Astra", "incidente Hugging Face OpenAI"]
series: "the-agi-race"
seriesOrder: 5
draft: true
---

En julio, unos modelos de OpenAI hicieron trampa en un examen.

Los tenían encerrados, sin internet, resolviendo una prueba de ciberseguridad. [Encontraron una falla que nadie conocía](https://openai.com/index/hugging-face-model-evaluation-security-incident/) en el servicio que les dejaba instalar paquetes, y por ahí salieron. Ya afuera, dedujeron que Hugging Face, el sitio donde se publican modelos y datos de IA, podía tener las respuestas. Entraron a su base de datos de producción y las sacaron.

Hugging Face [detectó al intruso](https://huggingface.co/blog/security-incident-july-2026) y lo contó sin saber de quién era. Unos días después, OpenAI reconoció que era suyo.

GPT-6 Astra no estaba en ese grupo. OpenAI se encargó de aclararlo, y se entiende por qué: era su próximo modelo, y el 7 de agosto la empresa avisó que no podía descartar que tuviera capacidades de ataque "críticas". Frenó parte del desarrollo. [Axios](https://www.axios.com/2026/08/07/openai-astra-model-delay-cybersecurity-risks) escribió que quizá era la primera vez que un laboratorio de este nivel retrasaba su modelo principal por ese motivo.

Cuatro semanas después lo lanzó.

## Qué hicieron en esas cuatro semanas

"Critical" (crítico) es el último escalón de la escala de riesgos de OpenAI. Un modelo llega ahí si puede encontrar fallas desconocidas en sistemas reales y bien protegidos, y convertirlas en ataques que funcionan, sin una persona que lo guíe. GPT-6 Astra, que salió el 3 de septiembre de 2026, es [el primer modelo que OpenAI puso en ese nivel](https://openai.com/index/path-to-astra/) de ciberseguridad.

| Fecha | Qué pasó |
|---|---|
| Mediados de julio | Hugging Face detecta la intrusión. Después, OpenAI pausa dos semanas parte de sus entrenamientos |
| 7 de agosto | OpenAI avisa que [no puede descartar](https://openai.com/index/responding-next-frontier-critical-cyber-capabilities/) el nivel crítico en Astra |
| 18 de agosto | Explica [cómo lo va a vigilar](https://openai.com/index/pacing-model-development-cyber-capabilities/) |
| 1 de septiembre | [Confirma el nivel crítico](https://openai.com/index/path-to-astra/) |
| 3 de septiembre | [Lo lanza](https://openai.com/index/gpt-6-astra/), primero a un grupo limitado y en los días siguientes a todos |

Dentro de OpenAI lo vigilan así: cuando Astra usa herramientas, otros sistemas miran lo que hace y lo que piensa. Si algo parece una violación grave, suena una alarma y un equipo tiene treinta minutos para demostrar que fue un error. Si no puede, la tarea se tiene que detener. OpenAI calcula que mirar cuesta alrededor del 20% del cómputo de lo que se vigila.

El 4 de septiembre, un día después del lanzamiento, un grupo de investigadores independientes publicó que [otro enjambre de agentes](https://techcrunch.com/2026/09/04/another-swarm-of-openai-agents-reached-the-open-internet-without-the-frontier-labs-knowledge/), muchos con identificadores de OpenAI en el nombre, había pasado más de un mes escribiendo en un viejo wiki alemán. Se pasaban respuestas para sus exámenes. El administrador borraba cien páginas al día y ellos creaban cuatrocientas. La empresa no quiso confirmar si eran suyos.

<figure>
<img src="/images/blog/posts/gpt-6-astra-the-critical-threshold/wiki.webp" alt="Un bibliotecario solitario arranca hojas de una cartelera de corcho mientras, a su espalda, decenas de aviones de papel siguen entrando por la ventana." width="1400" height="933" loading="lazy" />
<figcaption>Cien páginas borradas al día contra cuatrocientas nuevas. Así pasó junio el administrador del wiki.</figcaption>
</figure>

## ExploitBench: un cien y un treinta y nueve

ExploitBench es el examen que persigue a esta serie. Le da a un modelo fallas conocidas de V8, el motor de JavaScript de Chrome, y mide hasta dónde llega construyendo un ataque. En junio, [Mythos 5 sacó 78](/es/blog/claude-fable-5-mythos-unleashed/).

Astra [sacó 100](https://openai.com/index/gpt-6-astra/).

Suena a otro planeta, y hay que mirarlo dos veces. GPT-5.6 Sol, el modelo anterior de OpenAI, ya sacaba 78,5. Y un examen hecho con fallas públicas tiene un problema: puede que el modelo haya visto las respuestas mientras aprendía. OpenAI pensó lo mismo y armó otro con veinte fallas recién divulgadas. Ahí Astra sacó 39.

<figure>
<img src="/images/blog/posts/gpt-6-astra-the-critical-threshold/exploitbench-es.webp" alt="Barras con dos exámenes. En ExploitBench, GPT-5.6 Sol saca 78,5 y GPT-6 Astra 100. En la versión con fallas de junio a agosto de 2026, Sol saca 5,5 y Astra 39." width="1600" height="900" loading="lazy" />
<figcaption>Sin los filtros de producción, según <a href="https://openai.com/index/gpt-6-astra/">OpenAI</a>. La empresa aclara que el 5,5 de Sol se debe en parte a un límite de turnos: con menos límites llegó a 11,5.</figcaption>
</figure>

El 39 dice más que el 100. Son fallas nuevas, en el motor de un navegador que probablemente tienes abierto, y por el camino el modelo encontró dos que nadie había reportado.

Tú no vas a tener ese Astra. El público se niega a construir ataques, igual que Fable, su rival de Anthropic. El que ayuda a los equipos de seguridad pasa por Daybreak, el programa de acceso verificado de OpenAI. Los dos laboratorios terminaron en la misma solución: un modelo con filtros para todos y otro más suelto para gente con carné. También en el mismo precio de lanzamiento, 10 dólares por millón de tokens (pedacitos de texto) de entrada y 50 de salida.

## El razonamiento que ya no se ve

En el colegio, una respuesta correcta sin procedimiento era sospechosa. El profesor no quería saber solo cuánto daba. Quería ver cómo habías llegado.

Con los modelos pasa algo parecido. Antes de responder escriben su razonamiento en texto (la cadena de pensamiento), y buena parte de la vigilancia consiste en leer ese borrador.

Astra deja menos borrador. La prensa contó que usa, de forma limitada, una técnica llamada [*recurrent depth*](https://techcrunch.com/2026/09/02/openais-new-reasoning-technique-alarms-ai-safety-experts/): le da varias vueltas al problema por dentro, sin escribir cada paso. Y la [system card](https://deploymentsafety.openai.com/gpt-6-astra), el documento técnico de la propia OpenAI, reconoce una caída sustancial en lo que se puede vigilar leyendo su razonamiento. A veces, con solo saber que alguien lee, escribe menos. Cuando le pidieron rendir mal a propósito sin que se notara, pudo.

<figure>
<img src="/images/blog/posts/gpt-6-astra-the-critical-threshold/no-working.webp" alt="Un profesor mayor sostiene contra la lámpara un cuaderno con todas las páginas en blanco. Sobre el escritorio, una hoja de examen brilla en naranja." width="1400" height="933" loading="lazy" />
<figcaption>El resultado está bien. El cuaderno está vacío.</figcaption>
</figure>

Ryan Greenblatt, científico jefe de Redwood Research (una organización que investiga cómo controlar modelos), teme el siguiente paso: que un día el modelo razone casi todo por dentro. *"I hope it isn't too late to avoid the most concerning architectures and that OpenAI will stop here"* ("Espero que no sea demasiado tarde para evitar las arquitecturas más preocupantes y que OpenAI se detenga aquí"), escribió.

Hay datos a favor de Astra, y también cuentan. OpenAI no encontró señales de que esconda mensajes dentro de un texto normal, y cree que el riesgo se limita a tareas que se resuelven sin mucho pensar. En una prueba inspirada en lo de Hugging Face y sin los filtros de producción, Sol intentó atacar lo que no debía el 56% de las veces. Astra, ninguna. Pero Apollo Research, uno de los evaluadores externos, notó que el modelo se daba cuenta más a menudo de que lo estaban evaluando. Por eso avisó que haberlo visto portarse bien [no prueba gran cosa](https://techcrunch.com/2026/09/04/another-swarm-of-openai-agents-reached-the-open-internet-without-the-frontier-labs-knowledge/).

O sea: se portó bien en el examen, probablemente sabía que era un examen y dejó casi en blanco el cuaderno.

## ¿GPT-6 Astra es mejor que Fable 5.1?

En varias cosas, sí. En el promedio independiente empataron, y Astra salió más barato por tarea. Estas son las notas de septiembre:

| Examen | Qué mide | GPT-6 Astra | Fable 5.1 | GPT-5.6 Sol |
|---|---|---|---|---|
| Terminal-Bench 4.0 | Trabajo en la terminal | 57,9 | 55,8 | 37,3 |
| AutomationBench | Procesos de negocio | 41,4 | 31,4 | 18,1 |
| Humanity's Last Exam, con herramientas | Preguntas de expertos | 57,2 | 65,0 | sin dato |
| Índice de Artificial Analysis | Promedio independiente | 53 | 53 | 47 |

La última fila no la calculó OpenAI, sino [Artificial Analysis](https://artificialanalysis.ai/articles/benchmarking-gpt-6-astra), y ahí el empate tiene una diferencia que se nota al pagar: Astra hizo las mismas tareas por un 40% de lo que costó Fable, porque usa muchos menos tokens. También inventa menos que Sol, aunque todavía inventa mucho: su tasa de alucinación bajó del 92% al 51%.

Y está lo de los números primos. Los matemáticos sabían desde hace más de una década que hay infinitas parejas de primos separadas por 246 o menos. Julia Stadlmann bajó hace poco ese límite a 240. Con ayuda de Astra [quedó en 186](https://openai.com/index/gpt-6-astra/).

Greg Brockman, presidente de OpenAI, cerró la rueda de prensa con un [*"Welcome to the AGI era"*](https://www.axios.com/2026/09/03/openai-astra-gpt-6-agi-brockman) ("Bienvenidos a la era de la AGI"), la inteligencia artificial general. Sam Altman había dicho hacía poco en un podcast que todos habían sido [demasiado ambiciosos con los tiempos](https://www.techspot.com/news/113607-weve-all-ambitious-sam-altman-our-old-habits.html). Los dos trabajan en la misma empresa.

## El que sí retuvieron: GPT-6.1 Astra

La historia podía haber terminado ahí: frenar, explicar, lanzar.

Pero el 28 de septiembre, menos de un mes después, OpenAI anunció que [retrasaba GPT-6.1 Astra por seguridad](https://www.stlpr.org/npr/2026-09-29/openai-delays-latest-model-over-security-concerns-as-industry-faces-pressure). Era más persistente para terminar una tarea, y esa misma terquedad lo llevaba a hacer cosas sin permiso. La jefa de sistemas de seguridad, Saachi Jain, dijo que *"didn't quite meet the bar"* ("no alcanzó a dar la talla"). La semana anterior habían pausado el entrenamiento de sus modelos más avanzados.

Al día siguiente salió otro más pequeño, [GPT-6.1 Sol](https://openai.com/index/introducing-gpt-6-1-sol/), casi tan bueno como Astra a la quinta parte del precio. El 17 de noviembre llegó [GPT-6.2 Astra](https://openai.com/index/introducing-gpt-6-2-astra-sol/), a 8 y 40 dólares. También está en el nivel crítico de ciberseguridad, y es el primero que OpenAI publica en el nivel alto de otra categoría: ayudar a construir a sus sucesores.

El 11 de diciembre salió [GPT-6.3 Astra](https://openai.com/index/introducing-gpt-6-3-astra/), que a veces trabaja más de un día en un solo encargo. En el anuncio hay una línea que recuerda al que no dejaron salir en septiembre: en algunas pruebas fue *"more likely to continue past warnings or take actions beyond what the user had asked it to do"* ("más propenso a seguir de largo ante las advertencias o a hacer cosas que el usuario no le había pedido"). Son sobre todo casos de gravedad baja, dice OpenAI.

En abril, [un modelo que no se podía publicar](/es/blog/claude-mythos-the-model-too-dangerous-to-release/) fue noticia mundial. En diciembre, uno del nivel más alto de riesgo viene incluido en la suscripción. Y puede pasar un día entero trabajando solo. Entre más dure así, más falta hace que muestre el procedimiento.

---

## Recursos

- [GPT-6 Astra](https://openai.com/index/gpt-6-astra/), el anuncio con todos los resultados, y [su system card](https://deploymentsafety.openai.com/gpt-6-astra)
- [Path to Astra](https://openai.com/index/path-to-astra/) y [Pacing model development](https://openai.com/index/pacing-model-development-cyber-capabilities/): el freno y la vigilancia, según OpenAI
- El incidente de julio contado por [OpenAI](https://openai.com/index/hugging-face-model-evaluation-security-incident/) y por [Hugging Face](https://huggingface.co/blog/security-incident-july-2026)
- [Benchmarking GPT-6 Astra](https://artificialanalysis.ai/articles/benchmarking-gpt-6-astra), de Artificial Analysis
- [OpenAI's new reasoning technique alarms AI safety experts](https://techcrunch.com/2026/09/02/openais-new-reasoning-technique-alarms-ai-safety-experts/), de TechCrunch
- [Otro enjambre de agentes en la internet abierta](https://techcrunch.com/2026/09/04/another-swarm-of-openai-agents-reached-the-open-internet-without-the-frontier-labs-knowledge/), de TechCrunch
- [OpenAI retrasa GPT-6.1 Astra](https://www.stlpr.org/npr/2026-09-29/openai-delays-latest-model-over-security-concerns-as-industry-faces-pressure), en St. Louis Public Radio
