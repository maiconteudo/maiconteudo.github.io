#!/usr/bin/env python3
"""Prepara um plate (imagem de cenário + profundidade + fundo) para tools/platetest.js.
uso: python3 -I plate_prep.py MODELO.onnx SAIDA nome=imagem.png:fx:fy:zFoot:far[:hemi_hex:key_hex[:sx,sz,len]]  (sx,sz = direção da sombra no chão; len = comprimento relativo) ...  (zFoot e far: ver plate_scale.py)
  fx,fy = ponto do chão (fração 0..1 da imagem) onde o Dudu pisa; zFoot = distância dele da câmera em metros (calibrada com plate_scale.py); far = distância (m) do ponto mais distante do plate
Saída em SAIDA/: nome.jpg (16:9, 1600×900), nome_depth.png (1 = perto), nome_bg.jpg (desfocado p/ buracos), plate_nome.js (data URIs + foot)."""
import sys,os,base64,json,numpy as np
from PIL import Image,ImageFilter
import onnxruntime as ort,cv2
def guided(I,p,r=10,eps=2e-3):
    # filtro guiado (He et al.): alinha as bordas do mapa de profundidade às bordas da imagem (poste fino, planta, móvel)
    b=lambda x:cv2.boxFilter(x,-1,(2*r+1,2*r+1))
    mI,mp=b(I),b(p);cIp=b(I*p)-mI*mp;vI=b(I*I)-mI*mI;a=cIp/(vI+eps);bb=mp-a*mI
    return b(a)*I+b(bb)
M,OUT=sys.argv[1:3];os.makedirs(OUT,exist_ok=True)
s=ort.InferenceSession(M,providers=['CPUExecutionProvider'])
mean=np.array([0.485,0.456,0.406],dtype=np.float32);std=np.array([0.229,0.224,0.225],dtype=np.float32)
def uri(p,mime):return 'data:%s;base64,%s'%(mime,base64.b64encode(open(p,'rb').read()).decode())
for spec in sys.argv[3:]:
    name,rest=spec.split('=',1);parts=rest.split(':');f=parts[0];fx,fy,zf=float(parts[1]),float(parts[2]),float(parts[3])
    far=float(parts[4]);hemi=int(parts[5],16) if len(parts)>5 else 0xffcf9e;key=int(parts[6],16) if len(parts)>6 else 0xffc58a;shadow=[float(v) for v in parts[7].split(',')] if len(parts)>7 else None
    im=Image.open(f).convert('RGB');w,h=im.size
    if w*9!=h*16:  # recorta para 16:9, preservando o chão (corta mais o teto)
        nh=round(w*9/16)
        if nh<=h:ex=h-nh;y0=int(ex*.65);im=im.crop((0,y0,w,y0+nh))
        else:nw=round(h*16/9);x0=(w-nw)//2;im=im.crop((x0,0,x0+nw,h))  # imagem mais larga que 16:9 (ex.: 1376×768): corta as laterais
    im=im.resize((1600,900),Image.LANCZOS).filter(ImageFilter.UnsharpMask(radius=2,percent=60,threshold=2))
    PAD=.08;pw,ph=int(1600*PAD),int(900*PAD)  # margem de 8% por reflexão, para o giro de câmera não mostrar a borda do plate
    im=Image.fromarray(cv2.copyMakeBorder(np.asarray(im),ph,ph,pw,pw,cv2.BORDER_REFLECT_101))
    W0,H0=im.size;im.save(f'{OUT}/{name}.jpg',quality=93)
    sc=518/min(W0,H0);W=max(14,round(W0*sc/14)*14);H=max(14,round(H0*sc/14)*14)
    a=(np.asarray(im.resize((W,H),Image.BICUBIC),dtype=np.float32)/255-mean)/std
    d=s.run(None,{'image':a.transpose(2,0,1)[None].astype(np.float32)})[0][0,0]
    d=np.asarray(Image.fromarray(d).resize((W0,H0),Image.BICUBIC));lo,hi=np.percentile(d,1),np.percentile(d,99);d=np.clip((d-lo)/(hi-lo),0,1)
    g=np.asarray(im.convert('L'),dtype=np.float32)/255;d=np.clip(guided(g,d.astype(np.float32)),0,1)
    Image.fromarray((d*255).astype('uint8')).save(f'{OUT}/{name}_depth.png')
    im.filter(ImageFilter.GaussianBlur(26)).save(f'{OUT}/{name}_bg.jpg',quality=85)
    px,py=int(pw+fx*1600),int(ph+fy*900);dF=float(np.median(d[py-6:py+7,px-6:px+7]))
    foot={'fx':px,'fy':py,'dFoot':max(.05,dF),'zFoot':zf,'far':far,'pad':PAD,'shadow':shadow,'hemi':[hemi],'key':[key]}
    open(f'{OUT}/plate_{name}.js','w').write('window.PLATE=%s;'%json.dumps({'img':uri(f'{OUT}/{name}.jpg','image/jpeg'),'depth':uri(f'{OUT}/{name}_depth.png','image/png'),'bg':uri(f'{OUT}/{name}_bg.jpg','image/jpeg'),'w':W0,'h':H0,'foot':foot}))
    print(name,(W0,H0),'dFoot=%.3f'%dF,'zFoot',zf)
