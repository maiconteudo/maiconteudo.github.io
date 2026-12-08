#!/bin/bash
# Ep.11 v4 — SHORT "Falta muito?" · tela dividida 60 fps.
# precisa de: r_v4top/all, r_v4bar/all, r_v4bot/all (2333 quadros cada) · ${SOFAD:-r_v4sofa}/all (832) · ep11_v4_audio.wav (-14 LUFS, finish_audio.py) · THUMB_V (png/jpg 1080x1920)
# compõe: cima 1080x900 + faixa 1080x120 + baixo 1080x900 (vstack) -> corte -> sofá 1080x1920; corta SK=25 quadros em branco do início de cada trecho (vídeo E áudio).
# Thumb = 0,8 s iniciais (adelay=800 no áudio). AGAIN (dB): folga do pico do AAC.
cd "$(dirname "$0")"; mkdir -p out
FPS=60; SK=25; SKT=$(python3 -c "print($SK/$FPS)"); AGAIN=${AGAIN:--0.4}
THUMB_V=${THUMB_V:-thumb_V_base_ep11_short.png}; OUTF=${OUTF:-out/ep11_short_v4.mp4}
np=$(ls r_v4top/all | grep -c '^f_.*\.jpg$'); nb=$(ls r_v4bot/all | grep -c '^f_.*\.jpg$'); nr=$(ls r_v4bar/all | grep -c '^f_.*\.jpg$'); ns=$(ls ${SOFAD:-r_v4sofa}/all | grep -c '^f_.*\.jpg$')
echo "frames top $np bot $nb bar $nr sofa $ns"
[ "$np" = 2333 ] && [ "$nb" = 2333 ] && [ "$nr" = 2333 ] && [ "$ns" = 832 ] || { echo "ERRO: contagem de quadros"; exit 1; }
NP=$((np-SK)); NS=$((ns-SK)); DS=$(python3 -c "print(round(($NP+$NS)/$FPS+0.8,4))")
echo "duração prevista ${DS}s"
nice -n 10 ffmpeg -hide_banner -loglevel error -y \
  -loop 1 -framerate $FPS -t 0.8 -i "$THUMB_V" \
  -framerate $FPS -start_number $SK -i r_v4top/all/f_%05d.jpg \
  -framerate $FPS -start_number $SK -i r_v4bar/all/f_%05d.jpg \
  -framerate $FPS -start_number $SK -i r_v4bot/all/f_%05d.jpg \
  -framerate $FPS -start_number $SK -i ${SOFAD:-r_v4sofa}/all/f_%05d.jpg \
  -i ep11_v4_audio.wav \
  -filter_complex "[0:v]scale=1080:1920:flags=lanczos,setsar=1,fps=$FPS,format=yuv420p[a];\
[1:v]scale=1080:900,setsar=1[t];[2:v]scale=1080:120,setsar=1[m];[3:v]scale=1080:900,setsar=1[d];[t][m][d]vstack=inputs=3,fps=$FPS,format=yuv420p[p];\
[4:v]scale=1080:1920,setsar=1,fps=$FPS,format=yuv420p[s];\
[a][p][s]concat=n=3:v=1:a=0[v];\
[5:a]atrim=start=$SKT,asetpts=PTS-STARTPTS,volume=${AGAIN}dB,adelay=800|800,apad[aud]" \
  -map "[v]" -map "[aud]" -t $DS -c:v libx264 -preset veryfast -crf 20 -pix_fmt yuv420p -r $FPS -colorspace bt470bg -chroma_sample_location center \
  -c:a aac -b:a 192k -ar 44100 -movflags +faststart "$OUTF" && echo "OK $OUTF"
