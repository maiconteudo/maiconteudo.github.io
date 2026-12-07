# Formulário 2 — teste de entendimento (Ep.11 Natal)

O Maicon pediu: *"tente fazer outro formulário desse pra gente testar se você entendeu, e lembre dessas mensagens caso altere algo"*.
**Faça este formulário logo no começo do chat novo** (ferramenta `AskUserQuestion`, 4 perguntas) — **antes** de escrever o roteiro. Leia antes `BRIEFING_MAICON.md` (seções 1–4). Se o Maicon escolher "Other", o texto dele é correção prioritária: atualize a seção 4 do briefing.
O que se espera (se você entendeu o briefing): P1 = "Essa mesma"; P2 = decisão aberta (ele não disse como acionar os flashbacks); P3 = provavelmente "Engraçado hoje, caloroso antes"; P4 = decisão aberta (marcar vários).

```json
{
  "questions": [
    {
      "header": "Mensagem",
      "multiSelect": false,
      "question": "Entendi que a mensagem do episódio é: 'O tempo nunca passa mais rápido; a gente é que se acostuma, vai deixando a essência escapar e, por achar que está correndo, deixa de aproveitar o momento.' Qual versão abaixo é a certa?",
      "options": [
        {"label": "Essa mesma (Recommended)", "description": "O relógio é igual em qualquer idade; o que muda é o hábito e a atenção. Moral: não deixe a pressa roubar o momento."},
        {"label": "O tempo acelera de verdade", "description": "O episódio diria que, cientificamente, o tempo passa mais rápido para quem cresce."},
        {"label": "Natal era melhor antigamente", "description": "Saudosismo: o Natal de hoje seria pior do que o da infância."}
      ]
    },
    {
      "header": "Flashbacks",
      "multiSelect": false,
      "question": "Entendi que a história principal é o Natal de HOJE do Dudu adulto (véspera, correria, sem presente nem roupa; a mãe sempre comprava tudo) e que as lembranças (Dudu criança + mãe mais nova: cartinha, carrinho de controle remoto, fantasia de Papai Noel na escola) entram como flashbacks nostálgicos. Como os flashbacks são acionados?",
      "options": [
        {"label": "Gatilhos do dia (Recommended)", "description": "Cada tarefa de hoje (escrever o cartão, ver o carrinho na vitrine, procurar uma fantasia) dispara uma lembrança; o narrador faz a ponte com humor."},
        {"label": "Caixa de lembranças", "description": "O Dudu acha uma caixa com a cartinha, o carrinho e a fantasia; cada objeto abre um flashback e a caixa vira o grande gancho."},
        {"label": "Os dois juntos", "description": "Gatilhos ao longo do dia e a caixa guardada para o final."}
      ]
    },
    {
      "header": "Narração",
      "multiSelect": false,
      "question": "Entendi que a narração é do Rafael (2ª pessoa), engraçada e nostálgica, no estilo '+/-' dos 2 vídeos de referência, com piadas e conselhos inteligentes e sem lágrima forçada. Como distribuo o tom?",
      "options": [
        {"label": "Engraçado hoje, caloroso antes (Recommended)", "description": "Sarcasmo leve nas cenas de hoje; nas lembranças o narrador fala mais baixo e carinhoso, sem piada pesada; conselhos curtos em cartão 'CONSELHO'."},
        {"label": "Sarcástico o tempo todo", "description": "Igual ao Ep.10; só o último minuto fica suave."},
        {"label": "Quase só nostalgia", "description": "Poucas piadas; narração contemplativa e doce."}
      ]
    },
    {
      "header": "Ganchos",
      "multiSelect": true,
      "question": "Você disse que vão ser 'muitos ganchos'. Quais eu uso para prender o público do início ao fim? (marque quantos quiser)",
      "options": [
        {"label": "Contagem regressiva", "description": "HUD 'FALTAM 13h PRO NATAL' que corre com a correria e um 'RELÓGIO REAL 1,0×' que nunca muda (a tese do episódio)."},
        {"label": "Promessa do narrador", "description": "Logo no começo: 'no fim eu te mostro o que o Dudu escreveu na cartinha' — só se revela no último minuto."},
        {"label": "Corte no pior momento", "description": "Cada flashback volta ao presente num aperto (loja fechando, fila, bateria acabando)."},
        {"label": "Presente escondido", "description": "Uma caixa de presente fica sob a árvore o episódio todo; só no final se vê o que é. Dá motivo para rever."}
      ]
    }
  ]
}
```

## Depois das respostas
1. Registre as respostas (ao pé da letra) no fim de `BRIEFING_MAICON.md`, seção "Respostas ao Formulário 2", e ajuste a seção 4 se algo foi corrigido.
2. Escreva o **roteiro completo** do longo (7–10 min) e do Short (≤ 2:58): falas por papel (R/D/N), marcas de tempo, HUD, conselhos, gag/gancho a cada ≤ 30–40 s, final = Dudu criança e adulto lado a lado ("falta muito?"; o grande sorri).
3. Mostre ao Maicon e **espere o OK** antes de stills/vozes/render.
