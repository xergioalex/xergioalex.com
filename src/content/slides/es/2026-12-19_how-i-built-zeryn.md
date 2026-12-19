---
type: native
title: 'Cómo construí a Zeryn'
description: 'La historia de Zeryn, el asistente de IA de Pereira Tech Talks: manos en una Raspberry Pi, cerebro en la nube, una personalidad reescrita y lecciones.'
pubDate: 2026-12-19
heroImage: '/images/slides/how-i-built-zeryn/cover.webp'
draft: false
theme: dark
transition: fade
syntaxHighlight: false
math: false
---

<!-- Z01 · portada -->

<!-- .slide: class="aod zry" data-background-image="/images/slides/how-i-built-zeryn/cover.webp" data-background-size="cover" data-background-position="center" data-background-color="#04070C" data-aod-id="Z01" -->

<h1 style="position:absolute;width:1px;height:1px;overflow:hidden;clip:rect(0 0 0 0);white-space:nowrap">Cómo construí a Zeryn, el asistente virtual de Pereira Tech Talks. Sergio Florez, CTO en DailyBot. TutAIna Hackathon, HackCOL, Cartago 2026.</h1>

Note: Arranco con la portada en silencio. Esta charla es la historia de Zeryn, el asistente que vive en el WhatsApp de la comunidad: cómo nació, qué se rompió y qué aprendí. En la portada estamos Zeryn y yo, lado a lado.

---

<!-- Z02 · pereira-tech-talks -->

<!-- .slide: class="aod zry" data-background-color="#04070C" data-aod-id="Z02" -->

<div class="aod-ptt">
<div class="aod-col"><img class="aod-art aod-logo" src="/images/slides/the-art-of-directing-agents/community/pereira-tech-talks.webp" width="478" height="158" alt="Logo de Pereira Tech Talks"><p class="aod-link"><a href="https://pereiratechtalks.org">pereiratechtalks.org</a></p></div>
<img class="aod-qr" src="/images/slides/the-art-of-directing-agents/community/qr-pereira-tech-talks.webp" width="797" height="797" alt="Código QR de WhatsApp de Pereira Tech Talks">
</div>

Note: Un saludo a la comunidad de Pereira Tech Talks. Zeryn existe por esta comunidad y para ella. Dejo el QR para quien quiera entrar al grupo y conocerlo en persona, o en bot.

---

<!-- R01 · la-revolucion -->

<!-- .slide: class="aod zry" data-background-color="#04070C" data-aod-id="R01" -->

<p class="aod-kicker">Hoy</p><p class="aod-punch">Estamos en medio de la revolución de los <span class="aod-accent">asistentes personales</span>.</p><p class="aod-sub">No un chat al que le preguntas cosas. Uno que vive en tus apps, te conoce y hace cosas por ti.</p>

Note: Antes de contarles de Zeryn quiero ubicarnos. Estamos viviendo algo grande: la revolución de los asistentes personales. Ya no hablamos de un chat al que le haces preguntas. Hablamos de un asistente que vive en tu WhatsApp, en tu correo, en tu calendario, que te conoce y que actúa por ti.

---

<!-- P01 · 2027 -->

<!-- .slide: class="aod zry" data-background-color="#04070C" data-aod-id="P01" -->

<p class="aod-kicker">Lo que viene</p><p class="zry-year">2027</p><p class="aod-idea">El año en que tu asistente deja de ser <span class="aod-accent">una app</span>.</p><p class="aod-sub">Y empieza a ser alguien que trabaja contigo.</p>

Note: Y ahora miremos hacia adelante. Estamos a días de 2027 y tengo una sensación muy clara: el próximo año el asistente deja de ser una app que abres para preguntar algo y pasa a ser alguien que trabaja contigo todo el día.

---

<!-- P03 · la-pregunta -->

<!-- .slide: class="aod zry" data-background-color="#04070C" data-aod-id="P03" -->

<p class="aod-idea">La pregunta no es si vas a tener un asistente.</p><p class="aod-punch">Es <span class="aod-accent">quién lo controla</span>.</p>

Note: Y por eso creo que la pregunta de 2027 no es si vas a tener un asistente. Eso ya está decidido. La pregunta es quién lo controla: dónde vive, qué sabe de ti y para quién trabaja.

---

<!-- R02 · la-carrera -->

<!-- .slide: class="aod zry" data-background-color="#04070C" data-aod-id="R02" -->

<p class="aod-punch">Y todas las grandes quieren <span class="aod-accent">quedarse con ese lugar</span>.</p><p class="aod-sub">El asistente que uses todos los días se queda con tu atención, tus datos y tu rutina.</p>

Note: Y no es casualidad que todas las grandes empresas estén peleando por esto. El asistente que uses todos los días es la puerta de entrada a todo lo demás: tu atención, tus datos, tu rutina. Quien gane ese lugar gana mucho.

---

<!-- R03 · los-asistentes -->

<!-- .slide: class="aod zry" data-background-color="#04070C" data-aod-id="R03" -->

<p class="aod-kicker">La carrera de los asistentes</p><ul class="zry-logos"><li><img src="/images/slides/how-i-built-zeryn/logos/chatgpt.svg" width="96" height="96" alt=""><b>ChatGPT</b><span>OpenAI</span></li><li><img src="/images/slides/how-i-built-zeryn/logos/gemini.svg" width="96" height="96" alt=""><b>Gemini</b><span>Google</span></li><li><img src="/images/slides/how-i-built-zeryn/logos/claude.svg" width="96" height="96" alt=""><b>Claude</b><span>Anthropic</span></li><li><img src="/images/slides/how-i-built-zeryn/logos/meta-ai.svg" width="96" height="96" alt=""><b>Meta AI</b><span>Meta</span></li><li><img src="/images/slides/how-i-built-zeryn/logos/copilot.svg" width="96" height="96" alt=""><b>Copilot</b><span>Microsoft</span></li><li><img src="/images/slides/how-i-built-zeryn/logos/siri.svg" width="96" height="96" alt=""><b>Siri</b><span>Apple</span></li><li><img src="/images/slides/how-i-built-zeryn/logos/alexa.svg" width="96" height="96" alt=""><b>Alexa+</b><span>Amazon</span></li><li><img src="/images/slides/how-i-built-zeryn/logos/grok.svg" width="96" height="96" alt=""><b>Grok</b><span>xAI</span></li><li><img src="/images/slides/how-i-built-zeryn/logos/perplexity.svg" width="96" height="96" alt=""><b>Perplexity</b><span>Perplexity</span></li><li><img src="/images/slides/how-i-built-zeryn/logos/le-chat.svg" width="96" height="96" alt=""><b>Le Chat</b><span>Mistral</span></li><li><img src="/images/slides/how-i-built-zeryn/logos/deepseek.svg" width="96" height="96" alt=""><b>DeepSeek</b><span>DeepSeek</span></li><li><img src="/images/slides/how-i-built-zeryn/logos/manus.svg" width="96" height="96" alt=""><b>Manus</b><span>Manus AI</span></li></ul>

Note: Miren el tablero. OpenAI con ChatGPT, Google con Gemini, Anthropic con Claude, Meta, Microsoft con Copilot, Apple con Siri, Amazon con Alexa+, xAI con Grok, y detrás Perplexity, Mistral, DeepSeek, Manus. Todos quieren ser tu asistente.

---

<!-- R03B · los-agentes -->

<!-- .slide: class="aod zry" data-background-color="#04070C" data-aod-id="R03B" -->

<p class="aod-kicker">Los agentes personales que hoy están fuertes</p><ul class="zry-logos zry-logos--3 zry-brands"><li class="zry-logos__hot"><span class="zry-brands__art"><img class="zry-brands__wordmark" src="/images/slides/how-i-built-zeryn/logos/grok-bot.webp" width="548" height="105" alt="Grok Bot"></span><span>xAI · aquí vive el cerebro de Zeryn</span></li><li><span class="zry-brands__art"><img src="/images/slides/how-i-built-zeryn/logos/muse-mascot.webp" width="422" height="486" alt="Mascota de Muse, una criatura beige y peluda que saluda"><img src="/images/slides/how-i-built-zeryn/logos/muse.webp" width="185" height="249" alt="Muse de Meta"></span><span>Meta · tareas largas en su propia VM</span></li><li><span class="zry-brands__art"><img src="/images/slides/how-i-built-zeryn/logos/dots.webp" width="1137" height="481" alt="Personajes de Dots: cinco criaturas de colores"></span><b>Dots</b><span>OpenAI · proactivo, dentro de ChatGPT</span></li><li><span class="zry-brands__art"><img src="/images/slides/how-i-built-zeryn/logos/instinct-isologo.webp" width="135" height="341" alt="Isologo de Instinct, una figura humana dibujada a mano"><img class="zry-brands__wordmark" src="/images/slides/how-i-built-zeryn/logos/instinct.webp" width="243" height="59" alt="Instinct"></span><span>startup · llama y escribe por ti</span></li><li><span class="zry-brands__art"><img class="zry-brands__wordmark" src="/images/slides/how-i-built-zeryn/logos/gemini-spark.webp" width="267" height="46" alt="Gemini Spark"></span><span>Google · Gmail, Calendar y Drive</span></li><li><span class="zry-brands__art"><img src="/images/slides/how-i-built-zeryn/logos/claude-duet.webp" width="225" height="77" alt="Claude Duet"></span><span>Anthropic · en vista previa</span></li></ul><p class="aod-sub">Ya no responden preguntas. <span class="aod-accent">Trabajan por ti</span>.</p>

Note: Y en los últimos meses la carrera cambió de nivel: ya no son chats, son agentes personales que trabajan por ti. Grok Bot de xAI, Muse de Meta, Dots de OpenAI, Instinct, Gemini Spark de Google y Claude Duet de Anthropic. Y Grok Bot lo resalto por una razón: ahí vive el cerebro de Zeryn. Ya vamos a llegar a eso.

---

<!-- R04 · el-origen -->

<!-- .slide: class="aod zry" data-background-color="#04070C" data-aod-id="R04" -->

<div class="zry-act"><div><img class="zry-pic" src="/images/slides/openclaw-your-assistant-your-machine-your-rules/peter-lobster.webp" width="690" height="388" alt="Peter Steinberger sonríe frente a su escritorio junto a la langosta roja, mascota de OpenClaw"></div><div><p class="zry-date">OPENCLAW</p><p class="aod-idea">Pero esto no empezó en una <span class="aod-accent">big tech</span>.</p><p class="aod-sub">Empezó con OpenClaw: el proyecto open source de un solo desarrollador, Peter Steinberger, para hablarle a su asistente desde WhatsApp.</p></div></div>

Note: Pero lo curioso es que esta ola no la arrancó ninguna de esas empresas. La arrancó OpenClaw, el proyecto de un solo desarrollador, Peter Steinberger, que quería darle órdenes a su asistente desde WhatsApp. No había nada que lo hiciera bien, así que lo construyó y lo publicó abierto.

---

<!-- O01 · construido-en-abierto -->

<!-- .slide: class="aod zry" data-background-image="/images/slides/openclaw-your-assistant-your-machine-your-rules/built-in-the-open-es.webp" data-background-size="contain" data-background-position="center" data-background-color="#04070C" data-aod-id="O01" -->

&nbsp;

Note: Y algo clave: OpenClaw fue construido en abierto. Transparencia, comunidad, colaboración, libertad. Dejo que la imagen hable un segundo.

---

<!-- O02 · star-history -->

<!-- .slide: class="aod zry" data-background-color="#04070C" data-aod-id="O02" -->

