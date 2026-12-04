import sys
from PIL import Image,ImageDraw
out=sys.argv[1];cols=int(sys.argv[2]);fs=sys.argv[3:]
ims=[Image.open(f).convert('RGB') for f in fs];w,h=ims[0].size;sc=min(1,640/w);w2,h2=int(w*sc),int(h*sc)
rows=(len(ims)+cols-1)//cols;o=Image.new('RGB',(cols*w2,rows*h2))
for i,im in enumerate(ims):
    im=im.resize((w2,h2));d=ImageDraw.Draw(im);d.rectangle([0,0,70,14],fill=(0,0,0));d.text((3,1),fs[i].split('/')[-1][1:-4],fill=(255,255,0));o.paste(im,((i%cols)*w2,(i//cols)*h2))
o.save(out,quality=85)
