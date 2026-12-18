#!/usr/bin/env python3
"""Fonora · herramientas de traducción.
Catálogo único de textos con ids estables (catalogo.json) + un archivo por idioma (idiomas/<id>.json).
Los archivos que lee la app (i18n/<id>.js y contenido/<id>.js) se GENERAN con 'construir'.

  python fonora_i18n.py migrar            (una sola vez: pasa los diccionarios actuales a ids)
  python fonora_i18n.py construir [id…]   (genera i18n/ y contenido/ ; -o carpeta para probar)
  python fonora_i18n.py cobertura         (qué falta por idioma)
  python fonora_i18n.py pendientes ID TIPO [N]   (saca lotes de N textos sin traducir o desactualizados)
  python fonora_i18n.py aplicar ID lote.json     (mete las traducciones de un lote)
  python fonora_i18n.py editar ID_TEXTO 'nuevo texto'   (cambia un original conservando su id)
TIPO: u = interfaz · m = curso de inglés (original en español) · e = curso de español (original en inglés)
"""
import sys, os, json, hashlib, subprocess, re
AQUI = os.path.dirname(os.path.abspath(__file__))
RAIZ = os.path.abspath(os.path.join(AQUI, '..', '..'))
CAT = os.path.join(AQUI, 'catalogo.json')
IDI = os.path.join(AQUI, 'idiomas')
LOTES = os.path.join(AQUI, 'lotes')
TIPOS = ('u', 'm', 'e')

def h8(s): return hashlib.sha1(s.encode('utf8')).hexdigest()[:8]
def cargar(p, d=None):
    return json.load(open(p, encoding='utf8')) if os.path.exists(p) else (d if d is not None else {})
def guardar(p, o):
    os.makedirs(os.path.dirname(p), exist_ok=True)
    json.dump(o, open(p, 'w', encoding='utf8'), ensure_ascii=False, indent=0, separators=(',', ':'))
def volcar(ruta, idl):
    r = subprocess.run(['node', os.path.join(AQUI, 'volcar.js'), ruta, idl], capture_output=True, text=True)
    return json.loads(r.stdout) if r.returncode == 0 and r.stdout else None
def idiomas_ui():
    t = open(os.path.join(RAIZ, 'i18n.js'), encoding='utf8').read()
    m = re.search(r'IDIOMAS_UI=\[(.*?)\];', t, re.S)
    return [x for x in re.findall(r"id:'(\w+)'", m.group(1)) if x != 'es']

def nuevo_id(cat, tipo, src):
    i = tipo + '_' + h8(src)
    n = 8
    while i in cat[tipo] and cat[tipo][i] != src:
        n += 2; i = tipo + '_' + hashlib.sha1(src.encode('utf8')).hexdigest()[:n]
    return i

def migrar():
    cat = cargar(CAT, {t: {} for t in TIPOS}); inv = {t: {v: k for k, v in cat[t].items()} for t in TIPOS}
    def alta(tipo, src):
        if src in inv[tipo]: return inv[tipo][src]
        i = nuevo_id(cat, tipo, src); cat[tipo][i] = src; inv[tipo][src] = i; return i
    langs = {}
    for f in sorted(os.listdir(os.path.join(RAIZ, 'i18n'))):
        if not f.endswith('.js'): continue
        l = f[:-3]; d = volcar(os.path.join(RAIZ, 'i18n', f), l)
        langs[l] = {'u': {}, 'm': {}, 'e': {}, 'v': {}, 'x': {}}
        for k, v in d.items():
            if k.startswith('__') or not isinstance(v, str): langs[l]['x'][k] = v
            else:
                i = alta('u', k); langs[l]['u'][i] = [v, h8(k)]
    for f in sorted(os.listdir(os.path.join(RAIZ, 'contenido'))):
        if not f.endswith('.js'): continue
        l = f[:-3]; d = volcar(os.path.join(RAIZ, 'contenido', f), l)
        langs.setdefault(l, {'u': {}, 'm': {}, 'e': {}, 'v': {}, 'x': {}})
        for t in ('m', 'e'):
            for k, v in (d.get(t) or {}).items():
                langs[l][t][alta(t, k)] = [v, h8(k)]
        langs[l]['v'] = d.get('v') or {}
        for k in d:
            if k not in ('m', 'e', 'v'): langs[l]['x']['cont_' + k] = d[k]
    guardar(CAT, cat)
    for l, o in langs.items(): guardar(os.path.join(IDI, l + '.json'), o)
    print('catálogo:', {t: len(cat[t]) for t in TIPOS}, '· idiomas:', ', '.join(sorted(langs)))

def js_dict(o): return json.dumps(o, ensure_ascii=False)

