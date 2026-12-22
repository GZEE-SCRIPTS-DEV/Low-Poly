#!/usr/bin/env python3
"""Gera index.html autossuficiente a partir de template.html + modulos."""
import base64, os, re, sys

ROOT = os.path.dirname(os.path.abspath(__file__))
MODULES = [
    'world/core.js', 'world/terrain.js', 'world/roads.js', 'world/buildings.js', 'world/cityglb.js',
    'world/airport.js', 'world/scenery.js', 'world/expansion.js', 'world/models3d.js', 'world/military.js',
    'world/environment.js', 'world/weather.js',
    'main.js', 'vehicles.js', 'systems.js', 'world/coast-traffic.js', 'world/aviation.js', 'world/life.js',
    'ui/core.js', 'ui/map.js', 'ui/hud-editor.js', 'ui/lowgram.js', 'ui/lowzap.js', 'ui/internet.js',
    'story/northvale.js', 'story/cinematics.js', 'story/campaign.js',
    'story/characters.js', 'story/actors.js', 'ui/save.js',
]

def read(p):
    with open(os.path.join(ROOT, p), encoding='utf-8') as f:
        return f.read()

def main():
    tpl = read('template.html')
    css = read('style.css')
    errors = read('errors.js')
    gltf = read('vendor/GLTFLoader.js')
    three = read('vendor/three.full.js').encode('utf-8')
    b64 = base64.b64encode(three).decode('ascii')
    parts = []
    for f in MODULES:
        src = read(f).replace('</script>', '<\\/script>')
        parts.append('<script>\n' + src + '\n</script>')
    scripts_html = '\n'.join(parts)
    markers = [m.start() for m in re.finditer(r'<script>/\*__MODULE__\*/</script>', tpl)]
    if not markers:
        sys.exit('template sem marcadores de modulo')
    if len(markers) != len(MODULES):
        sys.exit('template tem %d marcadores, mas MODULES tem %d' % (len(markers), len(MODULES)))
    out = []
    last = 0
    for i, pos in enumerate(markers):
        out.append(tpl[last:pos])
        out.append('<script>\n' + read(MODULES[i]) + '\n</script>')
        last = pos + len('<script>/*__MODULE__*/</script>')
    out.append(tpl[last:])
    html = ''.join(out)
    html = html.replace('<style>/*__STYLE__*/</style>', '<style>\n' + css + '\n</style>')
    html = html.replace('<script>/*__ERRORS__*/</script>', '<script>' + errors + '</script>')
    html = html.replace('<script>/*__GLTF__*/</script>', '<script>\n' + gltf + '\n</script>')
    html = html.replace('<script>/*__THREE__*/</script>', '<script src="data:application/javascript;base64,' + b64 + '"></script>')
    with open(os.path.join(ROOT, 'index.html'), 'w', encoding='utf-8') as f:
        f.write(html)
    print('index.html gerado:', len(html), 'bytes,', len(MODULES), 'modulos')

if __name__ == '__main__':
    main()
