---
title: 'Anatomía de una langosta: cómo funciona OpenClaw por dentro'
description: 'Por dentro de OpenClaw: el Gateway, el agente PI, los siete archivos del workspace, skills, MCP, heartbeat y la capa de sandbox — la anatomía completa.'
pubDate: '2026-09-07'
heroImage: '/images/blog/posts/openclaw-anatomy-of-a-lobster/hero.webp'
heroLayout: 'banner'
tags: ["tech", "ai-agents", "openclaw", "claude"]
keywords: ['arquitectura OpenClaw', 'agente PI OpenClaw', 'archivos workspace OpenClaw', 'OpenClaw Gateway 18789', 'servidores MCP OpenClaw', 'SOUL.md AGENTS.md TOOLS.md HEARTBEAT.md MEMORY.md', 'OpenClaw skills ClawHub', 'OpenClaw memoria pluggable Honcho LanceDB']
series: 'mastering-openclaw'
seriesOrder: 2
draft: true
---

Cada vez que intento explicar OpenClaw termino agarrando metáforas del cuerpo, así que arranquemos por ahí.

Peter mandó una nota de voz desde Marrakech y el agente, que todavía no tenía voz cableada, le respondió de todos modos — nueve segundos de extremo a extremo. La frase que [Peter soltó desde el escenario de TED2026](https://www.ted.com/talks/peter_steinberger_how_i_created_openclaw_the_breakthrough_ai_agent): *"I'm not kidding you, the mad lad figured it out on its own."* ("No estoy bromeando, el muy salvaje lo descubrió por su cuenta.") El recorrido completo — quién es Peter, el burnout, el triple rebrand y por qué este proyecto existe — vive en [el primer capítulo de la serie](/es/blog/openclaw-your-assistant-your-machine-your-rules). Si prefieres la versión hablada está en [la charla compañera de esta serie](/es/slides/openclaw-your-assistant-your-machine-your-rules).

Una langosta tiene caparazón, sistema nervioso, órganos internos, dos pinzas, un latido que corre exista o no presa que cazar, y una concha de la que tiene que mudar cuando se le queda chica. OpenClaw también. La metáfora no es perfecta — ninguna metáfora lo es — pero es lo suficientemente buena para colgar el resto del capítulo de ahí. Al final deberías poder señalar cualquier parte de OpenClaw y decirme qué parte de la langosta está representando.

Una nota de orden antes del recorrido: todo lo que sigue está contrastado con la documentación y los releases tal como estaban en diciembre de 2026, cuando la última versión estable era `2026.12.13`. Cuando algo se movió mientras este capítulo esperaba en borradores, le pongo fecha.

Disculpas a los ingenieros que hubieran preferido UML.

---

## El caparazón: OpenClaw en tu máquina

Mira esto primero. Todo el resto del post es un recorrido por lo que está adentro.

<!-- IMAGE: body-caparazon.webp
     Prompt: see analysis_results/body_part_image_prompts.md → Caparazón section
     Alt (ES): Vista de perfil del caparazón de la langosta OpenClaw, con su superficie escarlata brillando bajo una luz cenital desde la izquierda y el ojo ámbar visible junto al rostrum.
     Alt (EN): Profile view of the OpenClaw lobster's carapace, its scarlet surface catching a warm directional light from the upper left, one amber eye faintly glowing near the rostrum.
     Figcaption (ES): El caparazón: el perímetro. Todo lo demás vive adentro.
     Figcaption (EN): The carapace: the perimeter. Everything else lives inside.
     Drop the .webp file into public/images/blog/posts/openclaw-anatomy-of-a-lobster/_staging/
     and run /optimize-image. -->

OpenClaw corre como un único proceso de larga duración por máquina: el Gateway. Ese Gateway es el caparazón. Es el dueño de las conexiones a los canales, las sesiones, el ruteo, el agente embebido y el servidor HTTP que sirve el dashboard. Un Gateway, una máquina, un solo límite de confianza. OpenClaw explícitamente *no* es multi-tenant. La documentación lo dice sin rodeos: ["One trust boundary per gateway."](https://docs.openclaw.ai/gateway/security) ("Un solo límite de confianza por gateway.") Adentro de ese límite: una sola persona al mando, o un equipo cuyos integrantes confían entre sí. Los usuarios adversarios que comparten un mismo agente no son el caso de uso; necesitan gateways separados, idealmente en máquinas separadas. Quien pueda escribir en `~/.openclaw/` es el usuario, punto.

Una solicitud sí sale de tu máquina por defecto: la [verificación diaria de actualizaciones](https://docs.openclaw.ai/gateway/telemetry) al servicio de actualizaciones de la [OpenClaw Foundation](https://openclaw.ai/blog/introducing-openclaw-foundation), la organización sin ánimo de lucro que está al frente del proyecto desde el 8 de julio de 2026. Envía la versión de OpenClaw, la del sistema operativo y la de Node, además de tu arquitectura de CPU, y permite al servicio deducir una ubicación aproximada. El README empezó a decirlo en la v2026.12.6 (9 de diciembre de 2026). `update.checkOnStart: false` la apaga.

Por defecto el Gateway escucha en `127.0.0.1:18789`. Lo arrancas con `openclaw onboard --install-daemon` y de ahí en adelante corre en segundo plano. Después de eso, cada adaptador de canal, el dashboard, cada invocación del CLI: todo le habla a ese mismo proceso. Si el proceso se muere, el cuerpo se muere con él.

Adentro del Gateway vive el agente PI, el runtime integrado de OpenClaw. La cosa que quiero dejar absolutamente clara, porque la primera vez que leí la documentación lo entendí mal: PI *no* es un proceso aparte. No es un subproceso al que el Gateway le habla con pipes. Está [embebido](https://docs.openclaw.ai/concepts/agent): es un bucle que el Gateway ejecuta dentro de su propio proceso. El Gateway y el agente comparten memoria, comparten estado, comparten el mismo proceso. Desde la perspectiva del sistema operativo, OpenClaw es una sola cosa.

Una precisión: a diciembre de 2026 el runtime se puede cambiar. El bucle integrado y los harnesses de plugins son [embebidos](https://docs.openclaw.ai/concepts/agent-runtimes); un backend de CLI, como el ejecutable de Claude Code, es un proceso local aparte.

No sé si Peter lo pensó así desde el día uno o si convergió ahí después de probar la versión con subprocesos. La documentación no lo cuenta. Pero el resultado es el mismo: no hay IPC, no hay un baile de JSON-RPC entre dos procesos — son llamadas a funciones, así de simple. Es la decisión arquitectónica más limpia del proyecto entero, y creo que no recibe el crédito que merece.

El caparazón es un proceso, en tu máquina, que es dueño de todo. Quédate con esa imagen.

---

## El sistema nervioso: el agente PI, los canales y el dashboard

Una langosta no tiene cerebro como tú y yo. Lo que tiene es algo parecido a un anillo de ganglios alrededor de su esófago (racimos de nervios que toman decisiones). OpenClaw se parece incómodamente a eso. El agente PI es un anillo de toma de decisiones envuelto alrededor del bucle de mensajes, y no piensa entre turnos. Solo piensa cuando algo llega.

<!-- IMAGE: body-sistema-nervioso.webp
     Prompt: see analysis_results/body_part_image_prompts.md → Sistema nervioso section
     Alt (ES): Vista frontal de la cabeza de la langosta OpenClaw con filamentos luminosos ámbar trazando los caminos neurales desde el interior del caparazón hasta las antenas extendidas.
     Alt (EN): Front-facing view of the OpenClaw lobster's head with luminous amber filaments tracing neural pathways through the carapace edges toward the extended antennae.
     Figcaption (ES): El sistema nervioso: los canales que conectan el mundo exterior con el agente interior.
     Figcaption (EN): The nervous system: the channels that connect the outside world to the agent within.
     Drop the .webp file into public/images/blog/posts/openclaw-anatomy-of-a-lobster/_staging/
     and run /optimize-image. -->

Cuando un mensaje cae, esto es lo que pasa, en orden:

1. **Ingreso por canal.** El adaptador correspondiente recoge el evento de la red (WhatsApp por Baileys, Telegram por grammY, Slack y Discord y los demás cada uno por su propio cliente) y lo convierte en algo que OpenClaw pueda leer.
2. **Normalizar, dedupe, control de acceso.** El Gateway normaliza el mensaje a su forma interna, verifica que no sea un duplicado, y aplica la política de DM/grupo: pareo, allowlist, abierto. Para grupos puede exigir un @mention explícito antes de que el agente responda.
3. **Resolución de sesión y ruteo.** El Gateway corre una jerarquía determinística para descubrir a qué agente y a qué sesión pertenece este mensaje: peer exacto → peer padre → comodín de peer → guild + roles → guild → equipo → cuenta → canal (`accountId: "*"`) → dueño de respaldo. Puede haber más de un agente por Gateway. Honestamente, yo tampoco me memorizo el orden — para eso existe la [documentación de ruteo](https://docs.openclaw.ai/channels/channel-routing#routing-rules-how-an-agent-is-chosen).
4. **Ensamblaje de contexto.** El agente carga los archivos del workspace que veremos en un momento (SOUL, AGENTS, IDENTITY, USER y MEMORY.md cuando existe), más el snapshot de skills elegibles. Los archivos vacíos se saltan. Los archivos grandes se recortan con un marcador para que el prompt se mantenga liviano. El log diario de memoria no entra aquí: esas notas se buscan cuando se necesitan, y solo las de hoy y ayer se le cargan por adelantado al agente, en un `/new` o un `/reset`.
5. **Modelo + bucle de herramientas.** PI hace streaming hacia el modelo que tengas configurado. A medida que llegan llamadas a herramientas, pasan por el filtro de políticas, por el sandbox si hay uno activado, y por la validación de esquema antes de ejecutarse de verdad. Después el resultado vuelve al modelo, y el bucle continúa hasta que el modelo termine.
6. **Respuesta + persistencia.** Los chunks del stream salen por el adaptador del canal de vuelta a ti. La conversación queda escrita en el almacén de sesiones del agente, una base de datos SQLite por agente en `~/.openclaw/agents/<agentId>/`. Cualquier memoria nueva o cambio en el workspace cae a disco.

Eso es todo. Seis pasos, más una flecha de retorno hacia ti. La forma es lo que importa: el agente no corre en background por su cuenta. Corre porque algo se lo pidió. Notas de voz, ticks de heartbeat, clics de botón en el dashboard: todo termina reduciéndose a "llegó un mensaje, corre el bucle". El bucle de mensajes tiene una fuente canónica en la página [agent-loop](https://docs.openclaw.ai/concepts/agent-loop) de la documentación oficial.

**Los canales.** El Gateway responde la pregunta de *¿de dónde viene la entrada?* Y la respuesta es: de cualquier lugar en el que ya escribas o hables. El catálogo de canales de la documentación tenía 33 entradas a diciembre de 2026: WhatsApp, Telegram, Slack, Discord, Signal, iMessage, Google Chat, Microsoft Teams y Matrix son los nombres conocidos; IRC, Feishu, LINE, Mattermost, Nostr y Twitch también están en la lista. Una de esas 33 es WebChat, el chat propio del dashboard. Contarlos es un juego perdido. El catálogo tenía 32 en septiembre, y la mayoría de los canales son plugins que instalas y autenticas antes de que le respondan a alguien.

**El dashboard.** La segunda puerta de entrada. El README y la documentación del CLI lo llaman "Control UI"; la guía `getting-started` lo llama "the web dashboard" y dos pasos después "the Control UI" otra vez. Lo voy a llamar dashboard porque es lo que yo le digo y lo que tú le vas a decir. Es una single-page app construida con Vite y Solid (Lit cuando se redactó este capítulo), servida por el Gateway en el mismo puerto (`127.0.0.1:18789` por defecto), y le habla al Gateway por un WebSocket tipado. La autenticación pasa durante el handshake del WebSocket: token, password, identidad de Tailscale o headers de un proxy de confianza.

Lo que el dashboard me enseñó es que los canales son la puerta ruidosa pero no toda la historia. Mucho de lo que un agente hace, sobre todo durante los ticks de heartbeat, no le llega nunca a un canal — aparece solo en el log del dashboard, como un pensamiento que no te contaron. Si nunca abriste el dashboard, solo viste la mitad de lo que hace tu agente.

---

## Los siete órganos: los archivos del workspace

La mente de OpenClaw vive en siete archivos Markdown. Sí — Markdown. Sin esquemas YAML, sin JSON de configuración, sin un DSL con su propia sintaxis para aprender. Texto plano que describe cómo debe comportarse tu agente.

La charla y el Capítulo 1 también nombran estos siete. Acá vamos a contar qué hace cada uno. Dos de los siete se retiraron después de la charla; lo diré cuando lleguemos a ellos.

<!-- IMAGE: body-siete-organos.webp
     Prompt: see analysis_results/body_part_image_prompts.md → Siete órganos section
     Alt (ES): Vista aérea del interior de la langosta OpenClaw con el caparazón semitransparente revelando siete cámaras internas que brillan en distintos tonos de ámbar y cobre.
     Alt (EN): Aerial view of the OpenClaw lobster's interior, carapace rendered semi-transparent to reveal seven inner chambers glowing in distinct shades of amber and copper.
     Figcaption (ES): Los siete órganos: la mente de texto plano que vive dentro del caparazón.
     Figcaption (EN): The seven organs: the plain-text mind that lives inside the shell.
     Drop the .webp file into public/images/blog/posts/openclaw-anatomy-of-a-lobster/_staging/
     and run /optimize-image. -->

Un paréntesis honesto antes de empezar a nombrar archivos: en el workspace técnicamente hay más de siete. Está `BOOT.md`, una lista de chequeo opcional que corre cuando el Gateway reinicia (si activas el hook que la ejecuta). Está `BOOTSTRAP.md`, el ritual de una sola vez del primer arranque; se borra cuando ya corrió. Están los logs diarios de memoria en `memory/AAAA-MM-DD.md`. Está `skills/`. Los siete que voy a recorrer son la *mente* del agente — todo lo demás es plomería o historial. Solo quiero dejar claro que es una distinción, no una cuenta literal.

El workspace vive en `~/.openclaw/workspace` por defecto (o `~/.openclaw-<profile>/workspace` si configuras `OPENCLAW_PROFILE`). Esto es lo que hace cada archivo.

**SOUL.md** — Personalidad, tono, límites. La voz del agente. Se carga al inicio de cada sesión. En el podcast de Lex Fridman fue Lex quien presentó SOUL.md como [inspirado en el trabajo de constitutional AI de Anthropic](https://lexfridman.com/peter-steinberger-transcript/) (un conjunto pequeño de principios que da forma a todo lo que hace el modelo sin tener que repetirse), y Peter lo confirmó. La primera vez que edité SOUL.md cambié dos líneas y el agente se sintió como una persona distinta. Mismo modelo, misma memoria, mismas skills — alma diferente. Ahí entendí que ese archivo es estructural.

**IDENTITY.md** — Nombre, vibra, emoji. Se define durante el ritual de bootstrap en el primer arranque. Distinto de SOUL.md de una forma que me costó interiorizar: SOUL es *cómo me comporto*. IDENTITY es *cómo me llamo*. Dos cosas distintas, dos archivos distintos.

**USER.md** — Quién eres tú. Preferencias estables, estilo de comunicación, relaciones, en qué estás trabajando, escrito como directrices sencillas. Es opcional, pero se carga en cada sesión, con un presupuesto pequeño propio. Es el archivo que más reviso, porque cada vez que cambio de trabajo o de país el agente necesita el update.

**TOOLS.md** — Retirado. Desde julio de 2026 las notas sobre tus herramientas locales viven en la sección `## Tools` de `AGENTS.md`; `openclaw doctor --fix` archiva un `TOOLS.md` antiguo y fusiona lo que personalices. La charla y el Capítulo 1 lo resumen como "capabilities and constraints" ("capacidades y restricciones"). Léelo como lo que se le dice al agente sobre tus herramientas, no como lo que tiene permitido tocar: la documentación deja claro que esto es *referencia*, no control. No decide qué herramientas tiene el agente; eso vive en `openclaw.json` y el filtro de políticas. Sirve para cosas como "usamos ripgrep, no grep" o "siempre corre prettier antes de commitear". Mal nombrado, históricamente.

**HEARTBEAT.md** — También retirado, y más recientemente. En la documentación de mayo de 2026 era una lista de chequeo opcional que el agente repasaba a su propio ritmo, cada 30 minutos por defecto, y que solo se leía cuando corría el heartbeat. En la v2026.11.5 (17 de noviembre de 2026) el monitoreo por heartbeat pasó a Automations, y OpenClaw ya no crea el archivo ni lo lee en tiempo de ejecución; `openclaw doctor --fix` importa sus instrucciones al job nuevo. Una cortesía sobrevivió: una ejecución con la lista de chequeo efectivamente vacía se salta, así no te cobran por nada.

**AGENTS.md** — Instrucciones operativas. Reglas, prioridades, caminos de escalamiento. Este es el archivo que silenciosamente se ha convertido en un estándar de la industria. Codex, Cursor, Antigravity, todos leen AGENTS.md cuando están en tu proyecto. OpenClaw lo lee al inicio de cada sesión. Es lo más cercano que tiene OpenClaw a un "system prompt", y el hecho de que sea el mismo nombre de archivo en el que otras herramientas convergieron no es accidente.

**MEMORY.md** — Memoria curada de largo plazo. Las cosas que importan a través de semanas y meses. Se carga al inicio de cada sesión principal de DM — no en chats compartidos ni grupos. La razón es sensata (no quieres que tu memoria privada se filtre en un hilo de Slack con tu equipo), pero me tomó un rato darme cuenta de por qué mi agente de repente olvidaba cosas en un servidor de Discord. El día a día vive en otro lugar: `memory/AAAA-MM-DD.md`, un archivo por día. El agente no lo anda cargando a cuestas. Busca esas notas cuando las necesita, y solo las de hoy y ayer se cargan por adelantado, cuando una sesión arranca de cero.

Cinco de los siete siguen siendo archivos. Todo es texto plano. Esa es la mente.

---

## Las pinzas: herramientas integradas, skills y MCP

Ya, suficiente del cerebro. Hablemos de las manos.

Si los siete archivos son con lo que el agente piensa, las pinzas son lo que de verdad hace. Y hay tres familias. Se sienten distintas, viven en lugares distintos, pero desde el punto de vista del modelo todas se ven igual: una llamada a una herramienta.

<!-- IMAGE: body-pinzas.webp
     Prompt: see analysis_results/body_part_image_prompts.md → Pinzas section
     Alt (ES): Vista desde abajo de las dos pinzas de la langosta OpenClaw extendidas hacia el frente: la pinza trituradora más grande a la izquierda del encuadre, la cortadora más pequeña a la derecha, ambas con reflejos ámbar en los bordes.
     Alt (EN): Low-angle view of the OpenClaw lobster's two claws extended toward the viewer: the larger crusher claw on the left of the frame, the smaller cutter claw on the right, both catching warm amber rim light.
     Figcaption (ES): Las pinzas: herramientas integradas, skills y MCP — tres familias, una misma forma.
     Figcaption (EN): The claws: built-in tools, skills, and MCP — three families, one shape.
     Drop the .webp file into public/images/blog/posts/openclaw-anatomy-of-a-lobster/_staging/
     and run /optimize-image. -->

**Herramientas integradas.** Vienen de fábrica con OpenClaw, y el catálogo creció lo suficiente como para que la documentación ahora lo organice por categorías: runtime (`exec`, `process`, `terminal`), archivos (`read`, `write`, `edit`, `apply_patch`), web y navegador, mensajería, sesiones y subagentes, automatización, Gateway y nodos, y medios (`image_generate`, `video_generate`, `music_generate`, `tts`). Son las que no tienes que instalar. Ya están ahí.

**Skills.** Una skill es un directorio con un archivo `SKILL.md` adentro — frontmatter YAML (`name`, `description`), cuerpo en Markdown con instrucciones. Eso es una skill. Sin código, a menos que la skill misma quiera invocar algo. El agente la lee cuando decide que es relevante. Las skills pueden venir de siete lugares a diciembre de 2026 (seis cuando se redactó este capítulo; las de Skill Workshop tienen su propio lugar ahora), y el [orden de precedencia](https://docs.openclaw.ai/tools/skills) importa porque las skills del workspace ganan por nombre sobre todas las demás:

1. `<workspace>/skills`
2. `<workspace>/.agents/skills`
3. `~/.agents/skills`
4. `~/.openclaw/skills` (gestionadas o locales)
5. Skills de Skill Workshop
6. Skills bundle (vienen con la instalación)
7. `skills.load.extraDirs` (las de menor prioridad)

El registro es [ClawHub](https://clawhub.ai/). Instalas una skill con `openclaw skills install @owner/<slug>` y las actualizas todas con `openclaw skills update --all`. La documentación de skills es inusualmente directa con la seguridad: *"Treat third-party skills as untrusted code. Read them before enabling."* ("Trata las skills de terceros como código no confiable. Léelas antes de habilitarlas.") Vale la pena tomarlo en serio, dado lo que pasó con ClawHavoc. El Capítulo 1 lo cubrió. No lo voy a repetir.

**Servidores MCP.** Esta es la parte que la documentación casi esconde. OpenClaw habla [Model Context Protocol](https://docs.openclaw.ai/cli/mcp) en dos direcciones.

Hacia afuera (OpenClaw se conecta a servidores MCP): registras un servidor con `openclaw mcp set <nombre> <json>` y OpenClaw lo gestiona por ti. Soporta tres transportes: `stdio` (un proceso hijo local), `SSE/HTTP` (un servidor remoto con headers de auth opcionales) y `streamable-HTTP` (streaming bidireccional remoto). Un ejemplo real, sacado de la documentación:

```bash
openclaw mcp set context7 '{"command":"uvx","args":["context7-mcp"]}'
openclaw mcp set docs '{"url":"https://mcp.example.com","transport":"streamable-http"}'
```

A partir de ahí, el runtime embebido expone las herramientas de esos servidores en los perfiles `coding` y `messaging` estándar. Desde la perspectiva del modelo son simplemente herramientas. Los runtimes MCP con scope de sesión se limpian cuando su sesión se reinicia o el Gateway se apaga; antes se cerraban tras diez minutos inactivos, pero a diciembre de 2026 el cierre por inactividad es opcional (`mcp.sessionIdleTtlMs`). Creo que esta es la parte que más va a importar dentro de un año — aunque no estoy seguro, el patrón se siente como cuando aparecieron los webhooks.

Hacia adentro (OpenClaw se vuelve un servidor MCP): corres `openclaw mcp serve` y obtienes un servidor MCP por stdio que puentea las conversaciones de tu Gateway hacia clientes MCP como Claude Code. Tu agente personal se convierte en una herramienta que otro agente puede usar.

La razón por la que las tres familias terminan teniendo la misma forma es que, para cuando el modelo las ve, son simplemente definiciones de herramientas. Mismo sobre. Mismo filtro de políticas. Mismo sandbox. Tres familias, una misma forma — ese es el truco.

Una pieza de eso cambió después del primer borrador. Desde la v2026.9.6 (23 de septiembre de 2026) Tool Search está activado por defecto: el agente ya no recibe de entrada todas las definiciones de herramientas, solo una forma compacta de buscarlas y llamar las que necesita. El sobre, el filtro de políticas y el sandbox siguen igual.

---

## Metabolismo: el heartbeat y la memoria que vive debajo

El metabolismo de una langosta corre haya o no haya presa. El metabolismo de OpenClaw es el bucle de heartbeat y la capa de memoria que vive debajo.

<!-- IMAGE: body-metabolismo.webp
     Prompt: see analysis_results/body_part_image_prompts.md → Metabolismo section
     Alt (ES): Perfil del abdomen segmentado y abanico caudal de la langosta OpenClaw, con una línea de luz ámbar continua recorriendo el centro ventral como un latido.
     Alt (EN): Side profile of the OpenClaw lobster's segmented abdomen and tail fan, with a continuous amber light line running along the ventral midline like a heartbeat trace.
     Figcaption (ES): El metabolismo: el latido que corre haya o no haya presa.
     Figcaption (EN): The metabolism: the heartbeat that runs whether or not there is prey.
     Drop the .webp file into public/images/blog/posts/openclaw-anatomy-of-a-lobster/_staging/
     and run /optimize-image. -->

Heartbeat es el agente despertándose periódicamente para hacer un autochequeo. Es también la parte del cuerpo que más cambió mientras este capítulo esperaba en borradores. [La documentación solía trazar](https://github.com/openclaw/openclaw/blob/v2026.9.2/docs/gateway/heartbeat.md) una línea dura entre heartbeat y cron: *"Heartbeat is a scheduled main-session turn — it does not create background task records."* ("Heartbeat es un turno programado de la sesión principal — no crea registros de tareas en background.") Compartían una vibra, pero eran primitivas separadas: el heartbeat solo corría un turno, cron llevaba la cola. Sutil, pero era la diferencia entre "el agente se autochequea" y "el agente tiene una cola de jobs". Después, con la v2026.11.5 (17 de noviembre de 2026), el monitoreo por heartbeat pasó a Automations, el mismo planificador que corre cron. El agente ya tiene una cola de jobs, y el heartbeat es uno de ellos. Una instalación nueva recibe un job para esto, llamado Proactive check, y llega desactivado. Lo activas y corre cada 30 minutos, a menos que el proveedor del modelo fije otra cadencia. Todavía puedes limitarlo al horario laboral con `activeHours`, y lo apagas desactivando el job. Las claves de configuración antiguas ya no existen; `openclaw doctor --fix` las migra.

La memoria debajo del heartbeat tiene dos capas. El log diario es un archivo de Markdown por día (`memory/2026-05-04.md`, `memory/2026-05-03.md`, y así). El agente busca esas notas cuando las necesita, y recibe las de "hoy y ayer" solo cuando una sesión arranca de cero, así que dos días de contexto siguen siendo baratos. La capa curada de largo plazo es MEMORY.md, que solo se carga en sesiones principales de DM, donde van las cosas que de verdad quieres que el agente *recuerde*. Y la búsqueda debajo de ambas se puede reemplazar: el motor por defecto se apoya en SQLite y funciona sin configurar nada, y Honcho y LanceDB se documentan como plugins al lado.

Las sesiones, los transcripts, los perfiles de auth y el estado de ruteo viven en una base de datos SQLite por agente en `~/.openclaw/agents/<agentId>/`, aparte del workspace donde vive el Markdown. Esa separación es el truco que hace que varios agentes convivan sin que nadie se filtre en la sesión de nadie.

Honestamente no estoy seguro de que 30 minutos sean la cadencia correcta para todo el mundo. Para mí es demasiado en un día normal y poco en los momentos en que de verdad necesito un check-in. Espero que los valores por defecto sigan moviéndose a medida que el proyecto vaya entendiendo para qué lo usa la gente.

---

## La muda: cómo crece sin matarse

Las langostas no crecen poco a poco. Se les queda chica la concha, salen de ella caminando hacia atrás, y esperan a que la nueva se endurezca.

<!-- IMAGE: body-muda.webp
     Prompt: see analysis_results/body_part_image_prompts.md → Muda section
     Alt (ES): La langosta OpenClaw a mitad de muda: el torso y la cabeza emergiendo de la concha vieja oscura y desgastada, con el nuevo caparazón escarlata más brillante visible en la parte emergida.
     Alt (EN): The OpenClaw lobster mid-molt: torso and head emerging from the darker, worn old shell, with the brighter new scarlet carapace visible on the emerged portion.
     Figcaption (ES): La muda: para crecer, primero hay que salir de la concha vieja.
     Figcaption (EN): The molt: to grow, you first have to leave the old shell behind.
     Drop the .webp file into public/images/blog/posts/openclaw-anatomy-of-a-lobster/_staging/
     and run /optimize-image. -->

La primera versión era salvaje — el Capítulo 1 cuenta cómo se sentía. La versión que tenemos hoy es lo que se ve cuando el segundo caparazón ya endureció.

Esta es la parte que es fácil entender al revés: recién instalado, el sandbox está apagado. Las [palabras del propio proyecto](https://docs.openclaw.ai/start/why-openclaw) son que el OpenClaw por defecto es "a trusted single-operator assistant" ("un asistente de confianza para una sola persona al mando") y que el endurecimiento es configuración deliberada. Las herramientas corren en el host hasta que activas el sandbox. El ejemplo mínimo de la documentación usa entonces `non-main`: tu sesión principal se queda en el host y todas las demás sesiones (las de grupo incluidas) corren dentro de un contenedor. Docker es el backend por defecto; Podman, SSH, OpenShell y Crabbox son los otros. `all` corre todo en el sandbox, sesión principal incluida. El acceso al workspace también es configurable: `none`, `ro` montado en `/agent` (deshabilita write/edit/apply_patch), o `rw` montado en `/workspace`.

La lista de cosas que el sandbox bloquea por defecto se lee como un listado de "la gente correcta pensó esto": rutas del sistema como `docker.sock`, `/etc`, `/proc`, `/sys`, `/dev`, más los directorios de credenciales `~/.aws`, `~/.cargo`, `~/.config`, `~/.docker`, `~/.gnupg`, `~/.netrc`, `~/.npm`, y `~/.ssh`. Exec tiene modos propios: `deny`, `allowlist`, `ask`, `auto` y `full`, que significa que no hay aprobaciones y es el valor por defecto en el host. Si quieres que una persona apruebe un comando, `/exec ask=always` lo consigue solo para esa ejecución. La fuente de esta lista está en [la página de seguridad](https://docs.openclaw.ai/gateway/security), no en la de sandboxing.

Después de ClawHavoc (v2026.2.19, 19 de febrero de 2026) el proyecto dejó `cron` y `gateway` solo para el dueño; `nodes` se sumó en marzo. La documentación lo llama la línea base integrada: quienes no son el dueño no pueden usar `cron` ni `gateway`, sin importar la configuración. Para los agentes que manejan contenido no confiable recomiendan negar cuatro herramientas de plano: `gateway`, `cron`, `sessions_spawn`, `sessions_send`. Si alguien que no eres tú le manda un mensaje a tu agente, `cron` y `gateway` no van a correr para él sin importar lo que el agente decida.

El endurecimiento sigue llegando. En mayo de 2026 ([v2026.5.26](https://github.com/openclaw/openclaw/releases/tag/v2026.5.26)) el proyecto agregó política SSRF en lecturas del browser y allowlists de remitentes para ClickClack. En octubre de 2026 le tocó responder a [un compromiso que empezó afuera](https://blog.cloudflare.com/emudhra-certificate-compromise), en la autoridad certificadora eMudhra: la v2026.10.6 (24 de octubre) hizo que OpenClaw rechazara las instalaciones de Node que todavía confiaban en los certificados comprometidos, y la v2026.10.8 (27 de octubre) limpió el bundle de confianza de su proxy de salida de secretos. Y una de las medidas de mayo se retiró. El paquete de npm se publicó por un tiempo con `npm-shrinkwrap.json`, pero en septiembre los tarballs ya no incluían ningún lockfile de npm, porque npm 12 eliminó el soporte de shrinkwrap. Ahora `pnpm-lock.yaml` en el repositorio es la frontera de revisión. Hay una [política de seguridad](https://github.com/openclaw/openclaw/blob/main/SECURITY.md) escrita y un plan de respuesta a incidentes, y a diciembre de 2026 sigue sin haber un bug bounty pagado.

Sigue sin ser multi-tenant, y no pretende serlo. Creo que es la decisión correcta. Tratar de embutir multi-tenancy en un runtime de agente personal habría matado el proyecto. Decir *no, esto es tuyo, córrelo donde confíes* es la única respuesta honesta.

---

## Qué significa esto para ti

¿Por qué importa todo esto más allá de la curiosidad?

Porque una vez que entiendes el cuerpo, lo puedes editar. Cambios en SOUL.md te toman dos minutos. Una skill nueva es un archivo Markdown. Un servidor MCP es un comando del CLI. La mayoría de los usuarios nunca va a escribir una herramienta integrada nueva — no la necesitan. La arquitectura está montada para que la *configuración* sea la superficie que toca la mayoría de la gente. Eso es el regalo. El comportamiento del agente se dobla a quien sepa escribir una lista con viñetas, que somos casi todos.

Llevo unos meses corriendo OpenClaw y lo único que cambié primero fue SOUL.md, dos veces. Después agregué dos skills de ClawHub y escribí una mía. Después conecté un servidor MCP de context7 porque me cansé de pegar documentación. No he tocado el sandbox. No he personalizado el heartbeat. Abro el dashboard una vez por semana, máximo. La mayor parte del cuerpo, la dejo quieta. Ese es el punto.

El regalo de la arquitectura es que sobrevive a que la mayoría de sus primeros usuarios no sepa exactamente qué está haciendo.

Sigamos construyendo.

---

## Recursos

- [OpenClaw](https://openclaw.ai/) — Sitio oficial
- [Documentación de OpenClaw](https://docs.openclaw.ai/) — Conceptos, gateway, skills, referencia del CLI
- [Vista de arquitectura](https://docs.openclaw.ai/concepts/architecture) — Gateway, sesiones, ruteo
- [Bucle del agente](https://docs.openclaw.ai/concepts/agent-loop) — Flujo canónico: ingreso → ensamblaje → modelo → herramientas → persistencia
- [Runtime del agente](https://docs.openclaw.ai/concepts/agent) — El runtime embebido y el ensamblaje de contexto
- [Runtimes de agente](https://docs.openclaw.ai/concepts/agent-runtimes) — El bucle PI integrado, harnesses de plugins y backends de CLI
- [Memoria y backends](https://docs.openclaw.ai/concepts/memory) — MEMORY.md, logs diarios, backends reemplazables
- [Referencia de archivos del workspace](https://github.com/openclaw/openclaw/blob/main/docs/concepts/agent-workspace.md) — La lista completa, no solo los siete
- [Migración del heartbeat](https://docs.openclaw.ai/gateway/heartbeat) — Cómo los monitores de heartbeat pasaron a ser jobs de automatización
- [Sandboxing](https://docs.openclaw.ai/gateway/sandboxing) — Modos, backends, acceso al workspace
- [Modelo de seguridad](https://docs.openclaw.ai/gateway/security) — Un solo límite de confianza por Gateway, herramientas solo para el dueño, bloqueo de dependencias
- [Skills](https://docs.openclaw.ai/tools/skills) — Formato, precedencia, ClawHub
- [Automations](https://docs.openclaw.ai/automation/cron-jobs) — El planificador que ahora también corre el heartbeat
- [Referencia del CLI MCP](https://docs.openclaw.ai/cli/mcp) — `openclaw mcp serve` y `openclaw mcp set/list/show/unset`
- [ClawHub](https://clawhub.ai/) — Registro comunitario de skills
- [v2026.5.26](https://github.com/openclaw/openclaw/releases/tag/v2026.5.26) — Mayo de 2026: política SSRF, allowlists de ClickClack
- [v2026.11.5](https://github.com/openclaw/openclaw/releases/tag/v2026.11.5) — Noviembre de 2026: el heartbeat pasa a Automations
