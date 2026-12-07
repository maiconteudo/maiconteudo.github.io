# Formulário 2 — teste de entendimento (Ep.11 Natal)

> **STATUS: RESPONDIDO em 2026-12-07** — respostas ao pé da letra em `BRIEFING_MAICON.md` §11. **Não refazer**; guardado só como registro.

O Maicon pediu: *"tente fazer outro formulário desse pra gente testar se você entendeu, e lembre dessas mensagens caso altere algo"*.
**Faça este formulário logo no começo do chat novo** (ferramenta `AskUserQuestion`, 4 perguntas) — **antes** de escrever o roteiro. Leia antes `BRIEFING_MAICON.md` (seções 1–4). Se o Maicon escolher "Other", o texto dele é correção prioritária: atualize a seção 4 do briefing.
O que se espera (se você entendeu o briefing): P1 = "Essa mesma"; P2 = decisão aberta (o roteiro v1 usa "Os dois juntos"); P3 = provavelmente "Engraçado hoje, caloroso antes"; P4 = decisão aberta (o roteiro v1 usa os 4 ganchos; o Maicon pode podar).

```json
{
  "questions": [
    {
      "header": "Mensagem",
      "multiSelect": false,
      "question": "Entendi que a mensagem do episódio é: 'O tempo nunca passa mais rápido; a gente é que se acostuma, vai deixando a essência escapar e, por achar que está correndo, deixa de aproveitar o momento.' Qual versão abaixo é a certa?",
      "options": [
        {
          "label": "Essa mesma (Recommended)",
          "description": "O relógio é igual em qualquer idade; o que muda é o hábito e a atenção. Moral: não deixe a pressa roubar o momento."
        },
        {
          "label": "O tempo acelera de verdade",
          "description": "O episódio diria que, cientificamente, o tempo passa mais rápido para quem cresce."
        },
        {
          "label": "Natal era melhor antigamente",
          "description": "Saudosismo: o Natal de hoje seria pior do que o da infância."
        }
      ]
    },
    {
      "header": "Flashbacks",
      "multiSelect": false,
      "question": "Entendi que a história principal é o Natal de HOJE do Dudu adulto (véspera, correria, sem presente nem roupa; a mãe sempre comprava tudo) e que as lembranças (Dudu criança + mãe mais nova: cartinha, carrinho de controle remoto, fantasia de Papai Noel na escola) entram como flashbacks nostálgicos. Como os flashbacks são acionados?",
      "options": [
        {
          "label": "Os dois juntos (Recommended)",
          "description": "Gatilhos do dia (post-it à mão, vitrine, Papai Noel de rua) + a caixa de sapato da mãe, que aparece em toda cena da casa e só se abre no final, com a cartinha."
        },
        {
          "label": "Só gatilhos do dia",
          "description": "Cada tarefa de hoje dispara uma lembrança; sem objeto que costure o episódio."
        },
        {
          "label": "Só a caixa de lembranças",
          "description": "O Dudu abre a caixa no começo e cada objeto (cartinha, carrinho, fantasia) abre um flashback."
        }
      ]
    },
    {
      "header": "Narração",
      "multiSelect": false,
      "question": "Entendi que a narração é do Rafael (2ª pessoa), engraçada e nostálgica, no estilo '+/-' dos 2 vídeos de referência, com piadas e conselhos inteligentes e sem lágrima forçada. Como distribuo o tom?",
      "options": [
        {
          "label": "Engraçado hoje, caloroso antes (Recommended)",
          "description": "Sarcasmo leve nas cenas de hoje; nas lembranças o narrador fala mais baixo e carinhoso, sem piada pesada; conselhos curtos em cartão 'CONSELHO'."
        },
        {
          "label": "Sarcástico o tempo todo",
          "description": "Igual ao Ep.10; só o último minuto fica suave."
        },
        {
          "label": "Quase só nostalgia",
          "description": "Poucas piadas; narração contemplativa e doce."
        }
      ]
    },
    {
      "header": "Ganchos",
      "multiSelect": true,
      "question": "Você disse que vão ser 'muitos ganchos'. Quais eu uso para prender o público do início ao fim? (marque quantos quiser)",
      "options": [
        {
          "label": "Contagem regressiva",
          "description": "HUD 'FALTAM 13h53 PRO NATAL' que desce com a correria + 'RELÓGIO REAL 1,0×' que nunca muda (a tese do episódio)."
        },
        {
          "label": "Promessa do narrador",
          "description": "No começo o Rafael promete mostrar a última frase da cartinha ('a única parte que eu não vou zoar'); só se revela no final."
        },
        {
          "label": "Corte no pior momento",
          "description": "Cada flashback volta ao presente num aperto (telefone da mãe, persiana descendo, loja fechando)."
        },
        {
          "label": "Caixa de sapato escondida",
          "description": "A caixa da mãe aparece em toda cena da casa e no final guarda a cartinha. Detalhe para rever o vídeo."
        }
      ]
    }
  ]
}
```

## Depois das respostas
1. Registre as respostas (ao pé da letra) no fim de `BRIEFING_MAICON.md`, seção "Respostas ao Formulário 2", e ajuste a seção 4 se algo foi corrigido.
2. Escreva o **roteiro completo** do longo (7–10 min) e do Short (≤ 2:58): falas por papel (R/D/N), marcas de tempo, HUD, conselhos, gag/gancho a cada ≤ 30–40 s, final = Dudu criança e adulto lado a lado ("falta muito?"; o grande sorri).
3. Mostre ao Maicon e **espere o OK** antes de stills/vozes/render.
