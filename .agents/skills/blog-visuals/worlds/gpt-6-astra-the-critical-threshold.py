"""ExploitBench with old flaws and with new ones. Run it from the root of the repository:

    PYTHONPATH=.agents/skills/blog-visuals/scripts python3 .agents/skills/blog-visuals/worlds/gpt-6-astra-the-critical-threshold.py
"""
from diagram import D, dark

OUT = 'public/images/blog/posts/gpt-6-astra-the-critical-threshold/exploitbench-'
BLUE = '#5E9DC4'

for k, lang in enumerate(['en', 'es']):
    L = lambda en, es: (en, es)[k]
    num = lambda n: str(n) if k == 0 else str(n).replace('.', ',')
    d = D(dark(), L('The perfect score, and the new questions', 'La nota perfecta y las preguntas nuevas'),
          L('On ExploitBench, GPT-5.6 Sol scores 78.5 and GPT-6 Astra 100. With flaws from June to August 2026, Sol scores 5.5 and Astra 39.',
            'En ExploitBench, GPT-5.6 Sol saca 78,5 y GPT-6 Astra 100. Con fallas de junio a agosto de 2026, Sol saca 5,5 y Astra 39.'))
    groups = [
        (210, 'ExploitBench', L('Known flaws, already public', 'Fallas conocidas, ya públicas'), 78.5, 100),
        (530, L('New version', 'Versión nueva'), L('20 flaws from June to August 2026', '20 fallas de junio a agosto de 2026'), 5.5, 39),
    ]
    for y, name, what, sol, astra in groups:
        d.text(80, y, name, 40, weight=700)
        d.text(400, y, what, 34)
        for i, (model, score, color) in enumerate([('GPT-5.6 Sol', sol, BLUE), ('GPT-6 Astra', astra, d.hot)]):
            at = y + 34 + i * 100
            d.text(80, at + 52, model, 34)
            d.box(400, at, score * 9.6, 76, stroke=color, fill=color, r=8)
            d.text(400 + score * 9.6 + 28, at + 54, num(score), 46, weight=700)
    d.text(80, 850, L('Without production filters. Data: OpenAI.', 'Sin los filtros de producción. Datos: OpenAI.'), 32)
    d.save(OUT + lang)
