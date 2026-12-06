# IDENTIDADE DO DUDU — documento mestre (LEIA ANTES DE QUALQUER EPISÓDIO)

> Este é o estilo/identidade do canal do Maicon. **Não pode ser perdido nem "melhorado" sem pedido.**
> Qualquer chat/sessão do Claude que for mexer em vídeos do Dudu deve ler este arquivo e `dudu/ESTILO_DUDU.md` (histórico técnico completo) primeiro.
> Repositório: github.com/maiconteudo/maiconteudo.github.io → pasta `dudu/`.

## 1. O que é a série
Comédia **3D animada em pt-BR**, feita 100% em código (Three.js r128 toon + Playwright + ffmpeg). Personagem fixo **Dudu** (Eduardo): boneco de contorno preto grosso, cabeça grande, rosto simples e fofo, cabelo curto, óculos estilo Juliet/lupa na testa, corrente de prata. Desastrado, falador, sonhador.
Cada episódio = **um "dia comum de uma pessoa comum"** que todo brasileiro reconhece (fila de mercado, elevador, 1º dia no escritório, entrega…), com **história de causa e efeito**, gancho forte e humor que funciona **no mudo**.
Canal: nome ainda NÃO definido ("Vida doDudu" recusado; recomendado **Dudu Prego**, slogan "Hoje é dia do Dudu").

## 2. As regras que NUNCA mudam (o que o Maicon aprovou/exigiu)
**Roteiro**
1. Gancho nos 2 primeiros segundos com a PRÓPRIA situação (flash-forward do caos → "rebobinar" para o horário real).
2. Querer claro em 10 s; história inteligente, plausível, **fair play** (a pista aparece antes de qualquer fala); **causa e efeito** (nada de gag solta).
3. Regra de três, escalada com **medidor na tela** (HUD: Filômetro, Culpômetro, Mentirômetro, BAG°C…), callbacks, virada final e **loop** (a situação recomeça).
4. Pensamentos do Dudu = voz interna com reverb, sem mexer a boca, legenda em itálico.
5. Fecha com **cartão-tradutor** engraçado (ex.: TRADUTOR DE MÃE) + **CTA de comentário** que ensina a rever o vídeo.
6. Humor entendível **sem som** (o celular do Maicon não toca áudio: validar áudio por LUFS/duração/razão fala-por-caractere, nunca "de ouvido").
7. HUD de relógio nunca pode ser confundido com a hora real (cartão "SÁBADO 10h02"; cronômetros em "23 min 08 s").
**Formato**
8. Vídeo longo **≥ 3:00** (meta futura ~10 min). **Short vertical 9:16 (1080×1920) ≤ 2:58** e **com o mesmo conteúdo/animações do longo** (só encurtando pausas — flag `TRIM`), com a **thumb embutida nos primeiros 0,8 s**.
9. **Thumb SEM texto** (rosto grande, expressão exagerada, 2–3 cores fortes, cenário desfocado). Texto é aplicado depois — pelo Maicon, em outro app (Ep.9: "QUAL DOS PORTÃO AZUL?" com setas vermelhas, "?" e contorno azul; guardada em `dudu/ep9/thumb_ep9_v_publicada.png`). Quando o Maicon mandar a thumb final, **ela substitui a nossa e é a ÚNICA imagem nos 0,8 s iniciais do Short**.
10. Título simples ≤ 100 caracteres com o gancho nos 40 primeiros + descrição limpa + hashtags (arquivo `titulo_descricao_EpN.txt`).
11. Áudio: loudnorm **−14 LUFS, TP −1,5**; 1080p 30 fps; legenda branca pequena, 1 linha, blocos curtos, sem destaque amarelo.
**Visual**
12. **Cenário colorido e cheio de detalhe** (nunca branco/chapado): decoração, sombras, objetos estáticos (lixeiras, árvores, carros estacionados) com profundidade correta, luz baixa (hemi ≈ .74).
13. Movimento do corpo realista (marcha com IK, sem exagero); carrinhos/veículos com forma de verdade. Sincronia labial por visemas (imperfeição leve é aceita).
14. **Zero personagens um dentro do outro**: `qa.js` precisa reportar **0 eventos** ('personagens' <0,42 m, 'cam-dentro' <0,55 m) antes de renderizar. Nunca nuca/costas no plano principal (usar posturas 3/4).
15. **Nada de anormal (Ep.9)**: veículos andam certinho — **mão direita**, param no sinal vermelho/pare, reduzem na lombada; **moto nunca na calçada**, nunca dentro de carro/poste/prédio; piloto **montado de verdade** (pernas abertas em volta do tanque: parâmetro `legW`). `qa.js` também precisa dar **0 eventos** de `moto-calcada`, `moto-carro`, `moto-estacionado`, `pessoa-carro`, `pessoa-estacionado`, `cam-carro`, `cam-estacionado`, `cam-predio`.
16. **Céu e destino (dispositivo de série, a partir do Ep.9)**: nuvens brancas no céu; quando o episódio tem um destino, uma **nuvem escura de chuva** aparece ~3 quarteirões à frente marcando para onde o entregador tem que ir (`CITY.storm`); ao entregar, ela "pula" para o próximo destino. Futuros episódios podem variar o clima/nuvens, mas manter a ideia: o cenário é organizado e o espectador sempre sabe para onde o personagem vai.