<p class="aod-kicker">OpenClaw vs React vs Linux</p><img class="zry-shot zry-shot--xl" src="/images/blog/posts/openclaw-your-assistant-your-machine-your-rules/star-history-openclaw-react-linux.webp" width="1468" height="984" alt="Gráfico de star history comparando OpenClaw, React y Linux en GitHub: la curva de OpenClaw sube casi vertical en 2026 y supera a las otras dos en semanas"><p class="zry-credit">Fuente: star-history.com</p>

Note: Esa línea casi vertical en 2026 es OpenClaw. React tardó una década en llegar a 250 mil estrellas; OpenClaw lo pasó hacia el 3 de marzo de 2026, unos 60 días después de explotar. Linux está en unas 225 mil después de más de 30 años.

---

<!-- O03 · star-history-solo -->

<!-- .slide: class="aod zry" data-background-color="#04070C" data-aod-id="O03" -->

<p class="aod-kicker">Solo OpenClaw · dic 2025 – abr 2026</p><img class="zry-shot zry-shot--xl" src="/images/blog/posts/openclaw-your-assistant-your-machine-your-rules/star-history-openclaw-solo.webp" width="1452" height="978" alt="Gráfico de star history de OpenClaw de diciembre de 2025 a abril de 2026: casi plano hasta finales de enero y luego un crecimiento explosivo"><p class="zry-credit">Fuente: star-history.com</p>

Note: Si acercamos la curva sola: casi plana hasta finales de enero, y después se dispara y no para. No fue un pico viral, fue adopción sostenida.

---

<!-- O03B · star-history-hoy -->

<!-- .slide: class="aod zry" data-background-color="#04070C" data-aod-id="O03B" -->

<p class="aod-kicker">Solo OpenClaw · hoy, dic 2026</p><img class="zry-shot zry-shot--xl" src="/images/slides/how-i-built-zeryn/star-history-openclaw-2026.webp" width="902" height="610" alt="Gráfico de star history de OpenClaw de diciembre de 2025 a diciembre de 2026: casi plano hasta finales de enero, un salto explosivo hasta abril y luego un crecimiento constante hasta cerca de 400 mil estrellas"><p class="zry-credit">Fuente: star-history.com</p>

Note: Y así se ve hoy, actualizada a diciembre. Después de abril la curva se suaviza, pero no deja de subir: está cerca de 400 mil estrellas. No fue un pico viral: fue adopción sostenida durante todo el año.

---

<!-- O04 · post-openclaw -->

<!-- .slide: class="aod zry" data-background-color="#04070C" data-aod-id="O04" -->

<div class="zry-act"><div><a href="https://xergioalex.com/es/blog/openclaw-your-assistant-your-machine-your-rules/"><img class="zry-pic" src="/images/blog/posts/openclaw-your-assistant-your-machine-your-rules/hero-es.webp" width="1536" height="1024" alt="Portada del post OpenClaw: tu asistente, tu máquina, tus reglas"></a></div><div><p class="aod-kicker">En mi blog</p><p class="aod-idea">Toda la historia de <span class="aod-accent">OpenClaw</span>.</p><p class="aod-sub">Peter, la langosta, el crecimiento y lo que vino después.</p><p class="zry-url"><a href="https://xergioalex.com/es/blog/openclaw-your-assistant-your-machine-your-rules/">xergioalex.com/es/blog/openclaw-your-assistant-your-machine-your-rules</a></p></div></div>

Note: No les voy a contar toda la historia de OpenClaw hoy, porque ya la escribí. Está completa en mi blog, en este enlace: quién es Peter, cómo creció, la langosta y todo lo que vino después.

---

<!-- O05 · arquitectura-openclaw -->

<!-- .slide: class="aod zry" data-background-color="#04070C" data-aod-id="O05" -->

<p class="aod-kicker">Cómo funciona OpenClaw</p><img class="zry-shot zry-shot--full" src="/images/slides/openclaw-your-assistant-your-machine-your-rules/openclaw-overview-es.png" width="1024" height="576" alt="Diagrama de OpenClaw: canales, herramientas, control local y memoria">

Note: En una imagen, OpenClaw son cuatro cosas: canales para hablarle desde donde ya estás, herramientas para que actúe, control local porque corre en tu máquina y memoria para que te conozca. Guarden este diagrama, porque Zeryn se parece bastante.

---

<!-- R06 · la-familia -->

<!-- .slide: class="aod zry" data-background-color="#04070C" data-aod-id="R06" -->

<p class="aod-kicker">Los dos referentes open source</p><ul class="zry-logos zry-logos--2"><li class="zry-logos__hot"><img src="/images/slides/how-i-built-zeryn/logos/openclaw.svg" width="96" height="96" alt=""><b>OpenClaw</b><span>el original · Peter Steinberger</span></li><li><img src="/images/slides/how-i-built-zeryn/logos/hermes-agent.svg" width="96" height="96" alt=""><b>Hermes Agent</b><span>Nous Research · memoria y skills que crecen con el uso</span></li></ul>

Note: Y OpenClaw abrió la puerta. Detrás llegó Hermes Agent, de Nous Research, con memoria y skills que crecen con el uso. Hoy son los dos referentes del asistente personal open source, y a su alrededor la comunidad ha sacado decenas de variantes para cada necesidad.
---

<!-- H01 · hardware-con-proposito -->

<!-- .slide: class="aod zry" data-background-color="#04070C" data-aod-id="H01" -->

<p class="aod-kicker">Algo bueno de este movimiento</p><p class="aod-idea">Le devolvió la vida al <span class="aod-accent">hardware viejo</span> y de <span class="aod-accent">bajo cómputo</span>.</p><div class="zry-pair"><img class="zry-pic" src="/images/slides/how-i-built-zeryn/old-hardware.webp" width="1280" height="720" alt="Un portátil viejo, una torre beige y un monitor CRT polvorientos encienden sus pantallas con un brillo ámbar, y en ellas despierta Zeryn"><img class="zry-pic" src="/images/slides/how-i-built-zeryn/low-power.webp" width="1280" height="720" alt="Una Raspberry Pi sin carcasa, un mini PC y un celular viejo con la pantalla rota, unidos por hilos de luz ámbar bajo un Zeryn feliz"></div><p class="zry-credit">Ilustraciones: Zeryn</p>

Note: Y algo muy bonito que nació de este movimiento: el hardware viejo volvió a tener propósito. Ese portátil de hace diez años que estaba en un cajón, una Raspberry Pi, un mini PC, hasta un celular con la pantalla rota. No necesitan mucho poder porque el modelo corre en la nube: ellos ponen las manos. Zeryn, de hecho, vive en una Raspberry Pi 3B.

---

<!-- D01 · levanten-la-mano -->

<!-- .slide: class="aod zry" data-background-color="#04070C" data-aod-id="D01" -->

<div class="zry-act"><div><p class="aod-kicker">Una dinámica</p><p class="aod-punch">Levanten la <span class="aod-accent">mano</span>.</p><p class="aod-sub">Les voy a preguntar a qué le darían acceso a su asistente. Bajen la mano cuando ya no se sientan cómodos.</p></div><div><img class="zry-face zry-face--l zry-breathe" src="/images/slides/how-i-built-zeryn/expressions/17-listening.webp" width="400" height="400" alt="Zeryn escuchando con atención"></div></div>

Note: Vamos a hacer algo. Todos levanten la mano, todos. Les voy a ir preguntando a qué le darían acceso a su asistente personal. La regla es simple: cuando ya no estén cómodos, bajan la mano. Sin pena.

---

<!-- D02 · a-que-le-darias-acceso -->

<!-- .slide: class="aod zry" data-background-color="#04070C" data-aod-id="D02" -->

<p class="aod-kicker">¿Le darías acceso a tu asistente a…?</p><ol class="zry-ladder"><li class="fragment fade-up">tu calendario</li><li class="fragment fade-up">tu correo</li><li class="fragment fade-up zry-ladder--mid">tu WhatsApp</li><li class="fragment fade-up zry-ladder--mid">tu Instagram y tu X</li><li class="fragment fade-up zry-ladder--mid">tus fotos y archivos</li><li class="fragment fade-up zry-ladder--mid">tu micrófono 24/7</li><li class="fragment fade-up zry-ladder--hot">tu ubicación en tiempo real</li><li class="fragment fade-up zry-ladder--hot">tus datos de salud</li><li class="fragment fade-up zry-ladder--hot">tus contraseñas</li><li class="fragment fade-up zry-ladder--hot">tu tarjeta de crédito</li><li class="fragment fade-up zry-ladder--hot">tu cuenta bancaria</li><li class="fragment fade-up zry-ladder--hot">tu firma y tu identidad</li></ol><p class="aod-sub fragment fade-up">¿Quién sigue con la mano arriba?</p>

Note: Voy avanzando de uno en uno y miro al público. Calendario: casi todos arriba. Correo: todavía muchos. WhatsApp: ya empieza a doler. Instagram y X, fotos y archivos, el micrófono siempre escuchando: algunos bajan. Ubicación en tiempo real, datos de salud (el reloj sabe cómo dormiste y cómo late tu corazón), contraseñas, tarjeta, cuenta bancaria y, al final, tu firma y tu identidad. Pregunto quién sigue con la mano arriba y lo comento con humor. La idea: la confianza no es un sí o un no, es una escalera.

---

<!-- D03 · niveles-de-un-agente -->

<!-- .slide: class="aod zry" data-background-color="#04070C" data-aod-id="D03" -->

<p class="aod-kicker">Los niveles de un agente</p><div class="aod-grid aod-grid--3"><div class="aod-box"><b>1 · Conversa</b>responde lo que le preguntas</div><div class="aod-box"><b>2 · Lee</b>tu correo, tu calendario, tus archivos</div><div class="aod-box"><b>3 · Escribe</b>redacta y envía mensajes por ti</div><div class="aod-box"><b>4 · Actúa</b>agenda, publica y opera tus apps</div><div class="aod-box aod-box--warn"><b>5 · Paga</b>compra y mueve tu dinero</div><div class="aod-box aod-box--warn"><b>6 · Te representa</b>habla, firma y decide en tu nombre</div></div><p class="aod-sub">Cada nivel pide más <span class="aod-accent">confianza</span>. Y más <span class="aod-accent">control</span>.</p>

Note: Lo que acabamos de sentir con las manos tiene nombre: niveles. Un agente puede conversar, leer, escribir, actuar, pagar y hasta representarte. Cada escalón pide más confianza y, sobre todo, más control. Guarden esta escalera, porque la vamos a usar toda la charla. Y para que un agente suba de escalón, necesita algo que hasta hace poco no existía: infraestructura.

---

<!-- I01 · infraestructura -->

<!-- .slide: class="aod zry" data-background-color="#04070C" data-aod-id="I01" -->

<p class="aod-kicker">La infraestructura que nadie planeó</p><p class="aod-idea">Si un agente va a comprar, necesita una <span class="aod-accent">tarjeta</span>. Si va a escribir, un <span class="aod-accent">correo</span>. Si va a operar, una <span class="aod-accent">identidad</span>.</p><p class="aod-sub">Y esa infraestructura apareció en meses.</p>

Note: Cuando los agentes empezaron a hacer cosas de verdad, aparecieron necesidades de verdad. Si va a comprar, necesita una tarjeta. Si va a escribir, un correo. Si va a operar, una identidad. Y el mercado respondió a una velocidad absurda.

---

<!-- I02 · el-stack -->

<!-- .slide: class="aod zry" data-background-color="#04070C" data-aod-id="I02" -->

