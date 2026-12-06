---
name: dudu-serie
description: Use ao criar, continuar ou mexer em qualquer episódio da série 3D "Dudu" do Maicon (YouTube pt-BR, comédia de dia comum, Three.js + Playwright + ffmpeg): roteiro com gancho e causa-efeito, HUD, vozes fixas, vídeo longo ≥3:00 + Short vertical ≤2:58 com thumb embutida, thumb sem texto, título e descrição. Preserva a identidade/estilo aprovado (referência: Ep.8 "A Fila do Mercado").
---
# Série Dudu — preservar a identidade

Leia nesta ordem: `references/IDENTIDADE_DUDU.md` (regras inegociáveis, elenco/vozes, pipeline, status dos episódios) → `references/ESTILO_TIAO.md` (histórico técnico e armadilhas) → `references/GUIA_THUMBS.md`.
O código vive no repositório `maiconteudo/maiconteudo.github.io`, pasta `tiao/` (motor em `tiao/engine`, episódios em `tiao/epN`, roteiro em andamento em `tiao/ep9/ROTEIRO.md`). Se o repositório não estiver na sessão, anexe-o (add_repo) antes de produzir.

Fluxo mínimo: 1) ideia/roteiro inteligente (gancho nos 2 s, causa e efeito, HUD, loop, cartão-tradutor, CTA) → **mostrar e esperar aprovação**; 2) stills dos planos-chave → aprovação; 3) vozes (Speko, vozes fixas) → motor → QA 0 eventos → render longo + Short vertical (mesmo conteúdo, `TRIM`) → mix −14 LUFS → thumb sem texto (H e V) → Short com thumb nos 0,8 s iniciais → título ≤100 chars (gancho nos 40 primeiros) + descrição + hashtags → commit/push → entregar.
Nunca: cenário branco, personagens sobrepostos, thumb com texto, Short mais curto/menos completo que o longo, trocar vozes, perder o tom de "dia comum reconhecível".
