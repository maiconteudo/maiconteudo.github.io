import sys,os,numpy as np,cv2
from PIL import Image
from scipy import ndimage as ndi
from rembg import remove,new_session
IM='/tmp/claude-0/-home-user-maiconteudo-github-io/2f53147f-3f5b-5578-9b90-ea14a63a6395/images/'
OUT=sys.argv[1]
names={24:'A01_arvore_natal_v1',25:'A01_arvore_natal_v2',26:'A01_arvore_natal_v3',27:'A03_sofa_3q',28:'A03_sofa_costas',29:'A03_sofa_frente',
30:'A04_poltrona_costas',31:'A04_poltrona_frente',32:'A04_poltrona_3q_costas',33:'A05_rack_frente',34:'A05_rack_3q',35:'A05_rack_costas',
36:'A06_tv_tubo_3q',37:'A06_tv_tubo_3q_dup',38:'A08_relogio_3q',39:'A08_relogio_frente',40:'A09_tapete_3q',41:'A09_tapete_topo',42:'A09_tapete_3q_longo'}
s=new_session('u2net')
def cut(path,defringe=False):
    im=Image.open(path).convert('RGB'); a=np.array(im)
    mn=a.min(2); mx=a.max(2)
    near=(mn>=236)&((mx.astype(int)-mn)<=22)
    ra=np.array(remove(im,session=s,only_mask=True)).astype(float)/255
    lab,n=ndi.label(near)
    border=set(np.unique(np.concatenate([lab[0],lab[-1],lab[:,0],lab[:,-1]])))-{0}
    bg=np.isin(lab,list(border))
    # gaps internos: regiões quase brancas que o rembg diz serem fundo
    holes=near&(ra<0.35)&~bg
    l2,n2=ndi.label(holes)
    if n2:
        sz=ndi.sum(holes,l2,range(1,n2+1))
        for i,z in enumerate(sz,1):
            if z>=10: bg|=(l2==i)
    # fundo branco verdadeiro preso entre galhos (não ligado à borda)
    tb=(mn>=247)&((mx.astype(int)-mn)<=8)&~bg
    l4,n4=ndi.label(tb)
    if n4:
        sz=ndi.sum(tb,l4,range(1,n4+1))
        for i,z in enumerate(sz,1):
            if z>=int(os.environ.get('HOLE','20')): bg|=(l4==i)
    fg=~bg
    # limpa ruído: maior componente + componentes grandes
    l3,n3=ndi.label(fg)
    if n3:
        sz=ndi.sum(fg,l3,range(1,n3+1)); keep=[i for i,z in enumerate(sz,1) if z>=0.03*sz.max()]
        fg=np.isin(l3,keep)
    if defringe:
        # manchas neutras claras cercadas de agulhas verdes = fundo visto entre galhos
        ai=a.astype(int); sat=mx.astype(int)-mn
        cand=(mn>=150)&(sat<=40)&fg
        lc,nc=ndi.label(cand)
        green=(ai[...,1]>ai[...,0]+6)&(ai[...,1]>ai[...,2]+6)
        k5=np.ones((5,5),np.uint8)
        for i in range(1,nc+1):
            m=(lc==i); z=int(m.sum())
            if z<12: continue
            ring=cv2.dilate(m.astype(np.uint8),k5).astype(bool)&~m&fg
            if ring.sum()==0: continue
            if green[ring].mean()>=0.45: fg&=~m
        for _ in range(3):
            band=fg&~cv2.erode(fg.astype(np.uint8),np.ones((5,5),np.uint8)).astype(bool)
            fg&=~(band&(mn>=205)&((mx.astype(int)-mn)<=28))
    al=cv2.GaussianBlur(cv2.erode(fg.astype(np.uint8),np.ones((3,3),np.uint8)).astype(np.float32),(0,0),0.8)
    # descontamina cor nas bordas
    solid=al>0.98
    d,idx=ndi.distance_transform_edt(~solid,return_indices=True)
    rgb=a.copy(); edge=~solid
    rgb[edge]=a[idx[0][edge],idx[1][edge]]
    out=np.dstack([rgb,(al*255).astype(np.uint8)])
    ys,xs=np.where(al>0.02); y0,y1,x0,x1=ys.min(),ys.max()+1,xs.min(),xs.max()+1
    return Image.fromarray(out[y0:y1,x0:x1],'RGBA')
res={}
for k,nm in names.items():
    if nm.endswith('_dup'): continue
    o=cut(IM+f'{k}.webp',defringe=nm.startswith('A01')); o.save(f'{OUT}/{nm}.png'); res[nm]=o.size; print(nm,o.size,flush=True)
