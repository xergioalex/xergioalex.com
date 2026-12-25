"""The idempotency diagram. Run it from the root of the repository:

    PYTHONPATH=.agents/skills/blog-visuals/scripts python3 .agents/skills/blog-visuals/worlds/building-software-in-an-emergency.py
"""
from diagram import D, dark

OUT = 'public/images/blog/posts/building-software-in-an-emergency/idempotency-'
SEPIA = dark(bg='#F8E9C6', ink='#3A1A0C', hot='#B4481E', dim='#A07C4C', pan='#FDF5E0')

for k, lang in enumerate(['en', 'es']):
    L = lambda en, es: (en, es)[k]
    d = D(SEPIA, L('The same need, sent three times', 'La misma necesidad, enviada tres veces'),
          L('Without an identifier, three deliveries make three records. With source and externalId, three deliveries make one record.',
            'Sin identificador, tres envíos crean tres registros. Con source y externalId, tres envíos crean un solo registro.'))
    need = L('Water needed', 'Falta agua')
    for top, tagged in ((165, False), (520, True)):
        d.text(80, top + 30, L('With source + externalId', 'Con source + externalId') if tagged else L('Without an identifier', 'Sin identificador'),
               38, fill=d.hot if tagged else d.ink, weight=700)
        for i in range(3):
            y = top + 62 + i * 82
            d.box(80, y, 620, 66, d.hot if tagged else None)
            d.text(104, y + 44, need, 32, weight=700)
            if tagged:
                d.text(676, y + 43, 'app-a : 118', 32, 'end', mono=True, fill=d.hot)
            end = top + 62 + 82 + 33 if tagged else y + 33
            d.arrow(716, y + 33, 960, end, d.hot if tagged else d.ink)
            if not tagged:
                d.box(980, y, 540, 66)
                d.text(1004, y + 44, need, 32)
                d.text(1496, y + 44, L(f'record {i + 1}', f'registro {i + 1}'), 32, 'end')
        if tagged:
            y = top + 62 + 82 - 20
            d.box(980, y, 540, 106, d.hot, sw=6)
            d.text(1004, y + 66, need, 34, weight=700)
            d.text(1496, y + 66, L('one record', 'un solo registro'), 34, 'end', fill=d.hot, weight=700)
    d.save(OUT + lang)
