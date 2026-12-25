"""The diagram of the wormhole that becomes a time machine. Run it from the root of the repository:

    PYTHONPATH=.agents/skills/blog-visuals/scripts python3 .agents/skills/blog-visuals/worlds/the-physics-of-time-travel.py
"""
from diagram import D, dark

OUT = 'public/images/blog/posts/the-physics-of-time-travel/wormhole-'
BRASS = dark(bg='#0C1730', ink='#F3E9D8', hot='#D9A441', dim='#5B6B8C', pan='#14233F')
TEAL = '#5CC8D7'

for k, lang in enumerate(['en', 'es']):
    L = lambda en, es: (en, es)[k]
    d = D(BRASS, L('How a tunnel becomes a time machine', 'Cómo un túnel se vuelve máquina del tiempo'),
          L('Three steps. In 2050 both mouths of the tunnel show the same time. Mouth B travels and comes back in 2060 with a clock that says 2054. Whoever enters by B in 2060 leaves by A in 2054.',
            'Tres pasos. En 2050 las dos bocas del túnel marcan lo mismo. La boca B viaja y vuelve en 2060 con un reloj que dice 2054. Quien entra por B en 2060 sale por A en 2054.'))
    steps = [
        (L('1. Build it', '1. Constrúyelo'), '2050', '2050', L('Both mouths, side by side, show the same time.', 'Las dos bocas, una junto a la otra, marcan lo mismo.')),
        (L('2. Take B for a ride', '2. Saca a pasear a B'), '2060', '2054', L('B goes and comes back at 90% of the speed of light.', 'B va y vuelve al 90 % de la velocidad de la luz.')),
        (L('3. Go in by B', '3. Entra por B'), '2054', '2060', L('You go in by B in 2060. You come out by A in 2054.', 'Entras por B en 2060. Sales por A en 2054.')),
    ]
    for i, (name, ta, tb, note) in enumerate(steps):
        x = 80 + i * 490
        d.box(x, 180, 460, 560, d.hot if i == 2 else d.dim)
        d.text(x + 30, 240, name, 36, weight=700)
        ax, bx, y = x + 110, x + 350, 420
        d.path(f'M{ax} {y + 62}C{ax} {y + 170} {bx} {y + 170} {bx} {y + 62}', d.dim, 34)
        d.path(f'M{ax} {y + 62}C{ax} {y + 170} {bx} {y + 170} {bx} {y + 62}', d.pan, 26)
        for m, cx, c, t in (('A', ax, d.ink, ta), ('B', bx, d.hot, tb)):
            d.circ(cx, y, 62, c, d.bg, 6)
            d.text(cx, y + 16, m, 46, 'middle', fill=c, weight=700)
            d.text(cx, y - 84, t, 38, 'middle', fill=c, weight=700)
            if i == 2:
                d.text(cx, y - 126, L('out', 'sales') if m == 'A' else L('in', 'entras'), 32, 'middle', fill=TEAL)
        if i == 2:
            d.path(f'M{bx} {y + 74}C{bx} {y + 170} {ax} {y + 170} {ax} {y + 92}', TEAL, 6)
            d.arrow(ax, y + 100, ax, y + 68, TEAL, sw=6)
        d.wrap(x + 30, 625, note, 400, 32)
    d.text(80, 820, L('The earliest exit is the day you built it: 2050.',
                      'La salida más antigua es el día en que lo construiste: 2050.'), 32)
    d.save(OUT + lang)
