# Série "Tião" — Bíblia de estilo (memória do projeto)

Série de comédia 3D (YouTube @omaiconteudo / Maiconteudo), 100% feita em código (Three.js + Playwright + ffmpeg).
Um personagem fixo, **Tião**, vive "bicos" e confusões. Episódios de ~3 min, 1080p30, −14 LUFS.

## 1. Personagem fixo
- **Tião**: corpo branco com contorno preto grosso, cabeça grande, rosto simples e fofo, corrente de prata grossa no pescoço.
  Falador, desastrado, sonhador. Bordão: **"Dá um jeito!"** / **"Eu não tô preparado pra isso!"**
- **Voz do Tião (NUNCA trocar)**: Speko → ElevenLabs `eleven_v3_conversational`, voz `71UaF1rBHO8vXlliAqQg` (André Luiz).
- Elenco fixo: Dona Neide `pTvaBhRPJxXaOQkalYkj` · Seu Zé (peruca!) `hlq7K86mwNAjLpvQ9uMz` · Marcão `V4EwucLeOdud0GK978gm`
  · Lia (criança, ainda sem voz; usar voz feminina jovem +3,2 semitons) · Pipoca (cachorro) · Pombo · **Bicicleta dourada** (Ep.2, personagem com olhos, sino e asas).
- Cada fala = 1 chamada (`audio_synthesize`, ~US$ 0,00005/fala). Duas gerações do mesmo texto soam diferentes: gerar uma vez e guardar.

## 2. Fórmula de episódio (REVISADA após feedback do Maicon no Ep.2)
**Lição do Ep.2:** a animação/estilo foi aprovada, mas a história foi rejeitada ("não entendi o contexto, ficou bagunçado, por que o cara corre atrás da bicicleta?"). Uma sequência de gags soltas NÃO prende. O episódio precisa de **história com sentido**:
1. **Querer claro nos primeiros 10 s**: o espectador entende SOZINHO (sem ter visto outros episódios) o que o Tião quer e por quê (ex.: precisa de R$ 200 → vaga de entregador).
2. **Obstáculo/mentira + pergunta aberta** logo no começo ("como uma mentirinha quase estragou a festa?").
3. **Relógio/risco visível** na tela (HUD de contagem regressiva) para dar urgência.
4. **Causa e efeito**: cada cena existe PORQUE a anterior aconteceu (cada pessoa força o Tião a provar a mentira → mentira maior). Nada de cena "porque é engraçado".
5. **Escalada em 3 degraus** com medidor na tela (Mentirômetro 1/3 → 2/3 → 3/3) e clímax visual (salto, tudo desmorona).
6. **Payoff que responde à pergunta do início** + consequência (bolo no Zé, conta R$ 3) + **moral dita em 1 frase**.
7. **CTA de comentário** ("qual foi a maior mentirinha que você já contou?") + teaser do próximo episódio + end card.
Ritmo: nova câmera a cada 1,5–3 s; gag visual a cada ~10 s; falas ≤ 9 s; ~3:30 total.
Câmera: para ver o rosto, `az` ≈ ângulo do rosto (±15–30); personagens frente a frente: virar cada um ~±0,9 rad para a câmera (evita ver nuca / ombro cobrindo o outro).

## 3. Pipeline (pasta `tiao/engine` + `tiao/epN`)
1. `script.json` → `[["L01","T","fala"],…]` (T=Tião, N=Neide, Z=Zé, M=Marcão).
2. Sintetizar cada linha (Speko). O resultado grande é salvo em `tool-results/…`; `collect.py <ts0> L01 L02…` copia os WAV na ordem.
3. `buildvoice.py` → apara silêncio (`trim/`), mede `durs` e o envelope de boca a 30 Hz → `voice.js` (VOICE + SCRIPT). Conferir a razão duração/caracteres (0,06–0,16 s/char) para detectar fala trocada.
4. Escrever `episode.js` (cenas `async function`) + `timeline.js` (lista de cenas). `cat episode.js timeline.js > episode_full.js` e apontar o `index.html`.
5. Verificar com stills: `Q="?only=cena" ./run.sh "t1,t2,…" pr/x` (usa `probe.js`, 640×360) e `grid.py` (contact sheet). `?only=a,b` roda só algumas cenas.
6. `node dumplog.js` → `sfx.json` (log de SFX/voz + marcas). `python3 mix_ep.py` → trilha + SFX + vozes com ducking → `ffmpeg loudnorm I=-14 TP=-1.5`.
7. Render: 4 processos `node render_ep.js A B dir` (640×360 DSF3 → 1920×1080 JPEG q93, ~2 fps/worker ≈ 10 min). `ffmpeg` junta frames + áudio (libx264 crf 18 / versão leve ~70 MB).
8. Thumb **sem texto** (`thumb2.js`), o texto é feito depois (ex.: ChatGPT/Canva).

