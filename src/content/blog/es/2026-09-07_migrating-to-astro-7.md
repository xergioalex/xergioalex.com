---
title: "Migrar a Astro 7: el compilador de Rust vino por mi Markdown"
description: "Cómo pasé este sitio a Astro 7 y a Sätteri, su procesador de Markdown en Rust: los dos plugins que tocó portar y cómo comprobé que sí está corriendo."
pubDate: "2026-09-07"
heroImage: "/images/blog/posts/migrating-to-astro-7/hero.webp"
heroLayout: "side-by-side"
tags: ["tech", "web-development", "javascript", "astro"]
keywords: ["migrar a Astro 7", "actualizar de Astro 6 a Astro 7", "qué es Sätteri", "Sätteri Astro Markdown", "plugins de rehype en Astro 7", "cómo escribir un plugin de Sätteri", "Astro 7 Vite 8 Rolldown", "Astro 7 cambios importantes"]
series: "building-xergioalex"
seriesOrder: 10
draft: true
---

El sábado 27 de junio de 2026, a las 12:06 del mediodía, borré tres líneas de la configuración de este sitio:

```diff
-  experimental: {
-    rustCompiler: true,
-  },
```

Las había agregado en marzo, con bastante orgullo. Ese flag [prendía un compilador experimental escrito en Rust](/es/blog/migrating-to-astro-6/), el programa que convierte mis páginas en HTML, y bajó el arranque de mi servidor de desarrollo de once segundos a menos de tres. También me dejó cientos de líneas de CSS impresas como texto en la portada, a la vista de todo el mundo. Lo de "experimental" venía en la etiqueta.

