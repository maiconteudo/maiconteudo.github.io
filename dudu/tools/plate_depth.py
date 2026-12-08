import sys,os,time,numpy as np
from PIL import Image
import onnxruntime as ort
M,IM,OUT=sys.argv[1:4]
s=ort.InferenceSession(M,providers=['CPUExecutionProvider'])
names={'street':'6.webp','office':'7.webp','stage':'8.webp','livingroom':'9.webp','toyshop':'10.webp','kitchen':'11.webp'}
mean=np.array([0.485,0.456,0.406],dtype=np.float32);std=np.array([0.229,0.224,0.225],dtype=np.float32)
for k,f in names.items():
    t=time.time();im=Image.open(os.path.join(IM,f)).convert('RGB');W0,H0=im.size
    im.save(os.path.join(OUT,k+'.jpg'),quality=95)
    sc=518/min(W0,H0);W=max(14,round(W0*sc/14)*14);H=max(14,round(H0*sc/14)*14)
    a=(np.asarray(im.resize((W,H),Image.BICUBIC),dtype=np.float32)/255-mean)/std
    d=s.run(None,{'image':a.transpose(2,0,1)[None].astype(np.float32)})[0][0,0]
    d=np.asarray(Image.fromarray(d).resize((W0,H0),Image.BICUBIC))
    lo,hi=np.percentile(d,1),np.percentile(d,99);d=np.clip((d-lo)/(hi-lo),0,1)  # 1 = perto
    Image.fromarray((d*255).astype('uint8')).save(os.path.join(OUT,k+'_depth.png'))
    print(k,im.size,'%.1fs'%(time.time()-t))
