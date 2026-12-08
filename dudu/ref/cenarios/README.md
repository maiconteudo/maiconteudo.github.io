# Cenários 3D existentes, sem personagens (renderizados em 2026-12-08)

Imagens limpas dos 11 cenários que o motor já tem, para o Maicon **subir no Flow / ChatGPT como imagem de referência** e remasterizar com realismo. Aqui no repositório ficam as cópias leves (H 1600×900, V 900×1600, JPG). **As originais em 2560×1440 (H) e 1440×2560 (V) foram entregues no chat** (zip) e são regeneráveis com `tools/setshots.js`.

Nome do arquivo: `<cenário>_<ângulo>.jpg` · ângulos: `1_amplo` (plano aberto), `2_medio`, `3_reverso`/`3_lateral`/`3_detalhe`.

| Cenário | Vem de | Uso no Ep.11 (roteiro v2) | Observações para o remaster |
|---|---|---|---|
| `escritorio` | Ep.6 (versão do Ep.11 em `ep11/sets_office11.js`) | S0 (abertura, 19h00) | tem janela com prédios à noite, mesa com abajur, calendário, post-it; letreiro "AURORA" (trocar por placa sem texto) |
| `rua` | engine | S1 (saída), S3 (barraca de roupas), S7 | praça de comércio com bandeirinhas; dia → pedir versão **noite com pisca-pisca** |
| `padaria` | engine | S5 | prateleira de pães, balcão, mesa; letras na lata/placas |
| `escada` | engine | S1 | corrimão e quadros; **o cenário é só um recorte** (fundo roxo escuro fora das paredes): pedir ao Flow para completar o prédio |
| `parque` | engine | S2 (banco da praça, início) | árvores, lago, cerca; luz de fim de tarde combina com a lembrança âmbar |
| `elevador` | Ep.4 / Ep.5 | — (outros episódios) | saguão com tapete vermelho e portaria |
| `garagem` | Ep.7 | — | garagem com bancada e portão de enrolar |
| `cidade` | Ep.9 | — (fundo distante possível) | cruzamento com pizzaria, carros e sinal |
| `mercado` | Ep.8 | — | caixas e prateleiras |
| `corredor` | Ep.8 | — | corredor longo de prateleiras |
| `mercado10` | Ep.10 | S7 (mercadinho) | corredor com padaria ao fundo, bandeirinhas |

## Prompt de remasterização (cole junto da imagem; detalhes e variações em `ep11/CENARIOS_FLOW.md`)
> Remaster this 3D blockout as **[A: a realistic photographic image | B: a polished 3D animated-film render]**. Keep the exact composition, camera angle, object positions and proportions. Add rich materials, depth of field and atmospheric depth. Lighting: **[cool teal night with warm gold string lights | warm amber memory light, soft vignette]**. No people, no text, no logos or brands, clean empty floor space in the lower center. **[16:9 | 9:16]**

Dicas: mande 3–4 variações de cada; mantenha o **chão livre** no centro de baixo (é onde o Dudu pisa); **placas e letreiros** das imagens-base têm texto — peça "blank signs" (o texto entra pelo motor); a primeira imagem aprovada vira referência de estilo das demais. Uso comercial dos planos gratuitos e aviso de conteúdo gerado por IA no YouTube: conferir (ver `ep11/CENARIOS_FLOW.md`).

## Como foram feitas
`tools/setshots.js` + `tools/setshots_cfg.json`: dentro de cada workspace (`tools/sync.sh epN ws_epN`), esconde personagens e partículas, `useSet(nome)`, câmera por `shot({at,d,az,el,fov,cut:true})`, captura do `#stage`. Ex.: `SETS_CFG='<json do cenário>' OUT=pasta DSF=4 node setshots.js` (`VERT=1` para 9:16). `NODE_PATH=/opt/node-tools/node_modules`.
