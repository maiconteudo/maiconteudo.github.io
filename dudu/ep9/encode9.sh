#!/bin/bash
# Codificação final do Ep.9 — corta os 13 primeiros quadros (0,4333 s de céu em branco antes do gancho)
# do vídeo E do áudio (mesmo deslocamento => sincronia preservada).
cd "$(dirname "$0")"
mkdir -p out
SK=13; SKT=0.433333
THUMB_V=${THUMB_V:-thumb_ep9_v_publicada.png}   # thumb vertical embutida nos 0,8 s iniciais do Short (a publicada = a do Maicon, com texto)
check(){ f=$1
  echo "== $f"
  ffprobe -v error -show_entries format=duration,size:stream=codec_name,width,height,r_frame_rate,nb_frames -of default=nw=1 $f
  ffmpeg -hide_banner -nostats -vn -i $f -af ebur128=peak=true -f null - 2>&1 | tail -14 | grep -E "I:|LRA:|Peak:"
}

N=$(ls r_long/all | grep -c '^f_.*\.jpg$'); echo "frames longo: $N (esperado 5486)"
[ "$N" -eq 5486 ] || { echo "ERRO frames longo"; exit 1; }
nice -n 10 ffmpeg -hide_banner -loglevel error -y -framerate 30 -start_number $SK -i r_long/all/f_%05d.jpg \
  -ss $SKT -i ep9_long_audio.wav -map 0:v -map 1:a -t 182.433333 \
  -c:v libx264 -preset veryfast -crf 20 -pix_fmt yuv420p -r 30 -c:a aac -b:a 192k -ar 44100 -movflags +faststart out/ep9_long.mp4 || { echo "ERRO encode longo"; exit 1; }
{ echo "$(date +%T) long encoded"; check out/ep9_long.mp4; } >> auto_finish.log 2>&1

until [ -f render_both2.done ]; do sleep 3; done
N=$(ls r_short/all | grep -c '^f_.*\.jpg$'); echo "frames short: $N (esperado 5093)" >> auto_finish.log
[ "$N" -eq 5093 ] || { echo "ERRO frames short" >> auto_finish.log; exit 1; }
ffmpeg -hide_banner -loglevel error -y \
  -loop 1 -framerate 30 -t 0.8 -i $THUMB_V \
  -framerate 30 -start_number $SK -i r_short/all/f_%05d.jpg \
  -i ep9_short_audio.wav \
  -filter_complex "[0:v]scale=1080:1920:flags=lanczos,setsar=1,fps=30,format=yuv420p[a];[1:v]scale=1080:1920,setsar=1,fps=30,format=yuv420p[b];[a][b]concat=n=2:v=1:a=0[v];[2:a]atrim=start=$SKT,asetpts=PTS-STARTPTS,adelay=800|800,apad[aud]" \
  -map "[v]" -map "[aud]" -t 170.133333 -c:v libx264 -preset veryfast -crf 20 -pix_fmt yuv420p -r 30 \
  -c:a aac -b:a 192k -ar 44100 -movflags +faststart out/ep9_short.mp4 || { echo "ERRO encode short" >> auto_finish.log; exit 1; }
{ echo "$(date +%T) short encoded"; check out/ep9_short.mp4; } >> auto_finish.log 2>&1
echo ALLFINISHED > auto_finish.done
