import json,glob,re,sys,shutil,os
T='/root/.claude/projects/-home-user-maiconteudo-github-io/2f53147f-3f5b-5578-9b90-ea14a63a6395/tool-results/'
ts0=int(sys.argv[1]); ids=sys.argv[2:]
fs=sorted([f for f in glob.glob(T+'mcp-Speko-audio_synthesize-*.txt') if int(re.search(r'synthesize-(\d+)-',f).group(1))>=ts0],key=lambda f:int(re.search(r'synthesize-(\d+)-',f).group(1)))
print(len(fs),'arquivos',len(ids),'ids')
for f,i in zip(fs,ids):
    t=json.load(open(f))[0]['text']
    m=re.search(r'saved to (\S+\.(?:wav|mp3))',t)
    dst=f'audio/{i}.wav'
    shutil.copy(m.group(1),dst)
    print(i,os.path.basename(f)[-12:],os.path.getsize(dst))
