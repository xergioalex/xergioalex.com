---
title: "Construye algo que los agentes de IA quieran"
description: "Los agentes de IA llenan las tiendas en línea, pero casi no compran. Por qué pasa, quién les cierra la puerta y cómo preparar un sitio web normal para ellos."
pubDate: "2026-12-17"
heroImage: "/images/blog/posts/make-something-agents-want/hero-es.webp"
heroLayout: "banner"
tags: ["tech", "personal", "ai-agents", "cloudflare"]
keywords: ["agentes de compras con IA", "comercio agéntico 2026", "qué es el comercio agéntico", "cómo preparar un sitio web para agentes de IA", "tráfico de agentes de IA 2026", "pagos de agentes con x402", "qué es WebMCP", "software para agentes Y Combinator"]
series: "working-with-agents"
seriesOrder: 9
draft: true
---

En octubre, Maia Bittner necesitaba con urgencia cambiar los limpiaparabrisas de su carro. Bittner dirige el producto de una fintech, y en vez de ir a buscarlos le pidió a Muse, el agente personal de Meta, que se los comprara en AutoZone. Unas 17 horas después, Muse volvió con una noticia: AutoZone había cancelado el pedido por un error sin especificar. También traía un consejo: *"Honestly, the most reliable path now is you ordering on Amazon yourself"* ("La verdad, lo más confiable ahora es que lo pidas tú en Amazon").

