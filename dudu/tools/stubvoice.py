#!/usr/bin/env python3
"""Gera voice.js PROVISÓRIO (durações estimadas + envelope/visemas sintéticos) a partir de script.json.
Serve só para montar/testar cenas antes das vozes reais (Speko). Uso: stubvoice.py DIR_EP10"""
import json,re,sys,random,os
D=sys.argv[1]
S=json.load(open(os.path.join(D,'script.json')))
durs={};env={};vis={}
for i,r,t in S:
    clean=t.replace('*','')
    cps=13.0 if r in 'RdE' else 12.0
    dur=round(.25+len(clean)/cps+.12*len(re.findall(r'[.!?…]',clean)),2)
    rnd=random.Random(hash(i)&0xffff)
    n=int(dur*30)+1;e=[0]*n
    words=clean.split();tot=sum(max(1,len(re.findall(r'[aeiouáàâãéêíóôõúü]+',w.lower()))) for w in words)
    t0=.05;span=dur-.2;k=0
    for w in words:
        sy=max(1,len(re.findall(r'[aeiouáàâãéêíóôõúü]+',w.lower())))
        for s in range(sy):
            c=int((t0+span*(k+.5)/tot)*30);amp=rnd.randint(24,56)
            for d in(-2,-1,0,1,2):
                if 0<=c+d<n:e[c+d]=max(e[c+d],int(amp*(1-abs(d)*.28)))
            k+=1
        if re.search(r'[.!?…,]$',w):k+=.6
    env[i]=e
    vis[i]=[[int(min(100,x*1.6)),55,1 if x>38 else 0] for x in e]
    durs[i]=dur
sc={i:t for i,r,t in S}
open(os.path.join(D,'voice.js'),'w').write('const VOICE_STUB=true;const VOICE='+json.dumps({'durs':durs,'env':env,'vis':vis},separators=(',',':'))+';\nconst SCRIPT='+json.dumps(sc,ensure_ascii=False)+';\n')
print('stub ok:',len(durs),'falas, fala total',round(sum(durs.values())),'s')
