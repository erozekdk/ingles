#!/usr/bin/env python3
"""Tabla única de vocabulario: una fila por id, una columna por idioma.
Uso: tabla_unica.py construir | cobertura
Fuentes: /tmp/vx_dump.json (volcar_vocab.js) + herramientas/i18n/idiomas/<lang>.json (v)."""
import json,glob,os,sys
R=os.path.dirname(os.path.abspath(__file__))
I=os.path.join(R,'..','i18n','idiomas')
OUT=os.path.join(R,'tabla_vocab.json')
def construir():
    d=json.load(open('/tmp/vx_dump.json'))
    notas=d['notas']
    langs={}
    for p in glob.glob(I+'/*.json'):
        l=os.path.basename(p)[:-5]; v=json.load(open(p)).get('v',{})
        if v: langs[l]=v
    filas=[]
    for r in d['vx']:
        f={'id':r['id'],'nivel':r['nivel'],'tipo':r['tipo'],'cat':r['cat'],
           'en':{'w':r['en'],'ex':r['exEn'],'n':r['extra'] if False else ''},
           'es':{'w':r['es'],'ex':r['exEs'],'n':r['extra']}}
        if r['id'] in notas: f['es']['nota_en']=notas[r['id']]
        for l,v in langs.items():
            if r['id'] in v:
                w,ex,n=v[r['id']]; f[l]={'w':w,'ex':ex,'n':n}
        filas.append(f)
    json.dump({'langs':['en','es']+sorted(langs),'filas':filas},open(OUT,'w'),ensure_ascii=False,separators=(',',':'))
    print('filas',len(filas),'idiomas',['en','es']+sorted(langs))
def cobertura():
    t=json.load(open(OUT)); n=len(t['filas'])
    for l in t['langs']:
        c=sum(1 for f in t['filas'] if l in f and f[l]['w'])
        print(l,c,'/',n)
{'construir':construir,'cobertura':cobertura}[sys.argv[1]]()
