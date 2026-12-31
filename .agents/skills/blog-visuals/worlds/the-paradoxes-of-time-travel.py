"""The diagram of the billiard ball that meets itself. Run it from the root of the repository:

    PYTHONPATH=.agents/skills/blog-visuals/scripts python3 .agents/skills/blog-visuals/worlds/the-paradoxes-of-time-travel.py
"""
from diagram import D, dark

OUT = 'public/images/blog/posts/the-paradoxes-of-time-travel/billiard-ball-'
BRASS = dark(bg='#0C1730', ink='#F3E9D8', hot='#D9A441', dim='#5B6B8C', pan='#14233F')
TEAL = '#5CC8D7'

for k, lang in enumerate(['en', 'es']):
    L = lambda en, es: (en, es)[k]
    d = D(BRASS, L('A ball that meets itself', 'Una bola que se encuentra consigo misma'),
          L('Two tables. On the first, the ball that comes back from the future knocks its past self away and the story contradicts itself. On the second, it only grazes it, and that graze is what sends it into the tunnel.',
            'Dos mesas. En la primera, la bola que vuelve del futuro desvía a la del pasado y la historia se contradice. En la segunda apenas la roza, y ese roce es lo que la manda al túnel.'))
    panels = [
        (L('It hits: contradiction', 'La golpea: contradicción'),
         L('It never goes in, so nobody comes out to hit it.', 'Ya no entra al túnel, así que nadie sale a golpearla.')),
        (L('It grazes: the story closes', 'La roza: la historia cierra'),
         L('The graze sends it in, and it comes out ready to graze.', 'El roce la mete al túnel, y sale justo para rozarse.')),
    ]
    for i, (name, note) in enumerate(panels):
        x = 80 + i * 740
        d.box(x, 170, 700, 580, d.hot if i else d.dim)
        d.text(x + 30, 230, name, 36, weight=700)
        # The two mouths of the tunnel.
        ex, ey, sx, sy = x + 590, 330, x + 150, 330
        d.circ(ex, ey, 40, TEAL, d.bg, 6)
        d.circ(sx, sy, 40, TEAL, d.bg, 6)
        d.text(ex, ey - 54, L('in', 'entra'), 30, 'middle', fill=TEAL)
        d.text(sx, sy - 54, L('out, earlier', 'sale, antes'), 30, 'middle', fill=TEAL)
        hx, hy = x + 330, 480
        d.arrow(x + 90, 600, hx - 22, hy + 16, d.ink, sw=6)
        d.arrow(sx + 32, sy + 28, hx - 12, hy - 24, d.hot, True, sw=6)
        d.circ(hx, hy, 18, d.ink, d.ink)
        if i:
            d.arrow(hx + 22, hy - 14, ex - 36, ey + 28, d.ink, sw=6)
        else:
            d.arrow(hx + 22, hy + 10, x + 600, 590, d.ink, sw=6)
            d.path(f'M{hx + 24} {hy - 14}L{ex - 40} {ey + 26}', d.dim, 5, True)
        d.wrap(x + 30, 668, note, 640, 32)
    d.text(80, 830, L('Solid: the ball. Dotted gold: the same ball, back from its future.',
                      'Línea continua: la bola. Puntos dorados: la misma bola, de vuelta de su futuro.'), 32)
    d.save(OUT + lang)
