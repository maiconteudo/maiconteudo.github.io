# ESTADO ATUAL — série Dudu (atualizado em 2026-12-07)

> ## ⚡ RETOMANDO EM CHAT NOVO OU OUTRA CONTA? (2026-12-07)
> 1. **A pasta `dudu/` só existe na branch `ccr-e132b764-jcl4tf`** (a `main` não tem). Traga-a: `git fetch origin ccr-e132b764-jcl4tf && git checkout -B <sua branch> FETCH_HEAD` — ou o Maicon pede um PR para a `main`.
> 2. Cole o prompt de `dudu/PROMPT_CHAT_NOVO.md` no chat novo (tem também o checklist da outra conta: GitHub + Speko).
> 2b. **Teste Ep.11 (2026-12-08):** o motor do Ep.11 já existe em `dudu/ep11/` (index/ep11_head/props11/scenes11/tl11/sets_office11/mix11/encode11_teste + `trim.tar.gz` das vozes do teste). Cena de teste **S0** (escritório à noite, 19h00: a mãe liga no viva-voz, `FALTAM 5h00 PRO NATAL`, `RELÓGIO REAL 1,0×`, termina na manchete "FALTA MUITO?"), vertical 60 fps ≈ 48 s, QA 0 eventos. Reproduzir: `tools/sync.sh ep11 ws && cd ws` → `?only=S0&v=1` (stills com `tools/pr.sh S0 …`, QA `Q="?only=S0&v=1" node qa.js`, `FPS=60 Q="?only=S0&v=1" node dumplog.js`, `python3 mix11.py sfx.json raw.wav && python3 finish_audio.py raw.wav ep11_teste_audio.wav`, `FPS=60 ./render_range.sh teste 0 2931 "?only=S0&v=1" 1 R`, `./encode11_teste.sh`). Lições: o rig do Dudu tem cabeça enorme e braços que só abrem no plano frontal (não alcançam o ouvido) → ligação sempre em **viva-voz** com o celular na mesa; mão grande de inserto = `HANDC` (clone da mão); camera atrás da mesa precisa de `MONV(false)`.
> 2c. **Teste do Ep.11 ENTREGUE (2026-12-08):** `ep11_TESTE_abertura_vertical_60fps.mp4` — 48,4 s, 1080×1920, 60 fps, −14,2 LUFS, pico −3,4 dBFS, QA 0 eventos, sem erro de decodificação (o MP4 não vai para o git; regenerar com os comandos de 2b). **Pendente: o OK do Maicon** para seguir ao Ep.11 completo (primeiro só os **stills** da casa da mãe e do Dudu criança, sem renderizar nada); o roteiro v2 continua sem aprovação explícita. Saldo do Speko: US$ 1,94.
> 2d. **Ganchos v3 (2026-12-08):** o Maicon quer fazer o Ep.11 completo (longo + Short) e **melhorar os ganchos**; ele vai mandar contextos para estudar (prints de retenção, links de ganchos bons, frases reais da mãe). Proposta em `dudu/ep11/GANCHOS_v3.md` (diagnóstico medido do teste: 1ª voz em 4,8 s, melhor piada em 24,7 s; abertura nova com a mãe falando no 1º quadro, piada em ~12 s, promessa da carta em ~20 s, som sob a thumb, Short em loop). **Aguardando: escolha/ajuste dos ganchos + contextos do Maicon → roteiro v3 → stills.** Nada renderizado.
> 2e. **Cenários com imagens (2026-12-08):** o Maicon quer fundos com profundidade gerados no Flow/ChatGPT e remasterizados em forma realista; não há conector do Flow (busca no registro sem resultado) e o PC dele não está listado como pasta. Plano e lista de cenários/prompts em `dudu/ep11/CENARIOS_FLOW.md` (imagem-base 3D sem personagens → ele remasteriza → eu uso como fundo com profundidade; teste A realista × B 3D polido antes de usar). Entrega das imagens: chat ou GitHub em `dudu/ep11/bg/`. Também em estudo: referências de vídeos virais (prints: Japão 9,5 mi / 2,4 mi, astronauta 694 mil); o Maicon vai mandar links + transcrição (YouTube bloqueado no ambiente).
> 2f. **Fotos de referência dos personagens (2026-12-08):** folhas do Dudu (turnaround, expressões, poses) e do elenco (Neide, Seu Zé, Vera, Marcão) + recortes transparentes em `dudu/ref/personagens/` (README com a ficha de prompt); script em `dudu/tools/charsheet.js`. Faltam no motor: Dudu criança e Neide jovem. Serve para o Maicon anexar no Flow/ChatGPT.
> 2g. **Cenários de imagem + Dudu 3D (teste 2026-12-08):** o Maicon gerou 6 cenários no Flow (rua/escada, escritório, palco, sala da mãe, vitrine, cozinha). Provado: profundidade automática (modelo ONNX baixado do GitHub Releases; HF é bloqueado), câmera com push-in/giro de ~6° e Dudu 3D animado na frente (clipe de 5 s, H e V). Método, scripts e limites em `dudu/tools/PLATES.md` (`plate_depth.py`, `platetest.js`). Limites: sem giro 360°, buracos em objetos próximos, resolução do Flow ≥ 2000 px, precisa do cenário **vazio**. **Aguardando o OK do Maicon para adotar no Ep.11** e pedir as versões vazias (16:9 e 9:16, 2–3 ângulos).
> 2h. **Cenários existentes sem personagens (2026-12-08):** a pedido do Maicon ("me mande os cenários que o Dudu tem; eu crio o realismo neles"): 11 cenários (escritório, rua, padaria, escada, parque, elevador, garagem, cidade, mercado, corredor, mercado10) × 3 ângulos × H e V. Cópias leves em `dudu/ref/cenarios/` (README com origem, uso no Ep.11 e prompt); originais 2560×1440 / 1440×2560 enviados no chat; script `tools/setshots.js` + `tools/setshots_cfg.json`. **Aguardando:** o Maicon remasterizar no Flow/ChatGPT e mandar as melhores (e o OK do look "cenário real + Dudu 3D" para o Ep.11).
> 3. **Ep.11 = NATAL** (pedido do Maicon): as palavras dele estão em `dudu/ep11/BRIEFING_MAICON.md`; o **Formulário 2** já foi respondido (BRIEFING §11; não refazer). **Roteiro v2 em `dudu/ep11/ROTEIRO.md` (aguardando aprovação do Maicon); nada produzido ainda.**

