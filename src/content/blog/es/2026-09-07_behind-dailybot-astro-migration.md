---
title: "De Webflow a Astro: la ingeniería detrás de dailybot.com"
description: "Cómo pasamos dailybot.com de Webflow a Astro en seis semanas: esquemas, pruebas automáticas y dos horas de clase para que publique gente que no programa."
pubDate: "2026-09-07"
heroImage: "/images/blog/posts/behind-dailybot-astro-migration/hero-es.webp"
heroLayout: "side-by-side"
tags: ["portfolio", "tech", "web-development", "dailybot", "astro"]
keywords:
  - "migrar de Webflow a Astro"
  - "Webflow vs Astro"
  - "content collections de Astro con Zod"
  - "sitio en varios idiomas con Astro"
  - "Cursor como editor visual"
  - "publicar en un sitio web con git sin ser programador"
  - "Lighthouse CI puntaje mínimo"
  - "versión Markdown de un sitio para agentes de IA"
draft: true
---

Un martes cualquiera, nuestro product manager abre un pull request (una propuesta de cambio en el código) con una novedad para el changelog. La diseñadora ajusta el espaciado de un plan en la página de precios. El growth lead cambia el texto de una landing. Los tres cambios pasan las pruebas, alguien los revisa y salen a producción, a veces esa misma tarde. Casi siempre sin un solo mensaje para mí.

