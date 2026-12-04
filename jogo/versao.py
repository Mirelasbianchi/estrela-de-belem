# Marca todos os arquivos do jogo com uma versão nova (?v=...) no index.html.
# Rode antes de publicar: python jogo/versao.py
# Assim o celular nunca mistura arquivos antigos (guardados no cache) com arquivos novos.
import io, os, re, time

AQUI = os.path.dirname(os.path.abspath(__file__))
HTML = os.path.join(AQUI, 'index.html')
v = time.strftime('%Y%m%d%H%M%S')

arquivos = sorted(
    os.path.relpath(os.path.join(d, f), AQUI).replace(os.sep, '/')
    for d, _, fs in os.walk(os.path.join(AQUI, 'js')) for f in fs if f.endswith('.js')
)
linhas = [
    '  "three": "https://cdn.jsdelivr.net/npm/three@0.160.0/build/three.module.js"',
    '  "three/addons/": "https://cdn.jsdelivr.net/npm/three@0.160.0/examples/jsm/"',
] + [f'  "./{a}": "./{a}?v={v}"' for a in arquivos]
mapa = '<script type="importmap">\n{ "imports": {\n' + ',\n'.join(linhas) + '\n} }\n</script>'

s = io.open(HTML, encoding='utf-8').read()
s = re.sub(r'<script type="importmap">.*?</script>', lambda _: mapa, s, flags=re.S)
s = re.sub(r'href="css/style\.css(\?v=\d+)?"', f'href="css/style.css?v={v}"', s)
s = re.sub(r'src="js/main\.js(\?v=\d+)?"', f'src="./js/main.js?v={v}"', s)
s = re.sub(r'src="\./js/main\.js(\?v=\d+)?"', f'src="./js/main.js?v={v}"', s)
io.open(HTML, 'w', encoding='utf-8', newline='').write(s)
print('versão', v, '-', len(arquivos), 'arquivos')
