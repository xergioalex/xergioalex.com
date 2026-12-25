---
title: 'Anatomía de una langosta: cómo funciona OpenClaw por dentro'
description: 'Un recorrido por OpenClaw, órgano por órgano: el Gateway, los canales, los siete archivos (dos ya no existen), las skills, el heartbeat y el sandbox.'
pubDate: '2026-09-07'
heroImage: '/images/blog/posts/openclaw-anatomy-of-a-lobster/hero-es.webp'
heroLayout: 'side-by-side'
tags: ["tech", "ai-agents", "openclaw", "claude"]
keywords: ['arquitectura de OpenClaw', 'cómo funciona OpenClaw', 'archivos del workspace de OpenClaw', 'OpenClaw Gateway 18789', 'servidores MCP en OpenClaw', 'SOUL.md AGENTS.md USER.md MEMORY.md', 'HEARTBEAT.md y TOOLS.md retirados', 'sandbox de OpenClaw']
series: 'mastering-openclaw'
seriesOrder: 2
draft: true
---

En abril escribí que la mente de OpenClaw vive en [siete archivos de texto](/es/blog/openclaw-your-assistant-your-machine-your-rules), y los nombré uno por uno. Dos de esos siete ya no existen.

A `TOOLS.md` lo retiraron en julio. A `HEARTBEAT.md`, en noviembre. Los dos murieron mientras este capítulo esperaba en borradores, y me tocó volver a abrir la langosta para ver qué más se había movido adentro.

Por si llegas de nuevas: OpenClaw es un asistente de IA de código abierto que corre en tu propio computador y te contesta en las aplicaciones de chat que ya usas. El modelo que piensa lo eliges tú. El resto del cuerpo es lo que vamos a abrir.

Lo de la langosta va en serio. Cada vez que intento explicar OpenClaw termino hablando de cuerpos: hay un caparazón, unos nervios, unos órganos, dos pinzas y un latido. Y cada tanto el animal se sale de su propia concha y sigue caminando. La metáfora no es perfecta, pero ordena mejor que un diagrama UML (mis disculpas a los ingenieros que lo hubieran preferido).

Todo lo que sigue lo comparé con la documentación de finales de diciembre de 2026. Con este proyecto, la fecha es parte del dato.

---

## El caparazón: qué es el Gateway

OpenClaw corre como un solo proceso de larga duración en tu máquina: el **Gateway**. Es el dueño de las conexiones a WhatsApp, a Telegram y a lo demás, de las sesiones, de las reglas que deciden quién le habla a quién y de la página web desde donde lo administras. Lo instalas con `openclaw onboard --install-daemon`, se queda en segundo plano y escucha en `127.0.0.1:18789`, una dirección a la que solo llega tu propio computador. Si ese proceso se muere, se muere el cuerpo entero.

<figure>
  <img src="/images/blog/posts/openclaw-anatomy-of-a-lobster/body-caparazon.webp" alt="Grabado antiguo de una langosta escarlata vista de perfil. Una placa del caparazón está abierta como una compuerta con bisagras y deja ver engranajes, tubos y una pequeña caldera." width="1400" height="933" loading="lazy" />
  <figcaption>Un solo caparazón, y todo lo demás vive adentro.</figcaption>
</figure>

