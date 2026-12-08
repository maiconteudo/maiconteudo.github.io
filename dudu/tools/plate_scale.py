#!/usr/bin/env python3
"""Calibra a escala métrica de um plate (zFoot) a partir de objetos de referência de altura conhecida.
uso: python3 plate_scale.py PASTA_PLATES nome far foot=fx,fy ref=px,py,h_px,Hm [ref=...]   (coordenadas em pixels do plate 1600x900)
Cada ref: ponto de contato com o chão (px,py), altura em pixels (h_px) e altura real em metros (Hm: porta 2,05 · carro 1,45 · mesa 0,75 · balcão 0,95 · banco (assento) 0,45).
Fórmula: Zr = f·Hm/h_px (f = 800/tan(hfov/2), hfov 62°); 1/z = 1/far + d·s  =>  s = (1/Zr − 1/far)/d_ref ;  zFoot = 1/(1/far + d_foot·s)."""
import sys,math,numpy as np
from PIL import Image
D,name,far=sys.argv[1],sys.argv[2],float(sys.argv[3])
d=np.asarray(Image.open(f'{D}/{name}_depth.png').convert('L'),dtype=np.float32)/255
f=800/math.tan(math.radians(31))
def dv(x,y):x,y=int(x),int(y);return float(np.median(d[max(0,y-8):y+9,max(0,x-8):x+9]))
fx,fy=[float(v) for v in [a for a in sys.argv[4:] if a.startswith('foot=')][0][5:].split(',')]
dF=dv(fx,fy);ss=[]
for a in sys.argv[4:]:
    if a.startswith('ref='):
        px,py,h,Hm=[float(v) for v in a[4:].split(',')];Zr=f*Hm/h;dr=dv(px,py);s=(1/Zr-1/far)/max(dr,.02);ss.append(s)
        print(f'  ref ({px:.0f},{py:.0f}) h={h:.0f}px Hm={Hm}  -> Zr={Zr:.1f} m   d_ref={dr:.3f}')
s=float(np.mean(ss));z=1/(1/far+dF*s)
print(f'{name}: d_foot={dF:.3f}  zFoot={z:.2f} m  (Dudu 1,70 m ocupa {1.7*f/z/900*100:.0f}% da altura do quadro)  far={far}')
