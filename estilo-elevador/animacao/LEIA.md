# Animação: Dudu Prego · Os três desejos

- `dudu_prego_os_tres_desejos.mp4`: vídeo pronto (1:43, 1280x720, 24 fps), com efeitos sonoros e "blips" de fala no lugar de dublagem.
- `cena.js` + `index.html`: a cena inteira em canvas 2D (personagens, cenário, câmera, HUD, legendas). Todas as falas e tempos ficam no topo de `cena.js` (lista `L`).
- `render.js`: renderiza os quadros com Playwright e codifica em MP4 (precisa de ffmpeg): `node render.js saida.mp4` (também grava `timeline.json`).
- `audio.py`: gera a trilha de efeitos a partir de `timeline.json`: `python3 audio.py audio.wav`. Depois junte com `ffmpeg -i saida.mp4 -i audio.wav -c:v copy -c:a aac final.mp4`.

Para trocar uma fala: edite a linha em `L`, rode `render.js` e `audio.py` de novo.
Para pôr a sua voz: grave os áudios e mixe por cima da trilha (os tempos de cada fala estão em `timeline.json`).
