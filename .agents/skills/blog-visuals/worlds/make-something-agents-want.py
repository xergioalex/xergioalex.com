"""The diagram of visits against purchases. Run it from the root of the repository:

    PYTHONPATH=.agents/skills/blog-visuals/scripts python3 .agents/skills/blog-visuals/worlds/make-something-agents-want.py
"""
from diagram import D, dark

OUT = 'public/images/blog/posts/make-something-agents-want/diagram-visits-vs-purchases-'
MARKET = dark(bg='#0D1B2E', ink='#F6E9D2', hot='#F47B20', dim='#7D90A8', pan='#1C304A')
X, WIDTH = 80, 1440

for k, lang in enumerate(['en', 'es']):
    L = lambda en, es: (en, es)[k]
    d = D(MARKET, L('They look a lot and buy a little', 'Miran mucho, compran poco'),
          L('Three bars from zero to one hundred percent: nearly a third of visits, 0.4% of transactions, 0.2% of value.',
            'Tres barras de cero a cien por ciento: cerca de un tercio de las visitas, 0,4% de las transacciones, 0,2% del valor.'))
    rows = [
        (100 / 3, L('nearly 1/3', 'cerca de 1/3'), L('Visits to brand websites that are not human', 'Visitas a sitios de marcas que no son humanas'),
         L('Salesforce, Cyber Week 2026', 'Salesforce, Cyber Week 2026')),
        (0.4, L('0.4%', '0,4%'), L('Online transactions made by agents', 'Transacciones en línea hechas por agentes'),
         L('Bain, global e-commerce', 'Bain, comercio electrónico mundial')),
        (0.2, L('0.2%', '0,2%'), L('Online sales value from agents', 'Valor de las ventas hechas por agentes'),
         L('Bain, global e-commerce', 'Bain, comercio electrónico mundial')),
    ]
    for i, (value, label, name, source) in enumerate(rows):
        y = 200 + i * 212
        d.text(X, y, name, 38, weight=700)
        d.text(X + WIDTH, y, source, 30, 'end', fill='#B9C6D6')
        d.box(X, y + 26, WIDTH, 84, r=0, sw=0)
        bar = WIDTH * value / 100
        d.box(X, y + 26, bar, 84, stroke=MARKET['hot'], fill=MARKET['hot'], r=0, sw=0)
        d.text(X + bar + 24, y + 85, label, 48, weight=700)
    d.text(X, 850, L('Each full bar is 100%.', 'Cada barra completa es el 100%.'), 32)
    d.save(OUT + lang)
