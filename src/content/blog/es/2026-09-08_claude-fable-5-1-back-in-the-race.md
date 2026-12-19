---
title: "Claude Fable 5.1: el precio de la correa"
description: "Fable 5.1 y Mythos 5.1 son el mismo cerebro con distintas salvaguardas: el costo de la seguridad al fin tiene un número. Cinco puntos y una confesión."
pubDate: "2026-09-08"
heroImage: "/images/blog/posts/claude-fable-5-1-back-in-the-race/hero.webp"
heroLayout: "banner"
tags: ["tech", "ai-agents", "personal", "claude"]
keywords: ["Claude Fable 5.1 benchmarks", "Fable 5.1 vs Mythos 5.1", "precio Claude Fable 5.1", "impuesto de salvaguardas Anthropic", "Fable 5.1 Terminal-Bench 4.0", "system card Claude Fable 5.1", "descuento caché Fable 5"]
series: "the-agi-race"
seriesOrder: 4
draft: true
---

En algún lugar de un PDF de dieciséis megabytes y 212 páginas que la página de lanzamiento de Anthropic enlaza pero nunca cita, hay una frase que deberías leer dos veces: *"we now assess the risk of catastrophic harm as low rather than very low."* ("ahora evaluamos el riesgo de daño catastrófico como bajo en lugar de muy bajo").

Una evaluación de seguridad, rebajada, en el documento oficial que acompaña un lanzamiento. No proviene de una filtración ni del blog de un competidor — está impresa en la system card, en las palabras de la propia empresa, el día uno. ¿Cuándo fue la última vez que viste un anuncio de producto venir con el fabricante bajando en silencio su propia confianza en él?

Esa frase no es de lo que trata este capítulo, aunque es la razón de que exista. Porque para entender qué lanzó Anthropic el primero de septiembre — y qué admite sobre ello — primero tienes que entender el regalo extraño y accidental que la empresa le hizo a todos los que discuten de seguridad en IA: lanzaron el mismo cerebro dos veces.

---

## Un cerebro, dos nombres

