# Série "Dudu" — Bíblia de estilo (memória do projeto)
> Nota: o personagem se chamava **Tião** nos Ep.1–3 e foi renomeado para **Dudu** no Ep.4. A pasta (antes `tiao/`) agora é `dudu/`; no código (`cast.js`, variável `tiao`) o nome antigo permanece só por histórico. Onde o texto abaixo diz "Tião", leia "Dudu".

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

## 3. Pipeline (pasta `dudu/engine` + `dudu/epN`)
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
`tiao-serie`: "Use ao criar episódios 3D da série Tião: roteiro com gancho, 3 planos, virada emocional e teaser; vozes fixas; motor em `dudu/engine`; entrega MP4 1080p + thumb sem texto + título/descrição/tags".

## 8. ATUALIZAÇÃO (Ep.4 "O Elevador") — personagem renomeado + novas regras
- **Nome do personagem (provisório): Dudu (Eduardo)** — Maicon não gostou de "Tião Dá Um Jeito". Canal CONFIRMADO pelo Maicon: "Vida doDudu" (escrito junto: doDudu, como @omaiconteudo; hashtag #vidadodudu; arroba sugerido @vidadodudu). Personagem Dudu ainda sem confirmação formal; no código `cast.js` o `tiao` continua existindo e `const dudu=tiao`.
- **Visual**: cabelo CURTO (`hair:'short'` no `rig.js`) em vez do topete grande; **óculos chique estilo Juliet/Lupa** que ficam na testa (`sp.shades`, `shadesAnim(C,from,to,sec)`; 0=testa, 1=no rosto → "modo detetive").
- **Animação**: marcha v2 (IK de pernas, pé plantado, braços em contrafase, torção do tronco, inclinação por aceleração) em `acts.js` (`GW` andar, `GR` correr). Movimentos realistas, sem exagero.
- **Legenda**: branca, pequena, 1 linha, em blocos curtos, sem destaque amarelo nem etiqueta de falante (`director.js`).
- **Roteiro (regras novas)**: gancho com a PRÓPRIA situação nos 2 primeiros segundos; história inteligente e plausível (nada absurdo); *fair play* (a pista aparece no 1º plano, antes de qualquer fala); regra de três; números quase-batendo (372/350 → 352 → 350,8 → tira 25 kg de ferramenta → 325,8); *callbacks* (ata, peruca ao contrário); CTA de comentário que ensina a rever o vídeo ("em que segundo você viu a caixa?"); teaser do próximo. Tempo ≤ 2:59.
- **Formato viral usado**: "mistério de dedução + contagem regressiva" (HUD de relógio 9:52 → 10:03 e carga em kg) sobre o formato "quem é o culpado / encaixe tudo em espaço limitado".
- **Câmera — armadilhas** (todas já mordidas no Ep.4):
  - `at:` aceita **personagem (`.S`) ou array `[x,y,z]`**. Passar um `THREE.Group` (ex.: `ELV.tb`) cai em `[0,1,0]`. Para objetos, use array.
  - Câmera dentro de uma cabeça = quadro preto. Nunca usar `az` pequeno com `d` curto quando há outro personagem entre câmera e alvo; confira com `probe_cam`/`dbgray.js` (raycast no centro da câmera).
  - Movimento `go` (mola) atravessa personagens; para inserts use `cut`.
  - Paredes de cenário são **planos de um lado só** (câmera pode ficar fora); caixas largas que cruzam a abertura da porta bloqueiam a vista — dividir em duas.
  - Personagens que saem andando em direção à câmera tapam o quadro: use ângulos laterais (`az` ±45–70) para travessias.
- **Pipeline**: `sfxdump.js` gera `sfx.json` (use a versão passo-a-passo `__vstep(1)`, pois passos em blocos de 150 adiantam/atrasam eventos até ~3 quadros). `mix_ep4.py`: vozes RMS-normalizadas + SFX sintetizados (buzz, doorclose, tick, ding…) + jazz de elevador (Dm7–G7–Cmaj7–Am7) com ducking → `loudnorm I=-14 TP=-1.5`.
- **Entrega do Ep.4**: 1080p (~91 MB) + 720p (~23 MB), 2:48, −14,1 LUFS / pico −1,0 dBFS, thumb sem texto, `titulo_descricao.txt`. Vozes cortadas em `ep4/trim.tar.gz` (não regerar: custa créditos).
- **Atenção Shorts**: o render é 16:9; para contar como Short precisa de versão vertical 9:16 (pendente — layout de câmera/HUD precisaria ser refeito).

## 9. ATUALIZAÇÃO (Ep.5 "Quem Foi?") — regras novas

**Roteiro (obrigatório a partir do Ep.5):** o vídeo precisa ter *sentido* e ser um "dia comum de uma pessoa comum" com situação reconhecível (identificação). Estrutura: gancho no momento do problema (flash-forward) → "voltar 3 minutos" → contexto (entrada do prédio, portaria, chamar o elevador, vizinhos) → o problema → clima estranho → reviravolta/confissão → pergunta para comentários + teaser do próximo. Pensamentos do personagem = voz sem mexer a boca, com reverb e legenda em itálico.

**Anti-bug de personagens (nunca mais um dentro do outro):**
- `separate(dt)` em `director.js`: empurra pares a < 0.5 m (desligar por personagem com `S.noSep`).
- Rotas por pontos (`route(C,pts)`), entradas escalonadas (≥ 0.9 s entre personagens pela porta), espaçamento mínimo de 0.7 m entre cabeças em planos de perfil.
- Scanner `qa.js` (`window.__qaOn=true`): roda a linha do tempo inteira e lista "personagens" (< 0.42 m) e "cam-dentro" (câmera a < 0.55 m de um corpo). **Entregar só com 0 eventos.** Foco de câmera num personagem que está andando = câmera pode cair na rota de outro: use ponto fixo.
- Revisar stills (`probe.js`) de cada plano: perspectiva pode "fundir" personagens alinhados com a câmera — mude o ângulo.

**Sincronia labial por visemas:** `buildvoice5.py` extrai por quadro (30 fps) abertura (RMS), formantes LPC F1/F2 (abertura/largura/arredondar), energia de alta frequência (dentes em fricativas) e vales de energia (lábios fecham). `C.setMouth('talk',…,vv)` desenha elipse + dentes + língua; boca antecipa o áudio em 1 quadro.

**Determinismo:** `__vstep` agora libera a thread a cada quadro (setTimeout 0): o resultado independe de como o passo é fatiado.

**HUD Ep.5:** pílula CLIMA (4 níveis), andar, relógio "SEG 8:57", cartão de capítulo; thumbnail sempre sem texto.

## 10. Regras de formato (definidas pelo dono do canal)
- Vídeo longo: mínimo 3:00 (meta futura: ~10 min). Short: vertical 9:16 (1080x1920) e menos de 2:59.
- Versão vertical = mesmo roteiro/áudio/câmera, re-renderizado com `?v=1` (`VERT=1 Q='?v=1' node render_ep.js A B dir`, viewport 360x640 DSF3). O fov vertical é multiplicado por VK=1.9 para manter o enquadramento da cena; legenda, HUD e cartões usam as regras `.vert` do index.html (zonas seguras do Shorts: legenda a 17% da base, HUD no topo 6,5%).
- Thumbnail sempre SEM texto (`thumb5.js` horizontal, `thumb5v.js` vertical).
- Ep.6 (aprovado o título): "Novato sempre leva a culpa?" — 1º dia no escritório, HUD "Culpômetro" (0→100%), virada: Dudu vira o que desconfia do novo novato. "A Fila Mais Rápida" (mercado) fica para o Ep.7.

## 11. Ep.6 — "Novato sempre leva a culpa?" (feito)
- Long 3:31 (16:9) + Short vertical (A+B+D+E+G, sem C e sem a "Prova C", `?short=1&v=1`, ~2:43).
- Cenário `escritorio` (`sets_office.js`), HUD Culpômetro (#culpa), `closeOn()` agora escolhe o az automaticamente para não ter personagem na frente da câmera nem câmera fora da sala.
- Câmeras largas: manter z da câmera < 6.2 (parede do elevador em z=6.5). `d` >= 6 é multiplicado por 1.12 → cuidado.
- Atos que não existem como ACT: cheer/shock/proud/angry → usar `setAct(C,'hold',{hold:'...'})`.
- Thumb sem texto: `thumb6b.js` (todos apontando para o Dudu suado), `VERT=1` para 9:16.
- Nome do canal: AINDA NÃO CONFIRMADO ("Vida doDudu" foi recusado). Candidatos: Dudu Prego (recomendado, slogan "Hoje é dia do Dudu"), Hoje é dia do Dudu, Paradoxo do Dudu.

## 12. Ep.8 — "A Fila do Mercado" (mãe: "volto em dois minutinhos") (feito)
- Premissa: Dudu e a mãe no caixa; ela "volta em dois minutinhos" e some 23 min. Todo mundo passa na frente (tiozinho do limão, Vânia + 3 carrinhos + bebê, Marcão + churrasco, Tales + chiclete, montagem de 3 extras). Mãe volta: "Achei o que eu estava procurando! Agora vamos passar a compra!"; o requeijão está sem preço (callback do aviso do tomate); no fim ela "esqueceu o café" → loop.
- Estrutura: cold open flash-forward (fila furiosa, Filômetro 23:08, "NA FRENTE: 7") → rebobinar "SÁBADO 10:02" → setup (trocar de caixa) → espera → volta → loop → cartão "TRADUTOR DE MÃE" (CTA de comentário).
- Long 3:09 (0 eventos de QA). Short vertical (`?short=1&v=1`) = MESMO conteúdo do longo, só com pausas encurtadas (flag `TRIM`), 2:53 + 0,8 s de thumb no início = 2:54 (limite 2:59).
- Cenários: `sets_mercado.js` (mercado com caixas 4/3/2 + `corredor` de laticínios). HUD: `#fil` Filômetro (tempo na fila + passaram na frente), `#pa` aviso do alto-falante (voz com filtro "E" no `mix8.py`), `#tem` "quem tem o quê", `#end .tr` Tradutor de Mãe.
- Lições de câmera/estágio: em fila de perfil os personagens mostram a nuca → usar posturas 3/4 (`QF=-1.05`, `faceTo(...,w<1)`), cortar com `closeOn`; planos de "serve" tight (el 4, d≈4.6–5.2). `setAct()` cancela uma rota em andamento (não chamar enquanto o personagem caminha). Cutaway entre cenários: esconder personagens/carrinhos do cenário anterior (`toCor()/toMk()`).
- Thumb: `thumb8.js` (sem texto; Dudu chocado com a fila furiosa atrás). Textos: `titulo_descricao_Ep8.txt`.
- Mix: `mix8.py` (novos sfx: bip, chime, buzz, sting, wind, cheer; voz do aviso com filtro estreito).
- Ep.7 (Gênio da Letra Miúda) ficou parado em `dudu/ep7` (cenário garagem, roteiro e vozes prontos; faltam rever o roteiro, render e mix).

- Ajustes pós-feedback: Filômetro agora lê "23 min 08 s" (não parece relógio; o cartão é "SÁBADO 10h02"); cenário colorido (piso pêssego/creme, parede verde-água e amarela, cartazes, bandeirolas, plantas; corredor com piso azul); exposição da luz reduzida (hemi .74); carrinhos azul-acinzentados.
