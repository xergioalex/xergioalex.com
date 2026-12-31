"""The state of the twenty-one tools. Run it from the root of the repository:

    PYTHONPATH=.agents/skills/blog-visuals/scripts python3 .agents/skills/blog-visuals/worlds/what-comes-next-after-the-earthquake.py
"""
from diagram import D, dark

OUT = 'public/images/blog/posts/what-comes-next-after-the-earthquake/twenty-one-tools-'
SEPIA = dark(bg='#F8E9C6', ink='#3A1A0C', hot='#B4481E', dim='#A07C4C', pan='#FDF5E0')

for k, lang in enumerate(['en', 'es']):
    L = lambda en, es: (en, es)[k]
    d = D(SEPIA, L('Twenty-one tools, four months later', 'Veintiuna herramientas, cuatro meses después'),
          L('Eleven the same, three moved or changed, one closed with a farewell, six not loading.',
            'Once igual, tres se mudaron o cambiaron, una cerró con una despedida, seis no cargaban.'))
    rows = [(11, L('Still doing the same', 'Seguían haciendo lo mismo'), 'full'),
            (3, L('Moved or changed', 'Se mudaron o cambiaron'), 'ring'),
            (1, L('Closed, with a farewell', 'Cerró, con una despedida'), 'dash'),
            (6, L('Not loading', 'No cargaban'), 'cross')]
    for i, (n, label, kind) in enumerate(rows):
        y = 235 + i * 155
        d.text(150, y + 22, str(n), 64, 'end', weight=700, fill=d.hot if kind == 'cross' else d.ink)
        d.text(185, y + 14, label, 36, weight=700)
        for j in range(n):
            x = 772 + j * 72
            if kind == 'full':
                d.circ(x, y, 26, d.ink, d.ink)
            elif kind == 'cross':
                d.circ(x, y, 26, d.hot)
                d.cross(x, y, 11, d.hot, 6)
            else:
                d.circ(x, y, 26, d.ink, sw=5, dash=kind == 'dash')
        if i < 3:
            d.path(f'M80 {y + 78}H1520', d.dim, 2)
    d.text(80, 855, L('Directory of Corag, as of December 16, 2026.', 'Directorio de Corag, con corte al 16 de diciembre de 2026.'), 32)
    d.save(OUT + lang)