## 4. Regras técnicas aprendidas (evitam bugs)
- **Atos válidos**: idle wave walk run jump hop scare dance fall laugh cry shrug facepalm think point knead ride drag tumble victory sit statue sneeze hold(+`hold:'angry|cheer|point|shock|dizzy|proud'`) + extras do episódio (`sitsad sitpoint nod`). **Humores** (`setMood`): angry happy sad shock. Nome inválido = crash `reading 'walk'`.
- Rosto: câmera `az` ≈ ângulo do rosto (`faceTo` em graus) ± 30 para ver o rosto; senão vê-se a nuca.
- Cenário `rua`: postes em z≈−5,4 e bancos z≈−3,2: ação principal em **z ≈ −1,8** para não ficar atrás de poste/banco. Arbustos em (±6,7; 3,2).
- Cenário `parque`: lagoa (−7,5; −8) r 3,6; árvore grande (5,5; −6,5) — a copa foi empurrada para trás (`BIGTREE`) para o Tião aparecer no galho.
- Cenário `escada`: degraus x∈[−3,3; 3,3], topo y=3,6. `STAIR`, `stairY(x)`.
- Cabeça escala ~1,7: chapéus/props na cabeça entram em coordenadas locais de `tiao.hatG`. Chapéu `cowboy` já existe no `rig.js`.
- Bicicleta: grupo `BIKE` (frente = +x), controlada por `BK{x,y,z,yaw,pitch,roll,v,mode,look,wings,flap}`; `bikeMove(pts,speed)`; modos de olhos `normal happy sly sad shock`. `yaw = atan2(-dz,dx)`.
- Peruca do Zé: `ze.toupee` (pode virar objeto de cena com `scene.attach`).
- Partículas sempre giram **contra** a câmera (`azRateS*1.7`).
- `W(s)=sleep(s)`, `cut/go` aplicam `DM` (afasta a câmera); `ctl(C,fn)` congela e dirige personagem por função.
- Sem som no celular do Maicon: validar áudio por **LUFS, duração e proporção fala/char**, não de ouvido.

## 5. Episódios
- **Ep.1 "Tião e os 5 Bicos"** (2:59): 5 bicos → compra bike dourada de R$ 500 → bike foge.
- **Ep.2 "Tião vs. a Bicicleta Fugitiva"** (~2:48): árvore → laço (peruca do Zé) → isca de óleo (lagoa, Dona Neide) → escada (Marcão) → pôr do sol, amizade, **asas**. Teaser Ep.3: "Tião aprende a voar?".

- **Ep.3 "Tião e a Mentira que Cresce"** (3:36): quer o bico de entregador (R$ 200) → mente "sei dirigir" (Neide) → "categoria Z" (Marcão, cones) → "sou dublê" (valeta) → salta, grita a verdade, bolo cai na cabeça do Seu Zé → Neide ensina; salário R$ 3. Props novos: van PÃO QUENTE (`CAR`), cones, valeta+rampa (`GAP`), festa (`PARTY`), bolo (`CAKE`), HUD relógio e mentirômetro. Teaser Ep.4: "Tião na Autoescola".

## 6. Ideias de próximos episódios
Ep.4 "Tião na Autoescola" · "Primeiro dia de emprego" · "Bolo de aniversário" · "Tião e a Greve dos Pombos" · "Tião Delivery do Espaço" · "Tião na Cozinha da Dona Neide" · "Tião Detetive" · "Tião no Banco (a fila infinita)".

## 7. Rascunho de skill (aguardando aprovação do Maicon)
`tiao-serie`: "Use ao criar episódios 3D da série Tião: roteiro com gancho, 3 planos, virada emocional e teaser; vozes fixas; motor em `tiao/engine`; entrega MP4 1080p + thumb sem texto + título/descrição/tags".