En [Astro 7](https://astro.build/blog/astro-7/), que había salido cinco días antes, ese compilador es el único que hay para los archivos `.astro`. Ya no queda nada que prender. Y el equipo de Astro había hecho lo mismo con la siguiente pieza de la fila: el Markdown. Este blog es, básicamente, una pila de Markdown.

En este sitio, pasar de Astro 6 a Astro 7 fue cambiar versiones y portar dos plugins de Markdown. Si tú no tienes plugins de remark ni de rehype, la segunda mitad te la ahorras.

## Lo que cambió en el package.json

Seguí la receta de la vez pasada: primero las versiones menores y los parches, después el salto grande, para saber a quién culpar si algo se rompía. Todo con versión exacta. (Todo menos `reveal.js`, que siguió con su `^` hasta diciembre.)

| Paquete | Antes | Después |
|---------|-------|---------|
| astro | 6.3.1 | 7.0.3 |
| @astrojs/mdx | 5.0.4 | 7.0.0 |
| @astrojs/svelte | 8.1.0 | 9.0.0 |
| @astrojs/markdown-satteri | *no estaba* | 0.3.2 |
| @astrojs/compiler-rs | 0.2.0 | *eliminado* |
| rehype-external-links | 3.0.0 | *eliminado* |

`@astrojs/compiler-rs` es el paquete que en marzo tuve que instalar a mano para poder usar el compilador de Rust. Ahora viene con Astro, como dependencia suya, y pude borrarlo. La otra eliminación, `rehype-external-links`, sí me costó trabajo. La culpa es de Sätteri.

## Qué es Sätteri

[Sätteri](https://satteri.bruits.org/) es el procesador de Markdown y MDX que Astro 7 trae por defecto: lee los archivos `.md` y los convierte en HTML. Está escrito en Rust y lo creó Erika, del equipo central de Astro. Ya se podía probar desde la 6.4, pero yo venía de la 6.3.1, así que me lo encontré puesto por defecto.

Antes, cada post pasaba por `unified`, una cadena de herramientas en JavaScript: una parte lee el Markdown y lo convierte en un árbol, otra lo transforma en un árbol de HTML, y cada plugin recorre ese árbol completo buscando lo suyo. Con diez archivos ni te enteras. Con miles, dice Astro, solía ser la fase más lenta del build. El anuncio habla de [más de un minuto menos](https://astro.build/blog/astro-7/) en los builds de la documentación de Astro y la de Cloudflare al cambiar solo eso.

El compilador de `.astro`, el que yo prendí con tanta ceremonia, aporta alrededor de un 6 % en el build de esa misma documentación. La diferencia grande la hacen el Markdown y Vite 8, que ahora empaqueta el código con Rolldown, también en Rust. Sumando todo, los builds que midió Astro quedaron entre 15 y 61 % más rápidos.

Muy bonito. El problema es que Sätteri no corre los plugins de aquella cadena, los de remark (que trabajan sobre el Markdown) y los de rehype (que trabajan sobre el HTML).

## Portar dos plugins de rehype a Sätteri

Estos eran los míos:

```js
markdown: {
  rehypePlugins: [
    [rehypeExternalLinks, { target: '_blank', rel: ['noopener', 'noreferrer'] }],
    rehypeTableResponsive,
  ],
},
```

El primero abre los enlaces externos en otra pestaña. El segundo lo había escrito yo: envuelve cada tabla en un `div` para que, en el celular, las tablas anchas se deslicen dentro de su columna en vez de empujar toda la página.

Los plugins de rehype esperan un árbol en JavaScript que puedan modificar directamente. Sätteri hace el trabajo pesado en Rust, le pasa a cada plugin el nodo en modo de solo lectura, y los cambios se piden a través de un objeto de contexto. No hay adaptador que los una.

Astro ofrece una salida: instalar `@astrojs/markdown-remark`, poner su `unified()` como procesador y seguir como si nada, con la cadena de JavaScript de siempre. Pero la gracia era estar en Sätteri, así que los porté. Y cuando digo "los porté", el commit cuenta la historia completa: lo firma también Claude.

Así era el de las tablas:

```js
// Antes: recorrer todo el árbol buscando tablas
export function rehypeTableResponsive() {
  return (tree) => {
    visitElements(tree, (node, parent, index) => {
      if (node.tagName !== 'table') return;
      // ...construir un div y ponerlo en parent.children[index]
    });
  };
}
```

Y así quedó:

```js
// Después: un plugin de Sätteri sobre el árbol de HTML (HAST)
export function satteriTableResponsive() {
  return {
    name: 'table-responsive',
    element: {
      filter: ['table'],
      visit(node, ctx) {
        // ...si ya está dentro de un .table-responsive, no hacer nada
        ctx.wrapNode(node, {
          type: 'element',
          tagName: 'div',
          properties: { className: ['table-responsive'] },
          children: [],
        });
      },
    },
  };
}
```

La diferencia está en `filter`. El plugin viejo salía a caminar por todo el documento preguntándole a cada nodo si era una tabla. El nuevo se sienta a esperar: declara que solo le interesan las tablas y Sätteri lo llama cuando aparece una. El plugin sigue siendo JavaScript, solo que ahora trabaja mucho menos.

<figure>
<img src="/images/blog/posts/migrating-to-astro-7/filter.webp" alt="Sobre las nubes, una prensa naranja procesa una larga cinta de papel manuscrito. A un lado, una persona cansada baja una lupa junto a la cinta; al otro, dos personas esperan sentadas y reciben solo las fichas que pidieron." width="1400" height="933" loading="lazy" />
<figcaption>Antes había que leer la cinta entera. Ahora te llaman cuando sale lo tuyo.</figcaption>
</figure>

Los dos quedaron en un solo archivo, y la configuración, así:

```js
import { satteri } from '@astrojs/markdown-satteri';
import { satteriExternalLinks, satteriTableResponsive } from './src/lib/satteri-plugins';

export default defineConfig({
  markdown: {
    processor: satteri({
      hastPlugins: [satteriExternalLinks(), satteriTableResponsive()],
    }),
  },
});
```

La integración de MDX hereda ese procesador, así que con declararlo una vez quedan cubiertos los `.md` y los `.mdx`.

<figure>
<img src="/images/blog/posts/migrating-to-astro-7/pipeline-es.webp" alt="Diagrama en dos filas. Antes, el Markdown pasaba por remark y rehype en JavaScript y dos plugins recorrían el árbol completo. Después, Sätteri hace el recorrido en Rust y llama a cada plugin solo con enlaces o tablas." width="1600" height="900" loading="lazy" />
<figcaption>Mis plugins siguen en JavaScript. Lo que se fue a Rust es todo lo que los rodea.</figcaption>
</figure>

## Lo que se rompió y lo que no

Hubo dos rasguños. Mi configuración de Vitest le pasaba `hot: false` al plugin de Svelte, una opción que ya no existe, y `astro check` lo marcó como error. Se borró. Y el esquema de Biome apuntaba a una versión más vieja que la instalada. Se subió.

Lo que esperaba que doliera no dolió. Las islas de Svelte, los pedazos interactivos del sitio, cruzaron un salto mayor sin una sola edición. Las colecciones de contenido ya usaban `glob()` desde la migración a Astro 6. Y cambiar de bundler, que suena a fin de semana perdido, no me obligó a tocar ni la separación de paquetes ni el filtro de advertencias que había escrito para el anterior.

A las 12:31 el [pull request](https://github.com/xergioalex/xergioalex.com/pull/162) ya estaba en `main`: veinticinco minutos después del commit.

## ¿Cómo sé que Sätteri está corriendo?

Los 220 tests pasaron y el build generó 416 páginas. Eso solo demuestra que nada explotó. Los tests de los plugins usan un contexto de mentira, así que tampoco prueban que Sätteri los llame.

Entonces fuimos a buscar las huellas en el HTML generado. Había **3.150 enlaces externos** con su `target="_blank"`, y las tablas de **21 posts** aparecían envueltas en su `div`. Algunos de esos enlaces vienen de plantillas que ya traían el atributo escrito a mano, pero a los que nacen en Markdown solo se lo pone el plugin nuevo, y al plugin nuevo solo lo llama Sätteri. Con eso bastaba.

Lo que no hice esta vez fue medir. En el post de Astro 6 comparé los dos compiladores con tres corridas de cada uno; aquí no tengo un antes y un después de mi propio sitio, y los porcentajes de arriba son de Astro. Desde la [versión 7.4](https://github.com/withastro/astro/releases/tag/astro%407.4.0), de octubre, sería más fácil: `astro build --timings` te dice en qué se va el tiempo, Markdown y resaltado de código incluidos.

## Seis meses después

La 7.0 no fue la última ronda. En septiembre, la [7.3.3](https://github.com/withastro/astro/releases/tag/astro%407.3.3) recortó cerca de un tercio el arranque de `astro dev` en proyectos con colecciones de contenido. En octubre, la [7.3.8](https://github.com/withastro/astro/releases/tag/astro%407.3.8) dejó de depender directamente de esbuild y se pasó a Oxc y Rolldown. Y MDX 8 le [entregó sus archivos](https://github.com/withastro/astro/releases/tag/%40astrojs%2Fmdx%408.0.0) al procesador de Markdown.

A finales de diciembre de 2026, este sitio corre en producción con Astro 7.5.2. El archivo de los plugins sigue igual que aquel sábado.

## Si todavía estás en Astro 6

Busca `remarkPlugins` y `rehypePlugins` en tu configuración. Si no aparecen, según la [guía oficial](https://docs.astro.build/en/guides/upgrade-to/v7/) con el Markdown no tienes que hacer nada. Si aparecen, cuenta cuántos son y decide si los portas o te quedas un rato más con `unified()`. Lo único que sí te recomiendo revisar con calma son las plantillas: el compilador nuevo ya no corrige el HTML mal cerrado, y lo estricto que es lo aprendí en marzo, en producción.

Sigamos construyendo.

---

## Recursos

- [Astro 7.0](https://astro.build/blog/astro-7/): el anuncio, con la tabla de benchmarks
- [Guía de actualización a Astro 7](https://docs.astro.build/en/guides/upgrade-to/v7/)
- [Plugins de Sätteri](https://satteri.bruits.org/docs/plugins/): cómo escribir los tuyos
- [El pull request de esta migración](https://github.com/xergioalex/xergioalex.com/pull/162) y el [código del sitio](https://github.com/xergioalex/xergioalex.com)
