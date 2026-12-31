---
title: 'Construir software en una emergencia: las apps del terremoto'
description: 'En una semana hubo más de veinte herramientas de ayuda tras el terremoto. Por qué fueron tantas, qué aprendí en una de ellas y lo que aún me inquieta.'
pubDate: '2026-09-07'
heroImage: "/images/blog/posts/building-software-in-an-emergency/hero-es.webp"
heroLayout: "side-by-side"
tags: ['tech', 'civic-tech', 'colombia', 'ai-agents', 'mcp', 'web-development']
keywords: ['apps de ayuda terremoto Colombia', 'apps terremoto Pereira', 'por qué hay tantas apps de emergencia', 'tecnología cívica en emergencias', 'construir software en un desastre', 'qué es idempotencia en una API', 'API pública sin autenticación', 'servidor MCP para emergencias', 'privacidad de datos de personas desaparecidas']
series: 'colombia-earthquake-2026'
seriesOrder: 2
draft: true
---

El primer día no hubo nada que construir. Gran parte de Pereira estaba sin luz y sin señal, y la gente salió a la calle a buscarse a pie.

Dos días después, la empresa de un diseñador y antropólogo risaraldense, dedicada hasta esa semana al turismo rural, ya tenía su plataforma de mapas convertida en una herramienta de emergencia. [Les tomó 42 horas](https://www.elcolombiano.com/tecnologia/plataforma-ia-organiza-ayudas-voluntarios-recursos-terremoto-colombia-KC39918222). A la semana había más de veinte herramientas de ayuda que el 9 de agosto no existían o servían para otra cosa. Yo estaba en una de ellas, [Corag](https://corag.org/), que conecta a quien quiere ayudar con quien necesita ayuda.

Escribí este capítulo a comienzos de septiembre de 2026, con todo eso todavía encima, y la versión que estás leyendo tiene corte al 25 de diciembre. Lo que cambió en el camino lleva su fecha.

---

## Los primeros días no había dónde abrir una app

En el [capítulo anterior](/es/blog/pereira-colombia-earthquake-2026/) conté que [3.403 estaciones base (las antenas de los celulares) quedaron fuera de servicio](https://www.eltiempo.com/colombia/otras-ciudades/terremoto-que-sacudio-a-colombia-golpea-la-senal-movil-3-403-estaciones-quedan-fuera-de-servicio-en-siete-departamentos-3577513), el 46,1 % de las revisadas en siete departamentos. Esa cifra condiciona todo lo que sigue. En buena parte de la ciudad la información se movió por radio, por papeles pegados en una pared y porque alguien caminó hasta donde estabas a contarte.

<figure>
<img src="/images/blog/posts/building-software-in-an-emergency/paper-wall.webp" alt="Ilustración en tonos sepia de un grupo de vecinos frente a una pared cubierta de hojas escritas a mano, mientras una voluntaria pega otra hoja y un hombre escucha un radio de pilas" width="1400" height="933" loading="lazy" />
<figcaption>La primera base de datos de la emergencia fue de papel y cinta.</figcaption>
</figure>

Donde había señal, los grupos de WhatsApp cargaban con todo. Alguien publica que un centro de acopio en la Avenida 30 de Agosto necesita agua. Cuarenta personas lo reenvían. Dos horas después el centro está lleno, pero el mensaje ya va por otros nueve grupos y va a seguir circulando dos días más. En el mismo hilo hay una nota de voz que dice que un puente está a punto de fallar; nadie sabe quién la grabó. Y una señora que intenta averiguar si el albergue más cercano a su mamá todavía recibe gente encuentra, como dato más reciente, la captura de una lista sin fecha.

Buena voluntad sobraba. Faltaba saber cuáles de esas cosas seguían siendo ciertas.

---

## "¿Esto no es otra app más?"

Es la crítica obvia, y es razonable. Había mapas de daños, tableros de centros de acopio, directorios de albergues, cruces de personas desaparecidas, clasificados de mascotas, arriendos y un portal municipal. Varias se traslapaban. Algunas las construyó gente que no sabía que las otras existían.

La lectura escéptica es que fue ego: cada quien quiso lo suyo en vez de aportar a lo de otro. No creo que haya sido eso, aunque admito que existe una versión de la historia donde sí.

Mira lo que hacían cuatro de ellas. SismoVision recibía fotos de grietas y daba una orientación preliminar. Alluda llevaba el control de qué le faltaba y qué le sobraba a cada centro de acopio. Encontrados.co comparaba la foto que tomaba un rescatista con los reportes de personas desaparecidas. SOS Pereira era el portal de la alcaldía, con reportes de edificaciones, listados públicos y un censo de empresarios afectados. Los datos son distintos, los usuarios también, y equivocarse en cada una cuesta cosas muy diferentes. Pedirle a una sola app que hiciera todo eso habría tomado meses, y la necesidad era de esa semana.

Hubo más de veinte apps, entonces, porque resolvían problemas distintos y porque algunos equipos no sabían de los otros. Lo primero me parece correcto. Lo que falló es que no se podían leer entre ellas.

---

## La hora va primero

Si tuviera que quedarme con una sola decisión de diseño, sería esta: que la herramienta diga cuándo fue cierto por última vez cada dato.

Todo lo operativo caducaba en horas. Un centro de acopio deja de recibir, un albergue se llena, una vía se despeja, un edificio que amaneció firme recibe una réplica. Cuando uno va rápido, el instinto es pintar el dato limpio y seguir. Pero "actualizado hace seis horas" sirve más que una tarjeta bonita sin fecha, porque la tarjeta bonita convence, y puede mandar a alguien a cruzar una ciudad con la gasolina racionada hasta una puerta cerrada.

[Unidos por Pereira](https://unidosporpereira.com/) y [Pereira Ayuda](https://pereiraayuda.com/) lo hicieron bien desde el comienzo. Yo lo noté antes de copiarlo.

Al 25 de diciembre, muchos de los registros de Unidos por Pereira seguían siendo de agosto, y la página lo decía junto a cada uno: "hace 130 días", "Desactualizado". Cuatro meses después, sin que nadie los haya tocado, no engañaban a nadie.

---

## Lo que no se debe hacer, aunque se pueda

La lista de lo que un desarrollador no debería hacer en una emergencia me resultó más específica de lo que esperaba.

- **No copies datos personales de otros sitios.** Un listado de personas desaparecidas es público en un contexto y para un propósito. Llevárselo a otra base porque "ayuda al cruce" crea un registro que nadie consintió.
- **No publiques teléfonos sin permiso explícito**, aunque estén en un grupo de WhatsApp. Un grupo de cuatrocientas personas no es la internet pública. La API de Corag, por ejemplo, obliga a declarar en un campo, `publishContact`, que esa persona aceptó que su contacto se muestre.
- **No prometas lo que no puedes sostener.** Si tu app insinúa que alguien va a llegar, alguien tiene que llegar.
- **No inventes sellos de confianza.** No tienes la autoridad para darlos, y la Policía ya estaba lidiando con [gente que suplantaba a organismos de socorro y a funcionarios](https://www.elcolombiano.com/colombia/terremoto-alerta-por-estafadores-policia-suplantacion-director-sanidad-damnificados-EG39953869).
- **No pongas un botón hacia un canal que no verificaste ese mismo día.**

El ejemplo al que vuelvo es Encontrados.co. El rescatista subía la foto de alguien que tenía a su cuidado, el sistema la comparaba y la borraba de inmediato. Es un buen instinto, y lo tuvieron en una semana y bajo presión. Tampoco era una solución completa: [según su propia política](https://github.com/Cabuya/cabuya.org/blob/main/docs/context/apps/APP_encontrados.md), se conservaban los datos faciales derivados, y los reportes que hacían las familias, con nombre y foto, quedaban públicos. No sé cómo se busca a una persona sin publicar que se la busca. Sí sé que cada dato de esos necesita una fecha para dejar de existir. (Al 25 de diciembre de 2026 el sitio no cargaba.)

---

## Una API abierta, la decisión de la que menos seguro estoy

Una API es la puerta por la que un programa le pide o le manda datos a otro. Corag documentó [una pública y sin autenticación](https://corag.org/developers/): cualquiera podía leer la base de necesidades, y cualquiera podía escribir en ella sin pedir una llave. El razonamiento era directo: si otro equipo está intentando integrarse a las dos de la mañana, mandarlo a pedir un permiso que nadie va a tramitar equivale a no tener API.

Creo que fue lo correcto para las primeras semanas. También es lo que peor defendería con calma. Nada impide de raíz el spam, ni que alguien llene el mapa de necesidades falsas para que un barrio parezca desatendido. Esas defensas se construyen después, casi siempre cuando algo ya salió mal.

Hoy dejaría la lectura abierta y pondría la escritura detrás de algo barato y automático: un token (una clave) por fuente, que cada quien se emite solo y que se revoca si esa fuente se porta mal. No lo propuse la primera semana porque no era la semana para eso. No sé si fue buen criterio o una racionalización.

---

## Idempotencia: la misma necesidad, cinco veces

De esto sí estoy seguro, y es lo menos vistoso de la lista.

Si cinco clientes pueden escribir la misma necesidad en la misma base, vas a terminar con cinco necesidades, a menos que la API se niegue. La de Corag pide en cada escritura un `source` (quién la manda) y un `externalId` (cómo se llama ese registro en su sistema). Ese par identifica siempre el mismo registro. Si la red se cae a mitad de camino y el cliente reintenta, no aparece un duplicado. Eso se llama idempotencia: repetir una operación deja todo igual que hacerla una sola vez.

<figure>
<img src="/images/blog/posts/building-software-in-an-emergency/idempotency-es.webp" alt="Diagrama con dos filas. Arriba, tres envíos de la misma necesidad sin identificador terminan en tres registros. Abajo, los mismos tres envíos llevan source y externalId y terminan en un solo registro" width="1600" height="900" loading="lazy" />
<figcaption>Dos campos obligatorios separan un reintento seguro de un duplicado.</figcaption>
</figure>

Con eso, un agregador puede sincronizar cada diez minutos sin miedo, y un equipo que se cayó un día puede volver a mandar todo lo que se perdió. El primer día cuesta casi nada. Un mes después cuesta una migración y un script para limpiar duplicados.

Tiene un límite: reconoce el reintento de una misma fuente. Si dos apps distintas reportan el mismo centro de acopio, cada una con su identificador, siguen siendo dos registros. Para eso hace falta que las apps se pongan de acuerdo, y de ahí salió [Cabuya](/es/blog/cabuya-the-fibre-that-ties/).

---

## Cuando el que consulta es un agente

Corag también documentó un servidor MCP, el protocolo con el que un agente de IA descubre y llama herramientas. Tiene tres: listar emergencias, publicar una solicitud y publicar un ofrecimiento.

La razón es que hay mucha más gente que podría aprovechar una base de necesidades que gente capaz de programar contra una API. Una coordinadora de voluntarios con un agente puede preguntar qué se necesita en Dosquebradas sin que nadie le construya un tablero. Es la pieza más nueva y menos probada de todas, y la que más fácil puedo estar sobrevalorando.

Una nota de diciembre, porque la regla de la fecha también aplica para lo mío: el 25 de diciembre de 2026 las direcciones que aparecen en esa documentación no devolvían datos. Corag se había mudado de corag.app a corag.org, y la dirección de la API respondía con la página de la aplicación.

---

## Gravitas: cinco personas y mil cien reportes

La plataforma de las 42 horas se llama [Gravitas](https://mapa.gravitasworld.com/). El 13 de agosto llevaba unos 250 reportes ciudadanos y otros 850 tomados de redes, sistemas oficiales y otras fuentes. El equipo eran cinco personas.

[Juan Camilo Garzón, su creador, le explicó a El Colombiano](https://www.elcolombiano.com/tecnologia/plataforma-ia-organiza-ayudas-voluntarios-recursos-terremoto-colombia-KC39918222) cómo los revisaban. Si cinco personas reportan el mismo centro de acopio, eso pesa más que un reporte suelto que se ve extraño. La IA ayuda con ese filtro, y los administradores verifican que el centro funcione. El modelo no decide qué es verdad: le quita volumen a la revisión que hace una persona.

---

## El último tramo se camina

Si tu app supone que hay conexión, no funciona el día que importa. Eso obliga a cosas concretas: páginas livianas, caché, un modo sin conexión que al menos deje leer, nada que se bloquee esperando un script de otro.

Y obliga a responder cómo le llega la información a quien no tiene señal. En casi todas estas herramientas, incluidas en las que trabajé, no le llega. Le llega a alguien que sí tiene señal, que camina hasta allá y le cuenta. Está bien, si diseñas para esa persona: un texto corto, que se pueda copiar en un papel y que lleve la hora.

<figure>
<img src="/images/blog/posts/building-software-in-an-emergency/last-hop.webp" alt="Ilustración en tonos sepia de una voluntaria con chaleco que lee en voz alta una libreta a varias familias sentadas a la entrada de un coliseo usado como albergue" width="1400" height="933" loading="lazy" />
<figcaption>El usuario final muchas veces no tiene el celular en la mano. Tiene a alguien que le lee.</figcaption>
</figure>

---

## Listar sin avalar

En las primeras 48 horas, integrarse con el proyecto a medio terminar de otro se siente más lento que empezar de cero. Pero cuatro equipos con cuatro mapas de acopio producen cuatro listas incompletas. AquíAyuda tomó el otro camino: reunía centros de acopio de todo el país a partir de otras fuentes, y las nombraba. Solo se puede hacer eso si lo de abajo se deja leer, y por eso me alegró tanto ver algo tan aburrido como la [API documentada de Pereira Responde](https://pereiraresponde.co/api/docs).

Yo puse la mayor parte de mis horas en [un directorio](https://corag.org/ecosystem/) de todas ellas: qué dice cada una de sí misma, su enlace y si pudimos confirmar que tuviera una API. Insistí en dos cosas. La primera, que **listar no es avalar**, y que la página lo dijera. Describir una herramienta no es responder por ella. La segunda, que "sin API confirmada" significara que nosotros no la pudimos confirmar, y no que el equipo no la tuviera. Era gente agotada haciendo el mismo trabajo que yo.

En septiembre cerré esta sección con una duda: no sabía cuáles iban a seguir funcionando en tres meses. Al 16 de diciembre, once de las veintiuna seguían haciendo lo que decía el directorio. Lo que pasó con las otras diez está en [el capítulo que sigue](/es/blog/what-comes-next-after-the-earthquake/).

---

## Lo que hizo la IA

Se habló mucho de la velocidad, y es cierto: hubo aplicaciones completas en cuestión de horas. La IA acortó la distancia entre que a alguien se le ocurriera una herramienta y que la herramienta existiera.

Pero nadie puede demostrar que algo de este software salvó una vida. Ni Corag ni las demás. Entre el 15 y el 16 de agosto el conteo nacional de desaparecidos bajó de 320 a 143, y me encantaría atribuirnos una parte. No se puede. [La UNGRD, la unidad nacional que coordina la respuesta a emergencias, explicó](https://www.infobae.com/colombia/2026/08/17/terremoto-en-colombia-ungrd-explica-la-reduccion-en-el-registro-de-fallecidos-y-desaparecidos/) que fue una depuración: cruzaron los reportes con los registros de la Fiscalía, Medicina Legal y los organismos de socorro, y salieron duplicados. No significaba que 177 personas hubieran aparecido con vida. Esa misma tarde la cifra ya era otra: 194.

Decidir qué construir, qué era cierto y quién respondía si estaba mal siguió siendo asunto nuestro. Escribir el código fue lo fácil.

---

## Recursos

- [El directorio de herramientas de ayuda de Corag](https://corag.org/ecosystem/)
- [Documentación de Corag para desarrolladores: API, OpenAPI y servidor MCP](https://corag.org/developers/)
- [Documentación de la API de Pereira Responde](https://pereiraresponde.co/api/docs)
- [Cabuya, el protocolo para que las apps de ayuda se lean entre ellas](https://cabuya.org/es/)
- [El Colombiano: cómo Gravitas organizó y verificó los reportes](https://www.elcolombiano.com/tecnologia/plataforma-ia-organiza-ayudas-voluntarios-recursos-terremoto-colombia-KC39918222)
- [El País: casi la mitad de las antenas móviles, fuera de servicio](https://www.elpais.com.co/colombia/terremoto-en-colombia-casi-la-mitad-de-las-antenas-moviles-estan-fuera-de-servicio-estos-son-los-departamentos-mas-afectados-1143.html)
- [Policía Nacional: recomendaciones para evitar estafas en emergencias](https://www.eluniversal.com.co/sucesos/2026/08/14/terremoto-en-colombia-evite-estafas-en-emergencias-y-desastres-policia-da-estas-recomendaciones/)
