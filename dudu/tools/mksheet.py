import sys,glob
from PIL import Image
d=sys.argv[1];cols=int(sys.argv[2]) if len(sys.argv)>2 else 4;sc=float(sys.argv[3]) if len(sys.argv)>3 else .5
fs=sorted(glob.glob(d+"/t*.jpg"),key=lambda f:float(f.split('/t')[-1][:-4]))
ims=[Image.open(f).convert("RGB") for f in fs]
w,h=ims[0].size
rows=(len(ims)+cols-1)//cols
sh=Image.new("RGB",(w*cols,h*rows),(20,16,26))
for i,im in enumerate(ims): sh.paste(im,((i%cols)*w,(i//cols)*h))
sh=sh.resize((int(sh.width*sc),int(sh.height*sc)));sh.save(d+"/sheet.jpg",quality=86);print(sh.size,[f.split('/t')[-1][:-4] for f in fs])
