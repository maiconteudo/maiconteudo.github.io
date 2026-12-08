import sys,glob
from PIL import Image
d,out=sys.argv[1],sys.argv[2];cols=int(sys.argv[3]) if len(sys.argv)>3 else 4
fs=sorted(glob.glob(d+'/t*.jpg'));ims=[Image.open(f) for f in fs];w,h=ims[0].size;sc=min(1,1000/ (w*1.0))
rows=(len(ims)+cols-1)//cols;tw,th=int(w*.62),int(h*.62)
S=Image.new('RGB',(tw*cols,th*rows))
for i,im in enumerate(ims):S.paste(im.resize((tw,th)),((i%cols)*tw,(i//cols)*th))
S.save(out,quality=84);print(len(ims),S.size,[f.split('/t')[-1][:-4] for f in fs])
