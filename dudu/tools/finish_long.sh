#!/bin/bash
# Refaz só o FINAL do longo sem re-renderizar tudo: codifica a CAUDA (quadros TAIL_START.. já re-renderizados em r_long/all),
# confere que o SPS é igual ao da cabeça (out/head.mp4), concatena sem recodificar e muxa o áudio (ganho AGAIN dB).
# Foi usado no Ep.10 para trocar o cartão final. A cabeça (quadros SK..TAIL_START-1) tem de ter sido codificada com os MESMOS parâmetros x264.
# uso: WS=<workspace com r_long/all, out/head.mp4 e o WAV> [TAIL_START=24300 TAIL_FRAMES=1441 FPS=60 SK_T=0.4166666666666667 DUR=428.6 AUDIO=ep10_long_audio.wav AGAIN=-0.4 OUT=out/ep10_long_v3.mp4] dudu/tools/finish_long.sh
set -e
cd "${WS:?defina WS=<workspace>}"
TAIL_START=${TAIL_START:-24300}; TAIL_FRAMES=${TAIL_FRAMES:-1441}; FPS=${FPS:-60}; SK_T=${SK_T:-0.4166666666666667}
DUR=${DUR:-428.6}; AUDIO=${AUDIO:-ep10_long_audio.wav}; AGAIN=${AGAIN:--0.4}; OUT=${OUT:-out/ep10_long_v3.mp4}
date -u +%H:%M:%S
ffmpeg -hide_banner -loglevel error -y -framerate $FPS -start_number $TAIL_START -i r_long/all/f_%05d.jpg -frames:v $TAIL_FRAMES -c:v libx264 -preset veryfast -crf 20 -pix_fmt yuv420p -r $FPS -an out/tail.mp4
echo "cauda ok $(date -u +%H:%M:%S)"
python3 - out/head.mp4 out/tail.mp4 <<'PY'
import subprocess,re,sys
def sps(p):
    subprocess.run(['ffmpeg','-hide_banner','-loglevel','error','-y','-i',p,'-c:v','copy','-bsf:v','h264_mp4toannexb','-frames:v','1','-an','-f','h264','/tmp/_s.h264'],check=True)
    d=open('/tmp/_s.h264','rb').read();ix=[m.start() for m in re.finditer(b'\x00\x00\x01',d)]
    for i,s in enumerate(ix):
        e=ix[i+1] if i+1<len(ix) else len(d);n=d[s+3:e].rstrip(b'\x00')
        if n[0]&0x1f==7:return n
a,b=sps(sys.argv[1]),sps(sys.argv[2]);print('SPS iguais:',a==b);sys.exit(0 if a==b else 1)
PY
printf "file '%s'\nfile '%s'\n" "$PWD/out/head.mp4" "$PWD/out/tail.mp4" > out/list.txt
ffmpeg -hide_banner -loglevel error -y -f concat -safe 0 -i out/list.txt -c copy out/video_cat.mp4
ffmpeg -hide_banner -loglevel error -y -i out/video_cat.mp4 -ss $SK_T -i "$AUDIO" -map 0:v:0 -map 1:a:0 -t $DUR -c:v copy -af "volume=${AGAIN}dB" -c:a aac -b:a 192k -ar 44100 -movflags +faststart "$OUT"
ffprobe -v error -show_entries format=duration,size:stream=codec_name,width,height,r_frame_rate,nb_frames -of default=nw=1 "$OUT"
date -u +%H:%M:%S
echo FINISH_DONE
