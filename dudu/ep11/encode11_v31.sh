#!/bin/bash
# Teste v3.1 do Ep.11 (ponte + S0B, vertical 60 fps, SEM thumb): quadros r_v31/all/f_*.jpg + ep11_v31_audio.wav -> out/ep11_TESTE_v31_ponte_vertical_60fps.mp4
# Corta os 25 quadros em branco do início (vídeo E áudio). AGAIN (dB) compensa o pico do AAC.
cd "$(dirname "$0")"; mkdir -p out
FPS=60; SK=25; SKT=$(python3 -c "print($SK/$FPS)"); AGAIN=${AGAIN:--0.4}
n=$(ls r_v31/all | grep -c '^f_.*\.jpg$'); D=$(python3 -c "print(round(($n-$SK)/$FPS,4))")
echo "frames $n -> ${D}s"
nice -n 10 ffmpeg -hide_banner -loglevel error -y -framerate $FPS -start_number $SK -i r_v31/all/f_%05d.jpg \
  -ss $SKT -i ep11_v31_audio.wav -map 0:v -map 1:a -t $D \
  -vf "scale=1080:1920:flags=lanczos,setsar=1" -c:v libx264 -preset veryfast -crf 20 -pix_fmt yuv420p -r $FPS \
  -af "volume=${AGAIN}dB" -c:a aac -b:a 192k -ar 44100 -movflags +faststart out/ep11_TESTE_v31_ponte_vertical_60fps.mp4 && echo OK
