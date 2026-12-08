#!/usr/bin/env python3
"""Embute um panorama (equirretangular parcial/360) para tools/panotest.js.
uso: python3 pano_prep.py SAIDA nome=img.png:hspan:vspan:fx:fy[:hemi:key[:sx,sz,len]] ...
  hspan/vspan = graus cobertos (360 nos panoramas que fecham; 180 nos parciais; vspan = hspan·altura/largura);
  fx,fy = pixel do CHÃO onde o Dudu pisa (frações 0..1); a distância sai da altura da câmera (1,55 m): d = 1,55/tan(elevação)."""
import sys,os,json,base64
from PIL import Image
OUT=sys.argv[1];os.makedirs(OUT,exist_ok=True)
for spec in sys.argv[2:]:
    name,rest=spec.split('=',1);pr=rest.split(':');f=pr[0];hs,vs,fx,fy=[float(v) for v in pr[1:5]]
    hemi=int(pr[5],16) if len(pr)>5 else 0xffcf9e;key=int(pr[6],16) if len(pr)>6 else 0xffc58a
    shadow=[float(v) for v in pr[7].split(',')] if len(pr)>7 else None
    im=Image.open(f).convert('RGB');w,h=im.size;im.save(f'{OUT}/{name}.jpg',quality=94)
    yaw=(fx-.5)*hs;elev=(.5-fy)*vs
    d={'img':'data:image/jpeg;base64,'+base64.b64encode(open(f'{OUT}/{name}.jpg','rb').read()).decode(),'w':w,'h':h,'hspan':hs,'vspan':vs,'yaw0':yaw,'elev0':elev,'hemi':hemi,'key':key,'shadow':shadow}
    open(f'{OUT}/pano_{name}.js','w').write('window.PANO=%s;'%json.dumps(d));print(name,(w,h),'Dudu em yaw %.1f° elev %.1f° → d=%.2f m'%(yaw,elev,1.55/__import__('math').tan(__import__('math').radians(-elev))))
