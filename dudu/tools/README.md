# dudu/tools — ferramentas de produção (valem para o Ep.10 em diante)

Tudo roda num **workspace plano** (`ws/`): motor (`dudu/engine/*`) + episódio (`dudu/epN/*`) numa pasta só, porque o `index.html` carrega os scripts por caminho relativo.
Requisitos já instalados no ambiente: Chromium/Playwright (`export NODE_PATH=/opt/node-tools/node_modules`), ffmpeg, python3 com numpy/PIL. A máquina tem 4 CPUs.
Variáveis usadas pelos scripts Node: `FPS` (30 por padrão nos testes; **use 60 no render final**), `VERT=1` (vertical 360×640), `Q` (query da página, ex. `"?short=1&v=1"`), `QO` (arquivo de saída do QA), `DSF` (escala; render = 3), `PAGE`.

## Fluxo de um episódio (comandos reais do Ep.10)
```bash
T=/home/user/maiconteudo.github.io/dudu/tools
cd <pasta de trabalho>                         # ex.: o scratchpad da sessão
$T/sync.sh ep10 ws                             # 1) monta o workspace (engine + ep10, extrai trim.tar.gz, build.sh)
cd ws
# 2) stills das cenas — MOSTRAR AO MAICON ANTES DE RENDERIZAR
WS=. OUT=../stills $T/pr.sh S10i "2,6,10,14" 0 4 .5   # [XQ="&short=1"] p/ o Short; 3º arg 1 = vertical
# 3) linha do tempo sem render (marcas, total, erros)
NODE_PATH=/opt/node-tools/node_modules node runfull.js "?short=1"
# 4) QA — precisa dar 0 eventos no longo e no Short
Q="" QO=qa_long.json node qa.js ;  Q="?short=1" QO=qa_short.json node qa.js
# 5) log de sfx + marcas NO FPS FINAL (alimenta mixer e capítulos)
FPS=60 Q="" node dumplog.js            # grava sfx.json  {log,total,marks}
# 6) áudio: mix com as takes de trim/ → limitador + loudnorm 2 passadas (−14 LUFS, TP −1,5)
python3 mix10.py sfx.json ep10_long_raw.wav && python3 finish_audio.py ep10_long_raw.wav ep10_long_audio.wav
# 7) render (≈ 8,6 quadros/s no total; 60 fps = 2× o tempo de 30 fps)
FPS=60 ./render_range.sh long 0 17850 "" "" A      # etapa A (4 workers) → r_long/wA0..3
FPS=60 ./render_range.sh long 17850 25740 "" "" B  # etapa B → r_long/wB0..3 ; links de tudo em r_long/all
FPS=60 ./render_range.sh short 0 8784 "?short=1&v=1&add=S2" 1 R   # Short vertical (Ep.10 entregue = base + S2)
# 8) codificação final (60 fps; corta 25 quadros em branco; Short = thumb 0,8 s + vertical, ≤ 178 s)
THUMB_V=thumb_ep10_v_publicada.png ./encode10.sh 60 ; verificar duração, LUFS, resolução e a thumb nos 48 primeiros quadros do Short
# 9) trocar SÓ a thumb de um Short já codificado (~1 min, sem recodificar o resto)
$T/paste_thumb.sh thumb_final.png out/ep10_short.mp4 out/ep10_short_final.mp4
```
Etapas A/B: como a linha do tempo é determinística, o prefixo pode ser renderizado enquanto o resto ainda está sendo escrito; cada worker simula desde 0 até o seu 1º quadro, então os últimos demoram a começar. Use **sempre** o `sfx.json`/`total` do mesmo FPS do render (as marcas mudam com o passo da simulação).

