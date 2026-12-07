#!/bin/bash
# renderiza um INTERVALO de quadros em 4 trabalhadores: render_range.sh TAG START END QUERY VERT [SUF]
# uso típico (60 fps): FPS=60 ./render_range.sh long 0 17850 "" "" A   e depois   FPS=60 ./render_range.sh long 17850 25300 "" "" B
# (a 2ª parte pode ser refeita sozinha se só as últimas cenas mudarem; o prefixo é idêntico porque a linha do tempo é determinística)
cd "$(dirname "$0")"
export NODE_PATH=/opt/node-tools/node_modules
TAG=$1;S=$2;E=$3;Q=$4;V=$5;SUF=${6:-r}
mkdir -p r_$TAG; N=$((E-S)); Q4=$((N/4+1))
for i in 0 1 2 3; do
  A=$((S+i*Q4));B=$((S+(i+1)*Q4)); [ $B -gt $E ] && B=$E; [ $A -ge $E ] && continue
  VERT=$V Q="$Q" node render_ep.js $A $B r_$TAG/w$SUF$i > r_$TAG/log$SUF$i.txt 2>&1 &
done
wait
mkdir -p r_$TAG/all
for d in r_$TAG/w$SUF[0-3]; do for f in $d/f_*.jpg; do ln -sf "$(pwd)/$f" r_$TAG/all/$(basename $f); done; done
echo done > r_$TAG/DONE_$SUF