## 3. Elenco e vozes (NÃO trocar; gerar uma vez e guardar)
Speko → ElevenLabs `eleven_v3_conversational`, pt-BR (`constraints.allowedProviders.tts=['elevenlabs:eleven_v3_conversational']`).
Dudu `71UaF1rBHO8vXlliAqQg` · Dona Neide/mãe `pTvaBhRPJxXaOQkalYkj` · Seu Zé `hlq7K86mwNAjLpvQ9uMz` · Marcão `V4EwucLeOdud0GK978gm` · Tales `bwyQncWHVMGxXBkYZndk` · Vera/Rose/Vânia(provisório) `JGtej6zmb7gr7TwbIdRU` · locutor/PA/app `t5q52frgoPLFcGZPyr7A` (no mix: filtro de faixa estreita, código `E`) · Genie `O1fV5oaTW3cWjIyK8Kxa`.
Códigos de fala no `script.json`: D Dudu · d pensamento (reverb) · N Neide · V Vânia/Vera · M Marcão · T Tales · E aviso/app.
Custo de voz é irrisório (~US$0,00005/fala): ver `credits_balance_get`; **não** chamar vidIQ pago (créditos só renovam em 2026-12-20, salvo se o Maicon disser que comprou).

## 4. Motor e pipeline (tudo em `dudu/engine` + `dudu/epN`)
- Rig/atos (`rig.js`, `acts.js`): idle wave walk run jump hop scare dance fall laugh cry shrug facepalm think point knead ride drag tumble victory sit statue sneeze press fan cough hum tense zen hold(+angry/cheer/point/shock/dizzy/proud). `setAct()` cancela rota em andamento. `route(C,pts,speed)`.
- Câmera: `shot({at,h,az,el,d,fov,rate,cut,set})`, `closeOn(C,{az,d,h,fov})`, `DM` afasta a câmera; `at:` aceita personagem ou `[x,y,z]`.
- Helpers: `say`, `think`, `pa`, `anim`, `sfx`, `W`, `chapter`, `rewind`, `endCard`, `mkSet/useSet`, `holdIn/holdOut`, `separate()`.
- Fluxo de um episódio: roteiro (`ROTEIRO.md`) → aprovação do Maicon → `script.json` → Speko (1 chamada/fala) → `collect.py` → `buildvoice5.py` (trim + visemas → `voice.js`) → `epN_head.js`+`scenesN.js`+`tlN.js` (`build.sh`) → stills `probe.js` (**mostrar frames-chave antes de renderizar**) → `qa.js` (0 eventos, longo e `?short=1`) → `render_all.sh TAG FRAMES QUERY VERT` (4 workers; ~18 min longo) → `mixN.py` + loudnorm → ffmpeg (libx264 crf 21, aac 192k) → thumbs (`thumbN.js`, `VERT=1`) → Short = thumb 0,8 s + vertical (concat) → textos → copiar fontes p/ `dudu/epN` → commit/push (sem PR a menos que peçam) → entregar arquivos.
- Ambiente: Chromium/Playwright já instalados (`NODE_PATH=/opt/node-tools/node_modules`), ffmpeg, python3 com numpy. Vertical = `?v=1` (viewport 360×640, DSF 3, VK=1.9); Short = `?short=1&v=1`.
- Mix: `python3 mixN.py qa_X.json OUT.wav` (precisa da marca 'sF' para a música brilhante) → `loudnorm=I=-14:TP=-1.5:LRA=11`. Desde o Ep.9: `python3 mix9.py sfx_long.json raw.wav` + `python3 finish_audio.py raw.wav out.wav` (limitador + loudnorm em 2 passadas → −14 LUFS, TP ≤ −1,5).
- **Determinismo (obrigatório desde o Ep.9)**: todo script Playwright (`probe.js`, `qa.js`, `render_ep.js`, `render_sel.js`, `thumb*.js`) trava `window.__freeze` com `Object.defineProperty(window,'__freeze',{get:()=>true,set:()=>{},configurable:true})` em `addInitScript`; sem isso o `director.js` solta o congelamento e a linha do tempo anda em tempo real antes do primeiro `__vstep`. As fontes (Fredoka/Anton) são locais em `dudu/engine/fonts/` (nunca depender do Google Fonts no render). Os logs `sfx_long.json`/`sfx_short.json` (via `qa.js` com `QO=arquivo`) alimentam o mix e as marcas de capítulo.
- **Short = thumb + vertical**: renderizar `?short=1&v=1` (`VERT=1`), codificar com o áudio do Short e concatenar `thumb_V` (0,8 s, 1080×1920) antes; o áudio ganha `adelay=800|800`. Conferir duração (<2:58) e LUFS dos MP4 finais.
- Para renderizar só um trecho (conferir um plano/correção): `node render_sel.js A B STEP DIR` (env `VERT`, `DSF`, `PAGE`, `Q`).