## Ferramentas desta pasta
| Arquivo | Para quê |
|---|---|
| `sync.sh EP [WS]` | monta o workspace plano e gera `episode_full.js` |
| `pr.sh CENA "t1,t2" [VERT] [cols] [escala]` | stills de uma cena (`?only=CENA`) + folha de contato; `XQ="&short=1"` p/ o corte do Short; env `WS`, `OUT`, `FPS` |
| `mksheet.py DIR [cols] [escala]` | folha de contato `sheet.jpg` a partir de `tNNNN.jpg` (usada pelo `pr.sh`) |
| `collect_tx.py SPOKEN_JSON OUT_DIR [transcript.jsonl]` | coleta os WAV do Speko mapeando FALA→arquivo pelo transcript da sessão (pega a última take de cada texto+voz); `SPOKEN_JSON` = `[{id,role,voice,text}]` com o texto FALADO |
| `stubvoice.py DIR_EP` | `voice.js` PROVISÓRIO (durações estimadas) para montar cenas antes das vozes reais |
| `stubwav.py script.json OUT_DIR` | WAVs sintéticos só para testar o mixer |
| `paste_thumb.sh THUMB [short_in] [short_out]` | **troca a thumb dos 0,8 s iniciais de um Short já pronto sem recodificar o resto** (cópia de fluxo): precisa de quadro-chave (IDR) em 0,8 s (o x264 já corta ali por detecção de cena), codifica 48 quadros com as MESMAS configurações do `encode10.sh` (inclui `-colorspace bt470bg -chroma_sample_location center`, senão o SPS difere), confere SPS idêntico, duração, nº de quadros e erros de decodificação; o áudio original (já com 0,8 s de silêncio) é mantido. Se falhar, recodifique com `THUMB_V=… ./encode10.sh 60` |
| `sheet.py`, `strip.js`, `synth_sfx.py` | ferramentas antigas (folha/sequência de quadros, sfx sintéticos) |

## Thumbs (Ep.10 em diante) — ver `dudu/GUIA_THUMBS.md`
`dudu/ep10/thumb10.js` (+ `thumbs10.json`): renderiza a base SEM texto pelo motor; com `MASKOUT=arq.png` faz uma 2ª passada com personagens/recibo/pão em branco e o resto em preto. `dudu/ep10/thumb_compose.py BASE MASK PREFIXO` (numpy+PIL) usa a máscara para desfocar/escurecer o fundo, dar sombra suave, um leve "pop" nos personagens e gerar o **recorte transparente** (`PREFIXO_recorte.png`). O Maicon refina no ChatGPT e manda a final; `paste_thumb.sh` cola no Short.

## Em `dudu/engine/` (copiadas para o workspace pelo `sync.sh`)
`probe.js` (stills em instantes, `FPS`/`VERT`/`Q`/`PAGE`) · `qa.js` (colisões, `QO`) · `dumplog.js` (sfx.json, `FPS`) · `runfull.js` (corre a linha do tempo sem render) · `evalat.js` (`node evalat.js "?only=S10i" T 'js'` avalia JS no instante T — útil para achar posição de mão/objeto, ex. `DU.ARM[1].hand`) · `render_ep.js` / `render_sel.js` / `render_all.sh` / `render_range.sh` (render) · `buildvoice5.py` (trim + visemas → `voice.js`) · `narr.js`/`narr.css` (kit NARR) · `life.js` (LIFE).

## Dicas de ambiente
- `sleep` longo em primeiro plano é bloqueado: rode em segundo plano (`nohup … &`) e consulte o progresso (`ls r_TAG/wA*/ | wc -l`).
- Render e QA disputam CPU: não rode QA/encode pesado junto do render sem necessidade (o total é o mesmo, só atrasa o que for urgente).
- Nunca commitar `audio/`, `audio_old/`, `trim/`, `out/`, `r_*/` (já no `.gitignore`); as takes finais de voz ficam em `dudu/epN/trim.tar.gz`.

## Conferência e correção de entrega (Ep.10)
- `verify_long.sh [mp4]` — formato, duração, erros de decodificação, loudness (ebur128) e folha de quadros por capítulo (`WS=` workspace, `CAPS=` instantes a amostrar).
- `finish_long.sh` — refaz só o final do longo (cauda re-renderizada + cabeça existente com SPS idêntico, concat `-c copy`, áudio com ganho `AGAIN`); variáveis no cabeçalho do script.
- Retomada em chat novo ou outra conta: `dudu/PROMPT_CHAT_NOVO.md`.
