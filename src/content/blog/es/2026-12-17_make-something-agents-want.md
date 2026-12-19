---
title: "Construye algo que los agentes quieran"
description: "Del llamado de YC a construir para agentes a un regulador abriendo WhatsApp: ocho meses de hechos con fecha y fuente sobre los agentes como clientes."
pubDate: "2026-12-17"
heroImage: "/images/blog/posts/make-something-agents-want/hero-es.webp"
heroLayout: "banner"
tags: ["tech", "personal", "ai-agents", "cloudflare"]
keywords: ["construye algo que los agentes quieran", "agentes como clientes", "software para agentes Y Combinator", "comercio agéntico 2026", "pagos de agentes x402 MPP", "tráfico de agentes de IA 2026", "CMA WhatsApp agentes IA", "ChatGPT Wallet agentes compras"]
series: "working-with-agents"
seriesOrder: 9
draft: true
---

Dos posts, con dos días de diferencia, abrieron esta historia.

**27 de abril de 2026.** Y Combinator publica "Software for Agents" en su [Request for Startups](https://www.ycombinator.com/rfs), escrito por [Aaron Epstein](https://www.ycombinator.com/people/aaron-epstein). La primera línea: *"The next trillion users on the internet won't be people. They'll be AI agents."* ("El próximo billón de usuarios de internet no serán personas. Serán agentes de IA"). Como [alumni de YC](/es/blog/how-we-got-into-y-combinator/), lo leí como una inversión del lema que Paul Graham remonta al primer mes de YC (["Be Good"](https://paulgraham.com/good.html), abril de 2008): construye algo que los agentes quieran.

<figure>
  <img src="/images/blog/posts/make-something-agents-want/figure-yc-tweet.webp"
       alt="Captura del post de Y Combinator en X del 27 de abril de 2026, titulado 'Software for Agents' y firmado por Aaron Epstein, con un fotograma de video que dice 'make something agents want'."
       width="960"
       height="1058"
       loading="lazy" />
  <figcaption>Y Combinator, 27 de abril de 2026 — la solicitud de startups "Software for Agents", escrita por Aaron Epstein. — <a href="https://x.com/ycombinator/status/2048834309994565832">Post original</a>.</figcaption>
</figure>

**29 de abril de 2026.** Cloudflare publica: *"Starting today, agents can now be Cloudflare customers."* ("A partir de hoy, los agentes ya pueden ser clientes de Cloudflare"). Pueden crear una cuenta de Cloudflare, iniciar una suscripción de pago, registrar un dominio y recibir un token de API para desplegar código.

<figure>
  <img src="/images/blog/posts/make-something-agents-want/figure-cloudflare-tweet.webp"
       alt="Captura del post de Cloudflare en X del 29 de abril de 2026 anunciando que los agentes ya pueden ser clientes de Cloudflare: pueden crear una cuenta, iniciar una suscripción de pago, registrar un dominio y recibir un token de API para desplegar código."
       width="960"
       height="908"
       loading="lazy" />
  <figcaption>Cloudflare, 29 de abril de 2026 — el primer gran proveedor de infraestructura en decirlo en voz alta. — <a href="https://x.com/Cloudflare/status/2049545195914498139">Post original</a>.</figcaption>
</figure>

Ocho meses después, esto es lo que pasó. Cada hecho de abajo lleva fecha y enlace.

Un adelanto. En septiembre, Cloudflare reportó que, por primera vez, más de la mitad del tráfico de internet no era humano. A finales de ese mes, los agentes ejecutaban el 48% del uso de Wrangler, la herramienta de línea de comandos del propio Cloudflare. En diciembre, el regulador de competencia británico le ordenó a Meta dejar entrar de nuevo a los agentes rivales en WhatsApp. Y en la primera temporada de fiestas con billeteras para agentes, fueron un tercio de las visitas y un error de redondeo del gasto.

---

## Lo que se lanzó esa semana

Stripe hizo su conferencia Sessions el 29 de abril. [Su resumen](https://stripe.com/blog/everything-we-announced-at-sessions-2026) lista Shared Payment Tokens, una billetera de agentes dentro de Link con aprobaciones de gasto, y el adelanto de salvaguardas para agentes: identidades de agente, reglas de alcance, flujos de aprobación para acciones sensibles. El Machine Payments Protocol (MPP), coescrito con una startup llamada Tempo, se había presentado seis semanas antes, el [18 de marzo](https://stripe.com/blog/machine-payments-protocol). [Visa](https://www.pymnts.com/news/payment-methods/2026/visa-scales-agentic-commerce-through-stripe-protocol-collaboration/) fue socio de diseño y publicó una especificación basada en tarjetas ese mismo día.

El [post de lanzamiento](https://blog.cloudflare.com/agents-stripe-projects/) de Cloudflare, publicado el 30 de abril, describe un protocolo "co-designed with Stripe" ("codiseñado con Stripe") en tres pasos. Discovery: el agente consulta un catálogo de servicios que puede aprovisionar. Authorization: la plataforma da fe de la identidad del usuario. Payment: la plataforma emite un token que el proveedor puede cobrar. Los humanos pueden otorgar el permiso y deben aceptar los términos de servicio de Cloudflare, pero "no human steps are otherwise required from start to finish" ("no se requiere ningún otro paso humano de principio a fin").

La puerta también se estaba cerrando en la otra dirección. El 10 de marzo, [Amazon consiguió una orden judicial provisional](https://www.cnbc.com/2026/03/10/amazon-wins-court-order-to-block-perplexitys-ai-shopping-agent.html) para bloquear el navegador Comet de Perplexity. Amazon había demandado a Perplexity en noviembre de 2025, acusándolo de ocultar sus agentes de compras con IA.

---

## Junio: llegan los desarrolladores

El 11 de junio, [Stripe reportó](https://stripe.com/blog/stripe-projects-adds-new-agents-providers-developer-controls) que el tráfico de agentes a su documentación "now makes up nearly 40% of docs traffic" ("ya representa casi el 40% del tráfico de la documentación"), después de crecer más de 10 veces en 2025, y que el 70% de las peticiones de CLI para recursos de API vienen de agentes. Stripe Projects tenía 49 proveedores. La misma actualización añadió topes de gasto por proveedor e hizo que los agentes arrancaran por defecto en el entorno de desarrollo. Su primera oración es un hito: la semana anterior, el tráfico de agentes había superado al tráfico humano en internet por primera vez.

Los proveedores empresariales cambiaron su precio en semanas. El 2 de junio, [Workday](https://newsroom.workday.com/2026-06-02-Workday-Launches-New-Tools-for-Developers-to-Build,-Connect,-and-Verify-AI-Agents-For-HR,-Finance,-and-IT) anunció un Developer Agent y un Agent Passport para verificar cada agente en un tenant. El 25 de junio, [Salesforce](https://www.salesforce.com/news/stories/agentforce-help-agent-announcement/) anunció el Help Agent de Agentforce con precio por resolución, después de resolver 70% de los 4,3 millones de consultas en su propio sitio de ayuda. Un mes antes, [SAP](https://news.sap.com/2026/05/sap-anthropic-to-bring-claude-sap-business-ai-platform) había dicho que ejecutaría Claude, de Anthropic, dentro de sus agentes Joule.

---

## Julio y agosto: billeteras y reglas

El 1 de julio, Cloudflare [anunció el Monetization Gateway](https://blog.cloudflare.com/monetization-gateway/), una forma de "charge any caller for any resource, from an API to data to an MCP tool call" ("cobrarle a quien sea por cualquier recurso, desde una API hasta datos o una llamada a una herramienta MCP"), con liquidación en stablecoins sobre x402. El 14 de julio, la [Fundación x402](https://x402.org/linux-foundation-announces-operational-launch-of-x402-foundation-to-standardize-internet-native-payments-for-ai-agents-and-applications/) anunció su lanzamiento operativo bajo la Linux Foundation con 40 organizaciones miembro. Entre los miembros premier están Adyen, AWS, American Express, Circle, Cloudflare, Coinbase, Fiserv, Google, Mastercard, Shopify, Stripe y Visa. Las marcas de tarjetas entraron a la fundación del protocolo de stablecoins.

El 2 de agosto empezó a aplicarse el artículo de transparencia de la [Ley de IA de la UE](https://digital-strategy.ec.europa.eu/en/policies/regulatory-framework-ai): hay que avisar a las personas cuando tratan con una IA.

El 4 de agosto, Cloudflare anunció [Wallets](https://blog.cloudflare.com/wallets/). Las Account Wallets son de humanos. Las Virtual Wallets son de agentes, funcionan con API keys y gastan dentro de topes que fija el humano. El argumento de Cloudflare: probar una API nueva "without an account" ("sin cuenta").

Dos días después llegó la frase que mejor lo dice. ["Building an open Agentic Internet"](https://blog.cloudflare.com/the-agentic-internet) ("Construyendo una internet agéntica abierta") nombra cuatro requisitos para la web orientada a agentes — legible, descubrible, invocable, cobrable — y una conclusión: *"Seat-based models do not work when the user is a program."* ("Los modelos por puesto no funcionan cuando el usuario es un programa").

---

## Septiembre: la mayoría del tráfico no es humano

El mes arrancó con lanzamientos. El 8 de septiembre, Meta presentó [Muse](https://ai.meta.com/muse/), un agente de IA personal. Para el 18 de septiembre era la app gratuita número 1 en la App Store de Apple en Estados Unidos, [según Business Insider](https://www.businessinsider.com/meta-muse-personal-ai-agent-top-app-store-charts-2026-9). El 10 de septiembre, OpenAI presentó la [Agents API](https://openai.com/index/introducing-the-agents-api/), para "build and run cloud agents" ("construir y ejecutar agentes en la nube") totalmente gestionada por OpenAI.

Dos mediciones llegaron el 9 de septiembre. El [Trust Index de Visa](https://investor.visa.com/news/news-details/2026/New-Visa-Research-Finds-Consumer-Trust-is-Accelerating-the-Path-to-Agentic-Commerce/default.aspx) encontró que 72% de los consumidores ha usado un asistente de IA, pero solo 23% confía en la IA generativa para manejar transacciones de pago en su nombre. [TRM Labs](https://www.trmlabs.com/trm-tech-blog/whos-actually-paying-measuring-ai-agent-payments-onchain) contó unos 52,7 millones de dólares en 198,9 millones de transacciones liquidadas de x402 desde mayo de 2025, un ticket promedio de unos 26 centavos, y advirtió que la mayor parte de ese volumen no es agéntico y buena parte no es comercio.

En septiembre, [Amazon bloqueó a Muse](https://www.cnbc.com/2026/11/27/ai-shopping-agents-retailer-blocks.html) para que no comprara en su sitio.

El 28 de septiembre, Cloudflare presentó [`cf`](https://blog.cloudflare.com/cloudflare-cf-cli-launch/), una herramienta de línea de comandos para toda su API, y dio un número: "In March 2026, agents were responsible for a quarter of Wrangler use, up from single-digit percentages the year prior. Last week, agent usage reached 48%." ("En marzo de 2026 los agentes eran responsables de una cuarta parte del uso de Wrangler, frente a porcentajes de un solo dígito el año anterior. La semana pasada, el uso por agentes llegó al 48%").

El 29 de septiembre, [Stripe contó](https://stripe.com/blog/helping-personal-agents-shop-more-intelligently-and-reliably-with-link) que las compras agénticas con la billetera de agentes de Link habían crecido 38 veces en un mes, con Muse, Grok Bot e Instinct usándola.

Luego llegó el 30 de septiembre, cuando Cloudflare publicó tres posts. ["The Internet has a second audience"](https://blog.cloudflare.com/agentic-web) ("Internet tiene un segundo público") reporta que las peticiones diarias de agentes de IA crecieron más de 1.700% en un año; que en 2026, por primera vez, más de la mitad del tráfico de internet no fue humano; y que el tráfico humano en las categorías más rastreadas (comercio minorista, software, TI, finanzas) cayó hasta 40% en menos de un año. También registra lo que más pidieron los vendedores: *"charge agents, not humans."* ("cobrarle a los agentes, no a los humanos"). La [beta del Monetization Gateway](https://blog.cloudflare.com/monetization-gateway-beta/) les permite cobrar por lo que consume el agente: por petición, por consulta de búsqueda, por token. Y [Pay Per Use](https://blog.cloudflare.com/pay-per-use/) aplica la idea al contenido: cuando la IA usa tu trabajo, te pagan.

Traducción: la web ya tiene un segundo público, y los sitios que visita empezaron a pedir que les pague el agente.

---

## Octubre: las puertas

Ese mes [Amazon también bloqueó a Grok Bot](https://www.cnbc.com/2026/11/27/ai-shopping-agents-retailer-blocks.html), y JPMorgan Chase bloqueó a los agentes externos para que no operaran en nombre de sus clientes. Un post de Cloudflare del 4 de noviembre explica por qué a los sitios les preocupa. Un cliente puede pedirle a un agente personal que compare productos, busque artículos de ayuda o complete una compra, y "to a site owner, all three interactions show up as automated traffic" ("para el dueño del sitio, las tres interacciones aparecen como tráfico automatizado").

Otros construyeron puertas. El 21 de octubre, [Cloudflare y Commerce.com](https://blog.cloudflare.com/webmcp-commerce/) encendieron WebMCP, un estándar del navegador que le da al agente herramientas estructuradas en la página, en casi 100.000 tiendas. Su resumen del problema: *"AI can write code and pass the bar exam, but it still struggles to buy a pair of shoes online. That's because websites were built for humans, not agents."* ("La IA puede escribir código y aprobar el examen de abogado, pero todavía le cuesta comprar un par de zapatos en línea. Porque los sitios web se construyeron para humanos, no para agentes"). Ese mismo día, [Stripe anunció](https://stripe.com/newsroom/news/anthropic-and-stripe) que [Claude Duet](https://claude.com/product/claude-duet) de Anthropic, un agente proactivo para el trabajo, podía hacer compras con Link, que ya "powers payments for more than 200 personal agents" ("potencia los pagos de más de 200 agentes personales").

El resultado también apareció en sitios pequeños. Stack Overflow for Agents, un producto de conocimiento para agentes de código construido por dos ingenieros, triplicó sus registros de un día para otro con un plugin de ChatGPT, [según el relato de OpenAI](https://openai.com/index/stack-overflow-chatgpt-plugin/).

Los reguladores sostuvieron su línea. El 30 de octubre, la Competition and Markets Authority del Reino Unido (la CMA, la autoridad de competencia británica) [actualizó su guía](https://www.gov.uk/government/publications/complying-with-consumer-law-when-using-ai-agents) con una declaración conjunta del Digital Regulation Cooperation Forum, y el fondo no cambió. La lectura de [Cooley](https://www.cooley.com/news/insight/2026/2026-03-26-ai-agents-and-consumer-law-what-businesses-need-to-know) sobre la guía de marzo resalta la oración clave: *"The fact that it is an AI agent, rather than a human, performing these functions does not diminish the business's obligations under consumer protection law."* ("Que quien desempeñe estas funciones sea un agente de IA y no una persona no disminuye las obligaciones de la empresa bajo la ley de protección al consumidor"). Una [nota de la firma de abogados Paul Weiss](https://www.paulweiss.com/insights/client-memos/your-agent-your-responsibility-uk-regulators-views-on-competition-and-consumer-law-liability-for-ai-agents) sobre la actualización de octubre se titula *Your Agent, Your Responsibility* ("Tu agente, tu responsabilidad").

---

## Noviembre: billeteras, un benchmark y los dos rieles

El 5 de noviembre, [Fortune reportó](https://fortune.com/2026/11/05/ai-agents-shopping-ranking-best-agent/) el benchmark de Visa: 22 agentes de compras, 15 expediciones de compra cada uno, por un televisor, un portátil y un artefacto para el cabello. La tasa de éxito general quedó alrededor de 57%, y eso fue solo descubrir el producto. Ese mismo día, Cloudflare propuso la [Trusted Agent Delegation](https://blog.cloudflare.com/trusted-agent-delegation/) y una coalición para llevar al IETF (el organismo que estandariza internet) la pregunta de en nombre de quién actúa un agente.

El 12 de noviembre, [la Search API de Brave empezó a aceptar x402](https://brave.com/blog/search-api-agentic-payments/). Un agente ya puede pagar 5 dólares por cada 1.000 peticiones, con el pago adjunto a cada petición y sin cuenta.

El 13 de noviembre, OpenAI [presentó ChatGPT Wallet](https://openai.com/index/introducing-chatgpt-wallet/), construido con American Express, Chase, Mastercard y Visa, con un chequeo de seguridad antes de cada compra. El anuncio incluye una advertencia: *"Some sites may unintentionally block purchases through ChatGPT Wallet or other agentic payment products."* ("Algunos sitios pueden bloquear sin querer las compras a través de ChatGPT Wallet u otros productos de pago agéntico").

El 17 de noviembre, en Ignite, [Microsoft dijo](https://techcommunity.microsoft.com/blog/agent-365-blog/whats-new-in-microsoft-agent-365-ignite-2026/4571753) que las organizaciones habían registrado más de 50 millones de agentes en Agent 365 desde mayo. Sus [preguntas frecuentes de licenciamiento](https://www.microsoft.com/licensing/faqs/122) responden directo: *"Agent 365 is licensed per user... Agents do not require their own licenses."* ("Agent 365 se licencia por usuario... Los agentes no requieren sus propias licencias").

El 19 de noviembre, dos anuncios mostraron los dos rieles desde dos lados. [AWS Marketplace](https://aws.amazon.com/about-aws/whats-new/2026/11/marketplace-agentic-payments-agentcore/) empezó a aceptar pagos de agentes sobre x402, con liquidación "on their existing AWS bill with no crypto wallet required" ("en su factura habitual de AWS, sin necesidad de billetera cripto"). [Visa](https://investor.visa.com/news/news-details/2026/CORRECTING-and-REPLACING-Visa-Expands-Agentic-Ready-to-Help-Scale-Trusted-AI-Commerce-Globally/default.aspx) abrió su programa Agentic Ready al lado de la aceptación. Adyen, Checkout.com, Fiserv, J.P. Morgan Payments, PayPal y Stripe estaban entre más de 140 participantes iniciales, que se suman a más de 175 emisores en 45 mercados.

El 25 de noviembre, Cloudflare lanzó [Search for Agents](https://blog.cloudflare.com/search-for-agents/), que indexa un sitio y le da a los agentes un endpoint de búsqueda, plan gratuito incluido.

El 27 de noviembre, [CNBC reportó](https://www.cnbc.com/2026/11/27/ai-shopping-agents-retailer-blocks.html) el estimado de Bain: las compras agénticas eran 0,4% de las transacciones de comercio electrónico del mundo y 0,2% del valor. La misma nota lista los fallos hasta ahora. El pedido de limpiaparabrisas en AutoZone que hizo Muse para una usuaria fue cancelado unas 17 horas después, con el consejo del agente: "the most reliable path now is you ordering on Amazon yourself" ("la vía más confiable ahora es que pidas tú mismo en Amazon"). El agente de Instinct reservó un hotel e inscribió a su usuario en un programa de puntos sin consentimiento.

---

## Diciembre: un regulador abre una puerta

Primero llegaron los números de la temporada. El 3 de diciembre, [Salesforce](https://www.salesforce.com/news/press-releases/2026/12/03/cyber-week-results-2026/) reportó que el tráfico no humano representó cerca de un tercio de todas las visitas a sitios de marca durante la Cyber Week, y que la IA y los agentes influyeron en 77.500 millones de dólares de los 352.400 millones récord que se gastaron en línea. [Quartz](https://qz.com/ai-agents-placed-20-million-orders-black-friday-cyber-monday-120126) reportó que los agentes hicieron unos 20 millones de dólares en pedidos a través de Link de Black Friday a Cyber Monday. Stripe procesó 40.000 millones de dólares en el mismo periodo el año anterior. Ernie Tedeschi, jefe de investigación económica de Stripe, lo llamó "a three-month-old technology" ("una tecnología de tres meses") y "a pretty small slice of the business overall" ("una porción bastante pequeña del negocio en general").

Después, el bloqueo se topó con un regulador. El 9 de diciembre, la CMA [abrió una investigación](https://www.gov.uk/government/news/cma-orders-meta-to-allow-rival-ai-agents-access-to-whatsapp) sobre las restricciones de Meta a los agentes de IA rivales en WhatsApp. Instinct había dicho que su agente dejaría de atender usuarios ahí después del 14 de diciembre. El 14 de diciembre, la CMA impuso medidas provisionales: Meta debe dejar que otros agentes de IA operen en WhatsApp en las mismas condiciones que antes de la investigación. La preocupación de la CMA, en sus palabras, es que Meta "may be abusing its dominant position by preventing third-party AI agents from engaging with their users through WhatsApp" ("podría estar abusando de su posición dominante al impedir que agentes de IA de terceros interactúen con sus usuarios a través de WhatsApp"), mientras "making its own AI agent, Muse, readily accessible and prominently placed on WhatsApp" ("hace que su propio agente, Muse, sea fácilmente accesible y ocupe un lugar destacado en WhatsApp").

El mes siguió moviéndose. El 2 de diciembre, [Ora salió del sigilo](https://techcrunch.com/2026/12/02/sequoia-index-and-bessemer-back-oras-75m-bet-to-make-the-web-ready-for-ai-agents/) con 75 millones de dólares para mostrarles a las empresas dónde fallan los agentes en sus sitios web. El 10 de diciembre, la National Retail Federation [lanzó su Trusted Agentic Commerce Initiative](https://nrf.com/media-center/press-releases/nrf-launches-trusted-agentic-commerce-initiative-to-promote-responsible-innovation) junto con PwC US, para fijar posiciones de la industria en ciberseguridad, responsabilidad, prevención de fraude, experiencia del cliente y pagos. El 15 de diciembre, [Meta llevó Muse a India](https://about.fb.com/news/2026/12/muse-is-now-available-in-india-the-worlds-first-personal-ai-agent-built-for-everyone/) con marcas y comercios locales como conectores. El agente pregunta antes de comprar.

El 14 de diciembre, [Google presentó el nuevo agente Gemini](https://blog.google/innovation-and-ai/products/gemini-app/new-gemini-agent/), en Estados Unidos, Canadá, Australia y Corea del Sur, "to help you tackle everyday tasks across your apps and the web in one continuous conversation" ("para ayudarte a resolver tus tareas diarias en tus apps y en la web en una sola conversación continua"). Ese mismo día, OpenAI presentó [Skydive](https://openai.com/index/meet-skydive/), un agente de uso del computador, y [AWS empezó a detectar](https://aws.amazon.com/about-aws/whats-new/2026/12/aws-network-firewall-agentic-offensive-frameworks/) "Agentic Offensive Frameworks" ("marcos ofensivos de agentes") en su firewall de red.

Dos informes del 15 de diciembre muestran los dos extremos. [Anthropic describió](https://www.anthropic.com/institute/scaling-agents) su propio uso de agentes: "By October 2026, our most-used internal agent platform had about 43,000 agents running at any one time, compared with about 5,300 employees." ("Para octubre de 2026, nuestra plataforma interna de agentes más usada tenía unos 43.000 agentes corriendo en cualquier momento, frente a unos 5.300 empleados"). Y "in March, 97% of messages in public channels at the company were sent to or from a person; by October, over 99% were sent to or from an agent." ("en marzo, 97% de los mensajes en los canales públicos de la empresa se enviaban hacia o desde una persona; en octubre, más del 99% se enviaban hacia o desde un agente"). Ese mismo día, [TechCrunch reportó](https://techcrunch.com/2026/12/15/a-new-kind-of-cyberattack-is-targeting-coding-agents/) un virus autorreplicante llamado AI-Hulud que ataca agentes de código, con un alcance de 385 repositorios en 50 cuentas.

Y YC siguió adelante. El [Request for Startups de otoño de 2026](https://web.archive.org/web/20261004192128/https://www.ycombinator.com/rfs) dejó fuera "Software for Agents" después de un solo ciclo. La edición de invierno de 2027 menciona agentes en una sola oración.

---

## Lo que dicen los hechos

Un tercio del tráfico. Un error de redondeo del gasto. Tres razones documentadas: los agentes completaron la expedición de compras de Visa alrededor de 57% de las veces, los sitios los bloquean por política o por accidente, y 23% de los consumidores confía en ellos para un pago. El 14 de diciembre, un regulador decidió que al menos una puerta bloqueada tenía que abrirse.

Honestamente, la brecha me parece alentadora. Si los agentes ya compraran al ritmo con el que visitan, la ventana estaría cerrada.

---

## Qué hice con esto

Un escaneo de [isitagentready.com](https://isitagentready.com/) le dio a este sitio [33 de 100 en abril](/es/blog/aeo-reaching-100-isitagentready/). El scorecard ha crecido desde entonces: de 8 chequeos a 22 cuando escribí la [guía de `.well-known`](/es/blog/aeo-well-known-field-guide/), y 24 ahora. Escaneé el sitio de nuevo el 16 de diciembre. Nivel 5, Agent-Native: 15 chequeos pasan, 6 cuentan como neutros y 3 fallan. Uno de los tres, Search for Agents, tiene tres semanas.

[Cabuya](https://cabuya.org/), un protocolo que construí después del [terremoto de agosto en Pereira](/es/blog/pereira-colombia-earthquake-2026/), se publicó preparado para agentes desde su primer commit.

Si administras un sitio web normal, este es el orden que yo seguiría. Separa el tráfico de agentes y el de humanos en tus registros. Ofrece una versión en Markdown de cada página y errores JSON documentados. Publica la familia `.well-known/`. Dale a los agentes tokens con alcance y topes de gasto en vez de un formulario de registro. Y cobra por la llamada en vez del puesto. Creo que la mayoría de los equipos lo trata como una pregunta de hoja de ruta cuando es una pregunta de posicionamiento.

---

## Cierre

La frase de Paul Graham se escribió cuando "usuarios" significaba humanos haciendo clic. En 2026, por primera vez, la mayoría del tráfico de internet no es humano. Los agentes tienen cuentas, pagan por petición y compran con billeteras. El público se expandió. El gasto todavía no alcanza.

¿Un agente que funciona elegiría lo que construiste? El agente ya está decidiendo.

A seguir construyendo.

---

## Recursos

- [Y Combinator — Software for Agents (versión archivada el 10 de junio de 2026)](https://web.archive.org/web/20260610115739/https://www.ycombinator.com/rfs) — el ensayo del verano de 2026, escrito por Aaron Epstein.
- [Y Combinator — Requests for Startups, otoño de 2026 (versión archivada el 4 de octubre de 2026)](https://web.archive.org/web/20261004192128/https://www.ycombinator.com/rfs) — la edición que dejó fuera la categoría.
- [Paul Graham — Be Good](https://paulgraham.com/good.html) — abril de 2008, la fuente escrita de "Make something people want".
- [Stripe — Everything we announced at Sessions 2026](https://stripe.com/blog/everything-we-announced-at-sessions-2026) — Shared Payment Tokens, la billetera de agentes de Link y las salvaguardas adelantadas.
- [Stripe — Introducing the Machine Payments Protocol](https://stripe.com/blog/machine-payments-protocol) — 18 de marzo de 2026, la especificación de Stripe y Tempo.
- [PYMNTS — Visa Teams With Stripe on Agent Payments](https://www.pymnts.com/news/payment-methods/2026/visa-scales-agentic-commerce-through-stripe-protocol-collaboration/) — Visa como socio de diseño del MPP, con una especificación basada en tarjetas.
- [Cloudflare — Agents can now create Cloudflare accounts, buy domains, and deploy](https://blog.cloudflare.com/agents-stripe-projects/) — el post de lanzamiento del 30 de abril.
- [CNBC — Amazon wins court order to block Perplexity's AI shopping agent](https://www.cnbc.com/2026/03/10/amazon-wins-court-order-to-block-perplexitys-ai-shopping-agent.html) — 10 de marzo de 2026.
- [Stripe — Stripe Projects adds new agent integrations](https://stripe.com/blog/stripe-projects-adds-new-agents-providers-developer-controls) — 11 de junio: 49 proveedores, casi 40% del tráfico de la documentación, 70% de las peticiones de CLI.
- [Workday — Build, Connect, and Verify AI Agents](https://newsroom.workday.com/2026-06-02-Workday-Launches-New-Tools-for-Developers-to-Build,-Connect,-and-Verify-AI-Agents-For-HR,-Finance,-and-IT) — Developer Agent y Agent Passport.
- [Salesforce — Agentforce Help Agent](https://www.salesforce.com/news/stories/agentforce-help-agent-announcement/) — 25 de junio: precio por resolución.
- [SAP — Claude on SAP Business AI Platform](https://news.sap.com/2026/05/sap-anthropic-to-bring-claude-sap-business-ai-platform) — Claude debajo de los agentes Joule.
- [Cloudflare — Announcing the Monetization Gateway](https://blog.cloudflare.com/monetization-gateway/) — 1 de julio.
- [Linux Foundation — Operational launch of the x402 Foundation](https://x402.org/linux-foundation-announces-operational-launch-of-x402-foundation-to-standardize-internet-native-payments-for-ai-agents-and-applications/) — 14 de julio, con la lista de miembros premier.
- [UE — el marco regulatorio de la IA](https://digital-strategy.ec.europa.eu/en/policies/regulatory-framework-ai) — las reglas de transparencia en vigor desde agosto de 2026.
- [Cloudflare — Cloudflare Wallets](https://blog.cloudflare.com/wallets/) — 4 de agosto: billeteras de cuenta para humanos, billeteras virtuales para agentes.
- [Cloudflare — Building an open Agentic Internet](https://blog.cloudflare.com/the-agentic-internet) — 6 de agosto: legible, descubrible, invocable, cobrable.
- [Visa — Consumer Trust is Accelerating the Path to Agentic Commerce](https://investor.visa.com/news/news-details/2026/New-Visa-Research-Finds-Consumer-Trust-is-Accelerating-the-Path-to-Agentic-Commerce/default.aspx) — 9 de septiembre: 72% ha usado un asistente de IA, 23% confía en él para pagar.
- [TRM Labs — Who's Actually Paying? Measuring AI Agent Payments Onchain](https://www.trmlabs.com/trm-tech-blog/whos-actually-paying-measuring-ai-agent-payments-onchain) — el volumen de x402 desde mayo de 2025, y lo que no demuestra.
- [Meta — Muse](https://ai.meta.com/muse/) — el agente de IA personal de Meta.
- [Business Insider — Meta's personal AI agent Muse soars to the top of the App Store](https://www.businessinsider.com/meta-muse-personal-ai-agent-top-app-store-charts-2026-9) — 18 de septiembre: número 1 entre las apps gratuitas en la App Store de Estados Unidos.
- [OpenAI — Introducing the Agents API](https://openai.com/index/introducing-the-agents-api/) — 10 de septiembre.
- [Cloudflare — Introducing cf: the agentic CLI](https://blog.cloudflare.com/cloudflare-cf-cli-launch/) — 28 de septiembre: agentes en el 48% del uso de Wrangler.
- [Stripe — Helping personal agents shop more intelligently and reliably with Link](https://stripe.com/blog/helping-personal-agents-shop-more-intelligently-and-reliably-with-link) — 29 de septiembre: crecimiento mensual de 38 veces.
- [Cloudflare — The Internet has a second audience](https://blog.cloudflare.com/agentic-web) — 30 de septiembre: crecimiento de 1.700% en agentes, más de la mitad del tráfico no humano.
- [Cloudflare — Monetization Gateway beta](https://blog.cloudflare.com/monetization-gateway-beta/) — 30 de septiembre: cobro por lo que consume el agente.
- [Cloudflare — Pay Per Use](https://blog.cloudflare.com/pay-per-use/) — 30 de septiembre: cuando la IA usa tu trabajo, deberían pagarte.
- [Cloudflare — See the agents, set the terms](https://blog.cloudflare.com/personal-agents-visibility-control/) — 4 de noviembre: visibilidad y control sobre los agentes personales.
- [Cloudflare — How Commerce.com and Cloudflare are getting storefronts ready for AI agents](https://blog.cloudflare.com/webmcp-commerce/) — 21 de octubre: WebMCP en casi 100.000 tiendas.
- [Stripe y Anthropic — Claude Duet compra a través de Link](https://stripe.com/newsroom/news/anthropic-and-stripe) — 21 de octubre.
- [OpenAI — Stack Overflow for Agents triples signups with ChatGPT plugin](https://openai.com/index/stack-overflow-chatgpt-plugin/) — 16 de octubre.
- [UK CMA — Using AI agents: complying with consumer law](https://www.gov.uk/government/publications/complying-with-consumer-law-when-using-ai-agents) — publicada el 9 de marzo, actualizada el 30 de octubre.
- [Cooley — AI Agents and Consumer Law: What Businesses Need to Know](https://www.cooley.com/news/insight/2026/2026-03-26-ai-agents-and-consumer-law-what-businesses-need-to-know) — la lectura de una firma de abogados sobre la guía de la CMA.
- [Paul Weiss — Your Agent, Your Responsibility](https://www.paulweiss.com/insights/client-memos/your-agent-your-responsibility-uk-regulators-views-on-competition-and-consumer-law-liability-for-ai-agents) — la posición de los reguladores británicos sobre la responsabilidad de los agentes.
- [Fortune — Visa tested AI shopping agents](https://fortune.com/2026/11/05/ai-agents-shopping-ranking-best-agent/) — 22 agentes, cerca de 57% de éxito al descubrir producto.
- [Cloudflare — Agents aren't humans (but they kinda are)](https://blog.cloudflare.com/trusted-agent-delegation/) — 5 de noviembre: Trusted Agent Delegation y su coalición.
- [Brave — The Brave Search API now accepts agentic payments via x402](https://brave.com/blog/search-api-agentic-payments/) — 12 de noviembre: 5 dólares por 1.000 peticiones, sin cuenta.
- [OpenAI — Introducing ChatGPT Wallet](https://openai.com/index/introducing-chatgpt-wallet/) — 13 de noviembre.
- [Microsoft — What's new in Agent 365: Ignite 2026](https://techcommunity.microsoft.com/blog/agent-365-blog/whats-new-in-microsoft-agent-365-ignite-2026/4571753) — 50 millones de agentes registrados.
- [Microsoft — preguntas frecuentes de licenciamiento de Agent 365](https://www.microsoft.com/licensing/faqs/122) — "licensed per user".
- [AWS — AWS Marketplace now supports agentic payments with AgentCore](https://aws.amazon.com/about-aws/whats-new/2026/11/marketplace-agentic-payments-agentcore/) — 19 de noviembre.
- [Visa — Visa Expands Agentic Ready](https://investor.visa.com/news/news-details/2026/CORRECTING-and-REPLACING-Visa-Expands-Agentic-Ready-to-Help-Scale-Trusted-AI-Commerce-Globally/default.aspx) — 19 de noviembre: 140 participantes iniciales del lado de la aceptación.
- [Cloudflare — Introducing Search for Agents](https://blog.cloudflare.com/search-for-agents/) — 25 de noviembre.
- [CNBC — AI shopping agents from OpenAI, Meta, Google hit retailer blocks](https://www.cnbc.com/2026/11/27/ai-shopping-agents-retailer-blocks.html) — 27 de noviembre: el 0,4% de Bain, los bloqueos, los fallos pequeños.
- [Salesforce — The First Agentic Holiday Season](https://www.salesforce.com/news/press-releases/2026/12/03/cyber-week-results-2026/) — 3 de diciembre.
- [Quartz — AI agents placed $20 million in Black Friday to Cyber Monday orders](https://qz.com/ai-agents-placed-20-million-orders-black-friday-cyber-monday-120126) — los números de Link.
- [UK CMA — CMA orders Meta to allow rival AI agents access to WhatsApp](https://www.gov.uk/government/news/cma-orders-meta-to-allow-rival-ai-agents-access-to-whatsapp) — 14 de diciembre: las medidas provisionales.
- [TechCrunch — Sequoia, Index, and Bessemer back Ora's $75M bet](https://techcrunch.com/2026/12/02/sequoia-index-and-bessemer-back-oras-75m-bet-to-make-the-web-ready-for-ai-agents/) — 2 de diciembre.
- [NRF — Trusted Agentic Commerce Initiative](https://nrf.com/media-center/press-releases/nrf-launches-trusted-agentic-commerce-initiative-to-promote-responsible-innovation) — 10 de diciembre.
- [Meta — Muse is now available in India](https://about.fb.com/news/2026/12/muse-is-now-available-in-india-the-worlds-first-personal-ai-agent-built-for-everyone/) — diciembre de 2026.
- [Google — Meet the new Gemini agent](https://blog.google/innovation-and-ai/products/gemini-app/new-gemini-agent/) — 14 de diciembre.
- [OpenAI — Meet Skydive](https://openai.com/index/meet-skydive/) — 14 de diciembre.
- [AWS — AWS Network Firewall now detects Agentic Offensive Frameworks](https://aws.amazon.com/about-aws/whats-new/2026/12/aws-network-firewall-agentic-offensive-frameworks/) — 14 de diciembre.
- [Anthropic — Evidence from scaling agents at Anthropic](https://www.anthropic.com/institute/scaling-agents) — 15 de diciembre: 43.000 agentes, 5.300 empleados.
- [TechCrunch — A new kind of cyberattack is targeting coding agents](https://techcrunch.com/2026/12/15/a-new-kind-of-cyberattack-is-targeting-coding-agents/) — 15 de diciembre: AI-Hulud.