def construir(args):
    salida = RAIZ
    if '-o' in args:
        k = args.index('-o'); salida = args[k + 1]; args = args[:k] + args[k + 2:]
    cat = cargar(CAT)
    ls = args or sorted(f[:-5] for f in os.listdir(IDI) if f.endswith('.json'))
    for l in ls:
        o = cargar(os.path.join(IDI, l + '.json'))
        if not o: print('sin datos:', l); continue
        d = {}
        for i, (t, h) in o['u'].items():
            if i in cat['u']: d[cat['u'][i]] = t
        d.update({k: v for k, v in o['x'].items() if not k.startswith('cont_')})
        os.makedirs(os.path.join(salida, 'i18n'), exist_ok=True)
        cab = '/* Fonora · generado por herramientas/i18n (no editar a mano) */\nwindow.I18N=window.I18N||{};\nwindow.I18N.%s=' % l
        open(os.path.join(salida, 'i18n', l + '.js'), 'w', encoding='utf8').write(cab + js_dict(d) + ';\n')
        if o['m'] or o['e'] or o['v']:
            c = {'m': {cat['m'][i]: t for i, (t, h) in o['m'].items() if i in cat['m']},
                 'v': o['v'],
                 'e': {cat['e'][i]: t for i, (t, h) in o['e'].items() if i in cat['e']}}
            os.makedirs(os.path.join(salida, 'contenido'), exist_ok=True)
            open(os.path.join(salida, 'contenido', l + '.js'), 'w', encoding='utf8').write(
                'window.CONT=window.CONT||{};\nCONT.%s=%s;\n' % (l, js_dict(c)))
    print('construido en', salida, '·', len(ls), 'idiomas')

def estado(cat, o, t):
    ok = rev = 0
    for i, src in cat[t].items():
        r = o[t].get(i)
        if r is None: continue
        if r[1] != h8(src): rev += 1
        else: ok += 1
    return ok, rev, len(cat[t])

def cobertura():
    cat = cargar(CAT)
    print('%-5s %-18s %-18s %-18s %s' % ('idioma', 'interfaz (u)', 'curso EN (m)', 'curso ES (e)', 'palabras (v)'))
    for l in idiomas_ui():
        o = cargar(os.path.join(IDI, l + '.json'), {'u': {}, 'm': {}, 'e': {}, 'v': {}})
        fila = []
        for t in TIPOS:
            ok, rev, tot = estado(cat, o, t)
            fila.append('%d/%d%s' % (ok, tot, ' (+%d rev)' % rev if rev else ''))
        print('%-6s %-18s %-18s %-18s %d' % (l, fila[0], fila[1], fila[2], len(o['v'])))

def pendientes(l, t, n=150):
    cat = cargar(CAT); o = cargar(os.path.join(IDI, l + '.json'), {'u': {}, 'm': {}, 'e': {}, 'v': {}, 'x': {}})
    lista = []
    for i, src in cat[t].items():
        r = o[t].get(i)
        if r is None or r[1] != h8(src): lista.append({'id': i, 'src': src, 'antes': (r[0] if r else None)})
    os.makedirs(LOTES, exist_ok=True)
    for k in range(0, len(lista), n):
        guardar(os.path.join(LOTES, '%s_%s_%03d.json' % (l, t, k // n)), lista[k:k + n])
    print(len(lista), 'pendientes ->', (len(lista) + n - 1) // n, 'lotes en', LOTES)

def aplicar(l, ruta):
    cat = cargar(CAT); p = os.path.join(IDI, l + '.json')
    o = cargar(p, {'u': {}, 'm': {}, 'e': {}, 'v': {}, 'x': {}})
    nuevos = cargar(ruta); n = 0
    for i, t in nuevos.items():
        tipo = i[0]
        if tipo not in TIPOS or i not in cat[tipo]: print('id desconocido:', i); continue
        o[tipo][i] = [t, h8(cat[tipo][i])]; n += 1
    guardar(p, o); print(n, 'traducciones aplicadas a', l)

def editar(i, texto):
    cat = cargar(CAT)
    if i[0] not in TIPOS or i not in cat[i[0]]: print('id desconocido'); return
    cat[i[0]][i] = texto; guardar(CAT, cat); print('original cambiado; las traducciones de', i, 'quedan «a revisar»')

if __name__ == '__main__':
    a = sys.argv[1:]
    if not a: print(__doc__)
    elif a[0] == 'migrar': migrar()
    elif a[0] == 'construir': construir(a[1:])
    elif a[0] == 'cobertura': cobertura()
    elif a[0] == 'pendientes': pendientes(a[1], a[2], int(a[3]) if len(a) > 3 else 150)
    elif a[0] == 'aplicar': aplicar(a[1], a[2])
    elif a[0] == 'editar': editar(a[1], a[2])
    else: print(__doc__)
