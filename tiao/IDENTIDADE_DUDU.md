# IDENTIDADE DO DUDU — documento mestre (LEIA ANTES DE QUALQUER EPISÓDIO)

> Este é o estilo/identidade do canal do Maicon. **Não pode ser perdido nem "melhorado" sem pedido.**
> Qualquer chat/sessão do Claude que for mexer em vídeos do Dudu deve ler este arquivo e `tiao/ESTILO_TIAO.md` (histórico técnico completo) primeiro.
> Repositório: github.com/maiconteudo/maiconteudo.github.io → pasta `tiao/`.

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
9. **Thumb SEM texto** (rosto grande, expressão exagerada, 2–3 cores fortes, cenário desfocado). Texto é aplicado depois.
10. Título simples ≤ 100 caracteres com o gancho nos 40 primeiros + descrição limpa + hashtags (arquivo `titulo_descricao_EpN.txt`).
11. Áudio: loudnorm **−14 LUFS, TP −1,5**; 1080p 30 fps; legenda branca pequena, 1 linha, blocos curtos, sem destaque amarelo.
**Visual**
12. **Cenário colorido e cheio de detalhe** (nunca branco/chapado): decoração, sombras, objetos estáticos (lixeiras, árvores, carros estacionados) com profundidade correta, luz baixa (hemi ≈ .74).
13. Movimento do corpo realista (marcha com IK, sem exagero); carrinhos/veículos com forma de verdade. Sincronia labial por visemas (imperfeição leve é aceita).
14. **Zero personagens um dentro do outro**: `qa.js` precisa reportar **0 eventos** ('personagens' <0,42 m, 'cam-dentro' <0,55 m) antes de renderizar. Nunca nuca/costas no plano principal (usar posturas 3/4).

## 3. Elenco e vozes (NÃO trocar; gerar uma vez e guardar)
Speko → ElevenLabs `eleven_v3_conversational`, pt-BR (`constraints.allowedProviders.tts=['elevenlabs:eleven_v3_conversational']`).
Dudu `71UaF1rBHO8vXlliAqQg` · Dona Neide/mãe `pTvaBhRPJxXaOQkalYkj` · Seu Zé `hlq7K86mwNAjLpvQ9uMz` · Marcão `V4EwucLeOdud0GK978gm` · Tales `bwyQncWHVMGxXBkYZndk` · Vera/Rose/Vânia(provisório) `JGtej6zmb7gr7TwbIdRU` · locutor/PA/app `t5q52frgoPLFcGZPyr7A` (no mix: filtro de faixa estreita, código `E`) · Genie `O1fV5oaTW3cWjIyK8Kxa`.
Códigos de fala no `script.json`: D Dudu · d pensamento (reverb) · N Neide · V Vânia/Vera · M Marcão · T Tales · E aviso/app.
Custo de voz é irrisório (~US$0,00005/fala): ver `credits_balance_get`; **não** chamar vidIQ pago (créditos só renovam em 2026-12-20, salvo se o Maicon disser que comprou).

## 4. Motor e pipeline (tudo em `tiao/engine` + `tiao/epN`)
- Rig/atos (`rig.js`, `acts.js`): idle wave walk run jump hop scare dance fall laugh cry shrug facepalm think point knead ride drag tumble victory sit statue sneeze press fan cough hum tense zen hold(+angry/cheer/point/shock/dizzy/proud). `setAct()` cancela rota em andamento. `route(C,pts,speed)`.
- Câmera: `shot({at,h,az,el,d,fov,rate,cut,set})`, `closeOn(C,{az,d,h,fov})`, `DM` afasta a câmera; `at:` aceita personagem ou `[x,y,z]`.
- Helpers: `say`, `think`, `pa`, `anim`, `sfx`, `W`, `chapter`, `rewind`, `endCard`, `mkSet/useSet`, `holdIn/holdOut`, `separate()`.
- Fluxo de um episódio: roteiro (`ROTEIRO.md`) → aprovação do Maicon → `script.json` → Speko (1 chamada/fala) → `collect.py` → `buildvoice5.py` (trim + visemas → `voice.js`) → `epN_head.js`+`scenesN.js`+`tlN.js` (`build.sh`) → stills `probe.js` (**mostrar frames-chave antes de renderizar**) → `qa.js` (0 eventos, longo e `?short=1`) → `render_all.sh TAG FRAMES QUERY VERT` (4 workers; ~18 min longo) → `mixN.py` + loudnorm → ffmpeg (libx264 crf 21, aac 192k) → thumbs (`thumbN.js`, `VERT=1`) → Short = thumb 0,8 s + vertical (concat) → textos → copiar fontes p/ `tiao/epN` → commit/push (sem PR a menos que peçam) → entregar arquivos.
- Ambiente: Chromium/Playwright já instalados (`NODE_PATH=/opt/node-tools/node_modules`), ffmpeg, python3 com numpy. Vertical = `?v=1` (viewport 360×640, DSF 3, VK=1.9); Short = `?short=1&v=1`.
- Mix: `python3 mixN.py qa_X.json OUT.wav` (precisa da marca 'sF' para a música brilhante) → `loudnorm=I=-14:TP=-1.5:LRA=11`.

