import json,wave,numpy as np,sys
SR=44100
SFXJ=sys.argv[1] if len(sys.argv)>1 else 'sfx.json';OUT=sys.argv[2] if len(sys.argv)>2 else 'ep8_mix_raw.wav'
d=json.load(open(SFXJ));LOG=d['log'];TOTAL=d['total']+1.0
MK=dict(d['marks']);N=int(SR*TOTAL);rng=np.random.default_rng(7)
def lp(x,k):
    k=int(max(1,k));return np.convolve(x,np.ones(k)/k,'same') if k>1 else x
def tn(f0,f1,dur,typ='sine',vol=.3,fall=5,att=.004):
    n=int(SR*dur);t=np.arange(n)/SR;f=f0*(f1/f0)**(t/dur);ph=2*np.pi*np.cumsum(f)/SR
    w={'sine':np.sin(ph),'saw':2*((ph/(2*np.pi))%1)-1,'sq':np.sign(np.sin(ph)),'tri':2*np.abs(2*((ph/(2*np.pi))%1)-1)-1}[typ]
    return w*np.exp(-fall*t/dur)*np.minimum(1,t/att)*vol
def nz(dur,vol=.3,lo=1,fall=5,att=.003):
    n=int(SR*dur);t=np.arange(n)/SR;x=lp(rng.standard_normal(n),lo);return x*np.exp(-fall*t/dur)*np.minimum(1,t/att)*vol
def mixs(*xs):
    n=max(len(x) for x in xs);o=np.zeros(n)
    for x in xs:o[:len(x)]+=x
    return o
def whoosh(v):
    n=int(SR*.55);t=np.arange(n)/SR;x=rng.standard_normal(n);y=lp(x,18)*.8+lp(x,5)*.2
    env=np.sin(np.pi*np.clip(t/.55,0,1))**2;return y*env*.5*v
def boing(v):return mixs(tn(160,620,.5,'sine',.4,4),tn(320,1240,.5,'tri',.12,5))*v
def thud(v):return mixs(tn(140,38,.32,'sine',.8,5),nz(.18,.35,6,7))*v
def pop(v):return tn(420,1100,.09,'sine',.45,5)*v
def ding(v):return mixs(tn(1568,1568,.6,'sine',.28,5),tn(2093,2093,.7,'sine',.18,5),tn(3136,3136,.3,'sine',.06,8))*v
def slip(v):return tn(1000,180,.5,'saw',.13,3)*v
def gasp(v):
    n=int(SR*.4);t=np.arange(n)/SR;x=lp(rng.standard_normal(n),3)*np.sin(np.pi*np.clip(t/.4,0,1))**.7*.25;return x*v
def splat(v):return mixs(nz(.35,.5,10,6),tn(200,60,.3,'sine',.5,5))*v
def honk(v):
    a=tn(392,392,.16,'sq',.14,1.5);b=tn(523,523,.28,'sq',.14,2);o=np.zeros(int(SR*.5));o[:len(a)]+=a;o[int(SR*.2):int(SR*.2)+len(b)]+=b;return lp(o,3)*v
def crash(v):return mixs(nz(.9,.55,4,3.5),tn(110,35,.5,'sine',.7,4),nz(.25,.4,2,8))*v
def squeak(v):
    o=np.zeros(int(SR*.4))
    for t0,f in ((0,1900),(.17,2300)):
        s=tn(f,f*1.35,.12,'sine',.22,3);i=int(SR*t0);o[i:i+len(s)]+=s
    return o*v
def bark(v):
    s=tn(260,150,.17,'saw',.4,4);s=lp(s,12)+lp(nz(.12,.15,3,6),1)[:len(s)].copy() if False else lp(s,12);
    o=np.zeros(int(SR*.5));o[:len(s)]+=s;o[int(SR*.22):int(SR*.22)+len(s)]+=s*.9;return o*v*1.6
def sneeze(v):
    n=int(SR*.6);t=np.arange(n)/SR;ramp=np.clip(t/.35,0,1)**2;x=lp(rng.standard_normal(n),4)*ramp*.2
    burst=nz(.35,.7,3,6)
    o=np.concatenate([x[:int(SR*.35)],burst]);return o*v
def cash(v):
    o=np.zeros(int(SR*1.4))
    for i in range(14):
        t0=rng.random()*.9;s=ding(.35)*(.4+rng.random()*.6)
        s=np.roll(s,0);j=int(SR*t0);o[j:j+len(s)]+=s[:len(o)-j]*(1 if True else 0)
    return o*v
