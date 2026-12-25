"""The gap between Mythos 5.1 and Fable 5.1 at each effort level. Run it from the root of the repository:

    PYTHONPATH=.agents/skills/blog-visuals/scripts python3 .agents/skills/blog-visuals/worlds/claude-fable-5-1-back-in-the-race.py
"""
from diagram import D, dark

OUT = 'public/images/blog/posts/claude-fable-5-1-back-in-the-race/leash-'

for k, lang in enumerate(['en', 'es']):
    L = lambda en, es: (en, es)[k]
    num = lambda n: f'{n:.1f}' if k == 0 else f'{n:.1f}'.replace('.', ',')
    d = D(dark(), L('What does the leash cost?', '¿Cuánto cuesta la correa?'),
          L('Points that Mythos 5.1 is ahead of Fable 5.1 on Terminal-Bench 4.0 at five effort levels.',
            'Puntos de ventaja de Mythos 5.1 sobre Fable 5.1 en Terminal-Bench 4.0 en cinco niveles de esfuerzo.'))
    d.text(80, 172, L('Points that Mythos 5.1 is ahead of Fable 5.1, by effort level',
                      'Puntos de ventaja de Mythos 5.1 sobre Fable 5.1, por nivel de esfuerzo'), 34)
    base = 740
    d.path(f'M80 {base}H1520', d.dim, 4)
    levels = [(L('Low', 'Bajo'), 1.5), (L('Medium', 'Medio'), 3.3), (L('High', 'Alto'), 7.7),
              (L('Very high', 'Muy alto'), 8.4), (L('Maximum', 'Máximo'), 5.1)]
    for i, (name, gap) in enumerate(levels):
        x, h = 130 + i * 285, gap * 52
        d.box(x, base - h, 200, h, stroke=d.hot, fill=d.hot, r=6)
        d.text(x + 100, base - h - 22, num(gap), 46, 'middle', weight=700)
        d.text(x + 100, base + 50, name, 36, 'middle')
    d.text(80, 850, L('Terminal-Bench 4.0. Same model, different filters.',
                      'Terminal-Bench 4.0. El mismo modelo, distintos filtros.'), 32)
    d.save(OUT + lang)
