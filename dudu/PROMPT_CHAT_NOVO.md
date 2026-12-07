# Retomar a série Dudu em CHAT NOVO ou OUTRA CONTA (2026-12-07)

O Maicon está com os créditos do Claude Code acabando e vai continuar em **chat novo e/ou outra conta**. Tudo o que foi combinado está neste repositório.

## 0) Atenção: a pasta `dudu/` só existe na branch `ccr-e132b764-jcl4tf`
A `main` do repositório **não tem** a pasta `dudu/` (só o site). Opções:
- **Sem PR**: no chat novo, `git fetch origin ccr-e132b764-jcl4tf && git checkout -B <branch de trabalho da sessão> FETCH_HEAD` (o prompt abaixo já manda fazer isso).
- **Com PR** (só se o Maicon pedir): abrir PR `ccr-e132b764-jcl4tf → main` e mesclar; aí qualquer sessão nova já enxerga tudo.

## 1) Prompt para colar no chat novo
```
Continue a série 3D "Dudu" do Maicon (YouTube pt-BR).
Repositório: maiconteudo/maiconteudo.github.io — o trabalho está na branch ccr-e132b764-jcl4tf (a main ainda NÃO tem a pasta dudu/).
1) Se o repositório não estiver na sessão, anexe-o (add_repo). Depois rode:
   git fetch origin ccr-e132b764-jcl4tf && git checkout -B <a branch de trabalho desta sessão> FETCH_HEAD
2) Leia SÓ estes arquivos, nesta ordem: CLAUDE.md → dudu/ESTADO_ATUAL.md → dudu/ep11/BRIEFING_MAICON.md → dudu/ep11/ROTEIRO.md (v1, a melhorar) → dudu/ep11/FORMULARIO_2_TESTE.md → dudu/PROMPT_CHAT_NOVO.md (seção "Regras") → dudu/IDENTIDADE_DUDU.md → dudu/ESTILO_DUDU.md (§14). Use a skill dudu-serie.
3) Tarefa: Episódio 11 de NATAL ("o tempo nunca passa mais rápido; a gente se acostuma e deixa a essência acabar"). NÃO produza nada ainda. Primeiro faça o "Formulário 2" (teste de entendimento) com a ferramenta AskUserQuestion, exatamente como está em dudu/ep11/FORMULARIO_2_TESTE.md. Depois: registre as respostas no briefing (as palavras do Maicon mandam), melhore o ROTEIRO v1 (longo 7–10 min + Short ≤ 2:58) e mostre ao Maicon; só com o OK dele: stills → vozes (Speko) → render 60 fps (Short primeiro).
4) Regras e economia de créditos: siga a seção "Regras" de dudu/PROMPT_CHAT_NOVO.md.
```

## 2) Outra conta — checklist
- **GitHub conectado** com acesso a `maiconteudo/maiconteudo.github.io` (e o app Claude GitHub instalado no repositório).
- **Speko conectado** (conector do claude.ai) para gerar as vozes do Ep.11 — sem ele não há voz nova (os episódios já feitos têm as vozes em `dudu/epN/trim.tar.gz`). O saldo do Speko é da conta Speko do Maicon, não do Claude.
- Ambiente padrão do Claude Code na web: já traz ffmpeg 6, node 22, Playwright/Chromium (`NODE_PATH=/opt/node-tools/node_modules`) e python3 com numpy/PIL; **não precisa de setup script**. Rede liberada para o Speko (conector) — se algo for bloqueado, leia a documentação do ambiente.
- vidIQ: **não usar créditos pagos** (só se o Maicon disser que comprou). O Maicon sobe a thumb e o vídeo no YouTube.
- Os 2 vídeos de referência de narração **não estão no GitHub**: se for imitar a narração, peça ao Maicon para reenviá-los (baseline aprovado = Ep.10, `dudu/ep10/script.json`).

## 3) Regras (resumo do que o Maicon quer)
- **Sempre**: roteiro → Maicon aprova → stills → aprova → vozes → QA com **0 eventos** → render. Nunca renderizar antes de mostrar roteiro e stills.
- **Formato**: longo 7–10 min; Short vertical ≤ 2:58 como corte próprio, com a **thumb final do Maicon como única imagem nos 0,8 s iniciais** (`dudu/tools/paste_thumb.sh`); **60 fps** em tudo; áudio −14 LUFS e pico real ≤ −1 dBTP depois do AAC (`AGAIN`).
- **Conteúdo**: dia comum reconhecível com causa e efeito; **gancho com a mãe** (funciona); muitos ganchos; humor que funciona no mudo; narrador Rafael em 2ª pessoa, engraçado; fatos sempre com cautela ("costuma…", "estudos…"), nunca Tal & Wansink, nunca % inventada; sem marcas reais (monetização); estilo aprovado não muda (Ep.8 referência, Ep.10 formato mais novo); vozes fixas.
- **Entrega**: o Maicon é impaciente — dê ETA honesto, entregue o **Short primeiro** e depois o longo; junto, sempre: título (≤100 chars, gancho nos 40 primeiros) + descrição + hashtags + capítulos + comentário fixado. Thumbs: base **sem texto** (H e V + recorte); o Maicon refina no ChatGPT e manda a final.
- **Repositório**: nunca commitar `audio/`, `audio_old/`, `trim/`, `out/`, `r_*/`, MP4; vozes aparadas em `dudu/epN/trim.tar.gz`. Commit termina com `Co-Authored-By: Claude Sonnet 5.5 <noreply@anthropic.com>` (e a linha `Claude-Session:` da sessão); nenhum identificador de modelo dentro dos arquivos; push **só** na branch de trabalho da sessão; **sem PR sem pedido**.
- **Privacidade**: nunca enviar e-mail/dados pessoais do Maicon a serviços externos.
- Antes de limpar o chat ou ao fim de cada entrega: atualizar `dudu/ESTADO_ATUAL.md` e dar commit/push.

## 4) Economia de créditos (o Maicon está no limite)
- Não releia transcrições nem pastas inteiras; leia só os arquivos listados; use `Read` com `offset/limit` em arquivos grandes (`scenes10.js`).
- Pesquisa na web só em modo `standard`; reutilize os fatos já conferidos em `ep11/BRIEFING_MAICON.md` §6.
- Peça decisões em formulário curto (`AskUserQuestion`) em vez de várias idas e voltas; mostre stills (PNG) em vez de vídeos de teste; render só depois do OK.
- Render e encode gastam máquina, não créditos de conversa — mas deixe-os rodando em segundo plano e avise quando terminarem.
- Comandos de produção: `dudu/tools/README.md` (`sync.sh`, `pr.sh`, `render_range.sh`, `encode10.sh`, `paste_thumb.sh`, `verify_long.sh`, `finish_long.sh`).
