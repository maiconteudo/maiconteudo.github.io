#!/bin/bash
# Stills de UMA cena em vários instantes + folha de contato (mostrar ao Maicon ANTES de renderizar).
# uso: [XQ="&short=1"] [WS=ws] [OUT=stills] dudu/tools/pr.sh CENA "t1,t2,..." [VERT 0/1] [colunas] [escala]
#   CENA = nome da cena no tlN.js (S2, S10i…); tempos em segundos DENTRO da cena (?only=CENA). FPS=60 muda o passo da simulação.
#   Saída: OUT/CENA[v][s]/sheet.jpg (v = vertical, s = com XQ). Precisa do workspace montado por tools/sync.sh.
T="$(cd "$(dirname "$0")" && pwd)"; export NODE_PATH=${NODE_PATH:-/opt/node-tools/node_modules}
WS=${WS:-ws}; OUT=${OUT:-stills}; mkdir -p "$OUT"; WS="$(cd "$WS" && pwd)"; OUT="$(cd "$OUT" && pwd)"
SC=$1; TS=$2; V=${3:-0}; COLS=${4:-4}; SCL=${5:-.5}
D=$OUT/$SC$( [ "$V" = "1" ] && echo v )$( [ -n "$XQ" ] && echo s ); rm -rf "$D"
cd "$WS"
if [ "$V" = "1" ]; then VERT=1 Q="?only=$SC&v=1$XQ" node probe.js "$TS" "$D" 1 2>&1 | grep -v "^marks" | tail -3
else Q="?only=$SC$XQ" node probe.js "$TS" "$D" 1 2>&1 | grep -v "^marks" | tail -3; fi
python3 "$T/mksheet.py" "$D" $COLS $SCL