> **Arquivo de retomada.** Sessão nova ou chat limpo (`/clear`)? Comece por aqui, depois `IDENTIDADE_DUDU.md` (regras) → `ESTILO_DUDU.md` (§14 = Ep.10) → `tools/README.md` (comandos). Skill: `.claude/skills/dudu-serie`.
> Atualize este arquivo (e faça commit/push) **antes** de limpar o chat e ao fim de cada entrega. Nunca limpe o chat no meio de um render.

## Onde estamos
- Repositório `maiconteudo/maiconteudo.github.io`, branch de trabalho `ccr-e132b764-jcl4tf` (push só nela; **sem PR a menos que o Maicon peça**).
- Último episódio: **Ep.10 "Só o Pão"** (a mãe manda buscar só o pão; mercado com 7 truques; narrador sarcástico + kit NARR/LIFE + **60 fps**). Fontes e vozes aparadas em `dudu/ep10/` (`trim.tar.gz`); roteiro `ROTEIRO.md`; textos prontos `titulo_descricao_Ep10.txt`.
- **Short vertical do Ep.10: ENTREGUE** — 2:26,8 (146,78 s), 1080×1920, 60 fps, −14,0 LUFS, com a thumb final do Maicon ("E o Pão, comprou? 😡😂", `thumb_ep10_v_publicada.png`) nos 0,8 s iniciais.
- **Longo do Ep.10: ENTREGUE** — 7:08,6 (428,6 s), 1920×1080, 60 fps, 25.716 quadros, −14,4 LUFS / −1,2 dBTP, 336 MB (etapas A 0–17.850 + B 17.850–25.741 + C 24.300–25.741 re-renderizada com o cartão final corrigido para 16:9; encode = cabeça + cauda concatenadas, SPS idêntico, 0 erros de decodificação). Título/descrição/capítulos/comentário fixado: `titulo_descricao_Ep10.txt`.
- O longo **não** leva thumb embutida: o Maicon sobe a horizontal (`thumb_ep10_h.jpg` como base) como miniatura personalizada no YouTube.

