import json,subprocess,wave,numpy as np,os,sys
SR=44100
S=json.load(open('script.json'));os.makedirs('trim',exist_ok=True)
durs={};envs={};raw={}
for i,r,t in S:
    subprocess.run(['ffmpeg','-y','-v','error','-i',f'audio/{i}.wav','-ac','1','-ar',str(SR),'-f','wav','/tmp/_v.wav'],check=True)
    w=wave.open('/tmp/_v.wav');x=np.frombuffer(w.readframes(w.getnframes()),dtype=np.int16).astype(np.float32)/32768;w.close()
    pk=np.max(np.abs(x))+1e-9;win=int(SR*.01);n=len(x)//win
    rms=np.sqrt(np.mean(x[:n*win].reshape(n,win)**2,axis=1))
    thr=max(.004,np.percentile(rms,95)*.06)
    idx=np.where(rms>thr)[0];a=max(0,idx[0]*win-int(SR*.04));b=min(len(x),(idx[-1]+1)*win+int(SR*.12))
    y=x[a:b];
    # fade curtinho nas pontas
    f=int(SR*.012);y[:f]*=np.linspace(0,1,f);y[-f:]*=np.linspace(1,0,f)
    out=(np.clip(y,-1,1)*32767).astype(np.int16)
    ww=wave.open(f'trim/{i}.wav','wb');ww.setnchannels(1);ww.setsampwidth(2);ww.setframerate(SR);ww.writeframes(out.tobytes());ww.close()
    durs[i]=round(len(y)/SR,3);raw[i]=y
# envelope a 30 Hz, normalizado globalmente (pico silábico ~50)
allr=[]
E={}
for i,y in raw.items():
    h=SR//30;n=len(y)//h+1
    v=np.array([np.sqrt(np.mean(y[k*h:(k+1)*h]**2)) if len(y[k*h:(k+1)*h]) else 0 for k in range(n)])
    E[i]=v;allr.append(v)
ref=np.percentile(np.concatenate(allr),97)
for i,v in E.items():envs[i]=[int(min(60,round(a/ref*50))) for a in v]
json.dump({'durs':durs,'env':envs},open('voice.json','w'))
sc={i:t for i,r,t in S}
open('voice.js','w').write('const VOICE='+json.dumps({'durs':durs,'env':envs},separators=(',',':'))+';\nconst SCRIPT='+json.dumps(sc,ensure_ascii=False)+';\n')
print('total fala',round(sum(durs.values()),1),'s'); print({k:durs[k] for k in list(durs)[:6]})
