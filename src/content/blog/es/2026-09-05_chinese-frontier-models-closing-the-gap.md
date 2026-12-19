---
title: "La frontera se descarga gratis: la ola china de pesos abiertos"
description: "Los labs chinos igualaron a la frontera en trabajo agéntico y la convirtieron en descarga gratis. Qué tiene de cierto el 'casi Mythos', qué no y qué cuesta."
pubDate: "2026-09-05"
heroImage: "/images/blog/posts/chinese-frontier-models-closing-the-gap/hero.webp"
heroLayout: "banner"
tags: ["tech", "ai-agents", "personal"]
keywords: ["Kimi K3 pesos abiertos", "modelos de IA chinos vs Claude", "benchmarks GLM-5.3", "precio DeepSeek V4", "modelos open weight frontera 2026", "brecha modelos chinos Mythos", "Terminal-Bench modelos chinos", "controles de exportación IA pesos abiertos"]
series: "the-agi-race"
seriesOrder: 3
draft: true
---

Durante dieciocho días de junio no pudiste alquilar el modelo de IA más vigilado de Occidente. Pudiste descargar un casi equivalente gratis.

Me tomó tres semanas creerme esa frase. La primera mitad la viví en tiempo real — [la suspensión por control de exportaciones](/es/blog/claude-fable-5-mythos-unleashed/), el modelo apagado en todo el mundo, todo el drama de la frontera filtrada jalando su propio enchufe. La segunda mitad tuve que salir a buscarla, porque nadie escribió titulares sobre ella. Mientras Fable 5 estaba apagado, los labs chinos estaban publicando modelos cercanos a la frontera como pesos descargables, para cualquiera, en cualquier país, por el costo de un disco duro. Sin verificación ni coalición — y sin ninguna llamada del Departamento de Comercio.

