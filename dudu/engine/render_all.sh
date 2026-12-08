#!/bin/bash
# uso: render_all.sh TAG TOTAL_FRAMES QUERY VERT
cd "$(dirname "$0")"
export NODE_PATH=/opt/node-tools/node_modules
TAG=$1;F=$2;Q=$3;V=$4
rm -rf r_$TAG; mkdir -p r_$TAG
Q4=$((F/4+1))
for i in 0 1 2 3; do
  A=$((i*Q4));B=$(((i+1)*Q4)); [ $B -gt $F ] && B=$F
  VERT=$V Q="$Q" node render_ep.js $A $B r_$TAG/w$i > r_$TAG/log$i.txt 2>&1 &
done
wait
mkdir -p r_$TAG/all
for i in 0 1 2 3; do for f in r_$TAG/w$i/f_*.jpg; do ln -sf "$(pwd)/$f" r_$TAG/all/$(basename $f); done; done
echo done > r_$TAG/DONE