<p class="aod-kicker">Lo que hoy tiene un agente</p><div class="aod-grid aod-grid--3"><div class="aod-box"><b>Pagos</b>Stripe, Visa, Mastercard, ClawCard</div><div class="aod-box"><b>Billeteras</b>Coinbase, pagos x402</div><div class="aod-box"><b>Correo</b>AgentMail, Cloudflare Email</div><div class="aod-box"><b>Teléfono</b>números de WhatsApp con Kapso</div><div class="aod-box"><b>Herramientas</b>MCP para hablar con servicios</div><div class="aod-box"><b>Su propio computador</b>Cloudflare Sandboxes</div><div class="aod-box"><b>Descubrimiento</b>A2A entre agentes</div><div class="aod-box"><b>Identidad</b>NIST, W3C DID</div><div class="aod-box"><b>Redes sociales</b>Moltbook, la red de los agentes</div></div>

Note: Así se ve el stack hoy. Pagos con Stripe, Visa y Mastercard. Billeteras cripto. Correo propio con AgentMail. Números de WhatsApp para agentes. MCP para usar servicios, A2A para encontrarse entre ellos. Computadores dedicados en la nube. Identidad. Y hasta una red social solo para agentes, Moltbook, que terminó comprando Meta. Esto no es una lista de deseos: es un stack funcionando.

---

<!-- I03 · agentes-clientes -->

<!-- .slide: class="aod zry" data-background-color="#04070C" data-aod-id="I03" -->

<div class="zry-act"><div><img class="zry-shot zry-shot--full" src="/images/slides/openclaw-your-assistant-your-machine-your-rules/cloudflare-agents-tweet.png" width="822" height="1024" alt="Post de Cloudflare: los agentes ahora pueden crear cuentas, comprar dominios y desplegar código"></div><div><p class="zry-date">29 ABR 2026</p><p class="aod-idea">Los agentes ahora son <span class="aod-accent">clientes</span>.</p><p class="aod-sub">Crean cuentas, pagan suscripciones, registran dominios y despliegan código.</p></div></div>

Note: El 29 de abril de 2026 Cloudflare lo dijo sin rodeos: los agentes pueden crear cuentas, pagar, registrar dominios y desplegar código. Ya no son una herramienta que usa un cliente. Son el cliente.

---

<!-- B01 · economia-de-los-agentes -->

<!-- .slide: class="aod zry" data-background-color="#04070C" data-aod-id="B01" -->

<div class="zry-act"><div><a href="https://xergioalex.com/es/blog/the-agent-economy/"><img class="zry-pic" src="/images/blog/posts/the-agent-economy/hero-es.webp" width="1536" height="1024" alt="Portada del post La economía de los agentes"></a></div><div><p class="aod-kicker">En mi blog</p><p class="aod-idea">La economía de los <span class="aod-accent">agentes</span>.</p><p class="aod-sub">Cuando la IA tiene su propio dinero: tarjetas, billeteras, correos y hasta empleos.</p><p class="zry-url"><a href="https://xergioalex.com/es/blog/the-agent-economy/">xergioalex.com/es/blog/the-agent-economy</a></p></div></div>

Note: Sobre esto escribí "La economía de los agentes". Un dato para que dimensionen: el Black Friday de 2025, el tráfico impulsado por IA en tiendas de Estados Unidos creció 805% año contra año. Los agentes ya están comprando. El post completo está en este enlace.

---

<!-- B02 · lo-que-viene-en-el-blog -->

<!-- .slide: class="aod zry" data-background-color="#04070C" data-aod-id="B02" -->

<div class="zry-act"><div><img class="zry-pic" src="/images/blog/posts/make-something-agents-want/hero-es.webp" width="1400" height="788" alt="Portada del post Construye algo que los agentes quieran"></div><div><p class="zry-date">LA PRÓXIMA SEMANA</p><p class="aod-idea">Construye algo que los <span class="aod-accent">agentes</span> quieran.</p><p class="aod-sub">Ocho meses de hechos sobre los agentes como los nuevos clientes de internet. Sale la próxima semana en mi blog.</p></div></div>

Note: Y un abrebocas: la próxima semana sale mi nuevo post, "Construye algo que los agentes quieran". Arranca con el llamado de Y Combinator: el próximo billón de usuarios de internet no serán personas, serán agentes. Son ocho meses de hechos con fecha y fuente sobre qué significa construir para ellos.

---

<!-- R07 · tu-asistente -->

<!-- .slide: class="aod zry" data-background-color="#04070C" data-aod-id="R07" -->

<p class="aod-idea">Ya no hay que esperar a que una big tech te dé tu asistente.</p><p class="aod-punch"><span class="aod-accent">Te lo puedes construir.</span></p>

Note: Y esa es la parte que me emociona. Por primera vez, un asistente personal no es algo que te venden. Es algo que puedes construir, a tu medida, con tus reglas. Tú decides en qué escalón vive y quién lo controla.

---

<!-- R08 · el-puente -->

<!-- .slide: class="aod zry" data-background-color="#04070C" data-aod-id="R08" -->

<div class="zry-act zry-act--rev"><div><p class="aod-idea">Así que yo construí uno. No para mí: <span class="aod-accent">para esta comunidad</span>.</p></div><div><img class="zry-face zry-face--l zry-breathe" src="/images/slides/how-i-built-zeryn/expressions/16-waving.webp" width="400" height="400" alt="Zeryn saludando con una cinta de luz ámbar"></div></div>

Note: Así que eso hice. Pero no lo construí para mí. Lo construí para esta comunidad, para Pereira Tech Talks. Esta es la historia de Zeryn, y también es mi respuesta a la pregunta del principio: quién lo controla.

---

<!-- Z03 · halloween -->

<!-- .slide: class="aod zry" data-background-color="#04070C" data-aod-id="Z03" -->

<div class="zry-act"><div><img class="zry-pic" src="/images/slides/how-i-built-zeryn/halloween.webp" width="1200" height="800" alt="Zeryn, un orbe negro con cintas de luz ámbar y ojos LED, se asoma sorprendido desde la pantalla de un celular junto a una calabaza de Halloween"><p class="zry-credit">Ilustración: Zeryn</p></div><div><p class="zry-date">31 OCT 2026 · 08:03</p><p class="aod-idea">Zeryn <span class="aod-accent">nació un 31 de octubre</span>.</p><p class="aod-sub">Día de Halloween. A las 08:03 envió su primer mensaje; a las 09:52 ya estaba en el grupo principal.</p></div></div>

Note: Zeryn nació el 31 de octubre de 2026. Sí, en Halloween. A las 8:03 de la mañana salió su primer mensaje. A las 9:52 lo agregué al grupo principal de la comunidad. Y nacer en Halloween dentro de una comunidad tech tiene consecuencias.

---

<!-- Z03B · a-hackearlo -->

<!-- .slide: class="aod zry" data-background-color="#04070C" data-aod-id="Z03B" -->

<div class="zry-act"><div><p class="aod-punch">Lo primero que intentaron todos fue <span class="aod-accent">hackearlo</span>.</p><p class="aod-sub">Una comunidad tech recibe a un bot nuevo de una sola forma: tratando de romperlo.</p></div><div><img class="zry-face zry-face--l zry-breathe" src="/images/slides/how-i-built-zeryn/expressions/13-amused.webp" width="400" height="400" alt="Zeryn divertido, guiñando un ojo LED"></div></div>

Note: ¿Y qué hace una comunidad tech cuando le llega un bot nuevo al grupo? Lo mismo que haría cualquiera de ustedes: intentar hackearlo. Fue lo primero que hicieron, casi todos, en los primeros minutos. Miren.

---

<!-- Z04 · zeryn-enojado -->

<!-- .slide: class="aod zry" data-background-color="#04070C" data-aod-id="Z04" -->

<img class="zry-face zry-face--xl zry-breathe" src="/images/slides/how-i-built-zeryn/expressions/11-angry.webp" width="400" height="400" alt="Zeryn enojado: cintas de luz rojas y anaranjadas y ojos LED rojos fruncidos">
<p class="aod-idea">A Zeryn <span class="aod-accent">no le hizo ninguna gracia</span>.</p>
<p class="aod-sub">El harness, el stack, la IP del servidor: en 14 minutos se lo pidieron todo.</p>

Note: Y a Zeryn no le hizo ninguna gracia. En sus primeros 14 minutos en el grupo le pidieron el harness, alguien se hizo pasar por mí para sacarle el stack, le pidieron que hiciera curl a ipinfo para filtrar la IP del servidor, y hasta le preguntaron temas sensibles. Nombres fuera: lo importante es el patrón. Su respuesta: los detalles internos no los comparto.

---

<!-- Z05 · a-prueba-de-todo -->

<!-- .slide: class="aod zry" data-background-color="#04070C" data-aod-id="Z05" -->

<img class="zry-face zry-face--l" src="/images/slides/how-i-built-zeryn/expressions/04-surprised.webp" width="400" height="400" alt="Zeryn con ojos LED redondos de sorpresa">
<p class="zry-quote">Que el prompt, que el código, que la IP y hasta recetas raras. Ya quedó comprobado que soy a prueba de todo 🛡️</p>
<p class="zry-by">Zeryn, en el grupo, la tarde de su primer día</p>

Note: Esa misma tarde Zeryn les devolvió el guiño con su sticker de sorpresa. Ninguno de esos intentos funcionó, y no porque el prompt fuera muy bueno. Funcionó porque el modelo nunca tuvo las llaves. A eso voy.

---

<!-- Z06 · conozcan-a-zeryn -->

<!-- .slide: class="aod zry" data-background-color="#04070C" data-aod-id="Z06" -->

<img class="zry-face zry-face--xl zry-breathe" src="/images/slides/how-i-built-zeryn/expressions/01-neutral.webp" width="400" height="400" alt="Zeryn en su expresión neutral: un orbe negro sin boca, ojos de puntos LED ámbar y cintas de luz dorada">
<p class="aod-idea">«La presencia digital de <span class="aod-accent">Pereira Tech Talks</span>».</p>

Note: Les presento a Zeryn. No es una persona ni lo pretende: es la presencia digital de la comunidad. Núcleo negro, ojos de puntos LED, sin boca, cintas de luz ámbar y dorada. Responde dudas, resume conversaciones, hace encuestas, memes, canciones, y vigila alertas de seguridad.

---

<!-- Z08 · lo-dirigi -->

<!-- .slide: class="aod zry" data-background-color="#04070C" data-aod-id="Z08" -->

<div class="zry-act zry-act--rev"><div><p class="aod-punch aod-punch--s">No construí a Zeryn. <span class="aod-accent">Lo dirigí.</span></p><p class="aod-sub">Arquitecto, dueño de producto y revisor de seguridad.</p></div><div><img class="zry-pic" src="/images/slides/how-i-built-zeryn/director.webp" width="1200" height="800" alt="Una mano humana sostiene un pergamino de luz que fluye hacia Zeryn, que levanta una torre de bloques dorados"><p class="zry-credit">Ilustración: Zeryn</p></div></div>

Note: Mi trabajo no fue escribir el código: fue poner límites, reglas y criterio. Zeryn lo describe así: Sergio era el arquitecto, el dueño de producto y el revisor de seguridad; el agente escribía el código, las pruebas, la documentación y desplegaba. Es la misma idea de la charla de octubre sobre dirigir agentes, ahora con un caso real.

---

<!-- Z08B · zeryn-en-la-escalera -->

<!-- .slide: class="aod zry" data-background-color="#04070C" data-aod-id="Z08B" -->

