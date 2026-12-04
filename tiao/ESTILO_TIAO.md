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

## 2. Fórmula de episódio
1. **Gancho** (0–12 s): Tião já em apuros (ex.: preso numa árvore) + pergunta/frase que prende. Música triste/sparsa.
2. **Título** em card grande ("EP. 2 · A BICICLETA FUGITIVA") + apresentação "Fala, galera! Eu sou o Tião…".
3. **3–5 "planos/bicos"**, cada um: cartaz (`PLANO n/3`) → plano ridículo → deu errado de um jeito visual → fala curta de vizinho (Neide/Zé/Marcão) → onomatopeia.
4. **Virada emocional** (pôr do sol, música baixa): o Tião entende algo e a "vilã" vira amiga.
5. **Teaser absurdo** (asas, pombo) + "Se inscreve pra ver…" + end card (EP. n+1 EM BREVE).
Ritmo: nova câmera a cada 1,5–3 s; gag visual a cada ~10 s; falas ≤ 7 s.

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

## 6. Ideias de próximos episódios
Ep.3 "Tião voa" (pilotos e pombos) · "Tião e a Greve dos Pombos" · "Tião Delivery do Espaço" · "Tião na Cozinha da Dona Neide" · "Tião Detetive" · "Tião no Banco (a fila infinita)".

## 7. Rascunho de skill (aguardando aprovação do Maicon)
`tiao-serie`: "Use ao criar episódios 3D da série Tião: roteiro com gancho, 3 planos, virada emocional e teaser; vozes fixas; motor em `tiao/engine`; entrega MP4 1080p + thumb sem texto + título/descrição/tags".