Un agente de compras recomendando que las compras las hagas tú. Y para colmo señaló a Amazon, que en septiembre le había cerrado la puerta a Muse. [Lo contó CNBC](https://www.cnbc.com/2026/11/27/ai-shopping-agents-retailer-blocks.html) el mismo día del Black Friday.

Seis meses antes, ese comprador era el futuro de internet.

## El lema, con una palabra cambiada

El 27 de abril, Y Combinator publicó una de sus peticiones de startups, "Software for Agents", escrita por [Aaron Epstein](https://www.ycombinator.com/people/aaron-epstein). Empieza así: *"The next trillion users on the internet won't be people. They'll be AI agents"* ("El próximo billón de usuarios de internet no serán personas. Serán agentes de IA").

Yo [pasé por YC](/es/blog/how-we-got-into-y-combinator/), así que ahí reconocí el lema de la casa. El original es *"Make something people want"*, construye algo que la gente quiera, y según Paul Graham [se les ocurrió](https://paulgraham.com/good.html) más o menos un mes después de empezar. En el video de Epstein le cambiaron una palabra.

<figure>
  <img src="/images/blog/posts/make-something-agents-want/figure-yc-tweet.webp" alt="Captura del post de Y Combinator en X del 27 de abril de 2026, titulado 'Software for Agents' y firmado por Aaron Epstein, con un fotograma de video que dice 'make something agents want'." width="960" height="1058" loading="lazy" />
  <figcaption>La petición de YC, con el lema en el subtítulo del video. <a href="https://x.com/ycombinator/status/2048834309994565832">Post original</a>, 27 de abril de 2026.</figcaption>
</figure>

Dos días después, Cloudflare anunció que los agentes ya podían ser sus clientes: abrir una cuenta, pagar una suscripción, registrar un dominio y salir con un token para desplegar código. El humano da el permiso y acepta los términos de servicio. El resto lo hace el agente, con [un tope inicial de 100 dólares al mes por proveedor](https://blog.cloudflare.com/agents-stripe-projects/), por si se emociona.

<figure>
  <img src="/images/blog/posts/make-something-agents-want/figure-cloudflare-tweet.webp" alt="Captura del post de Cloudflare en X del 29 de abril de 2026 anunciando que los agentes ya pueden ser clientes de Cloudflare: pueden crear una cuenta, iniciar una suscripción de pago, registrar un dominio y recibir un token de API para desplegar código." width="960" height="908" loading="lazy" />
  <figcaption>Dos días después, Cloudflare. <a href="https://x.com/Cloudflare/status/2049545195914498139">Post original</a>, 29 de abril de 2026.</figcaption>
</figure>

Han pasado ocho meses, y en ese tiempo muchas empresas grandes sacaron una billetera, un protocolo o un agente que compra. Podría hacer la lista, pero me interesa más otra cosa: qué han querido los agentes hasta ahora, y qué les ha costado conseguir. La versión corta: ya son clientes de las herramientas para programadores, y en las tiendas miran mucho y compran casi nada.

## Donde el agente ya es cliente

En la terminal, la ventana de texto donde trabaja un programador, ya ganaron. Wrangler es la herramienta de línea de comandos de Cloudflare. En marzo de 2026 los agentes ya hacían la cuarta parte de su uso; un año antes no llegaban al 10%. A finales de septiembre, [el 48%](https://blog.cloudflare.com/cloudflare-cf-cli-launch/).

En Stripe pasa algo parecido: en junio, los agentes ya eran [casi el 40% del tráfico de su documentación](https://stripe.com/blog/stripe-projects-adds-new-agents-providers-developer-controls). Escribes una guía pensando en un desarrollador con un café al lado, y cuatro de cada diez visitas no toman café.

El ejemplo más claro es también el más pequeño. Desde noviembre, un agente puede usar [el buscador de Brave](https://brave.com/blog/search-api-agentic-payments/) sin tener cuenta. Hace la petición, el servidor le responde con un código 402 ("se requiere pago") y el precio, el agente paga medio centavo de dólar y repite la petición con el comprobante. El protocolo se llama x402, y ahí no hay registro, ni correo de confirmación, ni plan Pro. En marzo [escribí sobre ese código 402](/es/blog/the-agent-economy/), que llevaba más de treinta años reservado para uso futuro. Ya tiene uso.

Que las herramientas de desarrollo vayan adelante tiene una explicación sencilla: ya eran texto. Un comando, una documentación y un error que explica qué salió mal le sirven igual a una persona que a un programa. Nadie tuvo que inventar una tienda nueva para los agentes. Entraron por la que ya existía.

Comprar unos limpiaparabrisas es otra historia.

## Miran mucho, compran poco

A que un agente busque, escoja o pague por ti le dicen *comercio agéntico*. Salesforce midió la Cyber Week, la semana del Black Friday, y encontró que [cerca de un tercio de las visitas](https://www.salesforce.com/news/press-releases/2026/12/03/cyber-week-results-2026/) a los sitios de marcas no era humano. Ahí caben bots de todo tipo, no solo agentes con lista de compras. Pero es mucha gente en la calle, o mucho algo.

Bain, por su lado, calcula que las compras hechas por agentes son [el 0,4% de las transacciones](https://www.cnbc.com/2026/11/27/ai-shopping-agents-retailer-blocks.html) del comercio electrónico mundial y el 0,2% del valor.

<figure>
  <img src="/images/blog/posts/make-something-agents-want/diagram-visits-vs-purchases-es.webp" alt="Tres barras sobre la misma escala de cero a cien por ciento: cerca de un tercio de las visitas a sitios de marca no son humanas, frente a 0,4% de las transacciones y 0,2% del valor de las compras hechas por agentes." width="1600" height="900" loading="lazy" />
  <figcaption>Tres medidas de fuentes distintas, en la misma escala. La primera es de la Cyber Week; las otras dos, la estimación de Bain para el comercio electrónico mundial.</figcaption>
</figure>

En dinero se ve más claro. Del Black Friday al Cyber Monday, los agentes hicieron [unos 20 millones de dólares en pedidos](https://qz.com/ai-agents-placed-20-million-orders-black-friday-cyber-monday-120126) a través de Link, la billetera de Stripe. En esos mismos días del año anterior, por Stripe pasaron más de 40.000 millones. Son cinco centavos por cada cien dólares. El jefe de investigación económica de Stripe lo llamó *"a three-month-old technology"* ("una tecnología de tres meses").

<figure>
  <img src="/images/blog/posts/make-something-agents-want/window-shoppers.webp" alt="Decenas de robots pequeños pegan la cara a las vitrinas iluminadas de un mercado nocturno mientras una vendedora mira una caja de madera casi vacía." width="1400" height="933" loading="lazy" />
  <figcaption>Mucho cliente en la vitrina y una sola moneda en la caja.</figcaption>
</figure>

¿Por qué miran tanto y compran tan poco? Encuentro tres razones, y las dos primeras son fáciles de entender.

Todavía se equivocan. Visa puso a 22 agentes a buscar un televisor, un portátil y un aparato para el pelo, 15 veces cada uno, y [acertaron alrededor del 57%](https://fortune.com/2026/11/05/ai-agents-shopping-ranking-best-agent/). Eso es encontrar el producto correcto; pagarlo es otro problema. Un amigo que acierta con la mitad de los mandados es un buen amigo, pero no le das la tarjeta.

Y la gente no les da la tarjeta. En una [encuesta de la misma Visa](https://investor.visa.com/news/news-details/2026/New-Visa-Research-Finds-Consumer-Trust-is-Accelerating-the-Path-to-Agentic-Commerce/default.aspx) en Estados Unidos, el 72% ya había usado un asistente de IA y solo el 23% confiaba en la IA generativa para manejar sus pagos.

La tercera razón es que muchas tiendas no los dejan entrar.

## Quién les cierra la puerta a los agentes, y quién se la abre

Amazon bloqueó a Muse en septiembre y a Grok Bot, el agente de xAI, en octubre. Con Perplexity llevaba más tiempo peleando: en marzo consiguió [una orden judicial temporal](https://www.cnbc.com/2026/03/10/amazon-wins-court-order-to-block-perplexitys-ai-shopping-agent.html) para sacar de su sitio a Comet, el navegador con agente, y en agosto [un tribunal de apelaciones la tumbó](https://www.engadget.com/2230471/perplexity-has-successfully-overturned-amazons-injunction-on-its-ai-shopping-bot/). El caso sigue abierto, pero la razón del tribunal da para pensar un rato: quien entra a Amazon no es Perplexity, es la persona que usa Comet.

Ahí está la discusión completa. Si mi agente entra a tu tienda, ¿entré yo o entró un robot? Para el dueño del sitio, [todo llega como tráfico automatizado](https://blog.cloudflare.com/personal-agents-visibility-control/). Hasta hay puertas cerradas sin querer: cuando OpenAI presentó su billetera en noviembre, avisó que algunos sitios [podían bloquear las compras sin proponérselo](https://openai.com/index/introducing-chatgpt-wallet/). Años de defensas contra bots, funcionando tal como las configuramos.

<figure>
  <img src="/images/blog/posts/make-something-agents-want/closed-shutter.webp" alt="Un robot con morral y lista de compras espera frente a una persiana cerrada, mientras en el puesto de al lado un vendedor le abre a otro robot." width="1400" height="933" loading="lazy" />
  <figcaption>El mismo mercado, la misma noche. Depende de a qué puesto llegues.</figcaption>
</figure>

En WhatsApp ya intervinieron los reguladores. Meta había dejado por fuera a los asistentes de otras empresas mientras le daba un lugar destacado al suyo. La Comisión Europea [le ordenó abrir en junio](https://thenextweb.com/news/eu-meta-whatsapp-ai-rivals-interim-order), y el 14 de diciembre la autoridad de competencia británica [hizo lo mismo para el Reino Unido](https://www.gov.uk/government/news/cma-orders-meta-to-allow-rival-ai-agents-access-to-whatsapp). Son medidas provisionales y las investigaciones siguen, pero ya hay autoridades defendiendo la entrada de un bot a un chat.

Otros prefirieron abrir sin que nadie los obligara. En octubre, Commerce.com activó WebMCP en [casi 100.000 tiendas](https://blog.cloudflare.com/webmcp-commerce/). WebMCP es un estándar de navegador, todavía experimental, con el que una página le dice al agente qué puede hacer en ella ("aquí se busca un producto") en vez de dejarlo adivinar cuál botón es cuál. El anuncio arranca burlándose un poco del asunto: la IA puede escribir código y pasar el examen de abogacía, *"but it still struggles to buy a pair of shoes online"* ("pero todavía le cuesta comprar un par de zapatos en línea").

## ¿Y a quién le mando la factura?

Los que hacemos software por suscripción tenemos nuestra propia versión del problema. Lo normal ha sido cobrar por puesto: tantas personas, tanto al mes. En agosto, Cloudflare escribió que *"seat-based models do not work when the user is a program"* ("los modelos por puesto no funcionan cuando el usuario es un programa"), en [un texto](https://blog.cloudflare.com/the-agentic-internet) que además vende la alternativa. Microsoft piensa distinto: Agent 365, su producto para administrar agentes, [se licencia por usuario](https://www.microsoft.com/licensing/faqs/122), y los agentes no necesitan licencia propia.

Alguno de los dos se va a equivocar. Yo cobraría por uso, porque un agente puede hacer en una hora lo que una persona hace en un mes, o no volver nunca. A Microsoft le doy algo de razón, eso sí: a un gerente financiero le puedes explicar un puesto. Explícale once mil llamadas.

## Cómo preparar un sitio normal para los agentes

Este blog es mi puesto del mercado. No vende nada, así que mi versión es modesta: que un agente pueda entrar, leer y entender qué hay. En abril, [isitagentready.com](https://isitagentready.com/), la herramienta de Cloudflare que revisa eso, le puso [33 de 100](/es/blog/aeo-reaching-100-isitagentready/). Trabajé hasta llegar a 100, y entonces cambiaron el examen. Pasó de 8 chequeos a 24. El 16 de diciembre lo corrí otra vez: 15 pasan, 6 cuentan como neutros y 3 fallan. Uno de los que fallan revisa algo que existía hacía tres semanas.

El puntaje se va a seguir moviendo. El orden de las cosas, no tanto. Si tienes un sitio normal y una tarde libre, yo iría en este orden:

1. **Mira quién te visita.** Separa en tus registros el tráfico de agentes y el de personas. Sin eso, todo lo demás es fe.
2. **Dales texto.** Una versión en Markdown de cada página, y errores que digan qué salió mal y qué hacer.
3. **Pon el letrero.** La carpeta [`.well-known/`](/es/blog/aeo-well-known-field-guide/) es donde un agente busca qué ofreces y cómo se usa.
4. **Dales una llave pequeña.** Un token con permisos limitados y tope de gasto, en vez de un formulario de registro.
5. **Cobra por llamada**, si cobras.

Los tres primeros también le sirven a la gente. Si mañana los agentes se pasan de moda, te quedas con un sitio mejor documentado.

## Antes de que se llene la calle

En la [lista de otoño](https://web.archive.org/web/20261004192128/https://www.ycombinator.com/rfs) de YC, "Software for Agents" ya no estaba. En [la de invierno de 2027](https://www.ycombinator.com/rfs), los agentes aparecen en una sola frase, dentro de una idea sobre subsidios del gobierno. Puede ser que la moda haya pasado, o que ya no haga falta pedirlo.

A mí la distancia entre lo que miran y lo que compran me parece una buena noticia para los que construimos. Si los agentes ya compraran al ritmo al que visitan, los puestos del mercado tendrían dueño. Todavía no lo tienen. Hay tiempo para aprender qué quiere este cliente, y el método es el de toda la vida: ver qué intenta hacer, dónde se traba, y arreglar eso.

Para empezar, unos limpiaparabrisas.

---

## Recursos

- [CNBC: los bloqueos a los agentes de compras](https://www.cnbc.com/2026/11/27/ai-shopping-agents-retailer-blocks.html), con la historia de los limpiaparabrisas y la estimación de Bain.
- [YC: Software for Agents](https://web.archive.org/web/20260610115739/https://www.ycombinator.com/rfs), la petición original, archivada en junio de 2026.
- [Paul Graham: Be Good](https://paulgraham.com/good.html), de dónde sale "Make something people want".
- [Cloudflare: The Internet has a second audience](https://blog.cloudflare.com/agentic-web), su medición de 2026: más de la mitad del tráfico de internet ya no es humano.
- [TRM Labs: Who's Actually Paying?](https://www.trmlabs.com/trm-tech-blog/whos-actually-paying-measuring-ai-agent-payments-onchain), por qué contar pagos por x402 no es lo mismo que contar agentes.
- [Autoridad de competencia británica: guía sobre agentes y derecho del consumidor](https://www.gov.uk/government/publications/complying-with-consumer-law-when-using-ai-agents), para quien ponga un agente a atender clientes.