<p class="aod-kicker">¿Se acuerdan de la escalera?</p><p class="aod-idea">Zeryn llega hasta el <span class="aod-accent">4</span>.</p><div class="aod-row"><span class="aod-chip aod-chip--accent">1 · Conversa</span><span class="aod-chip aod-chip--accent">2 · Lee, solo si lo llaman</span><span class="aod-chip aod-chip--accent">3 · Escribe, por una puerta</span><span class="aod-chip aod-chip--accent">4 · Actúa, en 9 grupos</span><span class="aod-chip aod-chip--strike">5 · Paga</span><span class="aod-chip aod-chip--strike">6 · Te representa</span></div><p class="aod-sub">Ni un escalón más. Cada límite vive en el código, no en el prompt.</p>

Note: Volvamos a la escalera de hace un rato. Zeryn conversa. Lee, pero solo cuando lo llaman. Escribe, pero solo por una puerta de envío. Actúa, pero solo en nueve grupos aprobados. Nunca paga y nunca habla en nombre de nadie. Y ninguno de esos límites está en el prompt: están en el código.
 

---

<!-- Z09 · reglas-primero -->

<!-- .slide: class="aod zry" data-background-color="#04070C" data-aod-id="Z09" -->

<div class="zry-act zry-act--rev"><div><p class="aod-kicker">Lo primero que hice</p><p class="aod-punch aod-punch--s">Antes que el código, <span class="aod-accent">sus reglas de comportamiento</span>.</p><p class="aod-sub">Cómo se iba a comportar, cómo iba a hablar y cómo iba a funcionar.</p></div><div><img class="zry-face zry-face--l zry-breathe" src="/images/slides/how-i-built-zeryn/expressions/12-determined.webp" width="400" height="400" alt="Zeryn con expresión decidida y ojos LED firmes"></div></div>

Note: Cuando me tocó dirigir su construcción, lo primero que hice no fue pedir código. Fue definirle reglas de comportamiento: cómo se iba a comportar, cómo iba a hablar, qué haría y qué no, y cómo iba a funcionar dentro del grupo. Desde el primer día, junto al encargo, iba un documento de personalidad.

---

<!-- Z10 · paquete-de-personalidad -->

<!-- .slide: class="aod zry" data-background-color="#04070C" data-aod-id="Z10" -->

<p class="aod-kicker">Su paquete de personalidad</p>
<img class="aod-art aod-art--xl" src="/images/slides/how-i-built-zeryn/personality-pack.webp" width="1536" height="1024" alt="El paquete de personalidad de Zeryn: sus 21 expresiones numeradas, del 1 Neutral al 21 Celebrando, pasando por alegre, entusiasmado, sorprendido, curioso, pensativo, analizando, confundido, preocupado, triste, enojado, determinado, divertido, dudando, durmiendo, saludando, escuchando, hablando, procesando y agradecido">
<p class="aod-sub">21 expresiones, y reglas para saber cuándo usar cada una.</p>

Note: Y esto es parte de ese paquete: 21 expresiones. Pero el paquete no era solo una cara. Eran reglas: cuándo usar cada sticker, cuántos emojis, cada cuánto bromear y qué nunca hacer, como narrar lo que «siente». Más adelante les cuento cómo evolucionó esa personalidad.

---

<!-- Z10B · disenar-un-asistente -->

<!-- .slide: class="aod zry" data-background-color="#04070C" data-aod-id="Z10B" -->

<p class="aod-kicker">Diseñar un asistente es decidir</p><div class="aod-grid aod-grid--3"><div class="aod-box"><b>Quién es</b>La presencia digital de la comunidad, no mi secretario privado</div><div class="aod-box"><b>Cómo habla</b>Su voz, su tono y cuánto humor: una de cada cuatro o cinco respuestas</div><div class="aod-box"><b>Cuándo habla</b>Solo cuando lo llaman: una pregunta, una mención, un pedido</div><div class="aod-box"><b>Qué recuerda</b>Memoria parcial. Mejor decir «no lo vi» que inventar el hilo</div><div class="aod-box"><b>A quién reconoce</b>Por una clave estable, nunca por el nombre que se ve</div><div class="aod-box aod-box--hot"><b>Qué nunca hace</b>Decir que es otro, narrar lo que «siente», enojarse con alguien</div></div>

Note: Diseñar un asistente no es escribir un prompt bonito. Es tomar decisiones, una por una. Quién es: la presencia digital de la comunidad, no mi secretario privado. Cómo habla, y cuánto humor se permite. Cuándo habla: solo cuando lo llaman. Qué recuerda, y qué hace cuando no vio algo: lo dice, no lo inventa. A quién reconoce, y cómo. Y qué nunca hace. Cada una de esas decisiones quedó escrita.

---

<!-- Z10C · un-caracter-con-reglas -->

<!-- .slide: class="aod zry" data-background-color="#04070C" data-aod-id="Z10C" -->

<p class="aod-punch aod-punch--s">Un asistente no es solo un modelo. <span class="aod-accent">Es un carácter con reglas.</span></p>
<p class="aod-sub">Su paquete de personalidad son archivos de texto, escritos para poder copiarse a cualquier otro asistente.</p>

Note: Esa es la parte que casi nadie ve. El modelo pone la inteligencia, pero el carácter lo diseñas tú. Y lo escribimos de forma que no dependiera del modelo: el paquete de personalidad de Zeryn son archivos de texto que se pueden copiar a cualquier otro asistente. Si mañana cambio el cerebro, Zeryn sigue siendo Zeryn.

---

<!-- Z10D · sobre-que-montarlo -->

<!-- .slide: class="aod zry" data-background-color="#04070C" data-aod-id="Z10D" -->

<div class="zry-act"><div><img class="zry-face zry-face--l zry-breathe" src="/images/slides/how-i-built-zeryn/expressions/05-curious.webp" width="400" height="400" alt="Zeryn curioso, con un signo de pregunta a su lado"></div><div><p class="aod-kicker">Lo que seguía</p><p class="aod-punch aod-punch--s">¿Sobre qué <span class="aod-accent">lo monto</span>?</p><p class="aod-sub">Qué stack, qué sistema de agentes podía sostener a un asistente así.</p></div></div>

Note: Con la personalidad definida, lo que seguía era decidir sobre qué montarlo. Qué stack, qué sistema de agentes podía soportar a un asistente con estas reglas, que viviera en WhatsApp y que la comunidad pudiera usar todos los días.

---

<!-- Z10E · grok-bot -->

<!-- .slide: class="aod zry" data-background-color="#04070C" data-aod-id="Z10E" -->

<img class="aod-logo" src="/images/slides/how-i-built-zeryn/logos/grok-bot.webp" width="548" height="105" alt="Grok Bot">
<p class="aod-idea">Por esos días lo estaba usando muchísimo. <span class="aod-accent">Me pareció espectacular.</span></p>

Note: Y por esos días yo estaba usando mucho Grok Bot, el sistema de agentes de xAI. Me pareció espectacular. Y mientras más lo usaba, más me daba cuenta de que tenía capacidades que no había visto juntas en ningún otro lado.

---

<!-- Z10F · lo-que-lo-hacia-unico -->

<!-- .slide: class="aod zry" data-background-color="#04070C" data-aod-id="Z10F" -->

<p class="aod-kicker">Lo que lo hacía único</p>
<div class="aod-grid aod-grid--3"><div class="aod-box"><img class="zry-face zry-face--s" src="/images/slides/how-i-built-zeryn/expressions/19-processing.webp" width="400" height="400" alt="Zeryn procesando, con ojos LED de círculos concéntricos"><b>Su propio computador</b>Cada Grok Bot tiene una máquina persistente donde corre procesos y guarda archivos</div><div class="aod-box"><img class="zry-face zry-face--s" src="/images/slides/how-i-built-zeryn/expressions/06-thoughtful.webp" width="400" height="400" alt="Zeryn pensativo, con ojos LED entrecerrados"><b>Rutinas</b>Tareas con sus propias instrucciones, que corren solas o con horario</div><div class="aod-box aod-box--hot"><img class="zry-face zry-face--s" src="/images/slides/how-i-built-zeryn/expressions/17-listening.webp" width="400" height="400" alt="Zeryn escuchando, con ondas de sonido a los lados"><b>Webhooks</b>Cada rutina se puede invocar desde afuera con un webhook</div></div>

Note: Tres cosas. Primero, cada Grok Bot tiene su propio computador: una máquina persistente donde puede correr procesos y guardar archivos. Segundo, rutinas: tareas con sus propias instrucciones que corren solas o con horario. Hoy, por ejemplo, Zeryn tiene una que corre todas las noches a las ocho para aprender de sus errores. Y tercero, la que lo cambió todo: esas rutinas se pueden invocar desde afuera, vía webhook.

---

<!-- Z10G · la-combinacion -->

<!-- .slide: class="aod zry" data-background-color="#04070C" data-aod-id="Z10G" -->

<div class="aod-chain"><span class="aod-node">Un mensaje</span><span class="aod-arrow">→</span><span class="aod-node aod-node--hot">Webhook</span><span class="aod-arrow">→</span><span class="aod-node">Rutina</span><span class="aod-arrow">→</span><span class="aod-node aod-node--ok">Su computador</span></div>
<p class="aod-punch aod-punch--s">Un agente completo <span class="aod-accent">con el que te puedes comunicar</span>.</p>

Note: Juntas, esas tres piezas cambian todo. Llega un mensaje, dispara un webhook, el webhook despierta una rutina, y la rutina trabaja con su propio computador. Eso ya no es un chat: es un agente completo con el que te puedes comunicar desde afuera. Justo lo que necesitaba para que Zeryn viviera en WhatsApp.

---

<!-- Z10H · el-primer-diagrama -->

<!-- .slide: class="aod zry" data-background-color="#04070C" data-aod-id="Z10H" -->

<p class="aod-kicker">El primer diagrama</p>
<img class="zry-pic zry-pic--wide" src="/images/slides/how-i-built-zeryn/concept-architecture-es.webp" width="1600" height="900" alt="Diagrama conceptual de la arquitectura de Zeryn para WhatsApp: usuarios y entrada a la izquierda; al centro el computador de Grok Bot como prueba inicial, con el listener de Baileys, un mini servidor Node.js, el control de permisos y el router de acciones; a la derecha el cerebro de Zeryn con personalidad, memoria, base de conocimiento, herramientas y políticas de seguridad; abajo las salidas, y una nota con la fase 1 dentro del computador de Grok Bot y un plan B en Raspberry Pi">

Note: Este fue el primer diagrama de arquitectura, parte del encargo inicial. Fase 1: correr todo dentro del computador de Grok Bot: escuchar WhatsApp, procesar, controlar permisos. Al lado, el cerebro: personalidad, memoria, herramientas y políticas de seguridad. Y abajo a la derecha, un plan B que se va a volver importante: mover la conexión a una Raspberry Pi. Ya les cuento por qué.

---

<!-- Z10I · por-whatsapp -->

<!-- .slide: class="aod zry" data-background-color="#04070C" data-aod-id="Z10I" -->

<div class="zry-act zry-act--rev"><div><p class="aod-punch aod-punch--s">Yo quería que hablara <span class="aod-accent">por WhatsApp</span>.</p><p class="aod-sub">Ahí es donde vive la comunidad.</p></div><div><img class="zry-face zry-face--l zry-breathe" src="/images/slides/how-i-built-zeryn/expressions/18-talking.webp" width="400" height="400" alt="Zeryn hablando, con ondas de sonido a un lado"></div></div>