## Como o Maicon quer (resumo; detalhes em IDENTIDADE §2 e §7)
- Longo ~7–8 min, Short ≤ 2:58, **60 fps em tudo**. Dar ETA honesto (render 60 fps de 7 min ≈ 1 h de máquina), **entregar o Short primeiro**, depois o longo, e junto de cada entrega mandar prontos: título (≤100, gancho nos 40), descrição, hashtags, capítulos e comentário fixado.
- História de dia comum, causa e efeito, gancho com a **mãe** (funciona), narração reativa engraçada, humor que funciona no mudo, QA com 0 eventos, **mostrar roteiro e stills antes de renderizar**.
- Thumbs: eu entrego a base **sem texto** (H e V + recortes transparentes). O Maicon refina no ChatGPT (usando a nossa como referência), manda a final e eu **colo nos 0,8 s do Short** (`dudu/tools/paste_thumb.sh`, ~1 min, sem re-renderizar). O estilo do vídeo e do personagem não muda (Ep.8 é a referência). Fluxo e prompt em `GUIA_THUMBS.md`.

## Como retomar / refazer o Ep.10 (container novo)
```bash
T=/home/user/maiconteudo.github.io/dudu/tools ; cd <pasta de trabalho>
$T/sync.sh ep10 ws && cd ws                      # engine + ep10 + extrai trim.tar.gz
FPS=60 Q="" node dumplog.js                      # sfx.json (marcas/total NO fps final)
python3 mix10.py sfx.json raw.wav && python3 finish_audio.py raw.wav ep10_long_audio.wav
FPS=60 ./render_range.sh long 0 17850 "" "" A    # + etapa B: 17850 25741 … B  (≈ 8 quadros/s no total)
./encode10.sh 60                                 # longo (corta 25 quadros em branco) ; Short: ver tools/README.md
```
Marcas do longo a 60 fps (antes do corte de 0,4167 s) e capítulos prontos: `ep10/titulo_descricao_Ep10.txt`. Short = `?short=1&v=1&add=S2`, vertical 360×640 (DSF 3), marcas em ESTILO §14.

## Pendências e ideias (nenhuma bloqueia o Ep.10)
- Ep.10 (melhorias opcionais, sem pressa): no longo o selo `DICA 3/5` fica parado na montagem S10g/S10h até a dica 4; o Short entregue ainda mostra o HUD desbotado atrás do cartão final (no longo o HUD some). Re-renderizar só esses trechos é barato (`render_range.sh`).
- Ep.7 "Gênio da Letra Miúda": parado (roteiro a reescrever).
- Nome do canal: ainda sem definição (recomendado **Dudu Prego**, slogan "Hoje é dia do Dudu").
- Thumbs: opção de automatizar com a API de imagens da OpenAI (cobrança à parte; chave pelo formulário seguro `request_credential`, nunca no chat; liberar `api.openai.com` no ambiente) — só se o Maicon pedir.
- **Ep.11 = NATAL** ("o tempo nunca passa mais rápido; a gente se acostuma e deixa a essência acabar") — decidido pelo Maicon em 2026-12-07; briefing com as palavras dele em `ep11/BRIEFING_MAICON.md`. Próximo passo: o Maicon avalia o roteiro v2 (`ep11/ROTEIRO.md`; Formulário 2 já respondido, BRIEFING §11) → aprovação → stills → vozes → render 60 fps. As ideias anteriores (Pisca-Pisca, Conta de Luz, Visita da tia, Biscoito, Pote) seguem em `IDEIAS_PROXIMOS_EPISODIOS.md` para depois (o Pisca-Pisca pode virar uma cena do Natal). Cenário novo necessário: **casa** (sala com árvore, cozinha) e **palco da escola**; variantes: Dudu criança e Neide mais nova; "olhar de lembrança" quente (sem mudar o estilo).

## Regras de repositório (não esquecer)
- **Nunca** commitar `audio/`, `audio_old/`, `trim/`, `out/`, `r_*/` (já no `.gitignore`); as vozes ficam em `dudu/epN/trim.tar.gz`. MP4 finais não vão para o git.
- Commits seguem o rodapé definido no `CLAUDE.md` da raiz (Co-Authored-By + Claude-Session); nenhum identificador de modelo dentro dos arquivos do repositório.
- Sem créditos pagos do vidIQ a menos que o Maicon diga que comprou. Privacidade: nunca enviar e-mail/dados pessoais a serviços externos.
