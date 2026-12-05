# Gera a trilha de efeitos/blips a partir de timeline.json: python3 audio.py saida.wav
import json,sys,wave,numpy as np
TL=json.load(open('timeline.json'));SR=44100;N=int((TL['dur']+.5)*SR);out=np.zeros(N,dtype=np.float64)
rng=np.random.default_rng(4)
def put(t,x,v=1.0):
    i=int(t*SR);j=min(N,i+len(x))
    if i<N and j>i:out[i:j]+=x[:j-i]*v
def tt(d):return np.arange(int(d*SR))/SR
def lp(x,a):
    y=np.zeros_like(x);s=0.0
    for k in range(len(x)):s+=a*(x[k]-s);y[k]=s
    return y
def whoosh(d=1.3):
    t=tt(d);n=rng.standard_normal(len(t));env=np.sin(np.pi*t/d)**2;return lp(n,.08)*env*3.2
def ding(f,d=.9):
    t=tt(d);return (np.sin(2*np.pi*f*t)+.4*np.sin(2*np.pi*f*2.7*t))*np.exp(-t*5)*.6
def clep(d=.25):
    t=tt(d);n=rng.standard_normal(len(t))*np.exp(-t*70);return n*.7+np.sin(2*np.pi*(700-1800*t)*t)*np.exp(-t*30)*.8
def door(d=.9):
    t=tt(d);n=lp(rng.standard_normal(len(t)),.03)*3;f=140+120*np.sin(2*np.pi*3*t);return n*np.exp(-t*3)*.6+np.sin(2*np.pi*f*t)*np.exp(-t*4)*.3
def bark(f,d=.16):
    t=tt(d);ph=2*np.pi*np.cumsum(f*(1.3-.5*t/d)*np.ones(len(t)))/SR;saw=((ph/np.pi)%2)-1;return saw*np.exp(-t*14)*(np.sin(np.pi*t/d)**.3)*.6
def boom(d=.8):
    t=tt(d);return (np.sin(2*np.pi*(70-35*t)*t)*np.exp(-t*5)*1.2+lp(rng.standard_normal(len(t)),.05)*np.exp(-t*8)*2)
def plim(f,d=.35):
    t=tt(d);return (np.sin(2*np.pi*f*t)+.5*np.sin(2*np.pi*f*2.76*t))*np.exp(-t*16)*.6
def piu(d=.28):
    t=tt(d);f=1900+900*np.sin(np.pi*t/d)+60*np.sin(2*np.pi*30*t);ph=2*np.pi*np.cumsum(f)/SR;return np.sin(ph)*np.sin(np.pi*t/d)**.6*.7
def blip(f,d=.06):
    t=tt(d);return (np.sin(2*np.pi*f*t)*.7+((2*((f*t)%1)-1))*.25)*np.sin(np.pi*t/d)
for e in TL['sfx']:
    ty,v,f=e['type'],e['vol'],e['f']
    if v<=0:continue
    x={'whoosh':lambda:whoosh(),'ding':lambda:ding(f or 1200),'clep':lambda:clep(),'door':lambda:door(),'bark':lambda:bark(f or 260),'boom':lambda:boom(),'plim':lambda:plim(f or 2000),'piu':lambda:piu()}[ty]()
    put(e['t'],x,v*.55)
for l in TL['lines']:
    base=TL['pitch'].get(l['who'],200)
    if not base:continue
    step=.12 if l['who']=='genio' else .085;t=l['t0']
    while t<l['t1']-.05:
        put(t,blip(base*(.85+.4*rng.random()),.07 if l['who']!='genio' else .1),.09);t+=step*(.8+.4*rng.random())
# grave suave de fundo (clima) e normalização
t=tt(TL['dur']+.5);out+=np.sin(2*np.pi*55*t)*.012*(1+.3*np.sin(2*np.pi*.1*t))
out=out/max(1e-6,np.abs(out).max())*.85
fade=int(.5*SR);out[:fade]*=np.linspace(0,1,fade);out[-fade:]*=np.linspace(1,0,fade)
pcm=(out*32767).astype('<i2');w=wave.open(sys.argv[1] if len(sys.argv)>1 else 'audio.wav','wb');w.setnchannels(1);w.setsampwidth(2);w.setframerate(SR);w.writeframes(pcm.tobytes());w.close();print('ok')