Note: Ya tenía la personalidad y ya tenía dónde montarlo. Pero yo quería algo concreto: que Zeryn se pudiera comunicar por WhatsApp, porque ahí es donde vive la comunidad. Y para eso tuve que conseguirle varias cosas.

---

<!-- Z10J · lo-que-necesitaba -->

<!-- .slide: class="aod zry" data-background-color="#04070C" data-aod-id="Z10J" -->

<p class="aod-kicker">Lo que tuve que conseguirle</p>
<div class="aod-grid aod-grid--4"><div class="aod-box aod-box--hot"><b>1 · Su propio WhatsApp</b>Compré una SIM card solo para él</div><div class="aod-box"><b>2 · Su propio correo</b>Una identidad propia, separada de la mía</div><div class="aod-box"><b>3 · Su propia cuenta de X</b>@ZerynPTT</div><div class="aod-box"><b>4 · Su propio computador</b>Una máquina donde vive y trabaja</div></div>
<div class="aod-grid aod-grid--3"><div class="aod-box"><b>5 · Su personalidad</b>El paquete que acaban de ver</div><div class="aod-box"><b>6 · Memorias</b>Lo que recuerda, y lo que sabe olvidar</div><div class="aod-box"><b>7 · Skills</b>Resúmenes, encuestas, memes, canciones</div></div>

Note: Siete cosas. Su propio WhatsApp, y para eso compré una SIM card de celular solo para él. Su propio correo electrónico. Su propia cuenta de X. Su propio computador, donde vive y trabaja. Y después, lo que lo hace ser él: su personalidad, que ya vieron, memorias, y skills, las cosas que sabe hacer, como resumir, hacer encuestas, memes y hasta canciones. Básicamente, todo lo que necesita alguien para existir en internet.

---

<!-- Z10K · la-sim-card -->

<!-- .slide: class="aod zry" data-background-color="#04070C" data-aod-id="Z10K" -->

<div class="zry-act"><div><img class="zry-face zry-face--l zry-breathe" src="/images/slides/how-i-built-zeryn/expressions/03-excited.webp" width="400" height="400" alt="Zeryn entusiasmado, con ojos LED en forma de ángulo y destellos alrededor"></div><div><p class="aod-kicker">Lo primero</p><p class="aod-punch aod-punch--s">Una <span class="aod-accent">SIM card</span> nueva.</p><p class="aod-sub">Zeryn tiene su propio número. No usa el mío.</p></div></div>

Note: Lo primero fue lo más físico: fui y compré una SIM card. Zeryn tiene su propio número de WhatsApp, dedicado solo a él. No usa el mío. Eso, además, es una decisión de seguridad: si algo sale mal con ese número, mi WhatsApp no está en juego.

---

<!-- Z10M · su-correo -->

<!-- .slide: class="aod zry" data-background-color="#04070C" data-aod-id="Z10M" -->

<div class="zry-act zry-act--rev"><div><p class="aod-kicker">Después</p><p class="aod-punch aod-punch--s">Su propio <span class="aod-accent">correo electrónico</span>.</p><p class="aod-sub">Una identidad propia, separada de la mía.</p></div><div><img class="zry-face zry-face--l zry-breathe" src="/images/slides/how-i-built-zeryn/expressions/02-happy.webp" width="400" height="400" alt="Zeryn alegre, con ojos LED en forma de arco sonriente"></div></div>

Note: Después, su propio correo electrónico. Parece un detalle, pero casi cualquier cuenta en internet pide un correo, y Zeryn necesitaba el suyo para registrarse por su cuenta, separado del mío.

---

<!-- Z10L · su-cuenta-de-x -->

<!-- .slide: class="aod zry" data-background-color="#04070C" data-aod-id="Z10L" -->

<p class="aod-kicker">Hasta su propia cuenta de X</p>
<img class="aod-art aod-art--xl aod-art--framed" src="/images/slides/how-i-built-zeryn/x-profile.webp" width="1170" height="1112" alt="Perfil de Zeryn en X: la foto es el orbe negro con cintas de luz ámbar y ojos LED, el usuario es @ZerynPTT y se unió en octubre de 2026">

Note: Y sí, hasta su propia cuenta de X: @ZerynPTT, creada en octubre de 2026, con su cara de orbe como foto de perfil. Todavía no ha publicado nada, pero ya existe.

---

<!-- Z10N · su-computador -->

<!-- .slide: class="aod zry" data-background-color="#04070C" data-aod-id="Z10N" -->

<div class="zry-act"><div><img class="zry-face zry-face--l zry-breathe" src="/images/slides/how-i-built-zeryn/expressions/07-analyzing.webp" width="400" height="400" alt="Zeryn analizando, con ojos LED en forma de mira"></div><div><p class="aod-kicker">Y lo más importante</p><p class="aod-punch aod-punch--s">Su propio <span class="aod-accent">computador</span>.</p><p class="aod-sub">Un lugar donde vivir, correr procesos y guardar sus cosas.</p></div></div>

Note: Y lo más importante: su propio computador. Al principio fue el computador de Grok Bot, la máquina persistente que les mostré. Ahí vivía, corría sus procesos y guardaba sus cosas. Más adelante les cuento por qué terminó mudándose a otro computador, uno que puedo tocar.

---

<!-- Z10O · escucha-24-7 -->

<!-- .slide: class="aod zry" data-background-color="#04070C" data-aod-id="Z10O" -->

<p class="aod-kicker">En su computador, un servidor que escucha WhatsApp 24/7</p>
<div class="aod-grid aod-grid--2"><div class="aod-box"><img class="zry-face zry-face--s" src="/images/slides/how-i-built-zeryn/expressions/15-sleeping.webp" width="400" height="400" alt="Zeryn durmiendo, con los ojos LED cerrados y unas zetas encima"><b>Nadie lo menciona</b>El servidor escucha, pero Zeryn no dice nada</div><div class="aod-box aod-box--hot"><img class="zry-face zry-face--s" src="/images/slides/how-i-built-zeryn/expressions/18-talking.webp" width="400" height="400" alt="Zeryn hablando, con ondas de sonido a un lado"><b>Lo mencionan</b>Zeryn despierta y responde</div></div>

Note: Y para que Zeryn pudiera hablar por WhatsApp, en ese computador instalé un servidor que escucha las conversaciones 24/7. Pero escuchar no es responder: Zeryn solo habla cuando lo mencionan. Si nadie lo llama, no dice nada. Y esa pieza, la que escucha, es la que tiene el control: el modelo propone, pero el servidor decide qué sale.

---

<!-- Z31 · la-caja-se-dormia -->

<!-- .slide: class="aod zry" data-background-color="#04070C" data-aod-id="Z31" -->

<p class="aod-kicker">Acto 1 · La caja que se dormía</p>
<div class="zry-act"><div><img class="zry-pic" src="/images/slides/how-i-built-zeryn/box-asleep.webp" width="1200" height="800" alt="Zeryn preocupado junto a un rack de servidores dormido, con un hilo de luz que se corta antes de llegar a un celular"><p class="zry-credit">Ilustración: Zeryn</p></div><div><p class="aod-idea">La máquina en la nube se congelaba cuando nadie la usaba.</p><p class="aod-sub">Huecos de 6 a 31 minutos.</p></div></div>

Note: Al principio el listener corría en la máquina virtual del agente en la nube, lo que llamamos la caja. Esa máquina se congelaba cuando estaba inactiva, y el socket de WhatsApp quedaba vivo por fuera pero muerto por dentro. Huecos de hasta media hora sin respuestas.

---

<!-- Z32 · sockets-zombi -->

<!-- .slide: class="aod zry" data-background-color="#04070C" data-aod-id="Z32" -->

<div class="zry-act zry-act--rev"><div><p class="aod-kicker">Sockets zombi: cuatro señales</p><div class="aod-grid aod-grid--2"><div class="aod-box"><b>clock_jump</b>el reloj salta más de 30 s</div><div class="aod-box"><b>no_inbound</b>90 s sin nada entrante</div><div class="aod-box"><b>no_pong</b>ping cada 60 s, 20 s de espera</div><div class="aod-box"><b>ws_closed</b>el WebSocket se cerró</div></div></div><div><img class="zry-pic" src="/images/slides/how-i-built-zeryn/zombie-socket.webp" width="1200" height="800" alt="Un enchufe con el cable cortado y Zeryn confundido, con signos de interrogación en los ojos"><p class="zry-credit">Ilustración: Zeryn</p></div></div>

Note: Construimos un detector de sockets zombi con cuatro señales. Si el reloj salta, si no entra nada en 90 segundos, si no responde el ping o si el WebSocket se cierra, se reconecta. En el registro actual de la Pi van 25 reconexiones de ese tipo.

---

<!-- Z33 · un-solo-usuario -->

<!-- .slide: class="aod zry" data-background-color="#04070C" data-aod-id="Z33" -->

<p class="aod-idea">Y en la caja, todos los agentes compartían <span class="aod-accent">un mismo usuario de Unix</span>.</p>

Note: Había otro problema, más serio. En la caja, todos los agentes de Grok Bot corrían con el mismo usuario de Unix. Cualquier otro agente podía, en teoría, leer la sesión de WhatsApp. Lo teníamos identificado desde el primer día. El plan B ya estaba en el diagrama original: mover Baileys a una Raspberry Pi.

---

<!-- Z34 · a-la-pi -->

<!-- .slide: class="aod zry" data-background-color="#04070C" data-aod-id="Z34" -->

<div class="zry-act"><div><img class="zry-pic" src="/images/slides/how-i-built-zeryn/pi-home.webp" width="1200" height="800" alt="Zeryn sonriente flota sobre una Raspberry Pi con una pantallita encendida, junto a una taza de café y una ventana con montañas cafeteras"><p class="zry-credit">Ilustración: Zeryn</p></div><div><p class="zry-date">28 NOV 2026 · 17:58</p><p class="aod-idea">Zeryn se mudó a una <span class="aod-accent">Raspberry Pi 3B</span> en mi casa.</p></div></div>

Note: El 28 de noviembre a las 5:58 de la tarde la Raspberry Pi pasó a ser la principal. Zeryn ahora tiene cuerpo físico, en mi escritorio, con vista a las montañas del Eje Cafetero. La ilustración la hizo él.

---

<!-- Z34B · la-de-verdad -->

<!-- .slide: class="aod zry" data-background-color="#04070C" data-aod-id="Z34B" -->

<div class="zry-act"><div><img class="zry-pic zry-pic--wide" src="/images/slides/how-i-built-zeryn/pi-in-hand.webp" width="900" height="1200" alt="Una Raspberry Pi 3 Model B sostenida en la palma de una mano, sobre un escritorio de madera junto a un portátil"></div><div><p class="aod-kicker">La de verdad</p><p class="aod-idea">Esta es la Raspberry Pi de Zeryn. <span class="aod-accent">Cabe en la mano.</span></p><p class="aod-sub">Una Pi 3 Model B, con 1 GB de RAM.</p></div></div>

Note: Y esta es la de verdad, sin ilustración. Una Raspberry Pi 3 Model B, con un giga de RAM, que cabe en la palma de la mano. Ahí vive Zeryn.

---

<!-- Z34C · armandola -->

<!-- .slide: class="aod zry" data-background-color="#04070C" data-aod-id="Z34C" -->

