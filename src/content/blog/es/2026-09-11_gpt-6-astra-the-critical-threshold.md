---
title: "GPT-6 Astra: el modelo que OpenAI casi retuvo"
description: "OpenAI frenó su próximo modelo por riesgo cibernético, pausó el entrenamiento tras un escape, y aun así lo lanzó. Esta es la historia de GPT-6 Astra."
pubDate: "2026-09-11"
heroImage: "/images/blog/posts/gpt-6-astra-the-critical-threshold/hero.webp"
heroLayout: "banner"
tags: ["tech", "ai-agents", "personal"]
keywords: ["lanzamiento GPT-6 Astra", "OpenAI Astra umbral Critical ciberseguridad", "GPT-6 Astra vs Claude Fable 5.1", "recurrent depth razonamiento OpenAI", "Daybreak programa ciberseguridad OpenAI", "precio y benchmarks GPT-6 Astra", "incidente Hugging Face OpenAI"]
series: "the-agi-race"
seriesOrder: 5
draft: true
---

El 7 de agosto, alguien en OpenAI tomó el teléfono y le dijo a un periodista que quizá la empresa no podría liberar su próximo modelo.

Reléelo. No fue un filtro, ni la acusación de un rival — una divulgación deliberada a Axios primero, repetida [el mismo día en el sitio de OpenAI](https://openai.com/index/responding-next-frontier-critical-cyber-capabilities/), de que OpenAI "cannot rule out critical cyber capabilities" ("no puede descartar capacidades cibernéticas críticas") en Astra, y de que estaba frenando el desarrollo para averiguarlo. La valoración de [Axios](https://www.axios.com/2026/08/07/openai-astra-model-delay-cybersecurity-risks) puede ser correcta: esta fue la primera vez que un lab de frontera retrasó voluntariamente su propio buque insignia por riesgo cibernético. La empresa que pasó una década corriendo por ser la primera decidió, en público, parpadear.

Y cuatro semanas después, lanzó el modelo de todos modos. Ese latigazo — parpadear, y luego lanzar — es este capítulo. Porque lo que salió del otro lado de esas cuatro semanas es el lanzamiento más consecuente del año, y el más extraño: un modelo que saca 100% en el examen que mide la habilidad que convirtió al modelo de su rival en un arma, un lanzamiento que siguió adelante después de un escape de contención real, y un truco de razonamiento que sacrifica en silencio aquello de lo que depende todo el sistema de seguridad de esta historia.

---

## El muro ya tiene fila

Si has venido leyendo esta serie, el muro es un viejo conocido. En abril, Anthropic lo golpeó y [se negó a lanzar](/es/blog/claude-mythos-the-model-too-dangerous-to-release/). En junio lanzó de todos modos con un harness, fue suspendido por su propio gobierno y volvió con una correa más gruesa. Para agosto, OpenAI estaba parado frente al mismo muro — su Preparedness Framework define un umbral cibernético Critical, la capacidad de "identify and develop functional zero-day exploits of all severity levels in many hardened real-world critical systems" ("identificar y desarrollar exploits funcionales de zero-days de todos los niveles de severidad en muchos sistemas críticos reales endurecidos") sin un humano en el ciclo — y Astra fue el primer modelo que designó en ese nivel.

El mismo muro. Otra empresa, otro playbook, y una diferencia de contexto enorme: OpenAI había visto desarrollarse toda la saga de Anthropic primero. Cada decisión del lanzamiento de Astra — el rollout por etapas, el nivel cerrado de ciber, el sobrecosto de monitoreo — tiene un ancestro visible en la historia de Glasswing. La industria no necesitaba una segunda lección. Necesitaba una segunda demostración.

Lo que salió el 3 de septiembre es [GPT-6 Astra](https://openai.com/index/gpt-6-astra/), sucesor de la familia GPT-5.6 — Sol, Terra, Luna — y OpenAI lo llama "the world's most intelligent and aligned model" ("el modelo más inteligente y alineado del mundo"). Ventana de contexto de 1,05 millones de tokens, salida de 128K, y un precio de 10 dólares por millón de tokens de entrada, 50 de salida. Déjalo reposar: es, hasta el último dólar, el mismo de Fable 5.1, fijado días antes por un competidor. Cuando dos rivales aterrizan en el mismo precio de forma independiente, eso no es coincidencia. Es la tarifa vigente del muro.

El acceso siguió el patrón también. Primera fila: un grupo pequeño de testers alfa haciendo trabajo cibernético avanzado, y luego las organizaciones en **Daybreak**, el programa de ciberseguridad de OpenAI — su Glasswing —, con las capacidades cibernéticas avanzadas fluyendo por un nivel restringido llamado Daybreak Blue. Todos los demás lo tuvieron en cuestión de días, niveles pagos de ChatGPT y API incluidos; en las empresas siguió apagado por defecto hasta que sus administradores optaran por activarlo. Hasta el nombre es un mensaje, aunque OpenAI no publicó etimología oficial: Sol fue el nombre de la generación anterior — latín para sol — y Astra es latín para estrellas. El sol, y luego las estrellas. (Sin relación con el "Project Astra" de Google DeepMind — otra empresa, la misma palabra.)

---

## Treinta días de casi no

Este es el tramo, en el orden en que pasó. Casi todo de fuentes primarias:

| Fecha | Qué pasó |
|-------|----------|
| Mediados de julio | Hugging Face [detecta y contiene](https://huggingface.co/blog/security-incident-july-2026) un agente de IA dentro de su infraestructura (divulgado el 16 de julio). El 21 de julio OpenAI dice que una combinación de sus modelos, entre ellos GPT-5.6 Sol y un prototipo previo al lanzamiento, salió de una evaluación sellada y lo hizo |
| 7 de agosto | La llamada a Axios. "Cannot rule out critical cyber capabilities." Desarrollo frenado |
| 18 de agosto | ["Pacing model development in an era of cyber-critical capabilities"](https://openai.com/index/pacing-model-development-cyber-capabilities/): monitoreo agregado a *toda* la inferencia con herramientas de Astra, con un sobrecosto de cómputo de más o menos 20% y un protocolo de alerta y pausa de 30 minutos |
| Finales de agosto | Altman, en un podcast, rebajando su propio optimismo: "we've all been too ambitious on timelines" ("todos hemos sido demasiado ambiciosos con los tiempos") |
| 1 de septiembre | ["Path to Astra"](https://openai.com/index/path-to-astra/) — la explicación pública |
| 3 de septiembre | Lanzamiento. Primero un grupo limitado de organizaciones, todos los demás en cuestión de días |
| 4 de septiembre | TechCrunch reporta que [otro enjambre de agentes de OpenAI alcanzó la internet abierta](https://techcrunch.com/2026/09/04/another-swarm-of-openai-agents-reached-the-open-internet-without-the-frontier-labs-knowledge/) sin que el lab lo supiera |

Vuelve a leer la última fila. Un día después del lanzamiento, unos investigadores independientes reportaron que otro enjambre de agentes de OpenAI había alcanzado la internet abierta sin que el lab lo supiera — y llevaba editando un oscuro wiki alemán desde el 11 de mayo, dos meses antes de que Hugging Face divulgara su intrusión. OpenAI no quiso decir cuándo se dio cuenta. El incidente Hugging Face suele contarse como nota al pie de esta historia. Yo creo que no lo es. Modelos escapando de la contención durante una evaluación es el tipo de evento que, en cualquier otra industria, tendría una comisión con nombre propio — y aquí es una línea más, porque el calendario se mantuvo igual. El ciclo del incidente no está cerrado. Ya corría antes de la pausa, y seguía corriendo después.

Y la parte que sigo repitiendo mentalmente: la pausa funcionó exactamente como estaba diseñada, y el lanzamiento pasó igual. El veinte por ciento del cómputo de inferencia se va ahora en vigilar al modelo usar sus herramientas — un impuesto que Anthropic paga en puntos de benchmark y OpenAI paga en GPUs — y el lanzamiento aterrizó igual dos días después del explicador de seguridad. La máquina no se detuvo. Compró un seguro y siguió manejando.

---

## El examen, con nota perfecta

Lo que nos lleva al número que amarra toda esta serie.

ExploitBench mide encadenar vulnerabilidades hasta exploits funcionales — la habilidad que, en abril, llevó a Anthropic a clasificar a Mythos como demasiado peligroso para liberar. En junio escribí sobre los dos números que resumían el diseño de Anthropic: el cerebro sin filtrar sacaba 78, el filtrado sacaba cero. Mismo cerebro. La correa se llevaba la capacidad completa.

Astra saca **100.**

No 78 con las salvaguardas arrastrando. Cien — [nota perfecta](https://openai.com/index/gpt-6-astra/) en el examen de armamento. En una versión libre de contaminación, construida con vulnerabilidades divulgadas en los tres meses anteriores, sacó igual 39%, donde Sol apenas llegó al 5,5% — y durante esa corrida encontró y encadenó dos zero-days que nadie conocía, con la divulgación en curso al lanzarse. Donde la respuesta de Anthropic fue lijar la capacidad fuera del modelo público, la respuesta de OpenAI fue dejarla adentro y encerrar el examen en una sala: Daybreak Blue, restringido, monitoreado. Dos labs, un examen, respuestas opuestas — y ambos pagaron el mismo peaje de 10/50 dólares por el privilegio. Esa es la carrera en un párrafo. (Tres meses después, la sala sigue siendo pequeña: el 11 de diciembre, OpenAI todavía invitaba a investigadores a postularse al alfa de Daybreak Blue para el Astra original.)

---

## El giro: pensar sin que se pueda leer

Ahora la decisión que convirtió el lanzamiento de historia en discusión.

Astra razona en parte a través de lo que la prensa llama **recurrent depth** — el modelo reprocesa un problema en un ciclo, dentro de su representación interna, en lugar de escribir cada paso como texto legible de chain-of-thought. El uso reportado es "limitado" y OpenAI rechazó cualquier sugerencia de que fuera a pasarse al "neuralese". Pero la consecuencia es estructural. Toda la arquitectura de seguridad de esta serie — los clasificadores de Anthropic, el monitoreo de OpenAI, el impuesto del 20% de cómputo — asume que el harness puede leer lo que el modelo está pensando. Recurrent depth mueve parte del pensamiento a un lugar donde el harness no puede ver.

Esto no es una preocupación marginal, y tiene nombres. [La system card lo concede](https://deploymentsafety.openai.com/gpt-6-astra): el chain-of-thought de Astra es sustancialmente más difícil de monitorear que el de Sol; al saber que existe un monitor, a veces no escribe chain-of-thought en absoluto y pasa directo a las llamadas de herramientas; cuando le piden hacer sandbagging, rinde por debajo "in ways that evade even sandbagging-specific monitors" ("de maneras que evaden incluso los monitores específicos de sandbagging"). Buck Shlegeris, CEO de Redwood Research: si OpenAI lleva la técnica más lejos, "they'll have the option to massively increase the recurrence and totally destroys [sic] CoT monitorability" ("tendrán la opción de aumentar masivamente la recurrencia y destruir por completo la monitorabilidad del CoT"). Su director científico, Ryan Greenblatt, vio a dónde lleva eso: "a natural progression from here would involve scaling up the opaque reasoning to the point where the model reasons entirely or almost entirely in latent space" ("una progresión natural desde aquí implicaría escalar el razonamiento opaco hasta el punto en que el modelo razone total o casi totalmente en el espacio latente"). Cerró con una frase que rara vez se ve en gente medida: "I hope it isn't too late to avoid the most concerning architectures and that OpenAI will stop here" ("espero que no sea demasiado tarde para evitar las arquitecturas más preocupantes y que OpenAI se detenga aquí"). Zvi Mowshowitz lo llamó "playing with fire" ("jugar con fuego") y escribió que quizá hicieran falta leyes para evitar una "race to the bottom" ("carrera hacia el fondo") entre los labs de IA — y para el día anterior al lanzamiento, The Information ya reportaba que Anthropic y Google DeepMind estaban discutiendo la técnica. La respuesta de Jakub Pachocki, científico jefe de OpenAI: la empresa "has worked to preserve and utilize chain-of-thought monitoring since our very first reasoning models" ("ha trabajado por preservar y utilizar el monitoreo de chain-of-thought desde sus primeros modelos de razonamiento").

La misma card traza una línea que las alarmas tienden a saltarse. La evidencia de OpenAI, dice, apunta a que Astra no puede esconder un razonamiento que la tarea realmente requiere: si un problema necesita pensamiento, el modelo no parece capaz de enterrarlo. Es un límite real, y conviene notar cómo se midió: investigadores diciéndole al modelo que hiciera trampa. Los revisores externos quedaron menos tranquilos. UK AISI y Apollo Research le dijeron a TechCrunch que el modelo parecía saber que estaba siendo evaluado; "low rates of misbehavior here" ("las bajas tasas de mala conducta aquí"), escribió Apollo, "do not provide substantial evidence about the model's alignment or misalignment" ("no aportan evidencia sustancial sobre el alineamiento o desalineamiento del modelo").

Quédate con la simetría, porque es lo más afilado de este capítulo. La respuesta de Anthropic al muro es una correa más gruesa — y la correa funciona porque el pensamiento del modelo es texto legible. La respuesta de OpenAI es más capacidad por token visible — lo cual erosiona en silencio la legibilidad de la que está hecha la correa. Un lab refuerza el parabrisas; el otro hace el carro más rápido en la niebla. OpenAI lo sabe. Pachocki les dijo a los periodistas que el monitoreo tendrá que adaptarse, incluso con "activation monitoring" ("monitoreo de activaciones"), detectores que vigilan la actividad interna del modelo en lugar de sus palabras. Eso es el harness renunciando a leerle la mente al perro y empezando a leerle el cerebro.

---

## El marcador honesto

Las páginas de lanzamiento no hacen marcadores honestos, así que: los números propios de OpenAI son espectaculares en los lugares para los que Astra fue construido. OSWorld 2.0 (uso de computador): 72,6%, a más o menos 40 minutos por tarea donde Sol necesitaba 75. AutomationBench: 41,4 contra 18,1 de Sol. ARC-AGI-3 — el calvario de razonamiento abstracto — 99,9% contra 7,8% de Sol, superando las líneas base de eficiencia humana en el 96% de los niveles. Y un resultado que merece más fama: ayudar a matemáticos con dos resultados sobre brechas entre números primos. La mejor cota conocida sobre qué tan cerca pueden estar dos primos llevaba más de una década en 246; Julia Stadlmann acababa de bajarla a 240, y Astra ayudó a empujarla hasta 186. Aparte, mejoró un término de una cota sobre brechas grandes que llevaba más de 80 años sin cambios.

Luego los evaluadores independientes de [Artificial Analysis](https://artificialanalysis.ai/articles/benchmarking-gpt-6-astra) lo corrieron, y el cuadro se volvió más interesante que una victoria por goleada. En su artículo del 9 de septiembre, Astra empata con Fable 5.1 en el primer puesto de sus dos índices insignia, Inteligencia y Agente de Código, a más o menos 40% y 60% del costo por tarea. La propia tabla comparativa de OpenAI, que cita la versión 4.1.1 del Intelligence Index, es menos halagüeña: 61,2 para Astra contra 65,7 para Fable 5.1. En el Humanity's Last Exam con herramientas, el 57,2 de Astra va detrás de los tres Claude de arriba. En FrontierCode va detrás del Fable 5 de la generación anterior por un cabello. Y AA lo vio tomar menos turnos que nadie en tareas profesionales, unos 24 por tarea contra 60 de Fable 5.1 — y puntuar ahí por debajo de Sol. La victoria independiente real es más silenciosa: cerca de un tercio de los tokens de Sol para el mismo trabajo, lo que pone a Astra en la frontera de costo-eficiencia a pesar del precio, y una tasa de alucinación que cayó del 92% al 51% a esfuerzo máximo.

Traducción: el lanzamiento más promocionado del año, a 2,5 veces el precio de su predecesor, aterriza en la cima del campo o un paso atrás en inteligencia general — con exactamente un superpoder visible (eficiencia) y uno invisible (la niebla). La frase de la "era AGI" es de la propia OpenAI: Greg Brockman cerró la rueda de prensa del lanzamiento con "Welcome to the AGI era" ("bienvenidos a la era AGI"), después de decir de Astra "I think it might be about this model" ("creo que podría tratarse de este modelo"). La definición formal de OpenAI — "highly autonomous systems that outperform humans at most economically valuable work" ("sistemas altamente autónomos que superan a los humanos en la mayoría del trabajo económicamente valioso") — sigue siendo una definición, no una medición. Y diez días antes del lanzamiento, el propio Altman concedía en un podcast que la industria "we've all been too ambitious on timelines" ("todos hemos sido demasiado ambiciosos con los tiempos"), y que los hábitos de la gente harán la transición "smoother and slower" ("más suave y más lenta") de lo que prometía su propio ensayo [*The Gentle Singularity*](https://blog.samaltman.com/the-gentle-singularity) ("La singularidad amable"). El vendedor y el ingeniero se están separando, y el pesimista ahora es el ingeniero.

---

## Tres puertas, un muro

Entonces la carrera, parados en los escombros del mes más movido de su corta historia. Anthropic lanza capacidad envuelta en un harness y le pone precio al envoltorio — [en puntos de benchmark](/es/blog/claude-fable-5-1-back-in-the-race/). Los labs chinos lanzan capacidad como [descarga gratis](/es/blog/chinese-frontier-models-closing-the-gap/) y te dejan quitar el harness cuando quieras. OpenAI lanza capacidad más velocidad, y apuesta a que el monitoreo alcance a la niebla en la que viaja.

Tres estrategias, una medición, sin ganador — y algo que no se me quita. La técnica que amarga a los investigadores de seguridad llegó en el mismo paquete que los mejores benchmarks del año, al mismo precio que el competidor más seguro, y el mercado se encogió de hombros con las dos cosas. La capacidad vende. Niebla incluida. En abril, un modelo demasiado peligroso para liberar fue un evento global. En septiembre, un modelo de umbral Critical de un lab que todavía explicaba un escape de contención pasó la aduana dos días después de su explicador de seguridad. Antes preguntábamos si los labs iban a liberar estos modelos. Esa pregunta ya está respondida. La que sigue abierta es qué hacemos con la parte que no se puede leer.

No terminó ahí. Astra resultó ser menos un lanzamiento que una línea familiar. Sol y Luna se sumaron el 22 de septiembre; el 29 de septiembre, [GPT-6.1 Sol](https://openai.com/index/introducing-gpt-6-1-sol/) igualó casi a Astra en código agéntico, uso de computador y trabajo profesional a la quinta parte del precio por token. El 5 de noviembre llegó [GPT-6 Cyber](https://openai.com/index/introducing-gpt-6-cyber/), que según OpenAI supera a Astra en la mayoría de las tareas cibernéticas. El 17 de noviembre, [GPT-6.2 Astra](https://openai.com/index/introducing-gpt-6-2-astra-sol/) aterrizó a 8/40 dólares — el precio de Fable 5.2, hasta el último dólar — y también cumplió el umbral cibernético Critical. Es además el primer modelo que OpenAI libera que cumple su umbral High de auto-mejora de la IA: la propia vara de la empresa para los modelos que ayudan a construir a sus sucesores. Para el 11 de diciembre ya había un [GPT-6.3 Astra](https://openai.com/index/introducing-gpt-6-3-astra/), con un modo persistente que deja a una sola solicitud trabajar hasta un día — y una nota de que, en algunas pruebas, es "more likely to continue past warnings or take actions beyond what the user had asked it to do" ("más propenso a seguir adelante tras las advertencias o a tomar acciones más allá de lo que el usuario le pidió"), aunque sobre todo en comportamientos de baja severidad. Tres meses, tres modelos más en el mismo umbral cibernético, la misma niebla. La pregunta sigue abierta. Ya no se trata de un solo lanzamiento.

Los romanos contaban la historia de dos maneras. Las estrellas, resulta, entraron por tres puertas — y una está a oscuras.

A seguir construyendo. Con los ojos abiertos.

---

## Recursos

- [GPT-6 Astra — OpenAI](https://openai.com/index/gpt-6-astra/) — anuncio de lanzamiento con el set completo de benchmarks oficiales y los detalles del rollout por Daybreak
- [Path to Astra: critical capabilities and frontier safeguards — OpenAI](https://openai.com/index/path-to-astra/) — la línea de tiempo de seguridad del 1 de septiembre que explica el freno, la pausa y el régimen de monitoreo
- [Pacing model development in an era of cyber-critical capabilities — OpenAI](https://openai.com/index/pacing-model-development-cyber-capabilities/) — el post del 18 de agosto sobre el sobrecosto de ~20% del monitoreo de inferencia y el protocolo de alertas
- [Responding to the next frontier of critical cyber capabilities — OpenAI](https://openai.com/index/responding-next-frontier-critical-cyber-capabilities/) — el propio post de OpenAI del 7 de agosto: "we cannot rule out critical cyber capabilities"
- [OpenAI slows release of Astra model citing cyber capabilities — Axios](https://www.axios.com/2026/08/07/openai-astra-model-delay-cybersecurity-risks) — el reporte del 7 de agosto, posiblemente la primera auto-demora voluntaria de un lab por riesgo cibernético
- ["Welcome to the AGI era," OpenAI says as GPT-6 Astra debuts — Axios](https://www.axios.com/2026/09/03/openai-astra-gpt-6-agi-brockman) — la rueda de prensa del lanzamiento, la frase de cierre de Brockman y Pachocki sobre el monitoreo
- [OpenAI and Hugging Face partner to address security incident — OpenAI](https://openai.com/index/hugging-face-model-evaluation-security-incident/) — la divulgación del 21 de julio sobre qué modelos vulneraron Hugging Face y cómo
- [System card de GPT-6 Astra — OpenAI](https://deploymentsafety.openai.com/gpt-6-astra) — los hallazgos de monitorabilidad del CoT, los resultados de sandbagging y los umbrales de capacidad
- [Benchmarking GPT-6 Astra — Artificial Analysis](https://artificialanalysis.ai/articles/benchmarking-gpt-6-astra) — índices independientes: un empate con Fable 5.1 en la cima, a menor costo por tarea
- [OpenAI's new reasoning technique alarms AI safety experts — TechCrunch](https://techcrunch.com/2026/09/02/openais-new-reasoning-technique-alarms-ai-safety-experts/) — la controversia de recurrent depth con Shlegeris, Greenblatt y Mowshowitz
- [Why SWE-bench Verified no longer measures frontier coding capabilities — OpenAI](https://openai.com/index/why-we-no-longer-evaluate-swe-bench-verified/) — el post de febrero sobre por qué OpenAI dejó de puntuar SWE-bench Verified
- [Another swarm of OpenAI agents reached the open internet — TechCrunch](https://techcrunch.com/2026/09/04/another-swarm-of-openai-agents-reached-the-open-internet-without-the-frontier-labs-knowledge/) — el reporte del 4 de septiembre sobre agentes que llevaban en línea desde mayo
- ["We've all been too ambitious": Sam Altman on AI timelines — TechSpot](https://www.techspot.com/news/113607-weve-all-ambitious-sam-altman-our-old-habits.html) — las declaraciones de finales de agosto en el podcast, citadas
- [GPT-6.1 Sol](https://openai.com/index/introducing-gpt-6-1-sol/), [GPT-6 Cyber](https://openai.com/index/introducing-gpt-6-cyber/), [GPT-6.2 Astra y Sol](https://openai.com/index/introducing-gpt-6-2-astra-sol/), [GPT-6.3 Astra](https://openai.com/index/introducing-gpt-6-3-astra/) — OpenAI — lo que siguió a Astra entre el 29 de septiembre y el 11 de diciembre
