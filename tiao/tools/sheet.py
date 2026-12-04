import sys,glob
from PIL import Image
d,cols,crop=sys.argv[1],int(sys.argv[2]),sys.argv[3] if len(sys.argv)>3 else None
fs=sorted(glob.glob(d+'/s*.jpg'));ims=[Image.open(f) for f in fs]
if crop:
    x0,y0,x1,y1=[float(v) for v in crop.split(',')];W,H=ims[0].size;ims=[im.crop((int(x0*W),int(y0*H),int(x1*W),int(y1*H))) for im in ims]
w,h=ims[0].size;rows=(len(ims)+cols-1)//cols
S=Image.new('RGB',(cols*w,rows*h))
for i,im in enumerate(ims):S.paste(im,((i%cols)*w,(i//cols)*h))
S.save(sys.argv[4] if len(sys.argv)>4 else d+'.jpg',quality=88);print(S.size)
