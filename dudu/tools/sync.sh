#!/bin/bash
# Monta o workspace plano (pasta ws/) = motor + episódio e gera episode_full.js (os arquivos do motor são servidos de uma pasta só).
# uso: dudu/tools/sync.sh EP [WS]        ex.: dudu/tools/sync.sh ep10 /tmp/ws      (WS padrão = ./ws)
#   EP = pasta do episódio dentro de dudu/ (ep9, ep10…). O index.html do episódio sobrescreve o do motor.
#   trim.tar.gz (vozes aparadas, versionado) é extraído em WS/trim; se existir dudu/EP/trim/ ele é copiado.
set -e
R="$(cd "$(dirname "$0")/.." && pwd)"
EP=${1:?uso: sync.sh epN [WS]}; mkdir -p "${2:-ws}"; W="$(cd "${2:-ws}" && pwd)"
cp -r "$R/engine/"* "$W/"
# FAMILY (opcional): lista de pastas de episódios cujos arquivos (cenários/props/cabeça) o Short reaproveita; os arquivos do próprio Short sobrescrevem
[ -f "$R/$EP/FAMILY" ] && for F in $(cat "$R/$EP/FAMILY"); do cp -r "$R/$F/"* "$W/" 2>/dev/null || true; done
case "$EP" in shorts/*) cp -r "$R/shorts/common/"* "$W/" 2>/dev/null || true;; esac   # arquivos comuns dos Shorts (acts_extra.js)
cp "$R/$EP/"* "$W/" 2>/dev/null || true
[ -d "$R/$EP/trim" ] && cp -r "$R/$EP/trim" "$W/"
{ [ -f "$W/trim.tar.gz" ] && [ ! -d "$W/trim" ]; } && (cd "$W" && tar -xzf trim.tar.gz) || true
cd "$W" && bash build.sh && echo "workspace pronto: $W"
