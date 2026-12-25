---
title: 'Cabuya: un protocolo para que las apps de ayuda se lean'
description: 'Dos apps de ayuda, la misma dirección y estados contrarios. Cabuya es el protocolo abierto que creamos para que se lean entre ellas, y así va en diciembre.'
pubDate: '2026-09-07'
heroImage: '/images/blog/posts/cabuya-the-fibre-that-ties/hero.webp'
heroLayout: 'side-by-side'
tags: ['tech', 'portfolio', 'civic-tech', 'colombia']
keywords: ['qué es Cabuya', 'protocolo Cabuya', 'interoperabilidad de apps de ayuda', 'protocolo abierto para emergencias', 'estándar de datos para desastres', 'apps terremoto Colombia', 'tecnología cívica Colombia', 'qué significa cabuya', 'coger la cabuya significado']
series: 'colombia-earthquake-2026'
seriesOrder: 4
draft: true
---

Calle 43 # 13-74, Dosquebradas. Seis días después del terremoto, una app de ayuda decía que el centro de acopio del colegio María Auxiliadora estaba **activo**. Otra, con la misma dirección, decía **"cerrado ahora"**. Si ibas a llevar un mercado, la respuesta dependía de cuál abrieras primero.

El caso quedó anotado en [un análisis de veinte aplicaciones](https://github.com/Cabuya/cabuya.org/blob/main/docs/context/APPS_MATRIX.md) hecho esa semana, junto con unos veinte parecidos: el mismo albergue o el mismo acopio repetido en dos o tres apps, con nombres distintos y a veces con estados contrarios. Seis de esas apps listaban albergues y acopios de Pereira. Ninguna estaba equivocada a propósito. Simplemente no tenían cómo leerse.

De ahí salió Cabuya. Cabuya es un protocolo abierto para que las apps de ayuda publiquen sus albergues y centros de acopio en un mismo formato, y así puedan leerse entre ellas. No soy neutral en esto: soy una de las personas que lo creó, y también apoyo a Corag, una de las apps que aparecen en su registro.

Los datos sobre el estado del proyecto tienen corte al 25 de diciembre de 2026.

---

## Ciento noventa conversaciones

La salida obvia era construir la app número veintiuno, la que reúne a todas. Ya expliqué en [el capítulo sobre las herramientas](/es/blog/building-software-in-an-emergency/) por qué no me convence: un mapa de grietas y un inventario de acopio no son el mismo producto, y está bien que los hagan equipos distintos.

La otra salida era que las apps se integraran entre ellas. Con veinte aplicaciones hay 190 parejas posibles. Eso son 190 conversaciones entre equipos agotados para resolver, casi siempre, el mismo problema. Fue la cuenta que me convenció. Si todas publican sus datos con la misma forma, el acuerdo es uno.

<figure>
<img src="/images/blog/posts/cabuya-the-fibre-that-ties/pairs-or-format-es.webp" alt="Diagrama con dos círculos de veinte puntos. A la izquierda, cada punto está unido con todos los demás por 190 líneas. A la derecha, los veinte puntos están unidos a un mismo anillo de cuerda, el formato común" width="1600" height="900" loading="lazy" />
<figcaption>Veinte aplicaciones, de las dos maneras. Cada línea de la izquierda es una integración que alguien tendría que construir y mantener.</figcaption>
</figure>

Con los contenedores de carga pasó algo parecido. Los barcos siguieron siendo distintos; lo que se volvió igual fue la caja, y con eso cualquier grúa pudo moverla.

El 15 de agosto hubo una mesa técnica con varios de los equipos, que señaló la duplicación como el problema central y pidió un protocolo de comunicación entre aplicaciones. Al día siguiente, a seis días del terremoto, quedó ratificada [el acta fundacional](https://github.com/Cabuya/cabuya.org/tree/main/docs/context), que es pública y no contiene datos personales. Tiene una frase a la que vuelvo seguido: *"Analysis is not adoption"* ("analizar no es adoptar"). Que tu app apareciera en el análisis no significaba que hubieras aceptado nada.

---

## Cómo se integra una app: un archivo y una tarde

A un equipo se le piden [cuatro pasos](https://cabuya.org/es/):

1. **Publicar un manifiesto**: un archivo JSON en `/.well-known/cabuya.json` ([la carpeta donde un sitio se presenta ante otros programas](/es/blog/aeo-well-known-field-guide/)) que dice quién eres, qué publicas y con qué licencia.
2. **Exportar los lugares** en el formato común. Sirve un archivo estático; no hace falta una API.
3. **Correr el validador**, que descarga lo publicado y señala cada error con su corrección.
4. **Abrir un pull request** (una propuesta de cambio en GitHub) para aparecer en el registro.

Para una aplicación pequeña es una tarde de trabajo. No hay cuenta, ni llave, ni alguien que tenga que aprobarte. Tu app conserva su producto, sus usuarios y su base de datos. Lo que agregas es una copia pública de tus lugares, y cada registro recortado se ve así:

```json
{
  "name": "Coliseo Municipal",
  "place_kind": "shelter",
  "municipality_text": "Pereira",
  "neighborhood_text": "Centro",
  "lifecycle_status": "active",
  "public_url": "https://example.org/places/coliseo"
}
```

Un albergue en el centro de Pereira, activo, con un enlace a la app que lo publicó. Ese último campo es importante. Quien quiera ayudar o preguntar algo llega a la fuente, y el teléfono de contacto nunca viaja en el archivo.

---

## Lugares, nunca personas

Lo que más se discutió en el diseño fue qué dejar por fuera. La respuesta corta está en la página: la capa compartida lleva lugares y hechos, *"nunca personas: sin nombres, sin teléfonos, sin contacto personal. Eso queda excluido por diseño, no por buenas intenciones"*.

[La especificación](https://cabuya.org/developers/spec/) es más estricta que la página. Prohíbe transportar datos de personas y también que una herramienta los cruce con los de los lugares. La razón es práctica. Cuatro de las veinte apps manejaban datos de personas desaparecidas, y con familias buscando a alguien, la tentación de "ayudar con el cruce" era enorme. Un archivo público se copia, y lo que se copia ya no se puede borrar. Para buscar a una persona, el protocolo solo permite enlazar hacia los canales oficiales, como el de la Cruz Roja.

Hasta el contacto se reduce a un sí o un no. El campo se llama `contact_available`: dice que existe una manera de comunicarse con ese lugar, y para saber cuál hay que ir a la fuente.

Y está mi campo favorito, `last_confirmed_at`: cuándo confirmó alguien ese dato por última vez. Puede ir vacío (`null`), que significa que nadie lo ha confirmado. Lo que no se puede es omitirlo, porque el validador rechaza el registro. En [el capítulo sobre las apps](/es/blog/building-software-in-an-emergency/#la-hora-va-primero) defendí que una herramienta siempre debe mostrar la hora de sus datos. Aquí dejó de ser una opinión mía y pasó a ser un requisito.

---

## Por qué se llama como una cuerda

<figure>
  <img
    src="/images/blog/posts/cabuya-the-fibre-that-ties/fique-plant.webp"
    alt="Una planta de fique, un pariente del agave con hojas largas en forma de espada, que crece en los Andes."
    width="400"
    height="538"
    loading="lazy"
  />
  <figcaption>El origen de todo: el fique, el pariente del agave del que sale la fibra. Imagen: cabuya.org.</figcaption>
</figure>

La cabuya es la fibra, y la cuerda que se hace con ella, que sale de las hojas del fique. [Colombia es el primer productor del mundo](https://www.mdpi.com/2071-1050/15/1/695). Si creciste aquí la conoces: es el cordel áspero que amarra un bulto.

El nombre salió de una lista de 47 candidatos, y el criterio pesaba más en lo político que en lo gráfico. Veinte equipos que apenas se conocían tenían que estar dispuestos a ponerlo en su propia app, así que no podía sonar a la empresa, la ciudad o la app de otro. Una cuerda que hace cualquier campesino no es de nadie.

<figure>
  <img
    src="/images/blog/posts/cabuya-the-fibre-that-ties/leaf-to-fibre.webp"
    alt="La transformación de la hoja de fique en hebras de fibra dorada, dispuesta en etapas de izquierda a derecha."
    width="720"
    height="268"
    loading="lazy"
  />
  <figcaption>De la hoja a la fibra. La conversión es manual, mecánica y sin dueño. Imagen: cabuya.org.</figcaption>
</figure>

La página del nombre también cuenta el lado incómodo: en Colombia y Ecuador, "estar en la cabuya" sería estar en un aprieto del que no se sale fácil. Me gusta que lo diga el propio proyecto. Y hay que corregirle algo. Atribuye ese sentido y el de *coger la cabuya* ("entender cómo va un asunto") a la Real Academia Española, y al 25 de diciembre de 2026 [el diccionario en línea](https://dle.rae.es/cabuya) solo recoge otra expresión, *dar cabuya*, que en unos países es amarrar algo y en otros, dar largas. Un proyecto que pide medir antes de afirmar tiene que aguantar que le hagan lo mismo.

---

## Sin nudo en el medio

La tesis del proyecto cabe en una línea: **"Crecemos juntos: no competimos, nos alimentamos"**. Escribir eso es fácil, sobre todo cuando en la mesa había equipos que buscaban a los mismos usuarios en la misma semana. Me importa más lo que obliga el formato.

Cada registro viaja con el `publisher_id` de la app que lo publicó, y quien lo muestre tiene que decir de dónde viene. El registro de publicadores es una lista: los datos no pasan por ahí, cada app lee directamente a las demás. Si mañana desaparece cabuya.org, los archivos siguen en el dominio de cada equipo.

<figure>
  <img
    src="/images/blog/posts/cabuya-the-fibre-that-ties/splice-no-centre.webp"
    alt="Diagrama de una costura de cuerdas donde dos cuerdas se unen tejiendo sus hebras una dentro de la otra, sin nudo central ni autoridad que las sostenga."
    width="420"
    height="415"
    loading="lazy"
  />
  <figcaption>Una costura: hebras tejidas entre sí, sin nudo en el medio. Imagen: cabuya.org.</figcaption>
</figure>

También hay [una skill para agentes de IA](https://cabuya.org/developers/skill/), porque muchos de estos equipos ya programaban con uno. Una skill es [un paquete de instrucciones](/es/blog/the-skill-layer/) que se instala en el repositorio, y esta trae la especificación completa. Si el agente tuviera que salir a buscarla y la descarga fallara, se la inventaría sin dudar. La skill hace casi todo el trabajo sola, salvo una cosa. Cuando tiene lista la correspondencia entre tu base de datos y el formato, revisa cada columna en busca de datos personales, se detiene y pregunta. Esa decisión la toma alguien del equipo.

---

## En qué va Cabuya

La regla cero del acta es no afirmar nada sin respaldo, y aquí me toca aplicarla.

Al 25 de diciembre de 2026, la especificación va en la versión 0.1 y solo describe lugares. En [el registro](https://cabuya.org/es/registry/) hay cinco aplicaciones: Corag, Emergencia Colombia, Pereira Ayuda, Pereira Responde y Reporte.co. Cuatro están marcadas como *propuestas*, porque las anotamos nosotros a partir de información pública y el equipo no ha confirmado. La quinta, Emergencia Colombia, se inscribió sola. Las cinco aparecen *sin medir*. Es la misma foto de septiembre.

Hay algo peor, y se comprueba en un minuto. El 25 de diciembre, ninguno de los cinco dominios devolvía un manifiesto en la dirección que pide el protocolo. Tres respondían con su propia página web, uno con un error 404, y el de Emergencia Colombia estaba caído. O sea que, en este momento, Cabuya es una especificación, un validador y una skill. Todavía no es una red. La portada lo dice así: *"todavía no ha pasado"*.

No sé si va a pasar. La urgencia que juntó a los equipos se fue con la emergencia, y varias de las apps también. A favor tiene que no depende de que ninguna sobreviva: la especificación es de dominio público (CC0), y cualquiera en otra ciudad puede tomarla sin preguntarnos.

De todo lo que hice en esas semanas, es lo que más me gustaría seguir manteniendo en tres años. La prueba de que sirve sería modesta: que un acopio como el de la calle 43 aparezca con el mismo estado en dos aplicaciones distintas. Con dos basta para empezar.

---

## Recursos

- [Cabuya, el protocolo](https://cabuya.org/es/)
- [La especificación v0.1](https://cabuya.org/developers/spec/) y [los esquemas JSON](https://cabuya.org/developers/schemas/)
- [El registro de publicadores](https://cabuya.org/es/registry/)
- [Por qué se llama así](https://cabuya.org/es/about/)
- [La skill para agentes](https://cabuya.org/developers/skill/) y [su repositorio](https://github.com/Cabuya/cabuya-skill)
- [El acta fundacional](https://github.com/Cabuya/cabuya.org/tree/main/docs/context), con el análisis de las veinte aplicaciones
