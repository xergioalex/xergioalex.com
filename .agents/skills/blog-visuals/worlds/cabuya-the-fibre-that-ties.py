"""190 pairs or one format. Run it from the root of the repository:

    PYTHONPATH=.agents/skills/blog-visuals/scripts python3 .agents/skills/blog-visuals/worlds/cabuya-the-fibre-that-ties.py
"""
from math import cos, pi, sin

from diagram import D, dark

OUT = 'public/images/blog/posts/cabuya-the-fibre-that-ties/pairs-or-format-'
CABUYA = dark(bg='#F6F3ED', ink='#0B3D32', hot='#C79A4A', dim='#8FA39B', pan='#FFFFFF')

for k, lang in enumerate(['en', 'es']):
    L = lambda en, es: (en, es)[k]
    d = D(CABUYA, L('Twenty apps that want to read each other', 'Veinte apps que quieren leerse entre ellas'),
          L('On the left, twenty dots joined by 190 lines. On the right, twenty dots joined to one ring.',
            'A la izquierda, veinte puntos unidos por 190 líneas. A la derecha, veinte puntos unidos a un solo anillo.'))
    at = lambda cx, r, i: (cx + r * cos(2 * pi * i / 20), 440 + r * sin(2 * pi * i / 20))
    left = [at(420, 250, i) for i in range(20)]
    for i in range(20):
        for j in range(i):
            d.path(f'M{left[i][0]:.1f} {left[i][1]:.1f}L{left[j][0]:.1f} {left[j][1]:.1f}', d.dim, 1.5)
    d.circ(1180, 440, 165, d.hot, sw=20)
    for i in range(20):
        x, y = at(1180, 250, i)
        u, v = at(1180, 175, i)
        d.path(f'M{x:.1f} {y:.1f}L{u:.1f} {v:.1f}', d.hot, 6)
        d.circ(x, y, 17, d.ink, d.ink)
        d.circ(*left[i], 17, d.ink, d.ink)
    d.text(1180, 430, L('One', 'Un'), 40, 'middle', weight=700)
    d.text(1180, 478, L('format', 'formato'), 40, 'middle', weight=700)
    d.text(420, 780, L('In pairs', 'De a dos'), 42, 'middle', weight=700)
    d.text(420, 830, L('190 integrations', '190 integraciones'), 36, 'middle')
    d.text(1180, 780, L('With a common format', 'Con un formato común'), 42, 'middle', weight=700)
    d.text(1180, 830, L('1 agreement', '1 acuerdo'), 36, 'middle')
    d.save(OUT + lang)
