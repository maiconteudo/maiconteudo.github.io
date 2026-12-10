#!/usr/bin/env bash
# Uso no seu computador: bash analisar.sh
# Requer: pip install yt-dlp  e  ffmpeg instalado
set -e
mkdir -p dados && cd dados
URLS=(
 "https://youtube.com/shorts/B53YgGmkStw"
 "https://youtube.com/shorts/6XvlvFhab88"
 "https://youtube.com/shorts/_tiEmBzRCTU"
 "https://youtube.com/shorts/x8sgOxw5qZM"
)
for u in "${URLS[@]}"; do
  id="${u##*/}"; mkdir -p "$id"
  yt-dlp -o "$id/video.%(ext)s" -f "bv*[height<=1080]+ba/b" --merge-output-format mp4 \
    --write-info-json --write-auto-subs --write-subs --sub-langs "pt.*,en" --convert-subs srt \
    --write-thumbnail "$u"
  # 4 quadros por segundo para estudar cortes e ritmo
  mkdir -p "$id/frames"
  ffmpeg -loglevel error -i "$id/video.mp4" -vf "fps=4,scale=360:-1" "$id/frames/f_%03d.jpg"
  # deteccao de cortes de cena (tempos em segundos)
  ffmpeg -i "$id/video.mp4" -vf "select='gt(scene,0.25)',showinfo" -f null - 2>&1 \
    | grep -o 'pts_time:[0-9.]*' > "$id/cortes.txt" || true
  # volume/ritmo de fala
  ffmpeg -i "$id/video.mp4" -af silencedetect=noise=-30dB:d=0.25 -f null - 2>&1 \
    | grep silence_ > "$id/pausas.txt" || true
done
# lista do canal com views, duracao e titulos (para ver o que viraliza)
yt-dlp --flat-playlist --print "%(view_count)s | %(duration)s | %(title)s | %(id)s" \
  "https://www.youtube.com/@dinodesmonta/shorts" > canal_shorts.txt
yt-dlp --flat-playlist --print "%(view_count)s | %(duration)s | %(title)s | %(id)s" \
  "https://www.youtube.com/@dinodesmonta/videos" > canal_videos.txt
echo "Pronto. Mande a pasta 'dados' (ou zip) para o Claude."