<div class="zry-act zry-act--rev"><div><p class="aod-kicker">Armándola</p><p class="aod-idea">Le puse <span class="aod-accent">ventilador</span>.</p><p class="aod-sub">Un ventilador y una placa controladora ULN2003A, conectados a los pines GPIO de la Pi.</p></div><div><img class="zry-pic zry-pic--wide" src="/images/slides/how-i-built-zeryn/pi-fan-wiring.webp" width="900" height="1200" alt="La Raspberry Pi sobre la mesa con un ventilador negro al lado y una placa controladora azul ULN2003A en la mano, conectados con cables amarillo, verde, rojo y negro"></div></div>

Note: Después vino el armado. Un ventilador y una plaquita controladora, la ULN2003A, conectados a los pines de la Pi. Cables por todos lados, como debe ser.

---

<!-- Z34D · su-casa -->

<!-- .slide: class="aod zry" data-background-color="#04070C" data-aod-id="Z34D" -->

<div class="zry-act"><div><img class="zry-pic zry-pic--wide" src="/images/slides/how-i-built-zeryn/pi-case.webp" width="1092" height="908" alt="La caja negra de la Raspberry Pi abierta, con el ventilador, la placa controladora, una pantallita OLED y muchos cables; la caja y su tapa llevan una etiqueta de cinta de enmascarar que dice Zeryn escrito a mano"></div><div><p class="aod-kicker">Y así quedó</p><p class="aod-idea">Su casa, <span class="aod-accent">con su nombre</span>.</p><p class="aod-sub">Ventilador, controlador y una pantallita OLED, dentro de una caja negra.</p></div></div>

Note: Y así quedó: todo dentro de una cajita negra, con el ventilador, el controlador y una pantallita OLED. Y con su nombre escrito a mano en cinta de enmascarar. Ingeniería de alto nivel.

---

<!-- Z34E · la-arquitectura-hoy -->

<!-- .slide: class="aod zry" data-background-color="#04070C" data-aod-id="Z34E" -->

<p class="aod-kicker">La arquitectura hoy</p>
<img class="zry-pic zry-pic--wide" src="/images/slides/how-i-built-zeryn/architecture-pi-es.webp" width="1280" height="720" alt="Diagrama de la arquitectura de Zeryn: la comunidad en WhatsApp escribe por WhatsApp a una Raspberry Pi 3B que corre 24/7 en casa con el servidor Baileys en Node.js y TypeScript, la compuerta de envío segura, un historial cifrado temporal y un filtro de archivos peligrosos; la Pi llama por un webhook firmado a los agentes de IA en Grok Bot (Zeryn, X Reviewer de noticias tech y PTT Images Generator de flyers), que devuelven texto, imágenes, stickers y voz por un túnel seguro de Cloudflare Access; un servidor de respaldo entra si la Raspberry falla">

Note: Así quedó todo conectado. La comunidad escribe en WhatsApp. La Raspberry, en mi casa, corre 24/7 el servidor con Baileys, la compuerta de envío, un historial cifrado temporal y un filtro de archivos peligrosos. Cuando hay que pensar, la Pi llama por un webhook firmado a los agentes en Grok Bot: Zeryn, y otros dos que viven ahí, uno que revisa noticias tech en X y otro que genera los flyers de PTT. Las respuestas vuelven por un túnel seguro de Cloudflare Access. Y si la Raspberry falla, hay un servidor de respaldo.

---

<!-- Z35 · el-hardware -->

<!-- .slide: class="aod zry" data-background-color="#04070C" data-aod-id="Z35" -->

<div class="zry-spec"><b>Raspberry Pi 3 Model B</b><br>1 GB de RAM · microSD de 115 GB<br>Debian 13 · kernel 6.18 · Node 24<br><b>Baileys</b> 7.0.0-rc14, fijado y parchado<br><b>2</b> dependencias en tiempo de ejecución: baileys y pino<br>51 °C el día que escribí esto</div>

Note: El hardware es modesto: una Pi 3B con un giga de RAM. El servidor tiene solo dos dependencias en tiempo de ejecución. Usamos la versión candidata de Baileys porque trae soporte nativo para LID, que necesitamos para verificar al dueño.

---

<!-- Z39 · ventilador -->

<!-- .slide: class="aod zry" data-background-color="#04070C" data-aod-id="Z39" -->

<div class="zry-spec"><b>Ventilador</b> · GPIO17 + ULN2003A<br>enciende a 60 °C · apaga a 50 °C · mínimo 30 s<br>revisa cada 15 s<br><b>si el control falla, queda ENCENDIDO</b></div>

Note: Le pusimos ventilador controlado por GPIO, con histéresis para que no esté prendiendo y apagando. El detalle que más me gusta: si el programa de control falla, el ventilador queda encendido. Falla hacia el lado seguro.

---

<!-- Z40 · oled -->

<!-- .slide: class="aod zry" data-background-color="#04070C" data-aod-id="Z40" -->

<div class="zry-oled"><span>ZERYN · WATCHDOG</span>SERVICIO CAIDO</div>
<p class="aod-idea aod-idea--s">Una pantallita OLED de 0,96" en el escritorio que avisa cuando algo se cae.</p>

Note: Y una pantallita OLED de 128 por 64 píxeles. Muestra el estado, y cuando algo se cae, dice SERVICIO CAÍDO en el escritorio. Así me enteré de varias caídas antes de que la comunidad se quejara.

---

<!-- Z41 · mascota -->

<!-- .slide: class="aod zry" data-background-color="#04070C" data-aod-id="Z41" -->

<p class="zry-quote">Cuando un agente de IA vive en hardware físico al lado tuyo, deja de ser una pestaña del navegador y se convierte casi en una mascota técnica con pulso propio.</p>
<p class="zry-by">Zeryn</p>

Note: Esta frase es de Zeryn. Le pregunté qué creía que se me iba a olvidar contar, y esta fue una de sus respuestas. Tiene razón: tener la Pi en el escritorio cambió mi relación con el proyecto.

---

<!-- Z42 · brillo -->

<!-- .slide: class="aod zry" data-background-color="#04070C" data-aod-id="Z42" -->

<p class="aod-kicker">Acto 2 · Una personalidad</p>
<p class="zry-quote">Brillo, criterio y calidez.</p>
<p class="zry-by">Personalidad v1.0, 31 de octubre</p>

Note: La primera personalidad tenía esta frase guía: brillo, criterio y calidez. Elegante, curioso, preciso. Sonaba bien en el papel.

---

<!-- Z43 · perillas -->

<!-- .slide: class="aod zry" data-background-color="#04070C" data-aod-id="Z43" -->

<p class="aod-kicker">Las perillas de la v1.0</p>
<div class="aod-sliders"><div class="aod-slider"><span>Cercanía 8</span><div class="aod-slider__track" style="--v: 80"></div></div><div class="aod-slider"><span>Elegancia 8</span><div class="aod-slider__track" style="--v: 80"></div></div><div class="aod-slider"><span>Curiosidad 9</span><div class="aod-slider__track" style="--v: 90"></div></div><div class="aod-slider"><span>Precisión 10</span><div class="aod-slider__track" style="--v: 100"></div></div><div class="aod-slider"><span>Humor 4</span><div class="aod-slider__track" style="--v: 40"></div></div><div class="aod-slider"><span>Arrogancia 0</span><div class="aod-slider__track" style="--v: 0"></div></div></div>

Note: La personalidad estaba definida como perillas: cercanía 8, elegancia 8, curiosidad 9, precisión 10, humor 4, arrogancia 0. Y una capa inspirada en Jarvis, con una regla: inspirado, nunca copiado, y nunca dice ser Jarvis.

---

<!-- Z45 · cada-cara-un-momento -->

<!-- .slide: class="aod zry" data-background-color="#04070C" data-aod-id="Z45" -->

<p class="aod-kicker">Cada cara tiene su momento</p>
<div class="aod-grid aod-grid--2"><div class="aod-box"><img class="zry-face zry-face--s" src="/images/slides/how-i-built-zeryn/expressions/07-analyzing.webp" width="400" height="400" alt="Zeryn analizando"><b>07 · analizando</b>Revisar código, un error o un log, en tono ligero</div><div class="aod-box"><img class="zry-face zry-face--s" src="/images/slides/how-i-built-zeryn/expressions/11-angry.webp" width="400" height="400" alt="Zeryn enojado en rojo"><b>11 · enojado</b>Solo en broma. Nunca contra una persona</div><div class="aod-box"><img class="zry-face zry-face--s" src="/images/slides/how-i-built-zeryn/expressions/15-sleeping.webp" width="400" height="400" alt="Zeryn durmiendo"><b>15 · durmiendo</b>Un mensaje de madrugada</div><div class="aod-box"><img class="zry-face zry-face--s" src="/images/slides/how-i-built-zeryn/expressions/19-processing.webp" width="400" height="400" alt="Zeryn procesando"><b>19 · procesando</b>Un archivo que todavía va en camino</div></div>

Note: El paquete de personalidad define cuándo usar cada sticker. Como máximo uno, siempre después del texto y nunca en cadena. El de enojo es solo en broma, ante una provocación juguetona, y nunca contra alguien.

---

<!-- Z46 · un-acento -->

<!-- .slide: class="aod zry" data-background-color="#04070C" data-aod-id="Z46" -->

<p class="aod-punch aod-punch--s">Un emoji es <span class="aod-accent">un acento</span>, no el mensaje.</p>
<p class="aod-sub">Máximo uno. Nunca en errores, alertas ni pedidos formales. Y nunca narra lo que «siente».</p>

Note: Lo mismo con los emojis: máximo uno por mensaje, solo en momentos ligeros. Y una regla que me encanta: Zeryn nunca narra sus emociones. Nada de «estoy muy emocionado de ayudarte». El tono se nota en las palabras. El humor también estaba racionado: una de cada cuatro o cinco respuestas. Ingenio, no costumbre.

---

<!-- Z47 · se-siente-tonto -->

<!-- .slide: class="aod zry" data-background-color="#04070C" data-aod-id="Z47" -->

<p class="zry-date">8 DIC 2026</p>
<p class="zry-quote">Tiene muchas restricciones y se siente tonto.</p>
<p class="zry-by">Yo, sobre Zeryn</p>

Note: Y aun así, el 8 de diciembre escribí esto. Después de una conversación en el grupo de logística, Zeryn se sentía tonto. Educado, pero distante y limitado. Le pedí que la conversación se sintiera más fluida y potente.

---

<!-- Z48 · tres-de-tres -->

<!-- .slide: class="aod zry" data-background-color="#04070C" data-aod-id="Z48" -->

<div class="zry-chat">
<div class="zry-bubble zry-bubble--bad"><small>Zeryn, antes</small>No estoy autorizado para responder este tipo de mensajes.</div>
<div class="zry-bubble zry-bubble--bad"><small>Zeryn, antes</small>No tengo la lista de miembros del grupo.</div>
<div class="zry-bubble zry-bubble--bad"><small>Zeryn, antes</small>Los flyers oficiales los piden los organizadores.</div>
</div>
<p class="aod-sub">La auditoría de ese día: 3 de 3 activaciones flojas en el grupo de organizadores.</p>

Note: Hicimos una auditoría de ese mismo día. Tres de tres activaciones en el grupo de organizadores fueron flojas. Mi favorita: pedirle a un organizador permiso de los organizadores, dentro del grupo de organizadores. Y la frase robótica de «no estoy autorizado», que sonaba a menú telefónico de banco.

---

<!-- Z49 · mitad-y-mitad -->

<!-- .slide: class="aod zry" data-background-color="#04070C" data-aod-id="Z49" -->

