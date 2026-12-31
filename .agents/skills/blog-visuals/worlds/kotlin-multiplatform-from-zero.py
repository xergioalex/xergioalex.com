"""What KMP shares and what stays native. Run it from the root of the repository:

    PYTHONPATH=.agents/skills/blog-visuals/scripts python3 .agents/skills/blog-visuals/worlds/kotlin-multiplatform-from-zero.py
"""
from diagram import D, dark

OUT = 'public/images/blog/posts/kotlin-multiplatform-from-zero/shared-and-native-'
DUSK = dark(bg='#2A1238', ink='#FFEBCB', hot='#FF8A3D', dim='#8B6BB0', pan='#3D1B52')

for k, lang in enumerate(['en', 'es']):
    L = lambda en, es: (en, es)[k]
    d = D(DUSK, L('Two apps, one mountain', 'Dos apps, una montaña'),
          L('Two native apps rest on one shared Kotlin module. Between them, an optional layer of shared interface.',
            'Dos apps nativas se apoyan en un módulo común de Kotlin. Entre ellas, una capa opcional de interfaz compartida.'))
    for x, name, ui in [(80, 'Android', 'Jetpack Compose'), (840, 'iOS', 'SwiftUI')]:
        d.box(x, 170, 680, 190)
        d.text(x + 40, 235, L(f'{name} app', f'App de {name}'), 44, weight=700)
        d.text(x + 40, 290, ui, 36, mono=True)
        d.text(x + 40, 336, L('Stays native', 'Se queda nativa'), 32)
        d.arrow(x + 340, 368, x + 340, 540, d.ink)
    d.box(80, 408, 1440, 86, d.hot, True, d.bg)
    d.text(800, 462, L('Optional: shared screens with Compose Multiplatform', 'Opcional: pantallas compartidas con Compose Multiplatform'), 34, 'middle')
    d.box(80, 550, 1440, 270, d.hot, sw=6)
    d.text(120, 615, L('Shared module, in Kotlin', 'Módulo compartido, en Kotlin'), 44, weight=700, fill=d.hot)
    items = L(['Models', 'Validations', 'Business rules', 'Network', 'Storage'],
              ['Modelos', 'Validaciones', 'Reglas de negocio', 'Red', 'Almacenamiento'])
    widths = L([190, 250, 290, 210, 200], [200, 250, 330, 120, 310])
    x = 120
    for t, w in zip(items, widths):
        d.box(x, 660, w, 80, fill=d.bg)
        d.text(x + w / 2, 711, t, 32, 'middle')
        x += w + 28
    d.text(120, 790, L('Written once', 'Se escribe una sola vez'), 32)
    d.save(OUT + lang)
