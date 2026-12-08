#!/bin/bash
# Troca a THUMB dos 0,8 s iniciais de um Short já codificado, SEM recodificar o resto (cópia de fluxo → ~10 s em vez de minutos).
# Funciona porque o Short tem um quadro-chave (IDR) exatamente em 0,8 s (fim da thumb → início da história; o x264 corta ali por detecção de cena).
# uso: dudu/tools/paste_thumb.sh THUMB_V.(png|jpg) [SHORT_IN.mp4] [SHORT_OUT.mp4]      (padrões: out/ep10_short.mp4 → out/ep10_short_thumb.mp4)
# O áudio original (já com 0,8 s de silêncio no começo) é mantido igual. Confere duração, nº de quadros, quadros-chave e erros de decodificação.
# Se a conferência falhar, recodifique tudo com encode10.sh (THUMB_V=... ./encode10.sh 60).
set -e
THUMB=${1:?uso: paste_thumb.sh THUMB_V.png [short_in.mp4] [short_out.mp4]}
IN=${2:-out/ep10_short.mp4}; OUT=${3:-out/ep10_short_thumb.mp4}
TD=${TD:-0.8}                                              # duração da thumb (s)
W=$(ffprobe -v error -select_streams v:0 -show_entries stream=width -of csv=p=0 "$IN")
H=$(ffprobe -v error -select_streams v:0 -show_entries stream=height -of csv=p=0 "$IN")
FPS=$(ffprobe -v error -select_streams v:0 -show_entries stream=r_frame_rate -of csv=p=0 "$IN"); FPS=$(python3 -c "from fractions import Fraction as F;print(int(F('$FPS')))")
NF=$(python3 -c "print(round($TD*$FPS))")
TMP=$(mktemp -d); trap 'rm -rf "$TMP"' EXIT
# o 1º quadro depois da thumb tem que ser IDR (senão a cópia de fluxo não é possível)
KT=$(ffprobe -v error -select_streams v:0 -skip_frame nokey -show_entries frame=pts_time -of csv=p=0 "$IN" | sed -n 2p | tr -d ',')
python3 -c "import sys;sys.exit(0 if abs(float('$KT')-$TD)<1e-3 else 1)" || { echo "ERRO: sem quadro-chave em ${TD}s (achei $KT) — use encode10.sh"; exit 1; }
# 1) thumb nova: NF quadros com as MESMAS configurações do encode10.sh
ffmpeg -hide_banner -loglevel error -y -loop 1 -framerate $FPS -i "$THUMB" -frames:v $NF \
  -vf "scale=$W:$H:flags=lanczos,setsar=1,fps=$FPS,format=yuv420p" -c:v libx264 -preset veryfast -crf 20 -pix_fmt yuv420p -r $FPS -colorspace bt470bg -chroma_sample_location center -an "$TMP/t.mp4"
# o SPS da thumb tem que ser IDÊNTICO ao do resto (o MP4 final usa um só): inclusive a etiqueta de cor (matriz bt470bg) e a posição do croma (center) que o encode10.sh grava
ffmpeg -hide_banner -loglevel error -y -i "$TMP/t.mp4" -c:v copy -bsf:v h264_mp4toannexb -frames:v 1 -an -f h264 "$TMP/t.h264"
ffmpeg -hide_banner -loglevel error -y -ss $TD -i "$IN" -c:v copy -bsf:v h264_mp4toannexb -frames:v 1 -an -f h264 "$TMP/o.h264"
python3 - "$TMP/t.h264" "$TMP/o.h264" <<'PY' || { echo "ERRO: SPS da thumb difere do SPS do vídeo original — use encode10.sh"; exit 1; }
import re,sys
def sps(p):
    d=open(p,'rb').read();ix=[m.start() for m in re.finditer(b'\x00\x00\x01',d)]
    for i,s in enumerate(ix):
        e=ix[i+1] if i+1<len(ix) else len(d);n=d[s+3:e].rstrip(b'\x00')
        if n[0]&0x1f==7:return n
a,b=sps(sys.argv[1]),sps(sys.argv[2]);sys.exit(0 if a==b else 1)
PY
# 2) resto do vídeo original (a partir do IDR de 0,8 s), só vídeo, sem recodificar
ffmpeg -hide_banner -loglevel error -y -ss $TD -i "$IN" -map 0:v:0 -c:v copy -an -avoid_negative_ts make_zero "$TMP/r.mp4"
# 3) junta os dois (cópia) e coloca o áudio original
printf "file '%s'\nfile '%s'\n" "$TMP/t.mp4" "$TMP/r.mp4" > "$TMP/l.txt"
ffmpeg -hide_banner -loglevel error -y -f concat -safe 0 -i "$TMP/l.txt" -c copy "$TMP/v.mp4"
ffmpeg -hide_banner -loglevel error -y -i "$TMP/v.mp4" -i "$IN" -map 0:v:0 -map 1:a:0 -c copy -movflags +faststart "$OUT"
# 4) conferência
dv=$(ffprobe -v error -show_entries format=duration -of csv=p=0 "$OUT"); di=$(ffprobe -v error -show_entries format=duration -of csv=p=0 "$IN")
nf=$(ffprobe -v error -select_streams v:0 -show_entries stream=nb_frames -of csv=p=0 "$OUT"); ni=$(ffprobe -v error -select_streams v:0 -show_entries stream=nb_frames -of csv=p=0 "$IN")
errs=$(ffmpeg -v error -i "$OUT" -f null - 2>&1 | wc -l)
echo "duração $di → $dv · quadros $ni → $nf · erros de decodificação: $errs"
python3 -c "import sys;sys.exit(0 if abs($dv-$di)<0.05 and $nf==$ni and $errs==0 else 1)" && echo "OK: $OUT" || { echo "ERRO na conferência — recodifique com encode10.sh"; exit 1; }