def bell(v):
    o=np.zeros(int(SR*.7))
    for t0 in (0,.14):
        s=mixs(tn(2637,2637,.45,'sine',.3,5),tn(3951,3951,.35,'sine',.12,6),tn(5274,5274,.2,'sine',.05,8));i=int(SR*t0);o[i:i+len(s)]+=s[:len(o)-i]
    return o*v
def splash(v):return mixs(nz(.5,.55,6,4),tn(260,90,.35,'sine',.45,5),nz(.2,.3,2,9))*v
def step(v):return mixs(tn(120,60,.07,'sine',.25,5),nz(.04,.08,5,8))*v
def tick(v):return mixs(tn(900,900,.03,'sq',.15,1),nz(.04,.1,2,8))*v
def vroom(v):
    s=tn(70,210,1.0,'saw',.25,1.2,.05);return lp(s,5)*v*1.5
def rewind(v):
    o=np.zeros(int(SR*1.0))
    for i in range(7):
        s=tn(2400-i*180,500,.14,'saw',.1,2);j=int(SR*i*.13);o[j:j+len(s)]+=s[:len(o)-j]
    return lp(o,2)*v
def whistle(v):
    n=int(SR*.5);t=np.arange(n)/SR;f=2800+250*np.sin(2*np.pi*28*t);ph=2*np.pi*np.cumsum(f)/SR;return (np.sin(ph)*np.exp(-t*2.5)*.3*(t>0))*v

def pum(v):
    n=int(SR*.62);t=np.arange(n)/SR
    f=78+22*np.sin(2*np.pi*(9+14*t)*t)+40*np.exp(-t*6)
    ph=2*np.pi*np.cumsum(f)/SR
    w=np.sign(np.sin(ph))*.5+np.sin(ph*.5)*.5
    am=.55+.45*np.sign(np.sin(2*np.pi*(21-18*t)*t))
    env=np.minimum(1,t/.012)*np.exp(-2.2*(t/.62)**2.0)*np.minimum(1,(.62-t)/.08)
    x=lp(w*am*env*.5,3)+lp(rng.standard_normal(n),6)*env*.12
    return x*v*1.2
def press(v):return tn(1500,1500,.07,'sq',.1,2)*v
def sniff(v):
    n=int(SR*.5);t=np.arange(n)/SR;x=lp(rng.standard_normal(n),5)*(np.sin(np.pi*np.clip(t/.22,0,1))**1.5)*(t<.22)
    x2=lp(rng.standard_normal(n),4)*(np.sin(np.pi*np.clip((t-.27)/.2,0,1))**1.5)*((t>.27)&(t<.47))
    return (x+x2*.8)*.28*v
def hum(v):
    notes=[(392,.34),(440,.28),(494,.34),(440,.28),(392,.34),(330,.5),(392,.34),(440,.5)]
    o=np.zeros(int(SR*3.4));t0=0
    for f,d in notes:
        n=int(SR*d);t=np.arange(n)/SR;vib=1+.012*np.sin(2*np.pi*5.5*t);ph=2*np.pi*np.cumsum(f*vib*.5)/SR
        w=np.sin(ph)+.5*np.sin(2*ph)+.25*np.sin(3*ph);e=np.minimum(1,t/.05)*np.minimum(1,(d-t)/.08)
        j=int(SR*t0);o[j:j+n]+=lp(w,3)*e*.16;t0+=d+.04
    return o*v

def wifidown(v):
    a=tn(1400,180,.45,'sine',.3,3);b=nz(.5,.22,2,4)
    o=mixs(a,b);return o*v
def chair(v):
    n=int(SR*.9);t=np.arange(n)/SR
    roll=lp(rng.standard_normal(n),9)*(np.sin(np.pi*np.clip(t/.9,0,1))**.8)*.35*(1+.5*np.sin(2*np.pi*38*t))
    return roll*v
def plug(v):
    return mixs(tn(220,90,.12,'sine',.7,5),nz(.05,.35,3,8),tn(1800,900,.05,'sq',.08,3))*v
def error(v):
    o=np.zeros(int(SR*.6))
    for t0 in (0,.22):
        s=tn(196,196,.18,'sq',.18,1.2);i=int(SR*t0);o[i:i+len(s)]+=s
    return lp(o,3)*v
def poof(v):
    return mixs(lp(nz(.7,.9,14,4),1),tn(150,50,.35,'sine',.5,5))*v