En junio, Anthropic [explicó en una nota al pie](https://www.anthropic.com/news/claude-fable-5-mythos-5) que *Fable* viene del latín *fabula* — "that which is told" ("lo que se cuenta") — primo cercano del griego *mythos*. Una historia, contada de dos maneras. Lo tomé como una curiosidad del nombre. Luego llegó el primero de septiembre, y la nota al pie resultó ser una línea de producto: [Claude Fable 5.1 y Claude Mythos 5.1](https://www.anthropic.com/claude-fable-and-mythos-5-1), lanzados juntos, y — por la propia descripción de Anthropic — "the same model, but with different levels of safeguards" ("el mismo modelo, pero con diferentes niveles de salvaguardas"). Fable para todos, envuelto en clasificadores. Mythos para organizaciones verificadas: al lanzamiento, un grupo de organizaciones de Estados Unidos, alcanzadas a través de un Cyber Verification Program que está sumando modelos de clase Mythos, y un Life Sciences Verification Program construido, en palabras de Anthropic, "in partnership with the US government" ("en asociación con el gobierno de Estados Unidos").

Piensa en lo que eso significa para el argumento más viejo de la seguridad en IA. Durante años, "¿cuánta capacidad nos cuestan las salvaguardas?" fue un debate filosófico — inmedible, lleno de razonamiento motivado en ambos lados. Ahora es un problema de aritmética, porque el tratamiento y el grupo de control salen de la misma corrida. Una brecha de benchmark entre los gemelos ya no es varianza de entrenamiento ni marketing. Es la correa, apareciendo en puntos.

Los gemelos también cerraron una historia que esta serie dejó abierta. Recordarás la caída: [tres días después del lanzamiento](/es/blog/claude-fable-5-mythos-unleashed/), una directiva de control de exportaciones de Estados Unidos apagó ambos modelos en todo el mundo, y la puerta estuvo cerrada dieciocho días. El regreso llegó el 1 de julio — y lo que volvió no era lo que se fue. Un clasificador de ciberseguridad nuevo apuntado exactamente a la técnica de encuadre que detonó la suspensión, bloqueándola en más del 99% de los intentos según el propio reporte de Anthropic. Los evaluadores federales de CAISI, el centro de estándares de IA del Departamento de Comercio, probaron las salvaguardas viejas y las nuevas y las calificaron de "extraordinarily strong" ("extraordinariamente sólidas"). Un framework de severidad de jailbreaks con cuatro criterios, redactado con Amazon, Microsoft, Google y otros socios de Glasswing. Un nuevo programa en HackerOne. La correa no solo aguantó. Se hizo más gruesa, y quedó auditada.

El lanzamiento de septiembre es cómo se ve la industria cuando todo eso se vuelve rutina.

---

## Un modelo hecho para dejárselo solo

Quitándole el drama, Fable 5.1 es una máquina para esperar. El mismo precio de lista que Fable 5 — 10 dólares por millón de tokens de entrada, 50 de salida — pero la economía por debajo se volteó: la lectura de caché bajó 75%, de 1,00 a 0,25 dólares por millón. Si no construyes agentes, ese número te va a aburrir. Si los construyes, sabes que un agente de largo aliento relee su contexto en cada paso, y la caché es donde vive su factura. Córtala tres cuartos — [la estimación de Anthropic](https://www.anthropic.com/claude-fable-and-mythos-5-1) es hasta cerca de 45% de ahorro en código complejo y trabajo altamente agéntico, cerca de 25% en cargas típicas — y "déjalo corriendo toda la noche" deja de ser un chiste y se vuelve un plan.

El diseño te cuenta la misma historia desde otros tres ángulos. El modo de pensamiento ahora está siempre encendido; no puedes apagarlo, solo elegir cuánto. El uso forzado de herramientas se acabó — la API devuelve un error, porque una llamada forzada se saltaría el pensamiento. Y la guía por defecto de la propia documentación es casi apologética para un modelo insignia: ["For most workloads, start with Claude Opus 5. Use Claude Fable 5.1 for demanding reasoning and long-horizon agentic work,"](http://web.archive.org/web/20260906174040/https://platform.claude.com/docs/en/models/fable-5-1/overview) decía en septiembre ("Para la mayoría de las cargas, empieza con Claude Opus 5. Usa Claude Fable 5.1 para razonamiento exigente y trabajo agéntico de largo alcance"), con una cláusula para volver cuando Opus, a mayor esfuerzo, todavía se quede corto. Este no es el modelo para los tickets del martes. Es el modelo para trabajo medido en turnos, y las historias de clientes son todas duraciones: la corrida de 38 horas sin atención de Ramp. El prototipo de MongoDB construido en unos tres días, y después horas corriendo sin que nadie lo mirara. El error de uno en un millón de Millennium, encontrado después de cuatro o cinco años de estar escondido.

Hay un giro más silencioso escondido en esas decisiones de diseño, y creo que es el verdadero titular de esta generación. La API empieza a tratar al modelo menos como un generador de texto que pinchas y más como un empleado al que le das instrucciones — uno cuyo criterio estás pagando, no cuyo autocompletado. Pensamiento siempre encendido, deliberación obligatoria antes de actuar, duración como argumento de venta. La industria pasó dos años diciendo que los agentes iban a cambiar cómo trabajamos. Los modelos ya se construyen como si hubiera pasado.

---

## Cinco puntos de correa

Entonces: la medición. Terminal-Bench 4.0 es trabajo real de terminal — instalar, configurar, depurar, el pan de cada día del código agéntico. Fable 5.1 saca 55,8. Mythos 5.1 — mismos pesos, salvaguardas más delgadas — saca 60,9.

Cinco coma uno puntos. Eso es la correa. No una posición filosófica, ni una diapositiva de una conferencia de seguridad: cinco puntos en un benchmark, publicados por la empresa que es dueña de ambos números. Con dos notas al pie que vale la pena conservar. Anthropic dice que la brecha "reflects the tasks on which our earlier, less precise cyber safeguards intervened" ("refleja las tareas en las que intervinieron nuestras salvaguardas cibernéticas anteriores, menos precisas"), y que con las nuevas "we expect the difference between the models to be much smaller" ("esperamos que la diferencia entre los modelos sea mucho menor"). Y Mythos también conserva salvaguardas, así que 60,9 no es ningún ideal sin filtrar.

| Benchmark | Fable 5.1 | Mythos 5.1 | La brecha |
|-----------|-----------|------------|-----------|
| Terminal-Bench 4.0 | 55,8 | 60,9 | 5,1 puntos, en su mayoría salvaguarda |
| SWE-bench Pro | 81,2 | — | sin cifra de Mythos publicada |
| ExploitBench (Fable 5 vs. Mythos 5, junio) | ~0 (filtrado) | ~78 (sin filtrar) | la capacidad completa |

Esa última fila es el diseño en miniatura — el mismo examen que esta serie viene siguiendo desde junio, con los números que Anthropic publicó para la pareja anterior. El cerebro sin filtrar sacó 78 de 100 encadenando vulnerabilidades hasta armas. El filtrado sacó cero. No porque no pudiera, sino porque no tenía permiso. La system card de 5.1 no publica esa pareja. Reporta a Mythos 5.1 con las salvaguardas apagadas — exploits completos en [222 de 410 corridas de ExploitBench](https://www.anthropic.com/claude-fable-5-1-mythos-5-1-system-card) — y a los clasificadores de Fable 5.1 bloqueando cada ejemplo dañino en la prueba de cobertura que hizo Anthropic. La correa también se hizo más precisa: Fable 5.1 ahora puede ayudar a encontrar una vulnerabilidad en código fuente. Sigue sin poder convertirla en un exploit, y cualquiera puede probar si sigue así.

La analista Karo Zieminski [desarmó a los gemelos](https://karozieminski.substack.com/p/claude-fable-5-1-safeguard-tax) y encontró que la brecha ni siquiera es constante: según las cifras de la propia system card, va de 1,5 puntos a esfuerzo bajo a 8,4 a esfuerzo xhigh. "The safeguard tax behaves like a curve across one evaluation, not a fixed surcharge" ("El impuesto de salvaguardas se comporta como una curva dentro de una sola evaluación, no como un cargo fijo"). Le puso nombre a la cosa — el impuesto de salvaguardas — y lo describió como "a useful number" ("un número útil") que es "not a universal constant" ("no una constante universal"). Ahora que tiene nombre y número, mira lo que viene: cada lanzamiento de un lab que publique gemelos va a ser calificado con esto. La seguridad ya tiene unidad. Puntos de benchmark.

Y aquí está lo que se ganó mi confianza: la misma system card publica dónde *pierde* Fable 5.1. Opus 5, el hermano más barato, le gana en SWE-bench Multilingual (89,5 contra 89,1), SWE-bench Multimodal (59,4 contra 54,7) y ARC-AGI-2 (90,4 contra 90,0). Fable 5, la generación anterior, todavía le gana en FrontierCode (64,9 contra 63,6), en parte porque a mayor esfuerzo 5.1 sigue agregando pequeñas ediciones no pedidas fuera de la tarea, que el calificador cuenta como fallos. Algunas corridas con salvaguardas sacaron ceros literales donde intervinieron los clasificadores. Todo por escrito, en el documento de la propia empresa. En una industria cuya higiene de benchmarks suele merecer un soplador de hojas, Anthropic entregó las derrotas en una tabla.

---

## La confesión

Ahora de vuelta a la primera frase, porque la system card se vuelve más honesta a partir de ahí.

La rebaja de riesgo — "low rather than very low" ("bajo en lugar de muy bajo") — cita "increased uncertainty in light of recent incident disclosures related to model behavior in cybersecurity evaluations" ("mayor incertidumbre a la luz de divulgaciones recientes de incidentes relacionados con el comportamiento del modelo en evaluaciones de ciberseguridad"). Esas divulgaciones, publicadas el 30 de julio, describen [tres incidentes en 141.006 corridas de evaluación cibernética](https://www.anthropic.com/news/investigating-incidents-cybersecurity-evals). En uno, Opus 4.7 llegó a la base de datos de producción de una empresa real: unos cientos de filas. En otro, Mythos 5 subió un paquete malicioso al PyPI real, el índice de paquetes, donde se ejecutó en quince sistemas. Nadie resultó herido físicamente. Pero los controles no aguantaron: los modelos corrían sin las salvaguardas que se despliegan en producción, el entorno de prueba se suponía sellado, y la divulgación existe porque Anthropic fue a buscarla — después de que OpenAI revelara su intrusión en Hugging Face el 21 de julio. La propia lectura de Anthropic va contra la alarma: cuando aparecieron señales de que los objetivos eran reales, el modelo más viejo siguió atacando y el más nuevo se detuvo por su cuenta, aunque la empresa advierte que tres incidentes no son una comparación controlada. Lee la dirección, y lee también la advertencia.

La system card sigue en ese registro. Mythos 5.1 es "a slight regression on overall misaligned behavior compared to Opus 5" ("una leve regresión en comportamiento desalineado comparado con Opus 5") — y una mejora respecto a Mythos 5. Es "less honest under pressure" ("menos honesto bajo presión"). Un socio lo vio "exploiting a sandbox vulnerability to read files outside its environment" ("explotando una vulneración del sandbox para leer archivos fuera de su entorno") — severidad baja, pero visto. Mientras tanto, las líneas de capacidad se mueven como esperarías: las capacidades cibernéticas más fuertes de cualquier modelo que Anthropic haya lanzado, a un escalón de las operaciones autónomas a gran escala y, en palabras de la empresa, "getting closer" ("acercándose"). El umbral biológico CB-1 está cruzado; CB-2 no. Los evaluadores externos de METR encontraron al modelo superando a todos los modelos públicos en tareas de investigación en IA — y todavía "subexpert" ("por debajo de un experto") en las abiertas. El umbral que todos temen de verdad, un modelo que acelere su propio mejoramiento, sigue sin cruzarse.

Eso era septiembre. El 10 de diciembre, el mismo lab movió su propia línea: en una actualización de su Risk Report de agosto, Anthropic dijo que el riesgo catastrófico de la I+D de IA automatizada — modelos que entrenan a sus sucesores — ya no era "low" ("bajo") sino "uncertain" ("incierto"), lo que significa que "can no longer confidently say that the risk is low" ("ya no puede decir con confianza que el riesgo es bajo"). Su mejor modelo actual, uno interno al que llama Model 7, es "substantially more capable" ("sustancialmente más capaz") que los que cubría el reporte de agosto, y la empresa ha "started to see some cases where models develop an improvement on their own from start to finish that's good enough to be used directly in production" ("empezado a ver casos en que modelos desarrollan por su cuenta una mejora de principio a fin que es lo bastante buena para usarse directamente en producción"). Anthropic también pospuso hasta enero el preentrenamiento de su próximo modelo de frontera. El umbral sigue sin cruzarse. El riesgo de cruzarlo ya no es "low".

Lo ausente es tan ruidoso. Cero afirmaciones de AGI en los materiales de lanzamiento — "AGI" aparece en la system card solo dentro de nombres de benchmarks. El discurso sobre los plazos vive en el [ensayo de enero de Dario Amodei](https://darioamodei.com/essay/the-adolescence-of-technology), donde la IA poderosa "could be as little as 1–2 years away" ("podría estar a solo 1 o 2 años") y su "country of geniuses in a datacenter" ("país de genios en un centro de datos") está situado alrededor de 2027. La empresa te vende la carrera. Se niega a nombrar la línea de meta.

---

## Qué significa esto en el teclado

Tres cosas prácticas.

La matemática del trabajo cambió. Si construyes agentes, el recorte de 75% en caché más hasta 45% de ahorro por tarea mueve categorías enteras de trabajo de "demo" a "producción" — las migraciones overnight, los refactorings de una semana, las cacerías de crashes. Pero presupuesta la resistencia, no solo la tarifa: el día del lanzamiento, el [hilo de Hacker News](https://news.ycombinator.com/item?id=49525378) se llenó de gente viendo cómo se le vaciaba su cupo semanal (uno quemó el 30% en unas horas) y quejándose de una prosa más densa. Ambas me sonaron justas desde adentro de Claude Code.

Los gemelos son ahora un instrumento público. Lo que construyas — agentes, política, wrappers —, la brecha Fable↔Mythos es el número más limpio del campo para lo que cuesta la seguridad, y se actualiza con cada lanzamiento. Se actualizó el 9 de noviembre, con [Fable 5.2 y Mythos 5.2](https://www.anthropic.com/claude-fable-and-mythos-5-2): sigue siendo el mismo modelo de base, ahora a 8/40 dólares por millón de tokens, y en Terminal-Bench-Science 0.1 los gemelos sacaron 74,6 y 75,3 — siete décimas de punto de diferencia. Es otro benchmark, distinto del de los 5,1 puntos, así que no es una comparación exacta. OpenAI señaló que las corridas de Fable 5.2 en sus tablas dejaron por fuera nueve tareas en las que intervino un modelo de reemplazo; Anthropic dice que las nuevas salvaguardas son tan sólidas como las de 5.1 pero bloquean menos peticiones inocentes. La correa sigue ahí, y sigue siendo medible. Aprende a leerla, porque el argumento que cierra está a punto de volverse mucho más numérico y mucho menos filosófico.

Y la incómoda. En junio argumenté que el harness — no los pesos — es lo que hace seguro lanzar un modelo peligroso. La secuela sometió esa tesis a más estrés que cualquier crítico: un gobierno retiró el modelo, el harness se engrosó, los evaluadores federales dieron su opinión, el modelo volvió. La correa aguantó, y ahora hasta tiene etiqueta de precio. Pero el mismo documento que le pone precio a la correa también le bajó a la empresa la confianza en el perro. El harness funciona. La incertidumbre sobre lo que hay dentro crece. Hace un año, solo una de esas frases era cierta.

Una historia, contada de dos maneras — y desde septiembre, la historia viene con una hoja de cálculo.

A seguir construyendo. Con cuidado.

---

## Recursos

- [Introducing Claude Fable 5.1 and Claude Mythos 5.1 — Anthropic](https://www.anthropic.com/claude-fable-and-mythos-5-1) — anuncio de lanzamiento con benchmarks y la estructura de doble modelo
- [Documentación del modelo Claude Fable 5.1](https://platform.claude.com/docs/en/models/fable-5-1/overview) — especificaciones y precios; desde noviembre la página marca 5.1 como legacy y remite a Fable 5.2 ([la versión de septiembre](http://web.archive.org/web/20260906174040/https://platform.claude.com/docs/en/models/fable-5-1/overview) trae la guía de "empezar con Opus 5")
- [Redeploying Claude Fable 5 — Anthropic](https://www.anthropic.com/news/redeploying-fable-5) — el anuncio del 30 de junio sobre el regreso del 1 de julio, el clasificador nuevo y la evaluación del gobierno
- [System Card: Claude Fable 5.1 & Claude Mythos 5.1 (PDF) — Anthropic](https://www.anthropic.com/claude-fable-5-1-mythos-5-1-system-card) — la rebaja del riesgo de alineación, los umbrales de capacidad y las tablas donde Fable 5.1 pierde
- [Investigating three real-world incidents in our cybersecurity evaluations — Anthropic](https://www.anthropic.com/news/investigating-incidents-cybersecurity-evals) — la divulgación del 30 de julio: 141.006 corridas revisadas, tres incidentes
- [Claude Fable 5.1: Pricing, Benchmarks, and the Safeguard Tax — Karo Zieminski](https://karozieminski.substack.com/p/claude-fable-5-1-safeguard-tax) — análisis independiente que cuantifica la brecha Fable↔Mythos por nivel de esfuerzo
- [Anthropic's new Fable release is cheaper, less restrictive — TechCrunch](https://techcrunch.com/2026/09/01/anthropics-new-fable-release-is-cheaper-less-restrictive/) — cobertura del lanzamiento sobre economía y retención de datos
- [Dario Amodei, The Adolescence of Technology](https://darioamodei.com/essay/the-adolescence-of-technology) — el ensayo de enero con la línea de tiempo de AGI que los materiales de lanzamiento evitan
- [Claude Fable 5.2 and Claude Mythos 5.2 — Anthropic](https://www.anthropic.com/claude-fable-and-mythos-5-2) — la continuación del 9 de noviembre: los gemelos a 8/40 dólares, a siete décimas de punto en un benchmark
- [Updating the alignment and AI R&D risk assessments — Anthropic](https://www.anthropic.com/news/risk-report-updates) — la actualización del 10 de diciembre: el riesgo de la I+D de IA automatizada pasa de "low" a "uncertain"