Ninguno de los tres es ingeniero. Y hasta abril, [dailybot.com](https://www.dailybot.com) vivía en Webflow, un constructor de sitios donde todo se arma en un editor visual.

La migración a [Astro](https://astro.build), una herramienta que genera las páginas a partir de archivos de texto y código, tomó seis semanas y la lideré yo. La historia del equipo la conté en el [blog de DailyBot](https://www.dailybot.com/es/blog/how-we-migrated-dailybot-to-astro/), el 20 de abril de 2026: por qué nos fuimos, qué cambió en la compañía. Aquí va lo que quedó por debajo, que en un post corporativo aburre y a otro ingeniero le puede ahorrar un par de semanas.

(El "por qué Astro" ya lo [discutí largo](/es/blog/astro-and-svelte-the-future-of-web-development/) en este blog. No lo repito.)

## Por qué reconstruimos en vez de portar

A comienzos de 2026 el problema se veía así:

- **16 tipos de página en 3 idiomas**, unas 700 páginas por idioma: blog, academia, centro de ayuda, integraciones, plantillas, legales y lo demás.
- **Un rebrand completo** que tenía que salir en la misma ventana, con identidad, tipografía, espaciado y componentes nuevos.
- **Cinco personas**: producto, diseño, growth, contenido y yo, el único ingeniero.
- **Un trimestre.**

El sitio viejo no era lento. Lentos éramos nosotros moviéndolo. Un ajuste de layout que en nuestra app de producto tomaba cinco minutos, en el editor visual se volvía un ejercicio de varios días, porque había que repetirlo página por página.

Primero intentamos quedarnos. Pasamos unas dos semanas montando el rebrand dentro de Webflow, que en el papel era el camino barato. A ese ritmo, solo el rebrand se comía el trimestre.

Entonces me senté con Cursor y Claude Code a probar la otra opción. En dos días tenía portados el sistema de diseño nuevo y varias de las páginas principales. No estaba listo para producción, pero se podía abrir en un navegador. Si ese prototipo me hubiera tomado dos semanas, habría defendido quedarnos en Webflow. Llegué a la reunión de planeación con una vista previa funcionando, y esos dos días pagaron la reconstrucción.

Decidimos reconstruir en vez de portar: conservamos las URLs y el contenido, y todo lo demás se hizo de nuevo.

## Primero, el piso

Mi instinto de ingeniero es construir el techo, la parte que uno le muestra a la gente. Este trabajo pedía lo contrario: un piso donde otras cuatro personas pudieran pararse sin caerse. El modelo de contenido, los esquemas, las pruebas, la puesta a punto de cada computador. Nadie le toma un pantallazo a un esquema de Zod (la librería que revisa que los datos tengan la forma que prometieron).

En algún punto de la segunda semana hice las paces con eso.

<figure>
<img src="/images/blog/posts/behind-dailybot-astro-migration/floor-es.webp" alt="Diagrama de cinco capas apiladas. Arriba, producto, diseño, growth, contenido e ingeniería. Debajo, Cursor y un agente que convierten instrucciones en cambios de código. En amarillo, las cinco pruebas de cada pull request. Después, las 12 colecciones con esquema y, en la base, Astro, que genera HTML y Markdown." width="1600" height="900" loading="lazy" />
<figcaption>El piso visto de lado. Desde la calle solo se ve lo que sale por debajo.</figcaption>
</figure>

También hubo cosas que no construí: un editor visual a medida, un lenguaje propio para escribir páginas, nada que después hubiera que mantener para siempre. Con Astro, TypeScript y Zod alcanzó.

## Doce esquemas de contenido que dicen que no

La pieza que más ayudó a pagar la migración es un archivo, `src/content.config.ts`, con doce colecciones de contenido: `blog`, `series`, `changelog`, `tags`, `templates`, `academy`, `integrations`, `skills`, `careers`, `helpCenter`, `pages` y `authors`. Cada post, cada artículo de ayuda y cada integración es un archivo, y su encabezado se valida al construir el sitio. El esquema del blog se parece a esto:

```typescript
const blog = defineCollection({
  loader: glob({ pattern: '**/*.{md,mdx}', base: './src/content/blog' }),
  schema: ({ image }) =>
    z.object({
      title: z.string().max(70),
      description: z.string().min(130).max(160),
      pubDate: z.coerce.date(),
      heroImage: image(),
      tags: z.array(z.string()).min(1),
      lang: z.enum(['en', 'es', 'pt']),
    }),
});
```

No tiene ninguna gracia, y por eso funciona. ¿La descripción quedó tan corta que le hace daño al SEO? El build falla. ¿Falta la imagen de portada? Falla. ¿Alguien escribió mal el idioma? Falla ahí, y no tres semanas después, cuando un usuario encuentra la página rota. Todo lo que yo antes corregía revisando a mano quedó escrito en un lugar que no se cansa ni sale a vacaciones.

<figure>
<img src="/images/blog/posts/behind-dailybot-astro-migration/schema-gate.webp" alt="Ilustración tipo plano: en la entrada de una obra, una compuerta amarilla con la forma exacta de una caja deja pasar las cajas completas y detiene una a la que le falta una pieza; un hombre con un cuaderno la mira y busca la pieza en su bolsillo." width="1400" height="933" loading="lazy" />
<figcaption>Un esquema es un portero sin amigos: a mí también me devuelve cajas.</figcaption>
</figure>

Un esquema mira un archivo a la vez, eso sí. Para saber si los tres idiomas están completos hace falta otra revisión que los compare, y también corre durante el build. Entre las dos, la pregunta "¿está todo sincronizado?" salió de la hoja de cálculo. Es el mismo patrón que uso en [este blog](/es/blog/building-multilingual-website/) con dos idiomas. Con tres idiomas y dieciséis tipos de página ya no me imagino otra forma.

Escribir los esquemas me tomó más de lo que había presupuestado. Un esquema flojo no atrapa nada, y uno demasiado estricto le estorba a la gente a la que supuestamente estás ayudando. El del blog lo reescribí tres veces.

## Cada página, también en Markdown

Todas las páginas de dailybot.com tienen una gemela en Markdown, texto plano con marcas sencillas, que es el formato que mejor le cae a un agente de IA. Se pueden pedir de dos maneras:

```bash
curl -H 'Accept: text/markdown' https://www.dailybot.com/blog/how-we-migrated-dailybot-to-astro/
curl https://www.dailybot.com/blog/how-we-migrated-dailybot-to-astro.md
```

El porqué está en [AEO: Markdown para agentes](/es/blog/aeo-markdown-for-agents/). Lo que me importa contar aquí es cómo se sostiene. Una promesa como "cada página tiene su gemela" dura hasta el primer viernes con afán, a menos que algo la revise. Ese algo es un script, `check-md-parity.mjs`, que recorre las páginas que produjo el build y verifica que cada una tenga su versión en Markdown. Si alguien agrega un tipo de página nuevo y se le olvida la gemela, el pull request no pasa.

El script es pegamento, no tiene nada de brillante. Este blog usa uno con el mismo nombre y el mismo oficio, y [ese sí es público](https://github.com/xergioalex/xergioalex.com/blob/main/scripts/check-md-parity.mjs), por si te sirve de punto de partida. En abril, cuando lanzamos, dailybot.com sacó 100 en [isitagentready.com](https://isitagentready.com/), y esta fue una de las razones.

## Cinco pruebas antes de entregar las llaves

Cada pull request, venga de producto, de diseño o de mí, pasa por lo mismo antes de poder mezclarse:

1. Revisión de tipos de TypeScript.
2. Biome, para estilo y formato ([aquí conté](/es/blog/why-i-ditched-eslint-prettier-for-biome/) por qué dejé ESLint y Prettier).
3. Las pruebas de Vitest.
4. Lighthouse CI, la versión automática de la herramienta con la que Google califica páginas, con un puntaje mínimo en rendimiento, accesibilidad, buenas prácticas y SEO.
5. Un build de producción limpio.

De Lighthouse nos importa el mínimo. Un 100 esta semana y un 98 la otra siguen siendo un sitio rápido. Lo que no puede pasar es que un script pesado se cuele en un layout y nadie se entere.

Con eso puesto, darle permisos al PM dejó de sonar temerario: lo peor que puede hacer un mal pull request es quedarse en rojo. A mí me ha frenado al menos tantas veces como a los demás. Una de ellas iba a publicar una interacción lenta en la página de precios, en móvil, que a ojo no habría visto nunca.

Construir el sitio completo tarda unos 100 segundos en CI, el servidor que corre estas pruebas. A esa velocidad no se siente como un trámite.

## Dos horas de clase para publicar con git

Faltaba lo más raro: que gente que no vive en git publicara a través de git.

La respuesta fue Cursor, usado como editor visual. Abres la vista previa del sitio al lado, señalas con el inspector el elemento que quieres cambiar y le dices al agente qué hacer. Por debajo hay código, y cada cambio queda registrado línea por línea, pero no tienes que mirarlo para trabajar.

El entrenamiento duró dos horas: lo básico de git, cómo funciona Cursor, cómo darle una instrucción clara a un agente. Luego dejamos listo el computador de cada quien. Al día siguiente, producto, diseño y growth estaban abriendo pull requests.

Hay tres cosas en el repositorio que sostienen eso:

- **Un `AGENTS.md`** con las convenciones, la guía de voz y las reglas del proyecto. Lo leen las personas y lo leen los agentes. Es el documento que cuido con más terquedad.
- **Un índice de skills y agentes** que se genera solo, para que un agente de código sepa qué tiene a la mano sin que yo se lo explique.
- **Un catálogo de skills**, como `add-blog-post`, `translate-sync` u `optimize-image`. Cada tarea que se repite está escrita una vez, y nadie se tiene que aprender el procedimiento.

Hace dos años esto no habría funcionado. Sin agentes capaces de convertir una frase como "dale más aire a esta tarjeta" en un cambio de código, los demás habrían hecho fila en mi puerta y las seis semanas se habrían vuelto seis meses. Venía escribiendo sobre [ese cambio](/es/blog/from-programmer-to-orchestrator/) desde la teoría, y esta fue la primera vez que lo vi pasar en un equipo completo.

## Lo que haría antes

**La revisión de las gemelas en Markdown.** La agregué en la semana tres, después de encontrar divergencias que llevaban días ahí. Arreglarlas tomó media hora. Si el script hubiera existido desde la primera página, no habrían aparecido.

**El mínimo de Lighthouse.** Lo puse en la semana dos. Antes de eso, una iteración del rebrand empeoró el rendimiento móvil del índice de plantillas, y me enteré solo porque corrí Lighthouse a mano a mitad de semana. No era público todavía. Fue una hora de limpieza que se habría ahorrado con un poco de configuración.

En los dos casos el error fue el mismo: construí primero las páginas y después lo que las vigila.

## Los martes ahora

A diciembre de 2026, los sitemaps de dailybot.com siguen listando unas 700 páginas por idioma y el sitio ya corre en Astro 7. Las URLs son las mismas de antes y el puntaje de Lighthouse subió unos puntos. Casi todas las semanas el sitio cambia sin que yo lo toque.

Pensé que eso se iba a sentir como una pérdida: seis semanas de trabajo en algo que, si sale bien, se nota porque no me necesitan. No se siente así. Ya no soy quien mueve el sitio, y nunca mi trabajo había rendido tanto.

<figure>
<img src="/images/blog/posts/behind-dailybot-astro-migration/quiet-tuesday.webp" alt="Ilustración tipo plano: debajo de un piso amarillo iluminado, un ingeniero aprieta un tornillo con una taza de café al lado; encima, tres personas pintan, mueven un mueble y cuelgan un cuadro sin mirar hacia abajo." width="1400" height="933" loading="lazy" />
<figcaption>Un martes normal. Nadie ha preguntado por mí.</figcaption>
</figure>

Si tu equipo está donde estábamos nosotros a finales de 2025, con un sitio que se mueve más lento que el resto de la compañía, yo dejaría la discusión sobre el framework para después. Primero preguntaría quién quieres que pueda cambiar la página un martes cualquiera, y qué tendría que haber debajo para que puedas irte a almorzar tranquilo.

---

## Recursos

- [El post del equipo en el blog de DailyBot](https://www.dailybot.com/es/blog/how-we-migrated-dailybot-to-astro/)
- [Content Collections de Astro](https://docs.astro.build/en/guides/content-collections/)
- [Lighthouse CI](https://github.com/GoogleChrome/lighthouse-ci)
- [isitagentready.com](https://isitagentready.com/)
