"""The diagram of the three rules of time travel in fiction. Run it from the root of the repository:

    PYTHONPATH=.agents/skills/blog-visuals/scripts python3 .agents/skills/blog-visuals/worlds/parallel-universes-and-branching-timelines.py
"""
from diagram import D, dark

OUT = 'public/images/blog/posts/parallel-universes-and-branching-timelines/three-rules-'
BRASS = dark(bg='#0C1730', ink='#F3E9D8', hot='#D9A441', dim='#5B6B8C', pan='#14233F')
TEAL = '#5CC8D7'

for k, lang in enumerate(['en', 'es']):
    L = lambda en, es: (en, es)[k]
    d = D(BRASS, L('You go back and touch something. Then what?', 'Vuelves y tocas algo. ¿Y entonces?'),
          L('Three rules. One line that was already written: you were always there. One line that is rewritten: the old one is lost. A line that splits: the old one goes on without you.',
            'Tres reglas. Una línea que ya estaba escrita: siempre estuviste ahí. Una línea que se reescribe: la vieja se pierde. Una línea que se parte: la vieja sigue sin ti.'))
    rows = [
        (260, L('Already written', 'Ya estaba escrita'), L('You were always there', 'Siempre estuviste ahí'), 'Interstellar'),
        (470, L('Rewritten', 'Se reescribe'), L('The old one is lost', 'La vieja se pierde'), 'Back to the Future'),
        (680, L('It splits', 'Se parte'), L('The old one goes on without you', 'La vieja sigue sin ti'), 'Avengers: Endgame, Dragon Ball Z'),
    ]
    for i, (y, name, what, film) in enumerate(rows):
        d.text(80, y - 14, name, 38, weight=700)
        d.wrap(80, y + 32, what, 400, 32)
        a, p, b = 560, 800, 1520
        d.path(f'M{a} {y}H{p}', d.ink, 7)
        if i == 0:
            d.path(f'M{p} {y}H{b}', d.ink, 7)
        elif i == 1:
            d.path(f'M{p} {y}H{b}', d.dim, 6, True)
            d.path(f'M{p} {y}C{p + 90} {y} {p + 60} {y - 60} {p + 170} {y - 60}H{b}', d.hot, 7)
        else:
            d.path(f'M{p} {y}H{b}', d.ink, 7)
            d.path(f'M{p} {y}C{p + 90} {y} {p + 60} {y - 60} {p + 170} {y - 60}H{b}', d.hot, 7)
        # The trip back.
        d.path(f'M1240 {y + 6}C1200 {y + 62} 860 {y + 62} {p + 22} {y + 22}', TEAL, 4, True)
        d.circ(p, y, 14, TEAL, TEAL)
        d.text(b, y + 84, film, 30, 'end', fill=d.ink)
    d.text(80, 840, L('Teal: the trip back. Gold: the history that the trip creates.',
                      'Celeste: el viaje al pasado. Dorado: la historia que crea el viaje.'), 32)
    d.save(OUT + lang)
