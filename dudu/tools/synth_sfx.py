import json,sys,numpy as np,wave
SR=44100;dur=float(sys.argv[2]);ev=json.load(open(sys.argv[1]))
out=np.zeros(int(SR*dur)+SR)
def tone(f0,f1,d,typ='sine',vol=.2,fall=6):
    n=int(SR*d);t=np.arange(n)/SR;f=f0*(f1/f0)**(t/d);ph=2*np.pi*np.cumsum(f)/SR
    w=np.sin(ph) if typ=='sine' else (2*((ph/(2*np.pi))%1)-1 if typ=='saw' else np.sign(np.sin(ph)))
    env=np.exp(-fall*t/d)*np.minimum(1,t*200);return w*env*vol
def noise(d,vol=.2,lo=1):
    n=int(SR*d);t=np.arange(n)/SR;x=np.random.randn(n);k=int(lo);x=np.convolve(x,np.ones(k)/k,'same') if k>1 else x
    return x*np.exp(-5*t/d)*vol
def mix(*xs):
    n=max(len(x) for x in xs);o=np.zeros(n)
    for x in xs:o[:len(x)]+=x
    return o
def add(t0,x):
    i=int(t0*SR);out[i:i+len(x)]+=x[:len(out)-i]
for name,t in ev:
    if name=='whoosh': add(t,noise(.45,.3,25))
    elif name=='boing': add(t,tone(180,520,.35,'sine',.35,4))
    elif name=='thud': add(t,mix(tone(120,40,.3,'sine',.7,5),tone(260,60,.12,'square',.12,8),noise(.15,.25,8)))
    elif name=='pop': add(t,tone(500,900,.09,'sine',.35,5))
    elif name=='ding': add(t,mix(tone(880,880,.5,'sine',.3,4),tone(1320,1320,.6,'sine',.2,4)))
    elif name=='slip': add(t,tone(900,200,.45,'saw',.15,3))
# soft bed: simple bouncy bass+chime loop (royalty-free, generated)
bpm=112;beat=60/bpm;notes=[262,330,392,330,294,349,440,349]
for b in range(int(dur/beat)+1):
    f=notes[b%8]/2;add(b*beat,tone(f,f,beat*.9,'sine',.07,3))
    if b%2==1: add(b*beat,tone(notes[b%8]*2,notes[b%8]*2,.25,'sine',.025,5))
m=np.max(np.abs(out));out=out/m*.8 if m>0 else out
w=wave.open(sys.argv[3],'wb');w.setnchannels(1);w.setsampwidth(2);w.setframerate(SR);w.writeframes((out[:int(SR*dur)]*32767).astype(np.int16).tobytes());w.close()
print('audio ok')
