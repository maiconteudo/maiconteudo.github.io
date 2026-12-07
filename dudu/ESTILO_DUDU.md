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

## 13. Ep.9 — "O Portão Azul" (Dudu entregador de moto) (feito)
- **Premissa**: cliente diz "é o portão azul" e TODOS os portões da rua são azuis. 3 pedidos na mesma bag com etiquetas (vermelho/verde/azul → "uni, duni, tê") → Marcão (salada) e Tales (sorvete) recebem a "certa"; Vânia (pizza) manda o papelzinho "portão branco, com a parede cinza:" e, bem embaixo e minúsculo, "tem uma árvore na porta" → o portão tinha sido pintado de branco por cima do azul. Os três clientes percebem a troca, correm atrás do Dudu e fazem o "rodízio". Nota 5 estrelas ("chegou quentinho") → novo pedido para o MESMO portão azul (loop) → cartão TRADUTOR DE CLIENTE.
- **Arquivos** (`dudu/ep9`): `ep9_head.js` (helpers do episódio: HUD, papel, GPS, rewind, avaliação, nuvem/`stormTo`/`stormPing`), `scenes9.js` (sA..sF), `tl9.js`, `sets_cidade.js` (cidade), `moto.js` (moto + piloto), `mix9.py` + `finish_audio.py`, `thumb9.js`, `index.html` (HUD: `#bag` °C, `#ent` entregas, `#volt`, `#rate`, `#gps`, `#paper`, `#rew`, `#end .tr`). Motor compartilhado em `dudu/engine` (+ `three.min.js` r128, `render_sel.js`, `shotat.js`).
- **Montagem do workspace** (os arquivos são servidos de uma pasta plana): `mkdir ws && cp -r dudu/engine/* ws/ && cp dudu/ep9/* ws/ && cd ws && tar -xzf trim.tar.gz && bash build.sh` (dois `cp` separados, o 1º com `-r` por causa de `fonts/`: o `index.html` do episódio tem que sobrescrever o do motor; `build.sh` gera `episode_full.js`). Verificado: stills gerados dessa pasta são idênticos byte a byte aos do render (`NODE_PATH=/opt/node-tools/node_modules node probe.js "20" out 1`); abrir com `file://…/index.html` (vertical `?v=1`, Short `?short=1&v=1`, só uma cena `?only=sD`).
- **Cidade** (`sets_cidade.js`): Av. CENTRAL (leste-oeste, z=0, 16 m, com canteiro central), Rua do SINAL (norte-sul, x=0, semáforo), R. das ACÁCIAS (z=−40, portões AZUIS no lado norte, x≈10..50, z=−46,5), R. dos IPÊS (z=−80, portões brancos/paredes cinza) e travessas x=±60. Tráfego de mão direita com semáforo e lombadas (`CITY.bumps` → física da moto `CITY.gy`, `CITY.bumpAhead` faz a moto frear), baia da pizzaria (`BAYX`), carros estacionados, ponto de ônibus + banco, postes que acendem no fim de tarde (`setDusk`/`night`), árvores, lixeiras, plaquinhas de número nos portões. Geometria estática é "assada" com `bakeGroup(g,48)` (performance). `CITY.storm.place(x,z,alt)/show(v)` = nuvem escura destino; nuvens brancas decorativas no céu. Texturas procedurais (asfalto, calçada, grama, fachadas) mais ricas que no Ep.8.
- **Moto** (`moto.js`): grupo com rodas, guidão, farol/lanterna, baú+bag; o piloto usa `ACTS.ride9` (= `ride` + pernas abertas ao redor do tanque, `legW:.115`; `legW` é parâmetro novo em `rig.js`/`acts.js`, padrão 0, aditivo: não altera episódios antigos). Som: log `mspd` (velocidade a cada 0,1 s) → motor com marchas no mix; `rumble` = trovão baixo quando a nuvem aparece.
- **Câmera**: `shot({at,h,az,el,d,fov,cut,set})`; posição = foco + (sin az·cos el·d', sin el·d', cos az·cos el·d') com `d' = d × DM` (×1,32 se d<6, senão ×1,12). `closeOn(DU,{az,d,h,el})` com `d` < 2,2 perto de carro estacionado pode cair dentro do carro no Short (`cam-carro`): usar d ≥ 2,0 e az que abra espaço. Câmera y < 2,6 sobre carros também é sinalizada.
- **QA** (`qa.js`, `Q='?short=1'` para o Short; a posição de câmera é a mesma no vertical, só muda o fov): tipos de evento `personagens`, `cam-dentro`, `moto-calcada`, `moto-carro`, `moto-estacionado`, `pessoa-carro`, `pessoa-estacionado`, `cam-carro`, `cam-estacionado`, `cam-predio`. Entregar só com 0 eventos.
- **Rasterizador por software**: o plano de grama enorme brigava com o asfalto (z-fighting) em retrato/fov largo. Correção: grama em y=−0,05 e tesselada (70×70). Não usar `depthWrite=false`/`renderOrder` (o céu passa por cima dos gramados).
- **Fontes locais (importante)**: antes (Ep.1–8) o `index.html` carregava Fredoka/Anton do Google Fonts (`display=swap`): a fonte só baixa no primeiro uso e, com a rede lenta, um worker/quadro pode sair com a fonte reserva (Inter) → texto diferente no meio do vídeo e renders não idênticos. No Ep.9 as fontes ficam em `dudu/engine/fonts/` (`fonts.css` + woff2, licença OFL; `<link href="fonts/fonts.css">`), todo script Playwright espera `document.fonts.load(...)` e `render_ep.js`/`render_sel.js` abortam (exit 3, "FONTES NAO CARREGARAM") se Fredoka/Anton não carregarem. Verificado: stills com fonte local são **idênticos byte a byte** aos com a do Google, e quadros re-renderizados por `render_sel.js` (qualidade 93, igual ao `render_ep.js`) saem idênticos aos do render longo.
- **Cartão final**: com 4 itens do tradutor + CTA o texto cortava nas bordas; CSS `#end` ajustado (H e V). Sempre conferir H e V no último plano.
- **Áudio**: falantes E (GPS, faixa estreita), d (pensamento, reverb), D, P (pizzaiola), M, T, W (Vânia). SFX registrados em log (`voice, chime, pop, thud, horn, blink, mspd, tick, paper, whoosh, riser, sting, ding, pat, rewind, bip, rumble, step`). Mix: vozes RMS-normalizadas, motor sintetizado por velocidade, ducking, limitador, loudnorm 2 passadas → longo −14,04 LUFS/TP −1,50; Short −13,90 LUFS/TP −2,06.
- **Medidas finais** (após cortar os 13 quadros/0,4333 s iniciais em branco): longo 182,43 s (3:02); Short 169,33 s + 0,8 s thumb = 170,13 s (2:50); capítulos do longo 0:00 · 0:16 · 0:48 · 1:15 · 2:10 · 2:51 (marcas do motor sA 0,43 · sB 16,37 · sC 48,13 · sD 75,10 · sE 129,90 · sF 170,77 menos 0,43 s, arredondadas para cima).
- **Codificação final** (`encode9.sh`): `-start_number 13` nos quadros, `-ss 0.433333` no áudio, x264 `-preset veryfast -crf 20`, AAC 192k; Short = thumb V 0,8 s + quadros, áudio `atrim=start=0.433333,adelay=800|800`.
- **Thumb** sem texto (`thumb9.js`, `CFG` em JSON, `VERT=1` p/ vertical): Dudu de capacete na moto, olhos enormes e boca de preocupado olhando para a câmera, portões azuis (nº 130/140) atrás e a nuvem escura de chuva no céu; H (`thumb_ep9_h.jpg`) e V (`thumb_ep9_v.jpg`). **Publicada no Short:** a thumb V final do Maicon com texto, `thumb_ep9_v_publicada.png` (941×1672, escalada com lanczos p/ 1080×1920), é a única imagem dos 0,8 s iniciais (`encode9.sh`, variável `THUMB_V`).
- **Marca de série**: "Dudu Prego" / "Hoje é dia do Dudu" continua só como recomendação (nome do canal não confirmado).

## 14. Ep.10 — "SÓ O PÃO" (a mãe manda buscar "só o pão") — formato novo: narrador + animação viva + 60 fps (feito)
- **Premissa**: a mãe manda o Dudu ao mercado buscar *só o pão* (≈ R$ 5,00). O mercado tem 7 truques (redação cuidadosa, fatos em `ep10/ROTEIRO.md`) e ele cai em todos: sai com **R$ 412,90** e **sem o pão**. A mãe recebe o aviso do cartão, diz "deixa que eu vou" e também cai (loop). O **gancho com a mãe** (pedido, mensagem, ligação, notificação do banco, café da mãe esfriando em °C) foi pedido pelo Maicon: ganchos com mãe funcionam.
- **Longo (~7:08)**: S0 recibo (gancho) · S1 pedido · S2–S8 os sete truques (S3b/S5b/S9 = "em casa", café esfriando) · S10 virada · S10b/c/d padaria + "deixa que eu vou" · **S10e–S10i (só no longo) = "2ª tentativa"**: dia seguinte, efeito Gruen, dicas 1–5 + bônus (barriga cheia, lista, cesta, olhar para baixo, teto na fila, "o cartão tem limite"), provinha recusada, ponta de gôndola, oferta e limite resistidos; cai no chaveiro de abacaxi (R$ 49,90) e a mãe recebe outro aviso · S11 tradutor de mercado + CTA. **Short entregue (2:26,8 já com os 0,8 s de thumb)** = corte PRÓPRIO `?short=1&v=1&add=S2` (S0 S1 S2 S4 S5 S8 S9 S10 S10c S10d S11; sem `add=S2` o corte base tem ~2:07; `?drop=S10d` etc. tiram cenas se a voz estourar 2:58). **Mudança de regra**: com longo > 3 min o Short deixa de ter "o mesmo conteúdo do longo" — é um corte condensado independente (≤ 2:58) com a thumb nos 0,8 s.
- **Kit novo (opcional por episódio; Ep.1–9 inalterados; `?old=1` liga o modo antigo)**:
  - `engine/narr.js` + `narr.css` = **NARR**: legenda **karaokê** (palavra a palavra, destaque dourado com `*palavra*`; números e "R$" ficam dourados sozinhos; alinhamento pelo envelope real da voz `VOICE.env`; `NUMW` dá o peso em sílabas FALADAS de números escritos em algarismos) + balão preso à cabeça de quem fala (cor por personagem). API: `nar(id)` (narrador, promessa) · `say(C,id)` · `NARR.head(txt,{sub,col,dur})` manchete serifada · `tag(txt,{C|P|x,y,head,dy,dur})` etiqueta presa a um personagem (`C`, `head:true` = acima da cabeça), a um ponto 3D (`P`) ou a uma posição em % · `stamp(txt,{col,rot,size,x,y})` carimbo (~1,6 s; não cubra o rosto: use x/y nas laterais) · `sign({title,label,note})` placa · `spot({P})` holofote · `ghost(dur)` dissolve entre cenas · `price({int,cents})` etiqueta de preço · `notif({app,body})` notificação de celular · `list({rows,hot})` lista da mãe · `clear()`.
  - `engine/life.js` = **LIFE**: troca de peso, gestos no ritmo da fala (`LIFE.gesture(C,'palms|explain|point|shrug|hands|chest|nod|tilt|chop')`), reação de quem ouve, olhos com sacadas e piscada, antecipação ao andar/apontar; câmera com empurrão lento por plano, `punch` nas piadas e respiração. Tudo determinístico (simT + `Math.random` semeado).
  - **Narrador** Rafael (`5zhPEr1JjXte8KOSGXI1`, código `R`): sarcástico, fala em 2ª pessoa ("você"), reage à vida dos personagens, dá o fato curioso com cautela ("costuma…", "um estudo de 1982 achou…"). Humor entendível no mudo (karaokê + balões + manchetes + HUD).
  - Novos atos `baixo` / `ceu` (olhar para baixo / para o teto).
- **HUD do Ep.10** (`ep10_head.js` + `index.html`): `#conta` R$ na cesta (`HUD.conta/contaTo`) · `#cafe` °C do café da mãe (`HUD.cafe/cafeTo`, azul < 30) · `#truque` TRUQUE n/7 (`HUD.truque`; `HUD.dica(n,txt,tot)` troca o rótulo para DICA) · `#pao` ✗ NÃO PEGOU · `#fato` CURIOSIDADE · cartão final TRADUTOR DE MERCADO.
- **Cenário/props** (`sets10.js`, `props10.js`, `scenes10.js`): set `mercado10` (corredor longo com padaria ao fundo), `CESTA`, `PONTA` (ponta de gôndola "PROMOÇÃO!"), `ABX` (chaveiro de abacaxi, escala 3×), balcão de provinha, carrinho de 1937, maquininha/cartão. Durante o ato `offer` a mão levantada é **`ARM[1]`** (use `holdIn(obj,C,1,{ox,oy,oz})`; offsets alinhados ao mundo).
- **60 fps (padrão desde o Ep.10)**: `window.__dt = 1/FPS` (env `FPS=60` em `probe/qa/dumplog/render_*`; padrão dos scripts de teste continua 30). Esta máquina (4 CPUs) rende ≈ 8,6 quadros/s no total, qualquer que seja o fps ⇒ **60 fps = 2× o tempo de 30 fps** (longo de 7 min ≈ 25,7 mil quadros ≈ 50 min). `engine/render_range.sh TAG INÍCIO FIM QUERY VERT [SUF]` renderiza um intervalo em 4 workers (`r_TAG/w{SUF}0..3`, `DONE_{SUF}`, links em `r_TAG/all`) — dá para renderizar o prefixo (etapa A) enquanto o resto ainda é escrito, e a etapa B depois, porque a linha do tempo é determinística. Cada worker precisa avançar a simulação desde 0 até o seu 1º quadro (`__vstep(150,false)`), por isso os últimos workers demoram a começar.
- **Marcas mudam com o fps**: `dumplog.js` (com `FPS=60`) grava `sfx.json` (`log`, `total`, `marks`) NA MESMA taxa do render; as marcas do passo de 30 fps diferem ~1 s no fim do longo ⇒ mixar e fazer capítulos sempre com o `sfx.json` do fps final. Codificação: `encode10.sh [30|60]` (padrão 60) corta `SK=25` quadros em branco iniciais (0,4167 s) do vídeo e do áudio.
- **Pipeline de voz**: `script.json` (`[id, papel, texto]`, `*destaque*`) → `spoken.json` (forma FALADA: "efeito Grúen", "…Dudu um…") → 1 `audio_synthesize` por fala (Speko → ElevenLabs v3) → `tools/collect_tx.py spoken.json audio/` (mapeia fala→WAV pelo transcript da sessão, pega a última take) → `buildvoice5.py` (trim + visemas → `voice.js`/`voice.json`) → `trim.tar.gz`. Papéis: R narrador · D Dudu · d pensamento · N/n Neide (n = ao telefone) · V Vera · M Marcão · Z Seu Zé · E aviso/app.
- **Ferramentas** (`dudu/tools/README.md`): `sync.sh EP [WS]` (monta o workspace plano) · `pr.sh CENA "t1,t2" [VERT]` (stills + folha) · `engine/runfull.js` (corre a linha do tempo sem render) · `engine/evalat.js` (avalia JS no instante T) · `engine/dumplog.js` · `engine/qa.js`.
- **Lições**: (a) números em algarismos são falados por extenso — sem `NUMW` o karaokê adianta/atrasa o resto da frase; (b) `NARR.stamp` sobre o rosto estraga o plano — use as laterais; (c) em planos de objeto na mão, depure a posição da mão com `evalat.js` (`DU.ARM[i].hand`) em vez de adivinhar; (d) QA precisa de 0 eventos nos dois cortes (longo e `?short=1`); (e) o Short usa a thumb do Maicon nos 0,8 s (placeholder só até ele mandar a final).
- **Lições da entrega do longo (Ep.10)**: (f) **conferir o cartão final em H e em V** — `NODE_PATH=/opt/node-tools/node_modules node evalat.js "?only=S11" 23 '…getBoundingClientRect…'`: título + 5 linhas + CTA + botão precisam somar < 56u no 16:9 (o cartão cortou título e botão no longo; os ajustes só-horizontais ficam em `html:not(.vert) #end …`, o vertical não muda); (g) o HUD fica ligado até o fim: `HUD.off()` quando o cartão final aparece (feito só no horizontal; o Short entregue ainda tem o HUD desbotado atrás do cartão); (h) o AAC 192k soma ~0,5–1,1 dB de pico real (WAV com TP −1,5 virou −0,4 dBTP): `encode10.sh` aplica `AGAIN=-0.4` dB (≈ −1,2 dBTP, ≈ −14,4 LUFS); (i) **extrair e olhar os últimos quadros e uma folha de capítulos do MP4 final ANTES de entregar**; (j) re-renderizar só um trecho é barato: `render_range.sh long INÍCIO FIM "" "" C` sobrescreve os links de `r_long/all` (cada worker ainda simula desde 0, ~2 min) e depois recodifica; (k) detalhe conhecido: o selo `DICA 3/5` fica parado durante a montagem S10g/S10h até a dica 4 (melhoria opcional: `HUD.off()` nesse trecho).