## 5. Episódios
| Ep | Título | Status |
|---|---|---|
| 1 | Os 5 Bicos | feito (Tião) |
| 2 | Bicicleta Fugitiva | feito |
| 3 | A Mentira que Cresce | feito |
| 4 | O Elevador | feito (3D, Dudu) |
| 5 | Quem Foi? | feito (+vertical) |
| 6 | Novato sempre leva a culpa? | feito |
| 7 | Gênio da Letra Miúda | PARADO (`dudu/ep7`, roteiro a reescrever) |
| 8 | A Fila do Mercado | **feito, aprovado** (long 3:09 + Short 2:54) — o estilo de referência |
| 9 | O Portão Azul (Dudu entregador de moto) | **feito** (longo 3:02 + Short 2:50, 0 eventos de QA) — fontes em `dudu/ep9` |

**Referência de estilo preferida pelo Maicon: o longo do Ep.8 (3:09)** — "o estilo tá muito engraçado". Reproduzir sua dinâmica: cold open caótico → rebobinar → escalada com HUD → loop → tradutor.

## 6. Ep.9 "O Portão Azul" — feito (para retomar/continuar em qualquer chat)
Dudu entregador de moto (**Fan 160-inspired**, vermelha, SEM logotipos: farol LED fino com "sobrancelha", tanque "gordinho", painel digital, ponteira preta curta, placa Mercosul genérica, baú + bag; som de motor/marchas que acompanha a velocidade). Cidade organizada em grade (Av. Central z=0; ruas R1 z=−40 e R2 z=−80; mão direita, semáforos, faixas, lombadas, carros estacionados, postes que acendem no fim de tarde, árvores, lixeiras, ponto de ônibus, portões azuis na R1).
História: gancho = "todos os portões são azuis" → rebobinar "SEXTA 19h02" → 3 pedidos na MESMA bag (etiquetas viram "uni, duni, tê") → entregas 1 e 2 (Marcão salada, Tales sorvete) → portão azul da Vânia: papelzinho minúsculo "portão branco, com a parede cinza:" + rodapé mínimo "tem uma árvore na porta" (fair play: está escrito desde o início) → o dono pintou o portão por cima → os 3 clientes trocados correm atrás do Dudu → "faz o rodízio" (cada um troca com o outro) → nota 5 estrelas ("chegou quentinho") → novo pedido, mesmo portão azul (loop) → cartão **TRADUTOR DE CLIENTE** + CTA ("pior instrução de endereço?"). HUD: BAG °C (esfriando), ENTREGAS ✔ n/3, GPS, avaliação ★.
Números finais: **longo 3:02,4** (182,43 s) e **Short 2:50,1** (thumb 0,8 s + 169,33 s, conteúdo igual ao longo com `TRIM`), QA **0 eventos** nos dois, áudio −14 LUFS / TP ≤ −1,5. Thumbs sem texto H (1920×1080) e V (1080×1920): `thumb_ep9_h.jpg`, `thumb_ep9_v.jpg`. Textos: `titulo_descricao_Ep9.txt`. Roteiro/diálogo: `ROTEIRO.md` + `script.json`.
Lições novas (detalhes em `ESTILO_DUDU.md` §13): (a) **determinismo** — `__freeze` precisa ser travado com `Object.defineProperty` em TODO script Playwright, senão o relógio em tempo real adianta a linha do tempo e cada render sai diferente; (b) **z-fighting** do gramado gigante contra o asfalto no rasterizador por software (retrato/fov largo): gramado em y=−0,05 e tesselado 70×70 (nunca `depthWrite=false`); (c) câmera `closeOn` com `d` < 2,2 perto de carro estacionado dá `cam-carro` no Short; (d) fim-de-cartão: texto grande demais corta nas bordas — sempre conferir H e V; (e) fontes do Google carregam por rede no 1º uso → usar as fontes locais (`dudu/engine/fonts`); (f) o motor mostra 0,43 s de céu em branco antes da 1ª cena (`W(.4)` inicial): **cortar os 13 primeiros quadros e 0,4333 s do áudio** na codificação (`encode9.sh`), senão o Short mostra um clarão em branco logo após a thumb.

