# uso: python3 finish_audio.py raw.wav out.wav  -> limitador + loudnorm de 2 passes (-14 LUFS, TP -1.5)
import subprocess,sys,json,re
raw,out=sys.argv[1],sys.argv[2]
PRE='alimiter=limit=0.56:attack=5:release=60:level=false'
def run(af,pf):
    r=subprocess.run(['ffmpeg','-hide_banner','-nostats','-y','-i',raw,'-af',af]+pf,capture_output=True,text=True)
    return r.stderr
e=run(PRE+',loudnorm=I=-14:TP=-1.5:LRA=11:print_format=json',['-f','null','-'])
j=json.loads(re.search(r'\{[^{}]*"input_i"[^{}]*\}',e,re.S).group(0))
print('passe1',{k:j[k] for k in('input_i','input_tp','input_lra','input_thresh','target_offset')})
af=PRE+',loudnorm=I=-14:TP=-1.5:LRA=11:measured_I=%s:measured_TP=%s:measured_LRA=%s:measured_thresh=%s:offset=%s:linear=true:print_format=json'%(j['input_i'],j['input_tp'],j['input_lra'],j['input_thresh'],j['target_offset'])
e2=run(af,['-ar','44100','-c:a','pcm_s16le',out])
j2=json.loads(re.search(r'\{[^{}]*"input_i"[^{}]*\}',e2,re.S).group(0))
print('passe2',{k:j2[k] for k in('output_i','output_tp','output_lra','normalization_type')})
