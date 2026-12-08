#!/bin/bash
# Codificação final do Ep.10 — LONGO horizontal + SHORT vertical (thumb do Maicon como ÚNICA imagem dos 0,8 s iniciais).
# uso: ./encode10.sh [30|60]            (default 60)
# precisa de: r_long/all/f_*.jpg · r_short/all/f_*.jpg · ep10_long_audio.wav · ep10_short_audio.wav (já com -14 LUFS, finish_audio.py)
#             e a thumb vertical final em THUMB_V (default thumb_ep10_v_final.png)
# Os primeiros SK quadros (céu em branco antes do gancho) são cortados do vídeo E do áudio (mesmo deslocamento => sincronia preservada).
# AGAIN (dB, padrão -0.4): o AAC de 192k acrescenta ~0,5–1,1 dB de pico real ao WAV (Ep.10 longo: TP -1,5 → -0,4 dBTP); -0,4 dB deixa o pico real ≈ -1,2 dBTP e ≈ -14,4 LUFS. Confira com ebur128=peak=true no MP4 final.
cd "$(dirname "$0")"; mkdir -p out
FPS=${1:-60}; SK=$([ "$FPS" = "60" ] && echo 25 || echo 13); SKT=$(python3 -c "print($SK/$FPS)")
THUMB_V=${THUMB_V:-thumb_ep10_v_final.png}
AGAIN=${AGAIN:--0.4}
LOG=auto_finish.log
check(){ f=$1; echo "== $f"
  ffprobe -v error -show_entries format=duration,size:stream=codec_name,width,height,r_frame_rate,nb_frames -of default=nw=1 $f
  ffmpeg -hide_banner -nostats -vn -i $f -af ebur128=peak=true -f null - 2>&1 | tail -14 | grep -E "I:|LRA:|Peak:"; }
nl=$(ls r_long/all 2>/dev/null | grep -c '^f_.*\.jpg$'); ns=$(ls r_short/all 2>/dev/null | grep -c '^f_.*\.jpg$')
[ -n "$LONGF" ]  && [ "$nl" -ne "$LONGF" ]  && { echo "ERRO: frames longo $nl (esperado $LONGF)"; exit 1; }
[ -n "$SHORTF" ] && [ "$ns" -ne "$SHORTF" ] && { echo "ERRO: frames short $ns (esperado $SHORTF)"; exit 1; }
echo "frames: longo $nl · short $ns · fps $FPS · corta $SK quadros ($SKT s)" | tee -a $LOG

if [ "$nl" -gt 0 ]; then
  DL=$(python3 -c "print(round(($nl-$SK)/$FPS,4))")
  nice -n 10 ffmpeg -hide_banner -loglevel error -y -framerate $FPS -start_number $SK -i r_long/all/f_%05d.jpg \
    -ss $SKT -i ep10_long_audio.wav -map 0:v -map 1:a -t $DL \
    -c:v libx264 -preset veryfast -crf 20 -pix_fmt yuv420p -r $FPS -af "volume=${AGAIN}dB" -c:a aac -b:a 192k -ar 44100 -movflags +faststart out/ep10_long.mp4 \
    || { echo "ERRO encode longo" | tee -a $LOG; exit 1; }
  { echo "$(date +%T) longo ok (${DL}s)"; check out/ep10_long.mp4; } >> $LOG 2>&1
fi

if [ "$ns" -gt 0 ]; then
  DS=$(python3 -c "print(round(($ns-$SK)/$FPS+0.8,4))")
  python3 -c "import sys;d=$DS;sys.exit(0 if d<=178.0 else 1)" || { echo "ERRO: Short com ${DS}s passa de 2:58 — tire cenas (?drop=) e renderize de novo" | tee -a $LOG; exit 1; }
  [ -f "$THUMB_V" ] || { echo "ERRO: thumb vertical $THUMB_V não encontrada" | tee -a $LOG; exit 1; }
  ffmpeg -hide_banner -loglevel error -y \
    -loop 1 -framerate $FPS -t 0.8 -i $THUMB_V \
    -framerate $FPS -start_number $SK -i r_short/all/f_%05d.jpg \
    -i ep10_short_audio.wav \
    -filter_complex "[0:v]scale=1080:1920:flags=lanczos,setsar=1,fps=$FPS,format=yuv420p[a];[1:v]scale=1080:1920,setsar=1,fps=$FPS,format=yuv420p[b];[a][b]concat=n=2:v=1:a=0[v];[2:a]atrim=start=$SKT,asetpts=PTS-STARTPTS,volume=${AGAIN}dB,adelay=800|800,apad[aud]" \
    -map "[v]" -map "[aud]" -t $DS -c:v libx264 -preset veryfast -crf 20 -pix_fmt yuv420p -r $FPS \
    -c:a aac -b:a 192k -ar 44100 -movflags +faststart out/ep10_short.mp4 \
    || { echo "ERRO encode short" | tee -a $LOG; exit 1; }
  { echo "$(date +%T) short ok (${DS}s)"; check out/ep10_short.mp4; } >> $LOG 2>&1
fi
echo ALLFINISHED > auto_finish.done