def printer(v):
    dur=3.4;o=np.zeros(int(SR*dur));t=0.0
    while t<dur-.1:
        s=mixs(nz(.06,.18,4,6),tn(520,300,.05,'sq',.04,3));i=int(SR*t);o[i:i+len(s)]+=s[:len(o)-i];t+=.07
    return o*v
def siren(v):
    n=int(SR*1.6);t=np.arange(n)/SR;f=780+260*np.sign(np.sin(2*np.pi*1.6*t));ph=2*np.pi*np.cumsum(f)/SR
    return lp(np.sign(np.sin(ph)),4)*.12*np.minimum(1,(1.6-t)/.2)*v
def bang(v):
    return mixs(tn(90,35,.35,'sine',.9,4),nz(.15,.55,3,9),tn(1200,300,.06,'sq',.12,4))*v

def rain(v):
    n=int(SR*5.0);t=np.arange(n)/SR;x=lp(rng.standard_normal(n),3)-lp(rng.standard_normal(n),30)*.6
    env=np.minimum(1,t/.4)*np.minimum(1,(5.0-t)/.8);return x*env*.16*v
def thunder(v):
    n=int(SR*1.8);t=np.arange(n)/SR;x=lp(rng.standard_normal(n),60)*np.exp(-2.2*t)*2.4+lp(rng.standard_normal(n),12)*np.exp(-9*t)*.5
    cr=nz(.08,.7,2,8);x[:len(cr)]+=cr;return x*.6*v
def rub(v):
    n=int(SR*1.5);t=np.arange(n)/SR;f=520+380*np.sin(2*np.pi*5.5*t);ph=2*np.pi*np.cumsum(f)/SR
    return (np.sin(ph)*.12+lp(rng.standard_normal(n),6)*.35)*np.minimum(1,t/.15)*np.minimum(1,(1.5-t)/.3)*v
def stamp(v):
    return mixs(tn(110,40,.3,'sine',.95,4),nz(.12,.6,3,9),tn(2400,900,.05,'sq',.1,4))*v
SFX=dict(rain=rain,thunder=thunder,rub=rub,stamp=stamp,whistle=whistle,bell=bell,splash=splash,step=step,whoosh=whoosh,boing=boing,thud=thud,pop=pop,ding=ding,slip=slip,gasp=gasp,splat=splat,honk=honk,crash=crash,squeak=squeak,bark=bark,sneeze=sneeze,cash=cash,tick=tick,vroom=vroom,rewind=rewind,pum=pum,press=press,sniff=sniff,hum=hum,wifidown=wifidown,chair=chair,plug=plug,error=error,poof=poof,print=printer,siren=siren,bang=bang)

def add(buf,t,x,g=1.0):
    i=int(t*SR)
    if i<0 or i>=len(buf):return
    k=min(len(x),len(buf)-i);buf[i:i+k]+=x[:k]*g
def doorclose(v):
    a=mixs(nz(.5,.22,14,3),tn(95,55,.4,'sine',.35,4))
    b=np.zeros(int(SR*.7));b[:len(a)]+=a
    k=tn(70,40,.25,'sine',.6,5);i=int(SR*.45);b[i:i+len(k)]+=k[:len(b)-i]
    return b*v
SFX['doorclose']=doorclose
def bip(v):return mixs(tn(1850,1850,.09,'sq',.16,1.2),tn(3700,3700,.09,'sine',.05,2))*v
def chime(v):
    o=np.zeros(int(SR*1.1))
    for t0,f in ((0,659),(.38,523)):
        s=mixs(tn(f,f,.6,'sine',.28,4),tn(f*2,f*2,.5,'sine',.08,5));i=int(SR*t0);o[i:i+len(s)]+=s[:len(o)-i]
    return o*v
def buzz(v):return lp(tn(130,125,.38,'saw',.3,1.4),2)*v
def sting(v):return mixs(tn(196,190,1.0,'saw',.2,2.2),tn(98,98,1.0,'sq',.14,2.2),nz(.12,.3,3,9),tn(392,380,.8,'saw',.08,3))*v
def wind(v):
    n=int(SR*2.6);t=np.arange(n)/SR;x=lp(rng.standard_normal(n),26)*(.55+.45*np.sin(2*np.pi*.7*t))*np.minimum(1,t/.4)*np.minimum(1,(2.6-t)/.6)
    return x*.55*v
