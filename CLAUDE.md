# maiconteudo.github.io

Site do Maicon + **série 3D "Dudu"** (pasta `dudu/`). Se a tarefa envolve vídeos/episódios/roteiros/thumbs do Dudu:
1. Comece por `dudu/ESTADO_ATUAL.md` (o que está pronto/pendente e como retomar); leia `dudu/IDENTIDADE_DUDU.md` (regras inegociáveis do estilo) e depois `dudu/ESTILO_DUDU.md` (detalhes técnicos; §14 = Ep.10).
2. Use a skill `dudu-serie` (`.claude/skills/dudu-serie`) quando existir.
3. Não altere o estilo aprovado (Ep.8 é a referência; o formato mais novo é o Ep.10). Mostrar roteiro e stills antes de renderizar.
4. Vídeos em **60 fps** (padrão), longo ~7–8 min + Short ≤ 2:58 com a thumb do Maicon nos 0,8 s iniciais. Comandos: `dudu/tools/README.md`; thumbs: `dudu/GUIA_THUMBS.md`.
5. Nunca commitar `audio/`, `audio_old/`, `trim/`, `out/`, `r_*/` (as vozes aparadas ficam em `dudu/epN/trim.tar.gz`).
6. Retomando em chat novo ou outra conta: leia `dudu/PROMPT_CHAT_NOVO.md`. A pasta `dudu/` está na branch `ccr-e132b764-jcl4tf` (a `main` não tem). **Atual (2026-12-08): Ep.13 "E se a vida durasse 1.000 anos?" (~8 min + 4 Shorts; a casa `dudu/shorts/common/set_casa.js` é o novo padrão) — roteiro v1 em `dudu/ep13/ROTEIRO.md`, aguardando OK; antes: Ep.12 "O Gelo do Réveillon" (Dudu motoboy, fim de ano) — roteiro v1 em `dudu/ep12/ROTEIRO.md`, aguardando OK; o Ep.11 (Natal) foi arquivado pelo Maicon.** Ep.11 (arquivado): `dudu/ep11/BRIEFING_MAICON.md` tem as palavras do Maicon e elas mandam; o Formulário 2 já foi respondido (§11 do briefing; não refazer); o roteiro atual é `dudu/ep11/ROTEIRO_v4.md` (v4 "E se…" narrado, tela dividida criança × adulto; aguardando aprovação; a v3.1 e o teste v3.1 foram reprovados; falas completas das cenas inalteradas estão na v2, `ROTEIRO.md`) e o visual é o 3D puro do motor (cenário real/objetos recortados estacionados em `dudu/ref/`) e não se produz nada sem mostrar roteiro e stills.
Convenções de commit: terminar com `Co-Authored-By: Claude Sonnet 5.5 <noreply@anthropic.com>`; não abrir PR sem pedido.
