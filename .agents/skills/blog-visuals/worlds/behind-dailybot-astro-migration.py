"""The floor of dailybot.com, seen from the side. Run it from the root of the repository:

    PYTHONPATH=.agents/skills/blog-visuals/scripts python3 .agents/skills/blog-visuals/worlds/behind-dailybot-astro-migration.py
"""
from diagram import D, dark

OUT = 'public/images/blog/posts/behind-dailybot-astro-migration/floor-'
BLUE = dark(bg='#123A63', ink='#FFF8E7', hot='#FFC83D', dim='#7FA3C9', pan='#0D2C4D')

for k, lang in enumerate(['en', 'es']):
    L = lambda en, es: (en, es)[k]
    d = D(BLUE, L('The floor, from the side', 'El piso, visto de lado'),
          L('Five layers: people, Cursor with an agent, five checks, twelve collections and Astro.',
            'Cinco capas: personas, Cursor con un agente, cinco pruebas, doce colecciones y Astro.'))
    people = L(['Product', 'Design', 'Growth', 'Content', 'Engineering'], ['Producto', 'Diseño', 'Growth', 'Contenido', 'Ingeniería'])
    for i, p in enumerate(people):
        x = 224 + i * 288
        d.person(x, 215, 1.1)
        d.text(x, 290, p, 32, 'middle')
    rows = [
        (335, 'Cursor + agente' if k else 'Cursor + agent', L('An instruction becomes a code change', 'Una instrucción se vuelve un cambio de código')),
        (465, L('5 checks', '5 pruebas'), L('Types · Biome · Vitest · Lighthouse · build', 'Tipos · Biome · Vitest · Lighthouse · build')),
        (595, L('12 collections', '12 colecciones'), L('Each file goes through its schema', 'Cada archivo pasa por su esquema')),
        (725, 'Astro', L('HTML for people, Markdown for agents', 'HTML para personas, Markdown para agentes')),
    ]
    for i, (y, name, what) in enumerate(rows):
        hot = i == 1
        d.box(80, y, 1440, 100, d.hot if hot else None, fill=d.hot if hot else None)
        c = d.pan if hot else d.ink
        d.text(120, y + 63, name, 38, weight=700, fill=c)
        d.text(1480, y + 62, what, 34, 'end', fill=c)
    d.save(OUT + lang)
