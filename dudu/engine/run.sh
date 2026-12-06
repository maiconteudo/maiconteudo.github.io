#!/bin/bash
# uso: ./run.sh "t1,t2,..." outdir [dsf]
cd "$(dirname "$0")" && NODE_PATH=${NODE_PATH:-$(npm root -g)} node probe.js "$1" "$2" "${3:-1}"