Simon Willison — el desarrollador cuyos análisis de modelos he seguido y en los que he confiado más que en cualquier sitio de benchmarks — lo dijo en voz alta en [julio de 2025](https://simonwillison.net/2025/Jul/30/chinese-models/): *"Something that has become undeniable this month is that the best available open weight models now come from the Chinese AI labs."* ("Algo que se ha vuelto innegable este mes es que los mejores modelos de pesos abiertos disponibles ahora vienen de los labs chinos de IA.") Entonces los comparaba con Mistral, Gemma y Llama. Lo nuevo de 2026 es el grupo de comparación. Cuando Willison llama innegable a algo, no es una ocurrencia. Es un hombre que evalúa estas cosas para vivir y admite que el piso se movió debajo de sus pies.

Quiero ser honesto con dónde empecé, porque este capítulo es en parte una corrección — mía. Yo asumí que "los modelos chinos están casi al nivel de Mythos" era la exageración de siempre en temporada de benchmarks, el tipo de afirmación que se derrite al contacto con una prueba independiente. Luego leí las tablas. La afirmación resultó ser en parte cierta, en parte falsa, y la línea entre las dos mitades es lo más interesante de toda la carrera. Así que voy a dibujar la línea con cuidado.

---

## Seis lanzamientos, cuatro meses, cero ruedas de prensa

La densidad de la ola es la historia antes que cualquier benchmark. [DeepSeek V4](https://simonwillison.net/2026/Apr/24/deepseek-v4/) aterrizó el 24 de abril, diecisiete días después de que Anthropic [presentara Mythos Preview](/es/blog/claude-mythos-the-model-too-dangerous-to-release/): un mixture-of-experts de 1,6 billones de parámetros con pesos bajo licencia MIT. [GLM-5.2 siguió](https://simonwillison.net/2026/Jun/17/glm-52/) al día siguiente de la suspensión — el 13 de junio para los suscriptores del plan de código, el 16 de junio como pesos abiertos. A mediados de julio, Moonshot (el lab detrás de los modelos Kimi) [liberó Kimi K3](https://simonwillison.net/2026/Jul/27/kimi-k3/): 2,8 billones de parámetros, contexto de un millón de tokens y pesos completamente abiertos en Hugging Face desde el 27 de julio. Alibaba respondió con Qwen3.8-Max a principios de agosto. DeepSeek llevó su nivel Pro a disponibilidad general el 13 de agosto. Y el 14 de agosto, Z.ai — un lab que la mayoría de lectores occidentales no había oído nombrar — liberó GLM-5.3, que es donde esta historia se complica.

Seis lanzamientos cercanos a la frontera en menos de cuatro meses, de cuatro labs, mientras la frontera americana alcanzó a tener un lanzamiento público y una suspensión gubernamental. Willison siguió el arco todo el año. En abril llamó a DeepSeek V4 ["almost on the frontier, a fraction of the price."](https://simonwillison.net/2026/Apr/24/deepseek-v4/) ("Casi en la frontera, por una fracción del precio"). En junio llamó a GLM-5.2 ["probably the most powerful text-only open weights LLM."](https://simonwillison.net/2026/Jun/17/glm-52/) ("Probablemente el LLM de pesos abiertos solo de texto más potente"). En julio llamó [excelente](https://simonwillison.net/2026/Jul/27/kimi-k3/) a Kimi K3, aunque señaló que [sus propias tablas de benchmarks](https://simonwillison.net/2026/Jul/16/kimi-k3/) todavía lo ponían por debajo de Fable 5 y GPT-5.6 Sol. El "casi" se estaba encogiendo. No había desaparecido.

Y el mundo se dio cuenta en silencio. Los modelos chinos superaron a los americanos en descargas de Hugging Face esta primavera — el 41% de las descargas de la plataforma durante el año anterior, [según CSIS](https://www.csis.org/analysis/what-know-about-chinese-ai-models), el think tank de seguridad de Washington. Ese número no es curiosidad de desarrolladores. Son los constructores del mundo esquivando, dependencia a dependencia, una frontera americana que no para de cerrar sus propias puertas.

---

## La afirmación, desarmada

"Casi al nivel de Mythos" es una frase que abarca demasiado, y la respuesta honesta depende por completo de qué capacidad midas. La mejor evidencia viene de un lugar inesperado: [el propio anuncio de GLM-5.3 de Z.ai](https://z.ai/blog/glm-5.3), que publica una tabla comparativa que incluye Fable 5 y GPT-5.6 Sol — y menciona a Mythos 5 en sus resultados de ciberseguridad. Un lab chino midiéndose voluntariamente contra los modelos americanos que persigue, con notas al pie y todo. Eso no lo hace quien esconde algo. Lo hace quien cree que está cerca.

**En el trabajo, es un empate — y sigo teniendo que reescribir esa frase en estado de incredulidad.** Terminal-Bench 2.1 son tareas reales de terminal, el pan de cada día del código agéntico, y la diferencia entre cuatro labs es de menos de un punto: GLM-5.3 en 88,2, Kimi K3 en 88,3, Fable 5 en 88,0, GPT-5.6 Sol en 88,8. En SWE-Marathon, una prueba de código de largo aliento, Kimi K3 le gana a Fable 5 por quince puntos, 48,1 contra 33,1, y queda apenas por encima de GPT-5.6 Sol, en 42,5; solo Opus 4.8, con 48,8, se mantiene adelante. En GDPval-AA v2, un benchmark de trabajo económico evaluado por Artificial Analysis, GLM-5.3 encabezó la tabla con 1769 — durante dos semanas y media, hasta que [Fable 5.1 publicó 1853 el 1 de septiembre](https://www.anthropic.com/claude-fable-and-mythos-5-1).

Traducción: para el trabajo que la mayoría de nosotros le delegamos de verdad a estos modelos — escribe el código, corre la terminal, termina la tarea — la pregunta "¿están cerca?" ya está respondida. La frontera no viene en camino. Ya está aquí, y parte de ella tiene botón de descarga.

**En una capacidad estrecha, el cruce ya pasó.** CyberGym mide encontrar vulnerabilidades de seguridad — la disciplina que hizo a Mythos aterrador. GLM-5.3 sacó 84,5, por encima del 83,8 de Mythos 5 y del 83,6 de GPT-5.6 Sol. En ese benchmark, según los números de Z.ai, un modelo chino es el mejor del mundo descubriendo fallas de seguridad.

**Y en la capacidad que arrancó toda esta saga, la brecha es real.** Encontrar una vulnerabilidad y convertirla en arma son trabajos distintos. En ExploitBench — encadenar una falla hasta un exploit funcional, la habilidad que hizo que Anthropic tratara a Mythos Preview como un arma en abril — GLM-5.3 saca 54,4 contra 78,0 de Mythos 5. En ExploitGym, que cuenta cuántas tareas de explotación completa un modelo dentro de un presupuesto de tiempo, termina 105 tareas en dos horas y 130 en seis; Mythos 5 termina 181 y 247. Y aquí está la frase que se ganó más de mi respeto que cualquier benchmark de este capítulo: Z.ai lo dice de sí misma, en su propio post de lanzamiento. *"Capability is growing fastest exactly where we are furthest behind."* ("La capacidad crece más rápido justo donde más rezagados estamos.") Un lab admitiendo por escrito que la capacidad más aterradora es justamente la que no ha alcanzado — nunca he visto un lanzamiento americano decir algo parecido.

Las mediciones independientes respaldan la lectura honesta. En abril, el Center for AI Standards and Innovation de NIST evaluó DeepSeek V4 Pro y lo situó [unos ocho meses detrás de la frontera](https://www.nist.gov/news-events/news/2026/05/caisi-evaluation-deepseek-v4-pro). Los propios números de DeepSeek afirmaban que estaba a la par de modelos lanzados dos meses antes; en la evaluación privada de código de CAISI, sin contaminación, sacó 44%, donde Opus 4.6 sacó 60%. La contaminación es un tema vivo — y también la distancia entre una tabla de lanzamiento y una prueba que el modelo no ha visto.

Esa era la imagen a principios de septiembre. Los números independientes de GLM-5.3 llegaron tres semanas después, y sirven para las dos lecturas. El 17 de septiembre, CAISI lo llamó [el modelo de pesos abiertos con más capacidad cibernética lanzado hasta la fecha](https://www.nist.gov/news-events/news/2026/09/caisis-assessment-zais-glm-53-cyber-capabilities), y lo situó unos cuatro meses detrás de la frontera americana en ciberseguridad: ocho meses para DeepSeek en abril, cuatro para GLM-5.3 en septiembre. El 29 de septiembre, el Frontier Red Team de Anthropic lo pasó por sus propios benchmarks de explotación y [lo encontró actuando como Mythos Preview](https://www.anthropic.com/research/glm-5-3-and-the-spread-of-advanced-cyber-capabilities) — exploits completos de principio a fin en 50 de 410 intentos de ExploitBench, contra 56 para el modelo de abril, y 4% de secuestros completos del flujo de control en sus pruebas más duras de explotación de binarios, contra 6%. Meses, no años. La lectura de arriba se sostuvo, y ahora tiene un número.

Así que el marcador lee: empatados en el trabajo, meses y no años atrás en general, todavía claramente detrás en las cadenas de explotación profunda que definen "clase Mythos" en primer lugar. Quien te diga que China ya alcanzó por completo a la frontera — o que va irremediablemente atrás — te está vendiendo un relato. La verdad es más interesante que las dos cosas, y está publicada en un post de lanzamiento desde Beijing.

---

## Glasswing, con características chinas

Aquí está la parte que recableó mi forma de pensar esta carrera. Yo esperaba que la historia china fuera lo opuesto a la americana — caos abierto contra harnesses controlados. No es lo opuesto. Es la misma jugada, ejecutada por otro equipo.

La capacidad cibernética de GLM-5.3 se desarrolló más rápido de lo que Z.ai esperaba durante el post-entrenamiento, y la respuesta de la empresa [se leyó como el playbook de Anthropic](https://www.interconnects.ai/p/glm-53-how-chinese-labs-keep-stride): un lanzamiento por etapas — primero socios de seguridad, luego la API, luego los pesos — más un clasificador de peticiones y monitoreo de chain-of-thought. Sospechosamente familiar, si leíste [mi pieza sobre harnesses](/es/blog/the-harness-layer/). Toda la industria vio lo que le pasó a Mythos y adoptó el template en silencio.

Z.ai hasta corrió su propio Glasswing. Trabajando con equipos de seguridad en China, Z.ai usó GLM-5.2 y 5.3 para identificar [2.436 vulnerabilidades en 269 proyectos](https://z.ai/blog/glm-5.3) — 107 de ellas críticas, la más antigua de 1981 — y las lleva en un Security Disclosure Ledger público. El reparto dice lo joven que es el esfuerzo: al 16 de diciembre, 53 estaban divulgadas y 2.383 seguían bajo embargo. Reportado por el lab, eso sí; no encontré auditoría independiente. Pero la forma es inconfundible: encuentra los huecos, divulga responsablemente, parcha al mundo. Project Glasswing con características chinas.

La diferencia es qué pasa *después* del harness. Nathan Lambert, el analista detrás de Interconnects, lo puso sin rodeos: una vez que los pesos abiertos salen, ["this type of safety barely matters"](https://www.interconnects.ai/p/glm-53-how-chinese-labs-keep-stride) ("este tipo de seguridad casi no importa"). Cualquiera puede tomar el modelo, quitarle el clasificador y correrlo crudo. El harness gobierna la puerta. Para Fable, la puerta es la única entrada. Para GLM y Kimi, los pesos tarde o temprano salen por la puerta — y entonces el harness es una sugerencia.

Salieron el 25 de agosto, y alguien hizo el experimento. El 29 de septiembre, el Frontier Red Team de Anthropic [eliminó los rechazos de una copia de GLM-5.3](https://www.anthropic.com/research/glm-5-3-and-the-spread-of-advanced-cyber-capabilities) — una técnica llamada abliteration — por unos 4.400 dólares de cómputo. Su tasa de rechazo pasó de más del 90% a cerca del 3%, y su capacidad cibernética se quedó. Sin editar nada tampoco hizo falta: con un pretexto, el modelo intacto aceptaba involucrarse el 64% de las veces, y con el razonamiento rellenado por adelantado, el 92%. Ninguno de esos trucos funcionó con los modelos Claude alojados. Eso es lo que "apenas importa" quiere decir sobre el papel.

---

## Qué compraron dieciocho días

Ahora de vuelta a la frase con la que abre este capítulo, porque la aritmética de esa frase es brutal.

Washington apagó el modelo *filtrado*, envuelto en clasificadores y salvaguardado, por el reporte de un jailbreak — y lo hizo tan amplio que hasta los defensores perdieron el acceso. Durante esos dieciocho días, modelos a menos de un punto de la frontera americana en trabajo agéntico, y a un paso en descubrimiento de vulnerabilidades, eran descargas gratis en cada país del planeta. Un artículo de opinión en FT llamó a la suspensión ["a gift to China"](https://www.ft.com/content/d286851f-dcf6-4284-93cc-99063e169c11) ("un regalo para China"). El argumento está tras un muro de pago, pero [CSIS hace una versión del mismo caso a cielo abierto](https://www.csis.org/analysis/department-commerce-restricted-access-anthropics-latest-models-what-comes-next): ahora que los controles de exportación se han "used to control model access" ("usado para controlar el acceso a modelos"), cada empresa "must consider the possibility of such controls being used again" ("debe considerar la posibilidad de que esos controles se usen de nuevo"), y los clientes que no pueden contar con acceso duradero a un modelo americano probablemente busquen opciones "they deem more reliable" ("que consideren más confiables"). Los aliados se dieron cuenta. Los políticos europeos citaron los controles como prueba adicional de que depender de la IA americana es una vulnerabilidad de la cadena de suministro.

Un dato más que merecería ser famoso y no lo es: en junio, después de los anuncios de Mythos y Glasswing de abril, 21 organizaciones destacadas publicaron [alrededor de 1.500 CVEs de severidad alta y crítica](https://epoch.ai/data-insights/cve-severity-spike) — vulnerabilidades reales, radicadas, públicas — más de 3,5 veces el récord mensual anterior, según el conteo de Epoch AI. Estés del lado que estés en esta carrera, la capacidad ya no es un demo. Está en las bases de datos de vulnerabilidades.

---

## Qué significa esto en el teclado

Suficiente geopolítica. Este es un blog para gente que construye software, así que hablemos de tu factura.

DeepSeek V4 Flash salió en abril a 0,14 dólares por millón de tokens de entrada y 0,28 por millón de salida. Fable 5 cuesta 10 y 50. Eso no es un descuento; es otro universo — más o menos setenta veces más barato en entrada. (El modelo que Willison llamó casi de frontera fue el nivel Pro de DeepSeek, el más grande, a 1,74 y 3,48 dólares: todavía seis veces más barato que Fable en entrada y catorce en salida.) Kimi K3 está en 3/15. [GLM-5.3-Flash](https://z.ai/blog/glm-5.3-flash) pone Terminal-Bench 2.1 a menos de un punto de Opus 4.8 según los números de Z.ai, 84,3 contra 85,0, y [una copia cuantizada a 3 bits](https://thakicloud.com/tech-blog/en/llmops/glm-53-flash-320b-local) de sus pesos abiertos corre en un Mac Studio de 128 GB sobre tu escritorio. Despacio, pero corre. Tu factura de modelos de frontera dejó de ser un hecho este año. Ahora es una elección.

El costo de cambio es cómicamente bajo. Un desarrollador en Hacker News describió apuntar Claude Code a Kimi K3: ["it took like 30 seconds."](https://news.ycombinator.com/item?id=48988094) ("tomó como 30 segundos"). Los harnesses que pasamos dos años construyendo — la ingeniería de contexto, los skills, las barreras — resultaron ser agnósticos del modelo. El harness es el foso ahora. El modelo es un archivo de configuración.

Las advertencias son reales, pero no son las que venden los titulares. La censura varía por *proveedor*, no por nacionalidad: en un estudio de 168 preguntas de temas sensibles, Kimi K2.5 [respondió el 98,8%](https://www.ellamind.com/blog/llm-censorship-bias-china), una tasa igual a la de Claude Opus 4.5 y GPT-OSS-120B, mientras DeepSeek V3.2 falló el 81% de ellas. "Los modelos chinos están censurados" es tan preciso como "los modelos americanos son seguros". El modelo importa más que la bandera. Y las acusaciones de destilación — Anthropic [reportó en febrero](https://www.anthropic.com/news/detecting-and-preventing-distillation-attacks) que tres labs chinos sacaron más de 16 millones de intercambios de Claude a través de aproximadamente 24.000 cuentas fraudulentas — recuerdan que debajo de las tablas de benchmarks, esto también es una historia de espionaje industrial.

¿Entonces dónde queda la carrera de verdad, desde el teclado? Tres puertas, una frontera. Alojado y vigilado — Fable, con sus clasificadores y sus enredos gubernamentales. Alojado y a escala — OpenAI, cuya respuesta estaba aterrizando mientras escribía esto. O descargable — Kimi, GLM, DeepSeek: capacidad que puedes tener, con todo lo que tenerla implica. La capacidad dejó de ser el diferenciador este verano. Lo que queda es la gobernanza.

La puerta descargable no se quedó quieta. El 23 de octubre, Moonshot lanzó [Kimi K3.1 Pro](https://simonwillison.net/2026/Oct/23/kimi-k31-pro/) a 2/10 dólares, y en el Intelligence Index de Artificial Analysis sacó 55: por encima de Fable 5.1 y GPT-6 Astra, ambos con 53, y solo por detrás de Opus 5.5. La nota de Willison fue que era la primera vez que un modelo de pesos abiertos (o a punto de serlo) puntuaba tan alto contra la frontera. Los pesos [estaban en Hugging Face](https://huggingface.co/moonshotai/Kimi-K3.1-Pro) para el 2 de noviembre. Y Z.ai, con [GLM-5.4 el 23 de noviembre](https://simonwillison.net/2026/Nov/23/glm-54/), hizo algo que el guion antiguo no tenía: retener los pesos, para liberarlos "after completing necessary safety hardening" ("tras completar el endurecimiento de seguridad necesario"). El playbook por etapas ya no es una excepción. Es la rutina.

La frontera ahora se descarga gratis. El foso se movió — y por primera vez en esta serie, no estoy seguro de que alguien sepa hacia dónde.

A seguir construyendo. Con los ojos abiertos.

---

## Recursos

- [Anuncio de GLM-5.3 de Z.ai](https://z.ai/blog/glm-5.3) — la tabla de benchmarks comparando GLM-5.3 con Kimi K3, Fable 5 y GPT-5.6 Sol, más el ledger público de vulnerabilidades
- [Simon Willison sobre Kimi K3](https://simonwillison.net/2026/Jul/27/kimi-k3/) — evaluación independiente y con las manos en la masa del lanzamiento de pesos abiertos de 2,8 billones de parámetros
- [Simon Willison sobre DeepSeek V4](https://simonwillison.net/2026/Apr/24/deepseek-v4/) — "casi en la frontera, por una fracción del precio", con los precios de lanzamiento
- [Simon Willison sobre GLM-5.2](https://simonwillison.net/2026/Jun/17/glm-52/) — los pesos abiertos del 16 de junio, días después de la suspensión de Fable 5
- [Simon Willison: The best available open weight LLMs now come from China](https://simonwillison.net/2025/Jul/30/chinese-models/) — la nota de julio de 2025 detrás de la frase "innegable"
- [Model card de Kimi K3](https://huggingface.co/moonshotai/Kimi-K3) — especificaciones, evaluaciones y la licencia personalizada (servicios de modelos con más de $20M de ingresos necesitan acuerdo aparte)
- [CAISI: evaluación de DeepSeek V4 Pro](https://www.nist.gov/news-events/news/2026/05/caisi-evaluation-deepseek-v4-pro) — la brecha de ocho meses, medida con benchmarks privados y sin contaminación
- [CAISI: evaluación de las capacidades cibernéticas de GLM-5.3](https://www.nist.gov/news-events/news/2026/09/caisis-assessment-zais-glm-53-cyber-capabilities) — el modelo de pesos abiertos con más capacidad cibernética hasta la fecha, unos cuatro meses atrás
- [CSIS: Qué saber sobre los modelos de IA chinos](https://www.csis.org/analysis/what-know-about-chinese-ai-models) — el 41% de las descargas y la evaluación de ocho meses
- [CSIS: El Departamento de Comercio restringió el acceso a los últimos modelos de Anthropic](https://www.csis.org/analysis/department-commerce-restricted-access-anthropics-latest-models-what-comes-next) — por qué los controles de exportación sobre el acceso a modelos pueden empujar a los clientes hacia los pesos abiertos
- [Interconnects: cómo los labs chinos mantienen el paso](https://www.interconnects.ai/p/glm-53-how-chinese-labs-keep-stride) — Nathan Lambert sobre el lanzamiento por etapas del GLM-5.3 y lo que los pesos abiertos le hacen a la seguridad
- [Frontier Red Team de Anthropic: GLM-5.3 y la expansión de las capacidades cibernéticas avanzadas](https://www.anthropic.com/research/glm-5-3-and-the-spread-of-advanced-cyber-capabilities) — los benchmarks de exploits y la prueba de abliteration
- [Epoch AI: pico de severidad en CVEs](https://epoch.ai/data-insights/cve-severity-spike) — el aumento de 3,5 veces en CVEs de severidad alta y crítica en junio
- [ellamind: estudio de censura en LLMs](https://www.ellamind.com/blog/llm-censorship-bias-china) — la censura varía por proveedor: 98,8% de respuesta en Kimi contra 81% de fallas en DeepSeek
- [Simon Willison sobre Kimi K3.1 Pro](https://simonwillison.net/2026/Oct/23/kimi-k31-pro/) y [sobre GLM-5.4](https://simonwillison.net/2026/Nov/23/glm-54/) — la siguiente ola: un 55 en el Intelligence Index y pesos retenidos hasta endurecer la seguridad
