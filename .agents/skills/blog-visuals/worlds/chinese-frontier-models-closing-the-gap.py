"""The same two models on two versions of an index. Run it from the root of the repository:

    PYTHONPATH=.agents/skills/blog-visuals/scripts python3 .agents/skills/blog-visuals/worlds/chinese-frontier-models-closing-the-gap.py
"""
from diagram import D, dark

OUT = 'public/images/blog/posts/chinese-frontier-models-closing-the-gap/two-exams-'
BLUE = '#5E9DC4'

for k, lang in enumerate(['en', 'es']):
    L = lambda en, es: (en, es)[k]
    d = D(dark(), L('Same models, another exam', 'Los mismos modelos, otro examen'),
          L('Opus 5.5 scores 58 on both versions. Kimi K3.1 Pro goes from 55 to 46.',
            'Opus 5.5 saca 58 en las dos versiones. Kimi K3.1 Pro baja de 55 a 46.'))
    groups = [
        (210, L('Index v4', 'Índice v4'), L('October 23', '23 de octubre'), 55),
        (530, L('Index v5', 'Índice v5'), L('October 27, 60% on private data', '27 de octubre, 60% con datos privados'), 46),
    ]
    for y, name, when, kimi in groups:
        d.text(80, y, name, 40, weight=700)
        d.text(300, y, when, 34)
        for i, (model, score, color) in enumerate([('Opus 5.5', 58, BLUE), ('Kimi K3.1 Pro', kimi, d.hot)]):
            at = y + 34 + i * 100
            d.text(80, at + 52, model, 34)
            d.box(380, at, score * 17, 76, stroke=color, fill=color, r=8)
            d.text(380 + score * 17 + 28, at + 54, str(score), 46, weight=700)
    d.text(80, 850, L('Artificial Analysis Intelligence Index. Higher is better.',
                      'Artificial Analysis Intelligence Index. Más es mejor.'), 32)
    d.save(OUT + lang)
