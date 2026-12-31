"""The diagram of the twins and their clocks. Run it from the root of the repository:

    PYTHONPATH=.agents/skills/blog-visuals/scripts python3 .agents/skills/blog-visuals/worlds/is-time-travel-possible.py
"""
from diagram import D, dark

OUT = 'public/images/blog/posts/is-time-travel-possible/twin-clocks-'
BRASS = dark(bg='#0C1730', ink='#F3E9D8', hot='#D9A441', dim='#5B6B8C', pan='#14233F')
TEAL = '#5CC8D7'

for k, lang in enumerate(['en', 'es']):
    L = lambda en, es: (en, es)[k]
    d = D(BRASS, L('Two twins, two clocks', 'Dos gemelos, dos relojes'),
          L('One twin stays on Earth and counts 10 years. The other goes and comes back at 90% of the speed of light and counts 4.4 years.',
            'Un gemelo se queda en la Tierra y cuenta 10 años. El otro va y vuelve al 90 % de la velocidad de la luz y cuenta 4,4 años.'))
    a, b, top, base = 210, 1230, 300, 640
    d.text(a - 70, base + 70, L('They say goodbye', 'Se despiden'), 34, weight=700)
    d.text(b + 70, base + 70, L('They meet again', 'Se reencuentran'), 34, 'end', weight=700)
    # The one who stays: one tick for each year.
    d.path(f'M{a} {base}H{b}', d.ink, 6)
    for i in range(11):
        x = a + (b - a) * i / 10
        d.path(f'M{x:g} {base - 14}V{base + 14}', d.ink, 4)
    # The one who travels: the same number of ticks per year of their own clock.
    mid = (a + b) / 2
    d.path(f'M{a} {base}L{mid:g} {top}L{b} {base}', d.hot, 6)
    for i in range(1, 5):
        f = i / 4.36
        x = a + (b - a) * f
        y = base + (top - base) * (1 - abs(2 * f - 1))
        d.circ(x, y, 13, d.hot, d.hot)
    d.text(mid, top - 34, L('The turn: only this twin feels it', 'La vuelta: solo la siente este gemelo'), 32, 'middle')
    d.text(mid, base - 40, L('Stays on Earth', 'Se queda en la Tierra'), 34, 'middle', weight=700)
    d.text(330, 425, L('Travels', 'Viaja'), 34, 'end', fill=d.hot, weight=700)
    d.text(1290, base - 60, L('4.4 years', '4,4 años'), 46, fill=d.hot, weight=700)
    d.text(1290, base + 12, L('10 years', '10 años'), 46, weight=700)
    d.text(80, 820, L('Each mark is one year of that clock. Trip at 90% of the speed of light.',
                      'Cada marca es un año de ese reloj. Viaje al 90 % de la velocidad de la luz.'), 32)
    d.save(OUT + lang)
