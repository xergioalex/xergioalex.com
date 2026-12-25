"""The Markdown pipeline before and after. Run it from the root of the repository:

    PYTHONPATH=.agents/skills/blog-visuals/scripts python3 .agents/skills/blog-visuals/worlds/migrating-to-astro-7.py
"""
from diagram import D, dark

OUT = 'public/images/blog/posts/migrating-to-astro-7/pipeline-'
SKY = dark(bg='#1B1440', ink='#F5F1FF', hot='#FF7A33', dim='#8074D0', pan='#2A2060')

for k, lang in enumerate(['en', 'es']):
    L = lambda en, es: (en, es)[k]
    d = D(SKY, L('The road of a Markdown file', 'El camino de un archivo Markdown'),
          L('Before: remark and rehype in JavaScript, and two plugins that walk the whole tree. After: Sätteri in Rust, which calls each plugin only for links or tables.',
            'Antes: remark y rehype en JavaScript, y dos plugins que recorren todo el árbol. Después: Sätteri en Rust, que llama a cada plugin solo para enlaces o tablas.'))

    def end(x, y, t):
        d.box(x, y, 150, 100)
        d.text(x + 75, y + 63, t, 36, 'middle', mono=True)

    d.text(80, 200, L('Before: Astro 6, all in JavaScript', 'Antes: Astro 6, todo en JavaScript'), 38, weight=700)
    end(80, 230, '.md')
    d.arrow(240, 280, 300, 280)
    d.box(310, 230, 210, 100); d.text(415, 293, 'remark', 36, 'middle', mono=True)
    d.arrow(530, 280, 590, 280)
    d.box(600, 230, 210, 100); d.text(705, 293, 'rehype', 36, 'middle', mono=True)
    d.arrow(820, 280, 880, 280)
    d.box(890, 230, 410, 100)
    d.text(1095, 270, L('External links, tables', 'Enlaces externos, tablas'), 32, 'middle')
    d.text(1095, 312, L('each walks the whole tree', 'cada uno recorre el árbol'), 30, 'middle')
    d.arrow(1308, 280, 1362, 280)
    end(1370, 230, 'HTML')

    d.text(80, 450, L('After: Astro 7', 'Después: Astro 7'), 38, weight=700)
    end(80, 490, '.md')
    d.arrow(240, 540, 300, 540, d.hot)
    d.box(310, 480, 980, 120, d.hot, sw=6)
    d.text(800, 552, L('Sätteri: reads and transforms in Rust', 'Sätteri: lee y transforma en Rust'), 38, 'middle', fill=d.hot, weight=700)
    d.arrow(1300, 540, 1360, 540, d.hot)
    end(1370, 490, 'HTML')
    for x, code, what in [(310, "filter: ['a']", L('External links', 'Enlaces externos')),
                          (830, "filter: ['table']", L('Tables', 'Tablas'))]:
        d.box(x, 700, 460, 120)
        d.text(x + 230, 750, code, 34, 'middle', mono=True)
        d.text(x + 230, 798, what, 32, 'middle')
        d.arrow(x + 200, 610, x + 200, 690)
        d.arrow(x + 260, 690, x + 260, 610)
    d.text(80, 750, L('My plugins,', 'Mis plugins,'), 32)
    d.text(80, 792, L('in JavaScript', 'en JavaScript'), 32)
    d.save(OUT + lang)
