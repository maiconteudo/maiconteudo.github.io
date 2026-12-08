"""Trim + envelope + VISEMAS (abertura, largura, dentes) por quadro a 30 Hz, a partir do áudio real.
Formantes via LPC (numpy puro). Regras: vogais por F1/F2, fricativas por energia de alta frequência,
fechamento labial (m/b/p) por vales de energia entre trechos vozeados."""
import json,subprocess,wave,numpy as np,os,sys
SR=44100;FS=16000
S=json.load(open('script.json'));os.makedirs('trim',exist_ok=True)
def lpc(x,order):
    n=len(x);r=np.correlate(x,x,'full')[n-1:n+order]
    if r[0]<1e-9:return None
    a=np.zeros(order+1);a[0]=1;e=r[0]
    for i in range(1,order+1):
        acc=r[i]+sum(a[j]*r[i-j] for j in range(1,i))
        k=-acc/e;a[1:i+1]=a[1:i+1]+k*a[i-1::-1][:i] if False else a[1:i+1]+k*np.concatenate([a[1:i][::-1],[1]])
        e*=1-k*k
        if e<=0:return None
    return a
def formants(frame):
    x=frame*np.hamming(len(frame));x=np.append(x[0],x[1:]-.97*x[:-1])
    a=lpc(x,12)
    if a is None:return None
    rt=np.roots(a);rt=[z for z in rt if np.imag(z)>.01]
    fr=[]
    for z in rt:
        f=np.angle(z)*FS/(2*np.pi);bw=-np.log(abs(z))*FS/np.pi
        if 200<f<3600 and bw<450:fr.append(f)
    fr.sort();return fr
durs={};envs={};vis={};raw={}
for i,r,t in S:
    subprocess.run(['ffmpeg','-y','-v','error','-i',f'audio/{i}.wav','-ac','1','-ar',str(SR),'-f','wav','/tmp/_v.wav'],check=True)
    w=wave.open('/tmp/_v.wav');x=np.frombuffer(w.readframes(w.getnframes()),dtype=np.int16).astype(np.float32)/32768;w.close()
    win=int(SR*.01);n=len(x)//win
    rms=np.sqrt(np.mean(x[:n*win].reshape(n,win)**2,axis=1))
    thr=max(.004,np.percentile(rms,95)*.06)
    idx=np.where(rms>thr)[0];a_=max(0,idx[0]*win-int(SR*.04));b_=min(len(x),(idx[-1]+1)*win+int(SR*.12))
    y=x[a_:b_].copy();f=int(SR*.012);y[:f]*=np.linspace(0,1,f);y[-f:]*=np.linspace(1,0,f)
    ww=wave.open(f'trim/{i}.wav','wb');ww.setnchannels(1);ww.setsampwidth(2);ww.setframerate(SR);ww.writeframes((np.clip(y,-1,1)*32767).astype(np.int16).tobytes());ww.close()
    durs[i]=round(len(y)/SR,3);raw[i]=y
E_={};F_={}
for i,y in raw.items():
    h=SR//30;nf=len(y)//h+1
    rms=np.array([np.sqrt(np.mean(y[k*h:(k+1)*h]**2)) if len(y[k*h:(k+1)*h]) else 0 for k in range(nf)]);E_[i]=rms
ref=np.percentile(np.concatenate(list(E_.values())),97)
for i,y in raw.items():
    envs[i]=[int(min(60,round(a/ref*50))) for a in E_[i]]
    # reamostra a 16 kHz para LPC
    n16=int(len(y)*FS/SR);y16=np.interp(np.linspace(0,len(y)-1,n16),np.arange(len(y)),y)
    nf=len(E_[i]);rows=[]
    for k in range(nf):
        c=int((k+.5)/30*FS);seg=y16[max(0,c-320):c+320]
        L=E_[i][k]/ref
        if len(seg)<200 or L<.05:rows.append((0,.5,0,0));continue
        spec=np.abs(np.fft.rfft(seg*np.hanning(len(seg))))**2;fq=np.fft.rfftfreq(len(seg),1/FS)
        tot=spec.sum()+1e-12;hf=spec[fq>3500].sum()/tot;lf=spec[fq<1000].sum()/tot
        zc=np.mean(np.abs(np.diff(np.sign(seg))))/2
        fm=formants(seg)
        voiced=lf>.25 and zc<.22
        if (not voiced) and (hf>.35 or zc>.3):            # s, f, x, ch...
            rows.append((.16+.12*min(1,L),.78,1,0));continue
        F1=F2=None
        if fm:
            F1=fm[0];F2=fm[1] if len(fm)>1 else None
        if F1 is None:rows.append((.3*min(1,L*1.2),.5,0,0));continue
        o=np.clip((F1-280)/520,0,1)                       # F1 alto = boca aberta
        o=.14+.86*o
        w=.5 if F2 is None else float(np.clip((F2-900)/1300,0,1))   # F2 alto = sorriso largo; baixo = redondo
        loud=min(1,.35+L*.9)
        rows.append((o*loud,w,1 if (w>.72 and o<.6) else 0,1))
    R=np.array([(a,b,c,d) for a,b,c,d in rows],dtype=float)
    # suaviza (mediana de 3) em abertura e largura
    def med3(v):
        p=np.pad(v,1,mode='edge');return np.median(np.stack([p[:-2],p[1:-1],p[2:]]),axis=0)
    R[:,0]=med3(R[:,0]);R[:,1]=med3(R[:,1])
    # fechamento labial: vales curtos de energia entre trechos vozeados
    e=E_[i]/ref
    for k in range(1,len(e)-1):
        if R[k,3]==1 and e[k]<.55*min(e[k-1],e[k+1]) and e[k-1]>.1 and e[k+1]>.1:R[k,0]=0;R[k,2]=0
    # boca antecipa o som em ~1 quadro (33 ms)
    R=np.vstack([R[1:],R[-1:]])
    vis[i]=[[int(round(a*100)),int(round(b*100)),int(c)] for a,b,c,d in R]
json.dump({'durs':durs,'env':envs},open('voice.json','w'))
sc={i:t for i,r,t in S}
open('voice.js','w').write('const VOICE='+json.dumps({'durs':durs,'env':envs,'vis':vis},separators=(',',':'))+';\nconst SCRIPT='+json.dumps(sc,ensure_ascii=False)+';\n')
print('total fala',round(sum(durs.values()),1),'s')
# resumo de depuração
import collections
k=list(vis)[3];print(k,SCRIPT if False else '',[v[0] for v in vis[k]][:60])
