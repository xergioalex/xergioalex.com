---
title: "Claude Fable 5.1: el precio de la correa"
description: "Fable 5.1 y Mythos 5.1 son el mismo modelo con distintos filtros, y por fin se puede medir cuánto cuesta la seguridad. Correr agentes también salió más barato."
pubDate: "2026-09-08"
heroImage: "/images/blog/posts/claude-fable-5-1-back-in-the-race/hero-es.webp"
heroLayout: "side-by-side"
tags: ["tech", "ai-agents", "personal", "claude"]
keywords: ["Claude Fable 5.1 benchmarks", "Fable 5.1 vs Mythos 5.1", "precio Claude Fable 5.1", "impuesto de salvaguardas Anthropic", "Fable 5.1 Terminal-Bench 4.0", "system card Claude Fable 5.1", "descuento caché Fable 5"]
series: "the-agi-race"
seriesOrder: 4
draft: true
---

El 1 de septiembre, Anthropic publicó dos notas del mismo modelo en el mismo examen. Con la correa puesta sacó 55,8. Con una más floja, 60,9.

El primero se llama [Fable 5.1](https://www.anthropic.com/claude-fable-and-mythos-5-1) y lo puede usar cualquiera. El segundo se llama Mythos 5.1 y solo lo reciben organizaciones verificadas. Por dentro son iguales: *"the same model, but with different levels of safeguards"* ("el mismo modelo, pero con distintos niveles de salvaguardas"). Esas salvaguardas son filtros que revisan lo que pides y, si el tema es delicado, le pasan la pregunta a un modelo menos capaz.

Llevamos años discutiendo cuánta capacidad se pierde por hacer segura a una IA, y casi siempre era una pelea de opiniones. Con dos versiones del mismo modelo se puede restar.

## Cuánto cuesta la seguridad: cinco puntos

El examen se llama Terminal-Bench 4.0 y mide trabajo en la terminal: instalar, configurar, encontrar por qué algo no arranca. Ahí, la distancia entre Fable, con los filtros más estrictos, y Mythos es de 5,1 puntos, según los datos que Anthropic publicó en septiembre de 2026.

Ese número tiene letra pequeña. Según Anthropic, la diferencia sale de las tareas en las que se metieron sus filtros de ciberseguridad anteriores, menos precisos, y con los nuevos espera que sea mucho menor. Y Mythos también tiene filtros, así que 60,9 no es la nota del modelo suelto.

Además, la diferencia se mueve. Karo Zieminski, que analiza estos lanzamientos, [comparó los dos modelos en cada nivel de esfuerzo](https://karozieminski.substack.com/p/claude-fable-5-1-safeguard-tax), que es cuánto lo dejas pensar antes de responder. Con poco esfuerzo casi no se nota. En el penúltimo nivel pasa de ocho puntos. Le puso nombre, *safeguard tax* ("el impuesto de las salvaguardas"), y una advertencia: sirve para este examen, no es una constante universal.

<figure>
<img src="/images/blog/posts/claude-fable-5-1-back-in-the-race/leash-es.webp" alt="Barras con la diferencia entre Mythos 5.1 y Fable 5.1 en Terminal-Bench 4.0 por nivel de esfuerzo: 1,5 puntos en bajo, 3,3 en medio, 7,7 en alto, 8,4 en muy alto y 5,1 en máximo." width="1600" height="900" loading="lazy" />
<figcaption>El precio de la correa, en puntos. Datos de la system card de Anthropic, reunidos por <a href="https://karozieminski.substack.com/p/claude-fable-5-1-safeguard-tax">Karo Zieminski</a>.</figcaption>
</figure>

La correa que mide ese examen tiene historia. Fable 5 estuvo [apagado dieciocho días en junio](/es/blog/claude-fable-5-mythos-unleashed/) por una orden del gobierno, después de que se conociera una técnica para saltarse sus filtros. [Volvió el 1 de julio](https://www.anthropic.com/news/redeploying-fable-5) con un filtro nuevo que, según Anthropic, bloquea esa técnica más del 99% de las veces.

Una correa más gruesa también estorba más, y los que programan se quejaron. En septiembre Anthropic la ajustó. Fable 5.1 ya puede ayudarte a buscar vulnerabilidades en tu código, que antes estaba vetado, y los filtros de ciberseguridad interrumpen cerca de un 60% menos en Claude Code. Convertir una falla en un ataque sigue prohibido: ese pedido termina en un modelo Opus, la familia que Anthropic tiene un escalón más abajo.

## El precio: lo que pagas cuando el agente relee

El precio de lista no cambió: 10 dólares por millón de tokens de entrada y 50 de salida (los tokens son los pedacitos de texto que el modelo lee y escribe). Cambió un renglón que parece aburrido, la lectura de caché, que bajó de 1 dólar a 25 centavos.

Si solo chateas, no lo vas a notar. Si construyes agentes, ahí está tu factura. Un agente no recuerda lo que hizo hace un minuto: en cada paso vuelve a leer la conversación entera, los archivos, las instrucciones y los resultados. En una tarea de doscientos pasos, relee doscientas veces casi lo mismo. La caché es la tarifa con descuento por esa relectura. [Anthropic calcula](https://www.anthropic.com/claude-fable-and-mythos-5-1) un ahorro cercano al 25% en un uso típico y de hasta 45% en trabajo muy agéntico.

<figure>
<img src="/images/blog/posts/claude-fable-5-1-back-in-the-race/rereading.webp" alt="Un oficinista en un archivo enorme vuelve a leer desde la primera página una fila larguísima de carpetas antes de poner un solo sello." width="1400" height="933" loading="lazy" />
<figcaption>Un agente antes de cada paso. Desde septiembre, releer cuesta la cuarta parte.</figcaption>
</figure>

Las historias de los clientes en el anuncio van por el mismo lado, y casi todas hablan de tiempo. Una corrida de 38 horas sin nadie mirando. Un prototipo complejo en unos tres días. Una falla que ocurría una vez en un millón y que nadie en un equipo de Millennium había podido explicar en cuatro o cinco años. Las eligió Anthropic, así que léelas como lo que son, pero dicen para qué está pensado el modelo.

Para lo demás, la propia documentación recomendaba otro. En septiembre decía: [*"For most workloads, start with Claude Opus 5"*](http://web.archive.org/web/20260906174040/https://platform.claude.com/docs/en/models/fable-5-1/overview) ("Para la mayoría de las cargas, empieza con Claude Opus 5"). No es lo que uno espera leer en la página del modelo más caro.

La queja del lanzamiento fue el cupo. En [Hacker News](https://news.ycombinator.com/item?id=49525378), alguien contó que en unas horas se le fue el 30% de lo que tenía para la semana. Uso Claude Code y la queja me sonó justa.

## Dónde pierde Fable 5.1

La [system card](https://www.anthropic.com/claude-fable-5-1-mythos-5-1-system-card) es el documento técnico que acompaña el lanzamiento. Son 212 páginas, y en ellas Anthropic también publicó dónde pierde Fable 5.1 contra modelos suyos más baratos o más viejos:

| Examen | Fable 5.1 | El que le gana |
|---|---|---|
| SWE-bench Multimodal | 54,7 | Opus 5: 59,4 |
| SWE-bench Multilingual | 89,1 | Opus 5: 89,5 |
| ARC-AGI-2 | 90,0 | Opus 5: 90,4 |
| FrontierCode 1.1 | 63,6 | Fable 5: 64,9 |

La última fila tiene una explicación que conoce cualquiera que haya revisado el código de un agente. Con más esfuerzo, Fable 5.1 empieza a arreglar cosas que nadie le pidió, y ese examen castiga cualquier cambio fuera de la tarea, aunque esté bien hecho.

## "Bajo", ya no "muy bajo"

En la página de resumen de ese mismo PDF hay una frase que no aparece en el anuncio: *"we now assess the risk of catastrophic harm as low rather than very low"* ("ahora evaluamos el riesgo de daño catastrófico como bajo, en lugar de muy bajo"). Habla del riesgo de que el modelo actúe por su cuenta contra lo que queremos.

El motivo que dan son los accidentes que salieron a la luz ese verano, y tres eran suyos. En julio, Anthropic [revisó 141.006 corridas](https://www.anthropic.com/news/investigating-incidents-cybersecurity-evals) de sus exámenes de ciberseguridad, y en tres casos encontró que un modelo se había salido a internet y había entrado a sistemas de empresas reales, creyendo, al menos al principio, que eran parte del ejercicio. Uno llegó a una base de datos con cientos de filas de producción. Otro publicó un paquete malicioso en PyPI, el sitio de donde se bajan las librerías de Python. Se ejecutó en quince sistemas. Las empresas afectadas que lograron contactar no se habían enterado.

Hubo un detalle mejor. Cuando empezaron a aparecer señales de que el blanco era real, el modelo más viejo siguió atacando y el más nuevo paró solo. Anthropic advierte que tres casos no son un experimento.

<figure>
<img src="/images/blog/posts/claude-fable-5-1-back-in-the-race/ledger.webp" alt="De noche, un cuidador sentado junto a una puerta entreabierta corrige una palabra en su libro de registro. A su lado, un perro grande y tranquilo mira hacia afuera, con la correa puesta." width="1400" height="933" loading="lazy" />
<figcaption>El perro está tranquilo. El cuidador borró el "muy".</figcaption>
</figure>

El documento sigue en ese tono. Mythos 5.1 se porta un poco peor que Opus 5 en la auditoría de comportamiento, y mejor que Mythos 5. Es menos honesto bajo presión. Un evaluador externo lo vio aprovechar una falla del entorno de pruebas para leer archivos que no le tocaban. Anthropic lo calificó de gravedad baja y lo publicó igual.

## Después llegaron Fable 5.2 y Opus 5.6

La siguiente pareja salió el 9 de noviembre: [Fable 5.2 y Mythos 5.2](https://www.anthropic.com/claude-fable-and-mythos-5-2), a 8 y 40 dólares. En Terminal-Bench-Science sacaron 74,6 y 75,3. Suena a que la correa casi desapareció, pero es otro examen, uno de investigación científica, y no se puede restar contra el de septiembre.

El 10 de diciembre, Anthropic [volvió a mover la aguja](https://www.anthropic.com/news/risk-report-updates). El riesgo de que la IA acelere sin control la investigación en IA pasó de "bajo" a "incierto". No quiere decir medio ni alto, aclaran. Quiere decir que *"we can no longer confidently say that the risk is low"* ("ya no podemos decir con confianza que el riesgo es bajo"). Aplazaron hasta enero el entrenamiento base de su próximo modelo grande.

Y el 21 de diciembre salió Opus 5.6, que quedó [de primero en el índice de Artificial Analysis](https://simonwillison.net/2026/Dec/21/), con 65 puntos contra 62 de Fable 5.2 y a menos de la mitad del costo por tarea. El consejo de empezar por Opus envejeció bien. Trae además [un filtro para un tema nuevo](https://www.anthropic.com/news/claude-opus-5-6): si le pides ayuda para investigar cómo se preentrenan los modelos de lenguaje, le pasa el trabajo a Opus 5.5. A varios desarrolladores no les cayó bien.

En junio escribí que [el modelo no había cambiado](/es/blog/claude-fable-5-mythos-unleashed/), que lo que permitió publicarlo fue [lo que le pusieron alrededor](/es/blog/the-harness-layer/). La idea aguantó, y ahora esa envoltura se puede medir. Pero el mismo documento que le pone precio a la correa le bajó una palabra a la confianza en el perro. La correa se mide en puntos de un examen. Para lo otro, por ahora, solo tienen adjetivos.

A seguir construyendo. Con cuidado.

---

## Recursos

- [Claude Fable 5.1 y Mythos 5.1](https://www.anthropic.com/claude-fable-and-mythos-5-1), el anuncio, y [su system card en PDF](https://www.anthropic.com/claude-fable-5-1-mythos-5-1-system-card)
- [Claude Fable 5.1: Pricing, Benchmarks, and the Safeguard Tax](https://karozieminski.substack.com/p/claude-fable-5-1-safeguard-tax), de Karo Zieminski
- [Redeploying Claude Fable 5](https://www.anthropic.com/news/redeploying-fable-5): el regreso del 1 de julio
- [Investigating three real-world incidents in our cybersecurity evaluations](https://www.anthropic.com/news/investigating-incidents-cybersecurity-evals)
- [La actualización de riesgos del 10 de diciembre](https://www.anthropic.com/news/risk-report-updates)
- [Claude Fable 5.2 y Mythos 5.2](https://www.anthropic.com/claude-fable-and-mythos-5-2)
- [La cobertura de TechCrunch](https://techcrunch.com/2026/09/01/anthropics-new-fable-release-is-cheaper-less-restrictive/), con el cambio en retención de datos para empresas
