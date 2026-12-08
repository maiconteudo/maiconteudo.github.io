#!/usr/bin/env python3
"""Gera WAVs de voz SINTÉTICOS (só para testar a mixagem): stubwav.py script.json out_dir. Duração = estimativa do stubvoice."""
import json,re,sys,os,wave,numpy as np
S=json.load(open(sys.argv[1]));O=sys.argv[2];os.makedirs(O,exist_ok=True);SR=44100;rng=np.random.default_rng(3)
F0={'R':120,'D':150,'d':150,'N':210,'n':210,'M':105,'V':230,'Z':125,'E':180}
for i,r,t in S:
    clean=t.replace('*','');cps=13.0 if r in 'RdE' else 12.0
    dur=round(.25+len(clean)/cps+.12*len(re.findall(r'[.!?…]',clean)),2);n=int(SR*dur);tt=np.arange(n)/SR
    f0=F0.get(r,150);ph=2*np.pi*np.cumsum(f0*(1+.05*np.sin(2*np.pi*3.1*tt))+0*tt)/SR
    w=np.sin(ph)+.5*np.sin(2*ph)+.3*np.sin(3*ph)+.15*np.sin(5*ph)
    syl=max(2,int(dur*4.6));env=np.zeros(n)
    for k in range(syl):
        c=int((.05+(dur-.1)*(k+.5)/syl)*SR);m=int(SR*.09)
        for d in range(-m,m):
            if 0<=c+d<n:env[c+d]=max(env[c+d],np.cos(d/m*np.pi/2)**2*(.5+.5*rng.random()))
    x=w*env*.35+rng.standard_normal(n)*env*.02
    pcm=(np.clip(x,-.95,.95)*32767).astype(np.int16)
    with wave.open(os.path.join(O,i+'.wav'),'wb') as f:f.setnchannels(1);f.setsampwidth(2);f.setframerate(SR);f.writeframes(pcm.tobytes())
print('stubwav ok',len(S))