El caparazón también marca hasta dónde llega la confianza. La documentación lo pone en una línea: [*"One trust boundary per Gateway"*](https://docs.openclaw.ai/gateway/security) ("Un límite de confianza por Gateway"). Adentro cabe una persona, o un equipo cuyos integrantes confían entre sí. Si dos personas no confían la una en la otra, necesitan dos langostas.

Lo que yo entendí mal la primera vez fue dónde vive el agente. Me lo imaginaba como otro programa, con el Gateway pasándole mensajes por un tubo. Pero el agente que viene de fábrica es [un bucle que corre dentro de OpenClaw](https://docs.openclaw.ai/concepts/agent-runtimes): recibe el mensaje, llama al modelo, ejecuta lo que el modelo pide y vuelve a empezar. En marzo la documentación todavía contaba que ese bucle venía de [pi-mono](https://github.com/openclaw/openclaw/blob/v2026.3.1/docs/concepts/agent.md), el proyecto de Mario Zechner; a diciembre ya se llama, a secas, `openclaw`. También se puede cambiar: si pones en su lugar Claude CLI, por ejemplo, ahí sí hay un proceso aparte.

"Tu máquina, tus reglas" tiene letra pequeña. Por defecto, el Gateway [le manda a la fundación del proyecto](https://docs.openclaw.ai/gateway/telemetry) una consulta diaria de versión, un conteo de instalaciones y el resultado de las actualizaciones. No van mensajes ni prompts, pero sí queda registrada una ubicación aproximada. Se apaga con `update.checkOnStart: false`, que de paso apaga las actualizaciones automáticas.

---

## Los nervios: qué pasa cuando le escribes

Una langosta no tiene un cerebro como el nuestro. Tiene ganglios, racimos de nervios repartidos por el cuerpo, y algunos forman un [anillo alrededor del esófago](https://en.wikipedia.org/wiki/Circumesophageal_nerve_ring). Piensa, literalmente, alrededor de la garganta.

OpenClaw se parece incómodamente a eso: solo piensa cuando algo le entra. Esto es lo que pasa cuando le escribes "¿qué tengo mañana?" por WhatsApp:

1. **El canal lo recoge.** Un adaptador traduce el mensaje de WhatsApp a algo que el Gateway entiende.
2. **El portero revisa.** ¿Este número tiene permiso? ¿Es un grupo donde hay que mencionar al agente para que responda?
3. **Alguien reparte.** Puede haber varios agentes en un mismo Gateway, y unas [reglas de ruteo](https://docs.openclaw.ai/channels/channel-routing) deciden a cuál le toca. Son nueve, en orden. Yo tampoco me las sé.
4. **El agente se acuerda de quién es.** Carga sus archivos, los que vienen en la próxima sección, y la conversación que llevaban.
5. **Modelo, herramienta, modelo.** El modelo pide ver el calendario, OpenClaw lo consulta, le devuelve el resultado, y así hasta que haya respuesta.
6. **Sale por donde entró**, y la conversación queda guardada en una base de datos SQLite de ese agente.

<figure>
  <img src="/images/blog/posts/openclaw-anatomy-of-a-lobster/body-sistema-nervioso.webp" alt="Grabado de la cabeza de una langosta con antenas larguísimas que terminan en un teléfono viejo, una campana, un buzón y una bocina. Los cables llegan a un anillo de pequeños conmutadores alrededor de la garganta." width="1400" height="933" loading="lazy" />
  <figcaption>Muchas antenas, un solo anillo que decide.</figcaption>
</figure>

Las antenas son los canales, y el [catálogo](https://docs.openclaw.ai/channels) lista 33: los que imaginas (WhatsApp, Telegram, Slack, Discord, iMessage) y otros que no, como Twitch o los SMS. La mayoría son plugins que instalas aparte.

Una de esas 33 es distinta: el chat de la propia página de administración, la **Control UI**, que yo llamo el dashboard. Los canales te muestran lo que el agente te dice; ahí ves también lo que hizo sin contarte. Si nunca la has abierto, conoces la mitad de tu agente.

---

## Los siete archivos, menos dos

La mente está en una carpeta, `~/.openclaw/workspace`, y son archivos Markdown: texto común con un par de marcas para los títulos y las listas. Se abren con cualquier editor. Se pueden leer en voz alta.

Los cinco que [siguen vivos](https://docs.openclaw.ai/concepts/agent-workspace):

**SOUL.md** es la personalidad: tono, límites, cómo habla. La primera vez que lo edité cambié dos líneas y el agente se sintió como otra persona, con el mismo modelo y la misma memoria. En el pódcast de Lex Fridman, fue Lex quien lo describió como [inspirado en la IA constitucional de Anthropic](https://lexfridman.com/peter-steinberger-transcript/), la idea de darle al modelo unos pocos principios escritos en vez de mil reglas.

**IDENTITY.md** es el nombre, la vibra y un emoji. Me costó entender por qué no estaba dentro de SOUL. Uno dice cómo me comporto; el otro, cómo me llamo.

**USER.md** eres tú: tus preferencias, cómo te gusta que te hablen, en qué andas. Tiene un tope propio de 4.000 caracteres, así que toca resumirse.

**AGENTS.md** son las instrucciones de trabajo: reglas, prioridades, qué hacer primero. Es el mismo nombre de archivo que leen Codex y Cursor en un repositorio de código, y se está volviendo un estándar.

**MEMORY.md** es la memoria larga, la curada: hechos y decisiones que deben durar. Solo se carga en tu conversación principal, nunca en grupos, para que tu vida privada no termine en un hilo con el equipo. Tiene todo el sentido, y aun así me tomó un rato entender por qué mi agente se volvía olvidadizo en un servidor de Discord.

<figure>
  <img src="/images/blog/posts/openclaw-anatomy-of-a-lobster/body-siete-organos.webp" alt="Lámina antigua de una langosta abierta vista desde arriba. En su interior hay siete compartimentos: cinco guardan pequeños objetos mecánicos en escarlata y dos están vacíos, con solo el contorno punteado." width="1400" height="933" loading="lazy" />
  <figcaption>La lámina de abril mostraba siete. Dos quedaron en contorno.</figcaption>
</figure>

Y los dos que ya no están.

**TOOLS.md** siempre estuvo mal nombrado. No decidía qué herramientas tenía el agente (eso vive en la configuración); eran notas sobre cómo usarlas, del estilo "aquí usamos ripgrep, no grep". Desde julio de 2026 esas notas son una sección de `AGENTS.md`. Yo mismo lo resumí mal en el primer capítulo, donde dije que ahí estaban las capacidades del agente.

**HEARTBEAT.md** era la lista de cosas por revisar cuando nadie le escribía. Lo que le pasó merece su propia sección, más abajo.

---

## Las pinzas: herramientas, skills y MCP

Hasta aquí el animal solo piensa. Para tocar el mundo tiene tres cosas.

**Herramientas** que vienen de fábrica: ejecutar comandos, leer y editar archivos, navegar, mandar mensajes, generar imágenes. No instalas nada.

**[Skills](/es/blog/the-skill-layer/)**, que son instrucciones. Una skill es una carpeta con un `SKILL.md` adentro que explica cómo hacer algo, y el agente la lee cuando le hace falta. Las escribes tú o las bajas de [ClawHub](https://clawhub.ai/), el registro de la comunidad. Ojo con lo segundo. La [documentación](https://docs.openclaw.ai/tools/skills) pide tratarlas como código no confiable y leerlas antes de activarlas, y no es paranoia: en el capítulo anterior conté lo de [ClawHavoc](/es/blog/openclaw-your-assistant-your-machine-your-rules/), las 341 skills maliciosas que aparecieron en ese mismo registro.

**Servidores MCP**, que son las herramientas de otros. [MCP](https://docs.openclaw.ai/cli/mcp) es un protocolo para que un agente use servicios que no conocía, y conectar uno es un comando:

```bash
openclaw mcp add memory --command npx --arg -y --arg @modelcontextprotocol/server-memory
```

También funciona al revés. Con `openclaw mcp serve`, Claude Code o cualquier otro cliente puede leer y responder las conversaciones de tu OpenClaw. Tu asistente pasa a ser la herramienta de otro asistente. No estoy seguro, pero creo que de las tres pinzas esta es la que más va a crecer; me recuerda a cuando aparecieron los webhooks y de repente cualquier servicio podía avisarle algo a otro.

<figure>
  <img src="/images/blog/posts/openclaw-anatomy-of-a-lobster/body-pinzas.webp" alt="Grabado de dos pinzas de langosta sobre una mesa de trabajo. La grande es una prensa con tornillo y la pequeña se abre como una navaja suiza con llaves, tijeras y una lupa. Un cangrejo le ofrece una herramienta prestada." width="1400" height="933" loading="lazy" />
  <figcaption>Unas vienen de fábrica, otras se aprenden y otras se piden prestadas.</figcaption>
</figure>

(Sí, son tres familias y una langosta tiene dos pinzas. Avisé que la metáfora no era perfecta.)

---

## El latido: el agente que se despierta solo

Cuando Peter Steinberger contó en TED cómo nació OpenClaw, dijo que el agente le parecía increíble y un poco aterrador. Y siguió: [*"How can we make it more scary?"*](https://www.ted.com/talks/peter_steinberger_how_i_created_openclaw_the_breakthrough_ai_agent) ("¿Cómo lo hacemos más aterrador?"). Su respuesta fue el **heartbeat**: que el agente se despertara solo cada cierto tiempo, a mirar el correo, el calendario, lo pendiente.

Es lo que lo separa de un chat. Un chat espera. Este animal tiene pulso.

<figure>
  <img src="/images/blog/posts/openclaw-anatomy-of-a-lobster/body-metabolismo.webp" alt="Grabado de una langosta dormida en una cama de algas, con gorro de dormir. En su abdomen abierto un reloj de péndulo sigue andando y una de sus patas revisa, a oscuras, una pila de cartas." width="1200" height="800" loading="lazy" />
  <figcaption>Dormida, pero revisando el correo.</figcaption>
</figure>

Durante casi todo el año fue una pieza especial, con su archivo y sus reglas, aparte de las tareas programadas. En la [versión 2026.11.5](https://github.com/openclaw/openclaw/releases/tag/v2026.11.5), del 17 de noviembre, dejó de serlo. Ahora es [una automatización más](https://docs.openclaw.ai/gateway/heartbeat): se llama *Proactive check*, corre cada 30 minutos y, si su lista está vacía, se salta el turno para no gastarte tokens.

En una instalación nueva, además, viene apagada. La función que hacía más aterrador al agente ahora espera a que tú la prendas.

Debajo del latido está la memoria de todos los días, un archivo por fecha (`memory/2026-12-25.md`). El agente no los carga encima. Los busca cuando los necesita, y solo lee de una vez los de hoy y ayer cuando arrancas una conversación limpia con `/new` o `/reset`.

---

## La muda: actualizar y quedar blando un rato

Las langostas no crecen poco a poco. La concha les queda chica, salen de ella y se quedan blandas mientras la nueva endurece, unas [dos a cuatro semanas según la NOAA](https://www.fisheries.noaa.gov/national/outreach-and-education/fun-facts-about-luscious-lobsters), la agencia de Estados Unidos que estudia los océanos. Mientras tanto se comen la vieja, para recuperar el calcio.

OpenClaw tiene un comando para eso: `openclaw doctor --fix`. Si tienes un `TOOLS.md`, lo archiva y pasa lo tuyo a `AGENTS.md`. Si tienes un `HEARTBEAT.md`, guarda una copia y convierte sus instrucciones en una automatización. Se come la concha vieja.

<figure>
  <img src="/images/blog/posts/openclaw-anatomy-of-a-lobster/body-muda.webp" alt="Grabado de una langosta de escarlata brillante que sale de su concha vieja, gris y remendada con parches y tornillos. En la mesa hay un plato con un trozo de la concha vieja, servilleta y cubiertos." width="1400" height="933" loading="lazy" />
  <figcaption>La concha vieja no se bota: se come.</figcaption>
</figure>

Lo que es fácil entender al revés es qué tan dura viene la nueva. Recién instalado, OpenClaw tiene [el sandbox y las aprobaciones de comandos apagados](https://docs.openclaw.ai/start/why-openclaw). El agente corre con tus permisos, en tu computador. (El sandbox es un cuarto aparte donde corren los comandos, separado del resto de tu máquina.) El proyecto no lo esconde: por defecto se describe como un asistente de confianza para una sola persona, y dice que endurecerlo es una configuración que haces tú.

Si alguien más le puede escribir a tu agente, yo empezaría por aquí:

- **[El sandbox](https://docs.openclaw.ai/gateway/sandboxing) en modo `non-main`.** Tu conversación principal sigue en tu máquina; todas las demás, incluidos los grupos, corren dentro de un contenedor.
- **Menos pinzas para quien lee contenido ajeno.** La [guía de permisos](https://docs.openclaw.ai/gateway/security/tool-permissions) recomienda quitarle a ese agente las automatizaciones, el control del Gateway y la posibilidad de abrir otras sesiones.
- **`openclaw security audit`**, que revisa tu instalación y te dice dónde está blanda.

Ni con todo eso sirve para meter desconocidos en el mismo Gateway, y tampoco lo pretende. Me parece la decisión correcta. Un asistente personal que intenta ser de todos deja de ser personal.

---

## Lo que he tocado yo

Llevo unos meses corriendo OpenClaw y lo primero que cambié fue `SOUL.md`, dos veces. Después agregué dos skills de ClawHub y escribí una mía. Después conecté un servidor MCP de context7, porque me cansé de pegar documentación. El dashboard lo abro una vez por semana, máximo.

No he tocado el sandbox. Sí, ya sé lo que dice la sección anterior.

Eso es lo que me gusta de este cuerpo: lo puedes operar sin ser cirujano. Cambiarle el carácter son dos líneas de texto. Enseñarle algo es escribir una página. Y cuando le vuelva a quedar chica la concha, porque le va a quedar, probablemente alguno de estos cinco archivos tampoco esté.

Ya sé qué me va a tocar corregir.

---

## Recursos

- [Documentación de OpenClaw](https://docs.openclaw.ai/): el punto de partida
- [Arquitectura del Gateway](https://docs.openclaw.ai/concepts/architecture): qué se conecta con qué
- [El bucle del agente](https://docs.openclaw.ai/concepts/agent-loop): lo que pasa en cada turno, en detalle
- [Los archivos del workspace](https://docs.openclaw.ai/concepts/agent-workspace): la lista completa, con los que dejé por fuera
- [Memoria](https://docs.openclaw.ai/concepts/memory): qué se carga, cuándo y cómo se busca
- [Migración del heartbeat](https://docs.openclaw.ai/gateway/heartbeat): si vienes de una versión anterior a noviembre de 2026
- [Seguridad](https://docs.openclaw.ai/gateway/security): el modelo de confianza y las configuraciones endurecidas
- [La charla de esta serie](/es/slides/openclaw-your-assistant-your-machine-your-rules): la versión hablada del primer capítulo
