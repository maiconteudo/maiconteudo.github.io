import glob,os,json
import numpy as np
from PIL import Image,ImageDraw,ImageFont
D=os.path.dirname(os.path.abspath(__file__)) if '__file__' in globals() else '.'
os.makedirs('png',exist_ok=True)
fl=[f for f in glob.glob('/home/user/maiconteudo.github.io/dudu/engine/fonts/*') if f.lower().endswith(('.ttf','.otf'))]
def font(sz):
    for f in fl:
        if 'ordica' in f or 'Fredoka' in f or 'fredoka' in f:
            try:return ImageFont.truetype(f,sz)
            except Exception:pass
    for f in ['/usr/share/fonts/truetype/dejavu/DejaVuSans-Bold.ttf']:
        try:return ImageFont.truetype(f,sz)
        except Exception:pass
    return ImageFont.load_default()
def cut(n):
    W=np.asarray(Image.open(f'{n}_w.png').convert('RGB')).astype(float)/255
    K=np.asarray(Image.open(f'{n}_k.png').convert('RGB')).astype(float)/255
    a=np.clip(1-(W-K).mean(2),0,1)
    c=np.where(a[...,None]>0.004,K/np.maximum(a[...,None],0.004),0).clip(0,1)
    rgba=np.dstack([c,a]);return Image.fromarray((rgba*255+.5).astype('uint8'),'RGBA')
def bbox(im,th=8):
    a=np.asarray(im)[...,3];ys,xs=np.where(a>th);return xs.min(),ys.min(),xs.max()+1,ys.max()+1
names=sorted({f[:-6] for f in glob.glob('*_w.png')})
C={n:cut(n) for n in names}
for n,im in C.items():
    x0,y0,x1,y1=bbox(im);p=30
    im.crop((max(0,x0-p),max(0,y0-p),min(im.width,x1+p),min(im.height,y1+p))).save(f'png/{n}.png')
BG=(236,232,222,255)
def union(ns):
    bs=[bbox(C[n]) for n in ns];return min(b[0] for b in bs),min(b[1] for b in bs),max(b[2] for b in bs),max(b[3] for b in bs)
def sheet(ns,labels,out,title,cols,cw=None,pad=40,lab=46,ttl=76,top=1.0):
    x0,y0,x1,y1=union(ns);p=26;box=(max(0,x0-p),max(0,y0-p),min(1080,x1+p),min(1920,y1+p))
    if top<1.0:box=(box[0],box[1],box[2],int(box[1]+(box[3]-box[1])*top))
    tiles=[C[n].crop(box) for n in ns];tw,th=tiles[0].size
    s=cw/tw if cw else 1;tw2,th2=int(tw*s),int(th*s);rows=(len(ns)+cols-1)//cols
    W=cols*tw2+(cols+1)*pad;H=ttl+rows*(th2+lab+pad)+pad
    S=Image.new('RGBA',(W,H),BG);d=ImageDraw.Draw(S)
    d.text((pad,pad//2),title,font=font(52),fill=(30,30,40,255))
    for i,(t,l) in enumerate(zip(tiles,labels)):
        r,c=divmod(i,cols);x=pad+c*(tw2+pad);y=ttl+r*(th2+lab+pad)
        t=t.resize((tw2,th2),Image.LANCZOS);S.alpha_composite(t,(x,y))
        tb=d.textbbox((0,0),l,font=font(34));d.text((x+(tw2-(tb[2]-tb[0]))//2,y+th2+6),l,font=font(34),fill=(60,60,70,255))
    S.convert('RGB').save(out,quality=94) if out.endswith('.jpg') else S.save(out)
    print(out,S.size)
sheet(['dudu_front','dudu_3q_dir','dudu_perfil','dudu_costas','dudu_3q_esq'],['FRENTE','3/4 DIREITA','PERFIL','COSTAS','3/4 ESQUERDA'],'dudu_folha_turnaround.png','DUDU (adulto) — folha de personagem',5,cw=520)
sheet(['dudu_exp_sorriso','dudu_exp_susto','dudu_exp_preocupado','dudu_exp_irritado','dudu_exp_rindo','dudu_exp_deadpan'],['SORRISO','SUSTO','PREOCUPADO','IRRITADO','RINDO','DEADPAN'],'dudu_folha_expressoes.png','DUDU — expressões',3,cw=620,top=.58)
sheet(['dudu_pose_neutro','dudu_pose_susto','dudu_pose_ombros','dudu_pose_apontando'],['NEUTRO','SUSTO','DE OMBROS','APONTANDO'],'dudu_folha_poses.png','DUDU — poses de corpo',4,cw=600)
sheet(['dudu_pose_neutro','elenco_neide','elenco_seuze','elenco_vera','elenco_marcao'],['DUDU','DONA NEIDE (mãe)','SEU ZÉ','DRA. VERA','MARCÃO'],'elenco_folha.png','ELENCO — escala relativa',5,cw=520)