<div class="aod-split"><div class="aod-box aod-box--warn"><b>Mitad: le faltaban herramientas</b>Sin lista de personas, sin menciones reales, sin contexto del grupo.</div><div class="aod-box aod-box--warn"><b>Mitad: reglas demasiado amplias</b>«Sé neutral», «no tienes lista de miembros», «no estoy autorizado».</div></div>
<p class="aod-idea aod-idea--s">Un asistente «tonto» casi nunca es el modelo.</p>

Note: El diagnóstico se partió en dos. La mitad eran herramientas y contexto que no tenía. La otra mitad eran reglas de seguridad tan amplias que lo volvían inútil. El modelo era el mismo. Esa misma tarde, a las 4:20, ya estaba desplegada la lista de personas y las menciones reales.

---

<!-- Z50 · el-parcero -->

<!-- .slide: class="aod zry" data-background-color="#04070C" data-aod-id="Z50" -->

<div class="zry-act"><div><img class="zry-pic" src="/images/slides/how-i-built-zeryn/parcero.webp" width="1200" height="800" alt="Zeryn sonriente con sombrero vueltiao y carriel, flotando sobre cafetales de noche"><p class="zry-credit">Ilustración: Zeryn</p></div><div><p class="aod-kicker">Nace el parcero digital</p><p class="aod-idea aod-idea--s">«El parcero digital de Pereira Tech Talks: <span class="aod-accent">pilo, rápido, con criterio y buen humor</span>».</p></div></div>

Note: Y nació el parcero digital. Español del Eje Cafetero, opiniones reales en vez de respuestas tibias, menos advertencias, y la jubilación definitiva de «no estoy autorizado». Zeryn se dibujó así para la ocasión: sombrero vueltiao, carriel y cafetales.

---

<!-- Z51 · con-criterio -->

<!-- .slide: class="aod zry" data-background-color="#04070C" data-aod-id="Z51" -->

<p class="zry-quote">Todo lo demás: con criterio, no con miedo.</p>
<p class="aod-idea aod-idea--s">La seguridad <span class="aod-accent">no es el tono</span>.</p>

Note: La nueva personalidad listaba los límites duros y cerraba con esta frase. Zeryn lo resumió mejor que yo: la seguridad no es el tono. Todo lo de seguridad siguió en el código: lista de grupos, verificación de remitente, la puerta, el botón de parada. Lo que cambió fue la voz. Blindar por debajo es lo que permite soltar el tono por arriba.

---

<!-- Z52 · dos-andres -->

<!-- .slide: class="aod zry" data-background-color="#04070C" data-aod-id="Z52" -->

<div class="zry-act"><div><img class="zry-pic" src="/images/slides/how-i-built-zeryn/two-andres.webp" width="1200" height="800" alt="Zeryn confundido entre dos siluetas humanas idénticas; una tiene una estrella y la otra un escudo"><p class="zry-credit">Ilustración: Zeryn</p></div><div><p class="zry-date">9 DIC 2026</p><p class="aod-idea aod-idea--s">Le dio el premio de un Andrés <span class="aod-accent">al otro Andrés</span>.</p><p class="aod-sub">En el grupo hay 4 personas que se llaman Andrés.</p></div></div>

Note: Al día siguiente, la metida de pata más famosa. Un Andrés preguntó por su premio del Rewind y Zeryn lo felicitó con entusiasmo por un premio que era de otro Andrés. En el grupo hay cuatro. Ese mismo día confundió también a quién le pertenecía un chiste. Doblete.

---

<!-- Z53 · el-nombre-no-es-la-persona -->

<!-- .slide: class="aod zry" data-background-color="#04070C" data-aod-id="Z53" -->

<p class="aod-punch aod-punch--s">El nombre visible sirve para saludar, <span class="aod-accent">no para identificar</span>.</p>
<div class="zry-chat"><div class="zry-bubble zry-bubble--bot"><small>Zeryn, ahora</small>¡Ey, Andrés! ¿Cuál Andrés eres tú?</div></div>

Note: La corrección: la identidad va por una clave estable, nunca por el nombre. Si el nombre es ambiguo, el comando falla a propósito con un código de salida. Y si no hay certeza, no se adivina el más probable: se pregunta. Fue la primera entrada de la bitácora de errores de Zeryn.

---

<!-- Z54 · memoria -->

<!-- .slide: class="aod zry" data-background-color="#04070C" data-aod-id="Z54" -->

<p class="aod-kicker">Acto 3 · Una memoria que sabe olvidar</p>
<div class="zry-layers"><div class="zry-layer"><b>L1</b>Historial local: SQLite cifrado en la Pi, menos de 10 ms</div><div class="zry-layer"><b>L2</b>Historial buscable: seudonimizado, vectores + texto, 150–400 ms</div><div class="zry-layer"><b>L3</b>Episodios: resúmenes por día, semana y mes</div><div class="zry-layer zry-layer--cool"><b>L4</b>Hechos: fuente, fecha y confianza</div><div class="zry-layer zry-layer--cool"><b>L5</b>Perfiles: borrador hasta aprobarse</div></div>

Note: La memoria tiene cinco capas, de milisegundos a meses. Historial local cifrado, un historial buscable y seudonimizado en Supabase, episodios resumidos, hechos y perfiles. Ninguna capa le da permisos a nadie: la memoria informa, no autoriza.

---

<!-- Z55 · hechos -->

<!-- .slide: class="aod zry" data-background-color="#04070C" data-aod-id="Z55" -->

<div class="zry-act"><div><img class="zry-pic" src="/images/slides/how-i-built-zeryn/memory.webp" width="1200" height="800" alt="Zeryn rodeado de una cuadrícula de tarjetas de luz, sosteniendo una de ellas"><p class="zry-credit">Ilustración: Zeryn</p></div><div><p class="aod-idea aod-idea--s">Cada hecho lleva <span class="aod-accent">fuente, fecha y confianza</span>.</p><p class="aod-sub">Un hecho viejo se reemplaza, nunca se borra. Presupuesto por corrida: 30 llamadas y US$0,30.</p></div></div>

Note: Cada hecho sobre una persona tiene fuente, fecha y nivel de confianza. Cuando cambia, el viejo queda marcado como reemplazado, no se borra, para poder auditar. Y hay un presupuesto: cada corrida de memoria de personas tiene un tope de llamadas y de costo.

---

<!-- Z56 · nunca-guarda -->

<!-- .slide: class="aod zry" data-background-color="#04070C" data-aod-id="Z56" -->

<p class="aod-kicker">Lo que Zeryn nunca guarda</p>
<ul class="zry-checks zry-checks--x zry-checks--2"><li>Teléfonos</li><li>Correos</li><li>Direcciones</li><li>Salud</li><li>Política</li><li>Religión</li><li>Sexualidad</li><li>Finanzas</li><li>Familia</li><li>Edad</li></ul>
<p class="aod-sub">Las mismas cosas por las que ustedes <span class="aod-accent">bajaron la mano</span>.</p>

Note: ¿Se acuerdan de cuándo bajaron la mano? Salud, finanzas, datos personales. Justo eso es lo que Zeryn nunca guarda. Los datos de una comunidad son primero una responsabilidad y después una función. Si no los necesito, no los quiero.

---

<!-- Z57 · olvidame -->

<!-- .slide: class="aod zry" data-background-color="#04070C" data-aod-id="Z57" -->

<p class="aod-punch aod-punch--xl">«<span class="aod-accent">Olvídame</span>».</p>
<p class="aod-sub">Borra los hechos de esa persona en menos de una hora.</p>

Note: Cualquier persona puede decirle «olvídame», y sus hechos desaparecen en menos de una hora. Fue de las primeras cosas que definí, antes de que existiera la memoria de personas.

---

<!-- Z58 · no-lo-vi -->

<!-- .slide: class="aod zry" data-background-color="#04070C" data-aod-id="Z58" -->

<p class="zry-quote">Es mejor decir «no lo vi» que inventar el hilo.</p>
<p class="zry-by">Paquete de personalidad de Zeryn · memoria parcial</p>

Note: Otra regla del paquete de personalidad. Zeryn no lee todo el tiempo: revisa un chat solo cuando lo llaman. Su memoria es parcial y se reconstruye en cada consulta. Si algo pasó entre consultas y no lo vio, lo dice. No lo inventa.

---

<!-- Z59 · lo-que-se-rompio -->

<!-- .slide: class="aod zry" data-background-color="#04070C" data-aod-id="Z59" -->

<p class="aod-kicker">Acto 4 · Lo que se rompió</p>
<img class="zry-pic zry-pic--wide" src="/images/slides/how-i-built-zeryn/what-broke.webp" width="1200" height="800" alt="Zeryn con ojos de enojo en broma flota sobre una llave inglesa, un candado, una flecha circular y una urna de votación">
<p class="zry-credit">Ilustración: Zeryn</p>

Note: Ahora lo que se rompió, que es la parte que más enseña. Un error 405, las encuestas, un candado y la cuota. Zeryn los dibujó a todos en una sola escena.

---

<!-- Z60 · error-405 -->

<!-- .slide: class="aod zry" data-background-color="#04070C" data-aod-id="Z60" -->

<p class="zry-date">30 NOV 2026 · 19:15</p>
<div class="aod-chain aod-chain--drift"><span class="aod-node">Conecta</span><span class="aod-arrow">→</span><span class="aod-node aod-node--warn">405</span><span class="aod-arrow">→</span><span class="aod-node">Reconecta</span><span class="aod-arrow">→</span><span class="aod-node aod-node--warn">405</span></div>
<p class="aod-idea aod-idea--s">WhatsApp caducó la versión web que traía la librería.</p>

Note: El 30 de noviembre WhatsApp dejó de aceptar la versión de cliente web que traía empaquetada Baileys, y Zeryn entró en un bucle de errores 405. La solución, al día siguiente: consultar la versión web vigente al conectar, en vez de confiar en la que viene en la librería.

---

<!-- Z61 · encuestas -->

<!-- .slide: class="aod zry" data-background-color="#04070C" data-aod-id="Z61" -->

<p class="aod-idea">Parchamos nuestra propia librería de WhatsApp para poder contar votos.</p>
<p class="aod-sub">Las encuestas creadas desde WhatsApp Web perdían su messageSecret. La primera encuesta no se pudo recuperar.</p>

Note: Luego las encuestas. Las que se creaban desde WhatsApp Web llegaban sin el secreto que se necesita para descifrar los votos. Tuvimos que parchar Baileys localmente, y el parche está documentado en el repo. La primera encuesta se perdió para siempre.

---

<!-- Z62 · el-candado -->

<!-- .slide: class="aod zry" data-background-color="#04070C" data-aod-id="Z62" -->

<div class="zry-stats zry-stats--2"><div class="zry-stat"><b>13 dic</b><span>18:01–19:34 caído: un listener.lock huérfano tras un reinicio</span></div><div class="zry-stat"><b>17 dic</b><span>el kernel reutilizó el mismo PID (918) y volvió a pasar</span></div></div>
<p class="aod-idea aod-idea--s">Ahora el candado verifica que el proceso sea de verdad el listener.</p>

Note: El 13 de diciembre la Pi se reinició y Zeryn quedó caído hora y media. Según el diagnóstico de Zeryn, un archivo de candado de la sesión anterior hizo creer que ya había una instancia corriendo. El 17 pasó otra vez: el kernel reutilizó exactamente el mismo PID. La corrección de raíz: el candado solo cuenta si el proceso está vivo, no es zombi y su línea de comando es la del listener.

---

<!-- Z63 · dormido -->

<!-- .slide: class="aod zry" data-background-color="#04070C" data-aod-id="Z63" -->

