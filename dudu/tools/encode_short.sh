#!/bin/bash
# Codifica UM Short vertical 60 fps: thumb 0,8 s + quadros (corta SK=25 em branco do início, vídeo E áudio).
# uso: encode_short.sh DIR_QUADROS(r_TAG/all) AUDIO.wav(-14 LUFS, finish_audio.py) THUMB_1080x1920.png SAIDA.mp4 [AGAIN_dB=-0.4]
set -e
FR=$1; AU=$2; TH=$3; OUT=$4; AGAIN=${5:--0.4}; FPS=60; SK=25; SKT=$(python3 -c "print($SK/$FPS)")
n=$(ls $FR | grep -c '^f_.*\.jpg$'); DS=$(python3 -c "print(round(($n-$SK)/$FPS+0.8,4))")
python3 -c "import sys;sys.exit(0 if $DS<=178.0 else 1)" || { echo "ERRO: ${DS}s passa de 2:58"; exit 1; }
echo "quadros $n · duração prevista ${DS}s"
nice -n 10 ffmpeg -hide_banner -loglevel error -y -loop 1 -framerate $FPS -t 0.8 -i "$TH" -framerate $FPS -start_number $SK -i $FR/f_%05d.jpg -i "$AU" \
 -filter_complex "[0:v]scale=1080:1920:flags=lanczos,setsar=1,fps=$FPS,format=yuv420p[a];[1:v]scale=1080:1920,setsar=1,fps=$FPS,format=yuv420p[b];[a][b]concat=n=2:v=1:a=0[v];[2:a]atrim=start=$SKT,asetpts=PTS-STARTPTS,volume=${AGAIN}dB,adelay=800|800,apad[aud]" \
 -map "[v]" -map "[aud]" -t $DS -c:v libx264 -preset veryfast -crf 20 -pix_fmt yuv420p -r $FPS -colorspace bt470bg -chroma_sample_location center -c:a aac -b:a 192k -ar 44100 -movflags +faststart "$OUT"
ffprobe -v error -show_entries format=duration,size:stream=codec_name,width,height,r_frame_rate,nb_frames -of default=nw=1 "$OUT"
ffmpeg -hide_banner -nostats -vn -i "$OUT" -af ebur128=peak=true -f null - 2>&1 | tail -14 | grep -E "I:|LRA:|Peak:"
echo "OK $OUT"
