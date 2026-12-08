#!/bin/bash
# Confere o longo codificado: formato, duração, erros de decodificação, loudness e uma folha com quadros em cada capítulo.
# uso: [WS=pasta_do_workspace] [CAPS="t1 t2 …"] dudu/tools/verify_long.sh [arquivo.mp4]   (padrão: ./out/ep10_long.mp4)
#   CAPS = instantes (s) a amostrar (último quadro de cada capítulo e o 1º do seguinte); o padrão são os do Ep.10.
T="$(cd "$(dirname "$0")" && pwd)"
cd "${WS:-.}"; V=${1:-out/ep10_long.mp4}
CAPS=${CAPS:-"0.5 38.7 39.5 73.7 74.5 103.7 104.5 129.7 130.5 167.7 168.5 184.7 185.5 213.7 214.5 243.7 244.5 257.7 258.5 296.7 297.5 313.7 314.5 342.7 343.5 375.7 376.5 404.7 405.5 427.5"}
echo "== formato"; ffprobe -v error -show_entries format=duration,size,bit_rate:stream=codec_name,width,height,r_frame_rate,nb_frames,pix_fmt,sample_rate,channels -of default=nw=1 "$V"
echo "== audio (ebur128)"; ffmpeg -hide_banner -nostats -vn -i "$V" -af ebur128=peak=true -f null - 2>&1 | tail -14 | grep -E "I:|LRA:|Peak:"
echo "== erros de decodificação (linhas)"; ffmpeg -v error -i "$V" -f null - 2>&1 | wc -l
D=chk_cap_$(date +%H%M%S); mkdir -p "$D"
for t in $CAPS; do ffmpeg -v error -y -ss $t -i "$V" -frames:v 1 -vf scale=400:-1 "$D/t$t.jpg"; done
python3 "$T/mksheet.py" "$D" 6 1
echo "folha: $PWD/$D/sheet.jpg"
echo VERIFY_DONE