def cheer(v):
    o=np.zeros(int(SR*1.0))
    for i,f in enumerate((523,659,784,1047)):
        s=mixs(tn(f,f,.3,'tri',.22,3),tn(f*2,f*2,.2,'sine',.06,5));j=int(SR*i*.1);o[j:j+len(s)]+=s[:len(o)-j]
    return o*v
SFX.update(bip=bip,chime=chime,buzz=buzz,sting=sting,wind=wind,cheer=cheer)

SPK={r[0]:r[1] for r in json.load(open('script.json'))}
def reverb(x):
    y=x.copy()
    for d,g in((.043,.38),(.079,.27),(.127,.18),(.191,.1)):
        k=int(SR*d);y[k:]+=x[:-k]*g
    return lp(y,3)
def pa(x):  # voz do elevador: faixa estreita
    return lp(x,2)-lp(x,14)
sfxbuf=np.zeros(N);voice=np.zeros(N)
for e in LOG:
    nm,t,v=e[0],e[1],e[2]
    if nm=='voice':
        w=wave.open('trim/%s.wav'%v);x=np.frombuffer(w.readframes(w.getnframes()),dtype=np.int16).astype(np.float32)/32768;w.close()
        x=x/(np.sqrt(np.mean(x**2))+1e-6)*.11
        sp=SPK.get(v,'')
        if sp=='d':x=np.concatenate([reverb(np.concatenate([x,np.zeros(int(SR*.3))])),np.zeros(0)])*.95
        elif sp=='E':
            x=np.concatenate([x,np.zeros(int(SR*.25))]);y=pa(x);y=y/(np.sqrt(np.mean(y**2))+1e-6)*.11;x=(y*.85+.35*reverb(y))[:len(x)]
        elif sp=='G':x=np.concatenate([x*.75+.55*reverb(np.concatenate([x,np.zeros(int(SR*.3))]))[:len(x)],np.zeros(0)])
        x=np.clip(x,-.95,.95);add(voice,t,x)
    elif nm in SFX:add(sfxbuf,t,SFX[nm](float(v)),.8)
mus=np.zeros(N);bpm=104;beat=60/bpm
CH=[(73.4,[261.6,329.6,349.2,440.0]),(98.0,[246.9,293.7,349.2,392.0]),(65.4,[261.6,329.6,392.0,493.9]),(110.0,[261.6,329.6,392.0,440.0])]
def ep(f,dur,vol):
    n=int(SR*dur);t=np.arange(n)/SR;vib=1+.004*np.sin(2*np.pi*5*t)
    ph=2*np.pi*np.cumsum(f*vib)/SR;w=np.sin(ph)+.35*np.sin(2*ph)*np.exp(-6*t)+.15*np.sin(3*ph)*np.exp(-9*t)
    return w*np.exp(-3.2*t/dur)*np.minimum(1,t/.006)*vol
nb=int(TOTAL/beat)+2
for b in range(nb):
    t=b*beat
    bar=(b//4)%4;root,tri=CH[bar]
    bright=(t>=MK.get('sF',MK.get('sG')))
    vol=1.0 if bright else .8
    if t<1.0:vol*=.5+.5*t
    if t>TOTAL-4.0:vol*=max(.0,(TOTAL-t)/4.0)
    wk=[root,root*1.122,root*1.26,root*1.5][b%4]
    add(mus,t,tn(wk*2 if wk<60 else wk,wk*2 if wk<60 else wk,beat*.85,'tri',.18*vol,3.5,.01))
    if b%2==1 or (b%4==0):
        for f in tri:add(mus,t+(beat*.5 if b%4==0 else 0),ep(f,beat*1.2,.05*vol))
    add(mus,t+beat/2,nz(.07,.045*vol,3,9))
    if bright and b%4==2:add(mus,t,tn(1568,1568,.5,'sine',.03,4))
vabs=np.abs(voice);k=int(SR*.12);env=np.convolve(vabs,np.ones(k)/k,'same');env=np.clip(env/.12,0,1)
g=1-.7*env;g=np.convolve(g,np.ones(int(SR*.15))/int(SR*.15),'same')
out=voice*1.0+sfxbuf*.9+mus*g*.9
pk=np.max(np.abs(out));out=out/pk*.9
st=np.stack([out,out],1);pcm=(st*32767).astype(np.int16)
w=wave.open(OUT,'wb');w.setnchannels(2);w.setsampwidth(2);w.setframerate(SR);w.writeframes(pcm.tobytes());w.close()
print('ok',TOTAL)