## 7. Como o Maicon trabalha
- Fala em português informal; pede "roteiro inteligente" e quer ver o roteiro **antes** de produzir. Aprova stills antes do render.
- Entregar sempre: MP4 longo + MP4 Short (com thumb) + thumbs (horizontal e vertical) + título/descrição. Mostrar o que foi entregue e o que mudou, sem enrolar.
- Privacidade: nunca expor e-mail/dados pessoais em serviços externos.
- Commits: terminar com `Co-Authored-By: Claude Sonnet 5.5 <noreply@anthropic.com>` + `Claude-Session: <url da sessão>`; sem modelo em artefatos; sem PR sem pedido.
- Ideia dele para ganhar tempo: ele ativa "Sonnet extra"/modo de pensamento máximo para vídeos novos.

## 8. Onde está cada coisa
- Este arquivo: `dudu/IDENTIDADE_DUDU.md` · histórico técnico: `dudu/ESTILO_DUDU.md` · thumbs: `dudu/GUIA_THUMBS.md` · skill: `.claude/skills/dudu-serie/` · episódio mais recente: `dudu/ep9/` (roteiro `ROTEIRO.md`, textos `titulo_descricao_Ep9.txt`).
- Fontes de cada episódio: `dudu/epN/` (inclui `trim.tar.gz` = vozes aparadas → não regerar). Motor: `dudu/engine/`. Utilitários: `dudu/tools/`.
- Os MP4 finais NÃO ficam no git (pesados): foram entregues no chat; se precisar de novo, re-renderizar com `render_all.sh` a partir das fontes.