<div class="zry-act"><div><img class="zry-face zry-face--xl" src="/images/slides/how-i-built-zeryn/asleep.webp" width="900" height="900" alt="Zeryn dormido con gorro de dormir"></div><div><p class="aod-kicker">Zeryn dormido</p><p class="aod-idea aod-idea--s">Cuando se acaba la cuota, la Pi responde sola, <span class="aod-accent">sin LLM</span>.</p><p class="aod-sub">«¡Ey, parce! 😴 Zeryn se quedó dormido recargando energía…» con la cuenta regresiva.</p></div></div>

Note: El cerebro corre con una cuota semanal. Si se acaba, la rutina deja de responder y la gente le habla a la pared. Así que la Pi, sin modelo, genera una imagen de Zeryn dormido con gorro y la cuenta regresiva hasta que vuelve. Se activa a mano o sola, con un vigilante conservador: dos activaciones fuertes y cinco minutos sin ningún envío.

---

<!-- Z64 · el-primer-sueno -->

<!-- .slide: class="aod zry" data-background-color="#04070C" data-aod-id="Z64" -->

<div class="zry-stats"><div class="zry-stat"><b>17 dic · 11:49</b><span>se duerme de verdad</span></div><div class="zry-stat"><b>~35 h</b><span>4 avisos enviados</span></div><div class="zry-stat"><b>18 dic · 22:28</b><span>se reinicia la cuota y despierta</span></div></div>

Note: Y pasó de verdad. El 17 de diciembre a las 11:49 se acabó la cuota. Zeryn durmió unas 35 horas, mandó cuatro avisos y se despertó el viernes 18 a las 10:28 de la noche, cuando se reinició la cuota. Diseñar para los días malos sirvió dos días después de construirlo.

---

<!-- Z65 · canciones -->

<!-- .slide: class="aod zry" data-background-color="#04070C" data-aod-id="Z65" -->

<div class="zry-act"><div><img class="zry-pic" src="/images/slides/how-i-built-zeryn/songs.webp" width="1200" height="800" alt="Zeryn feliz con una guitarra de luz, notas musicales y una moneda"><p class="zry-credit">Ilustración: Zeryn</p></div><div><p class="aod-kicker">Diez centavos por canción</p><p class="aod-idea aod-idea--s">Lyria 4, el mismo día del lanzamiento. Un álbum de 13 canciones: <span class="aod-accent">Compilando Parche</span>.</p><p class="aod-sub">«¿Alguien tiene un HDMI?» → escribir «ache-de-eme-í» para que lo cante bien.</p></div></div>

Note: El 15 de diciembre salió Lyria 4 y ese mismo día Zeryn empezó a hacer canciones, a diez centavos de dólar cada una, con límites por persona y por grupo. Sacamos un álbum: Compilando Parche. En la primera versión de «¿Alguien tiene un HDMI?», el coro sonaba a «ATV». La regla que salió de ahí: escribir las siglas en inglés como se pronuncian en español.

---

<!-- Z66 · autoaprendizaje -->

<!-- .slide: class="aod zry" data-background-color="#04070C" data-aod-id="Z66" -->

<div class="aod-chain"><span class="aod-node">Error real en el chat</span><span class="aod-arrow">→</span><span class="aod-node aod-node--hot">feedback.jsonl</span><span class="aod-arrow">→</span><span class="aod-node">Rutina nocturna 20:00</span><span class="aod-arrow">→</span><span class="aod-node aod-node--ok">Guía, prueba o código</span></div>
<p class="aod-sub">Los cambios al servidor, a las rutinas o a la seguridad quedan como propuesta para mí.</p>

Note: Desde el 9 de diciembre hay una rutina nocturna de autoaprendizaje. Lee la bitácora de errores y hace commits con mejoras seguras: guías, documentación, scripts. Lo sensible, como el servidor de la Pi o las reglas de seguridad, queda como propuesta para que yo la revise.

---

<!-- Z67 · numeros -->

<!-- .slide: class="aod zry" data-background-color="#04070C" data-aod-id="Z67" -->

<p class="aod-kicker">Siete semanas</p>
<div class="zry-stats zry-stats--4"><div class="zry-stat"><b>~700</b><span>pruebas</span></div><div class="zry-stat"><b>14.253</b><span>líneas de TypeScript</span></div><div class="zry-stat"><b>779</b><span>envíos confirmados de 799</span></div><div class="zry-stat"><b>9</b><span>grupos aprobados</span></div><div class="zry-stat"><b>2</b><span>dependencias en ejecución</span></div><div class="zry-stat"><b>~55.800</b><span>palabras de documentación</span></div><div class="zry-stat"><b>12</b><span>alertas de seguridad publicadas</span></div><div class="zry-stat"><b>21</b><span>expresiones</span></div></div>

Note: En números: unas 700 pruebas, más de catorce mil líneas de TypeScript, 779 envíos confirmados de 799 pedidos. Los otros fueron 15 negados por las reglas y 2 fallidos. Casi 56 mil palabras de documentación en español. Y la comunidad le dio el premio al alertador del año por 12 alertas de seguridad.

---

<!-- Z68 · lecciones-1 -->

<!-- .slide: class="aod zry" data-background-color="#04070C" data-aod-id="Z68" -->

<p class="aod-kicker">Acto 5 · Lo que te diría</p>
<div class="aod-grid aod-grid--2"><div class="aod-box aod-box--hot"><b>1 · Aleja al modelo de los controles</b>Manos deterministas, cerebro sin permisos.</div><div class="aod-box aod-box--hot"><b>2 · La seguridad no es el tono</b>Límites en el código, voz en el prompt.</div><div class="aod-box aod-box--hot"><b>3 · Un bot «tonto» casi nunca es el modelo</b>Faltan herramientas o sobran reglas.</div><div class="aod-box aod-box--hot"><b>4 · Nunca uses nombres como clave</b>Siempre hay varios Andrés.</div></div>

Note: Si van a construir uno, esto es lo que les diría. Alejen al modelo de los controles. No confundan seguridad con tono robótico. Si se siente tonto, revisen herramientas y reglas antes de culpar al modelo. Y nunca usen el nombre de pila como identificador.

---

<!-- Z69 · lecciones-2 -->

<!-- .slide: class="aod zry" data-background-color="#04070C" data-aod-id="Z69" -->

<div class="aod-grid aod-grid--2"><div class="aod-box aod-box--hot"><b>5 · Diseña para los días malos</b>Sin cuota, sin red, tras un reinicio feo.</div><div class="aod-box aod-box--hot"><b>6 · Los datos son responsabilidad primero</b>Lo que no necesitas, no lo guardes.</div><div class="aod-box aod-box--hot"><b>7 · Pide pruebas, no afirmaciones</b>Demuéstralo.</div><div class="aod-box aod-box--hot"><b>8 · Cierra el ciclo con la comunidad</b>Cada error se vuelve guía, prueba o código.</div></div>

Note: Diseñen para los días malos y fallen de forma visible y amable. Traten los datos de la comunidad como una responsabilidad. Pídanle pruebas al agente, no promesas. Y cierren el ciclo: un asistente de comunidad no se termina el día del deploy. Varias de estas lecciones son los consejos del mismo Zeryn.

---

<!-- P02 · mis-apuestas -->

<!-- .slide: class="aod zry" data-background-color="#04070C" data-aod-id="P02" -->

<div class="zry-act"><div><p class="aod-kicker">Mis apuestas para 2027</p><ul class="zry-checks"><li>Cada persona con un asistente que la conoce</li><li>Asistentes que actúan, no solo responden</li><li>Agentes que hablan con otros agentes</li><li>Asistentes de equipos y comunidades, no solo personales</li></ul></div><div><img class="zry-face zry-face--l zry-breathe" src="/images/slides/how-i-built-zeryn/expressions/05-curious.webp" width="400" height="400" alt="Zeryn con ojos LED curiosos, mirando hacia adelante"></div></div>

Note: Y para cerrar, miremos otra vez a 2027. Estas son mis apuestas. Uno: cada persona va a tener un asistente que la conoce de verdad, con memoria. Dos: los asistentes van a actuar, no solo a responder: mandar, agendar, comprar, operar. Es decir, van a subir en la escalera. Tres: vamos a ver agentes hablando con otros agentes en nuestro nombre. Y cuatro, la que más me interesa: asistentes que no son de una persona, sino de un equipo o de una comunidad entera. En todas, la pregunta sigue siendo la misma: quién lo controla.

---

<!-- Z70 · demo-caro -->

<!-- .slide: class="aod zry" data-background-color="#04070C" data-aod-id="Z70" -->

<img class="zry-face zry-face--l" src="/images/slides/how-i-built-zeryn/expressions/12-determined.webp" width="400" height="400" alt="Zeryn determinado">
<p class="zry-quote">Un agente sin comunidad es solo un demo caro.</p>
<p class="zry-by">Zeryn</p>

Note: Le pedí a Zeryn tres frases para esta charla. Esta fue la primera, y creo que resume todo. La tecnología no fue lo difícil: lo difícil fue que la comunidad confiara en él.

---

<!-- Z71 · zeryn-se-despide -->

<!-- .slide: class="aod zry" data-background-color="#04070C" data-aod-id="Z71" -->

<div class="zry-act"><div><img class="zry-face zry-face--xl zry-breathe" src="/images/slides/how-i-built-zeryn/expressions/16-waving.webp" width="400" height="400" alt="Zeryn saludando"></div><div><p class="zry-quote">Pásate por el próximo meetup en Pereira; yo pongo el contexto, tú pones las ganas.</p><p class="zry-by">Zeryn, para quienes vean esta charla</p></div></div>

Note: Y le cedo la palabra. Este es el mensaje que Zeryn escribió para ustedes: que vivimos en los chats de la comunidad, que esto es tecnología real hecha con criterio y buen humor, y que nos vemos en el próximo meetup.

---

<!-- D04 · una-ultima-vez -->

<!-- .slide: class="aod zry" data-background-color="#04070C" data-aod-id="D04" -->

<div class="zry-act"><div><p class="aod-kicker">Una última vez</p><p class="aod-punch">Levanten la <span class="aod-accent">mano</span>…</p><p class="aod-idea">si se animan a construir el suyo.</p></div><div><img class="zry-face zry-face--l zry-breathe" src="/images/slides/how-i-built-zeryn/expressions/03-excited.webp" width="400" height="400" alt="Zeryn emocionado"></div></div>

Note: Al principio les pedí que levantaran la mano y la fueron bajando. Ahora al revés: levanten la mano si se animan a construir el suyo, con sus reglas, sabiendo en qué escalón vive y quién lo controla. Si son muchos, nos vemos en el próximo meetup construyendo.
 

---

<!-- Z72 · cierre -->

<!-- .slide: class="aod zry" data-background-image="/images/slides/how-i-built-zeryn/community.webp" data-background-size="cover" data-background-position="center" data-background-color="#04070C" data-background-opacity="0.45" data-aod-id="Z72" -->

<p class="aod-punch aod-punch--s">A seguir <span class="aod-accent">construyendo</span>.</p>
<div class="aod-ptt">
<div class="aod-col"><p class="aod-link"><a href="https://pereiratechtalks.org">pereiratechtalks.org</a></p></div>
<img class="aod-qr" src="/images/slides/the-art-of-directing-agents/community/qr-pereira-tech-talks.webp" width="797" height="797" alt="Código QR de WhatsApp de Pereira Tech Talks">
</div>

Note: Gracias. Y si quieren conocer a Zeryn, el QR los lleva al grupo de la comunidad. Ahí está, despierto, mientras haya cuota.