## 5. Episódios
| Ep | Título | Status |
|---|---|---|
| 1 | Os 5 Bicos | feito (Tião) |
| 2 | Bicicleta Fugitiva | feito |
| 3 | A Mentira que Cresce | feito |
| 4 | O Elevador | feito (3D, Dudu) |
| 5 | Quem Foi? | feito (+vertical) |
| 6 | Novato sempre leva a culpa? | feito |
| 7 | Gênio da Letra Miúda | PARADO (`tiao/ep7`, roteiro a reescrever) |
| 8 | A Fila do Mercado | **feito, aprovado** (long 3:09 + Short 2:54) — o estilo de referência |
| 9 | O Portão Azul (Dudu entregador de moto) | roteiro em `tiao/ep9/ROTEIRO.md`, aguardando aprovação |

**Referência de estilo preferida pelo Maicon: o longo do Ep.8 (3:09)** — "o estilo tá muito engraçado". Reproduzir sua dinâmica: cold open caótico → rebobinar → escalada com HUD → loop → tradutor.

## 6. Ep.9 em andamento (para retomar em qualquer chat)
Dudu entregador de moto (**Honda Fan 160 2025/26 remasterizada**, sem logotipos: farol LED fino com "sobrancelha", tanque "gordinho", painel digital, ponteira preta curta, placa Mercosul genérica, baú + bag, som de motor/marchas). Cidade organizada (grade de ruas e avenidas, semáforos, faixas, carros estacionados com sombra, postes, árvores, lixeiras, ponto de ônibus; luz de fim de tarde → postes acendem). Ideia escolhida: **3 pedidos na mesma bag que se misturam; clientes recebem trocados e se trocam entre si**; gancho = **portão azul** (todos azuis) → papelzinho "portão branco, com a parede cinza:" → outros portões brancos/cinzas → rodapé minúsculo "tem uma árvore na porta" → achou (o dono pintou de branco por cima do azul). Próximo passo: Maicon aprova o roteiro → stills da moto/cidade para aprovação → vozes → produção.

## 7. Como o Maicon trabalha
- Fala em português informal; pede "roteiro inteligente" e quer ver o roteiro **antes** de produzir. Aprova stills antes do render.
- Entregar sempre: MP4 longo + MP4 Short (com thumb) + thumbs (horizontal e vertical) + título/descrição. Mostrar o que foi entregue e o que mudou, sem enrolar.
- Privacidade: nunca expor e-mail/dados pessoais em serviços externos.
- Commits: terminar com `Co-Authored-By: Claude Sonnet 5.5 <noreply@anthropic.com>` + `Claude-Session: <url da sessão>`; sem modelo em artefatos; sem PR sem pedido.
- Ideia dele para ganhar tempo: ele ativa "Sonnet extra"/modo de pensamento máximo para vídeos novos.

## 8. Onde está cada coisa
- Este arquivo: `tiao/IDENTIDADE_DUDU.md` · histórico técnico: `tiao/ESTILO_TIAO.md` · thumbs: `tiao/GUIA_THUMBS.md` · skill: `.claude/skills/dudu-serie/` · roteiro atual: `tiao/ep9/ROTEIRO.md`.
- Fontes de cada episódio: `tiao/epN/` (inclui `trim.tar.gz` = vozes aparadas → não regerar). Motor: `tiao/engine/`. Utilitários: `tiao/tools/`.
- Os MP4 finais NÃO ficam no git (pesados): foram entregues no chat; se precisar de novo, re-renderizar com `render_all.sh` a partir das fontes.
