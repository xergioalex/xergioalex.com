"""The diagram of the four timelines. Run it from the root of the repository:

    PYTHONPATH=.agents/skills/blog-visuals/scripts python3 .agents/skills/blog-visuals/worlds/dragon-ball-z-trunks-and-the-four-timelines.py
"""
from diagram import D, dark

OUT = 'public/images/blog/posts/dragon-ball-z-trunks-and-the-four-timelines/timelines-'
BRASS = dark(bg='#0C1730', ink='#F3E9D8', hot='#D9A441', dim='#5B6B8C', pan='#14233F')
CELL = '#5CC8D7'

for k, lang in enumerate(['en', 'es']):
    L = lambda en, es: (en, es)[k]
    d = D(BRASS, L('Four timelines, three arrivals', 'Cuatro líneas temporales, tres llegadas'),
          L('Four horizontal lines. From timeline 1, Trunks arrives in timeline 4 and Cell arrives in timeline 3. From timeline 2, another Trunks arrives in timeline 3, a year after Cell.',
            'Cuatro líneas horizontales. Desde la línea 1, Trunks llega a la línea 4 y Cell llega a la línea 3. Desde la línea 2, otro Trunks llega a la línea 3, un año después de Cell.'))
    rows = [
        (4, 235, L('The one nobody shows', 'La que nadie muestra'), L('Its fighters beat the androids', 'Sus guerreros vencen a los androides')),
        (1, 400, L('The original', 'La original'), L('Cell steals the machine', 'Cell roba la máquina')),
        (3, 565, L('The main series', 'La serie principal'), L('Gohan destroys Cell', 'Gohan destruye a Cell')),
        (2, 730, L("Trunks' future", 'El futuro de Trunks'), L('He comes home, strong enough', 'Vuelve a casa, ya más fuerte')),
    ]
    y = {n: at for n, at, _, _ in rows}
    for n, at, name, end in rows:
        d.circ(112, at, 32, d.hot, d.pan, 4)
        d.text(112, at + 13, str(n), 38, 'middle', weight=700)
        d.path(f'M160 {at}H1520', d.hot if n == 3 else d.dim, 7 if n == 3 else 5)
        d.text(168, at - 22, name, 34, weight=700)
        d.text(1520, at - 22, end, 32, 'end')
    # The past is on the left, so every trip goes back.
    d.arrow(960, y[1], 700, y[4] + 6, d.ink, sw=6)
    d.arrow(960, y[1], 560, y[3] - 6, CELL, True, sw=6)
    d.arrow(960, y[2], 700, y[3] + 6, d.ink, sw=6)
    d.text(882, y[4] + 88, 'Trunks', 32, weight=700)
    d.text(700, y[1] + 92, 'Cell', 32, 'end', fill=CELL, weight=700)
    d.text(882, y[3] + 88, 'Trunks', 32, weight=700)
    d.text(80, 850, L('Left is the past, right is the future. Cell arrives a year before Trunks.',
                      'A la izquierda, el pasado; a la derecha, el futuro. Cell llega un año antes que Trunks.'), 32, fill=d.ink)
    d.save(OUT + lang)
