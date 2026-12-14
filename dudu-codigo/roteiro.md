# "O DUDU DESCOBRIU QUE É FEITO DE CÓDIGO" — roteiro v1 (≈ 9 min)

Formato: 16:9 longo, cortado em 4 shorts 9:16 (cada um fecha com gancho para o próximo).
Linguagem visual: **MUNDO NORMAL** = 2D colorido de sempre · **MUNDO CÓDIGO** = tudo desenhado com caracteres (0 1 { } < > / ;) em grade densa, cores neon sobre fundo escuro.
Câmeras: **2ª pessoa** = vemos o Dudu (mundo normal) · **1ª pessoa** = olhos do Dudu com óculos (mundo código).
Regra de ouro: o Dudu quer coisas HUMANAS (pizza, crush, não ser zoado, ajudar a vó). O poder é só ferramenta; a emoção vem do desejo.

## AQUECIMENTO — "Dia normal" (0:00–0:45) · 2ª pessoa, normal
- Dudu acorda atrasado, tropeça, mãe grita "Dudu, o pão!". Ele come correndo.
- Rua: o vizinho Seu Tião regando planta, a Lia (crush) passa de bicicleta e ele cumprimenta errado ("Bom dia... noite!").
- Desejo humano plantado: **vergonha da Lia** + **quer ajudar a vó, que perdeu o relógio do vô**.
- Na escola/praça, um tiozão do "Tech" vende óculos de brinde numa caixa: "Óculos Debug 1.0 – grátis". Dudu pega.

## A VIRADA — Animação de contexto (0:45–1:30) · 100% estilo código
- Corte seco: tela preta, cursor piscando. Narrador (voz de documentário):
  "Tudo que você vê foi escrito. Cada árvore, cada gente, cada sorriso... são linhas."
- Um ícone de óculos se monta em caracteres, pixel por pixel; do lado, o Dudu se desenha em código: `dudu = { fome: 10, coragem: 3, crush: "Lia" }`
- Texto: "Faltava só alguém enxergar." → óculos acendem.
- **GANCHO (corte do Short 1):** Dudu coloca os óculos, olha as próprias mãos... estão escritas em `0` e `1`. "EU... SOU FEITO DE CÓDIGO?!"

## ATO 1 — "Acordando o sistema" (1:30–3:00) · 1ª pessoa (código) ↔ 2ª pessoa (normal)
- 1ª pessoa: a rua inteira vira código; cada pessoa tem uma etiqueta flutuando (`Seu_Tião.hp = 74`, `Lia.humor = "feliz"`).
- Quebra para 2ª pessoa (normal): Dudu parado no meio da rua parecendo maluco; ninguém entende. (humor)
- Descobre o 1º poder: **editar valores**. Tenta no cachorro do bairro `latido = 0` → cachorro fica mudo e confuso, depois fofo e triste. Dudu desfaz: "Não, foi mal, amigão". (primeira regra moral: mexer em gente tem custo)
- Gancho do Short 2: "Se eu consigo mudar tudo… então consigo achar o relógio do vô."

## ATO 2 — "Brincando de Deus" (3:00–5:30) · tour pela cidadezinha que reage a ele
Sequência de gags rápidas (cada uma 20–30s, ótimas para virar corte avulso):
1. **Pizzaria:** muda `preço = 0` — a pizza vira pixel e desaparece junto do dono desesperado. Dudu repõe e paga do bolso (valor humano: honestidade).
2. **Gravidade:** `gravidade = 0.1` — pula e flutua sobre a praça; pessoas viram tags de código flutuando também.
3. **Semáforo:** põe todos os sinais em `verde`; carros em fila viram uma cascata de `<car/>` — caos engraçado.
4. **Lia:** tenta mudar `Lia.gosta_de = "Dudu"`. O texto fica vermelho: `ERRO: sentimentos não são editáveis`. **Virada emocional:** ele entende que o código não compra o que é humano. Fica quieto.
- Gancho do Short 3: um bug aparece: uma parte da cidade vira `NULL` e começa a apagar casas.

## ATO 3 — "O bug" (5:30–7:45) · clímax
- A vizinhança some em quadrados cinza `undefined`. Vó do Dudu está na casa que vai sumir.
- 1ª pessoa, tensão: o Dudu corre, as ruas se desmontam sob os pés, o chão vira linhas de erro.
- Ele tenta consertar com poder bruto (apagar o bug = apaga junto o Seu Tião). Não funciona.
- Solução humana: ele **pede ajuda** — junta Lia, Seu Tião e a vó. Cada um "digita" algo simples (um gesto de carinho vira `fix()`). O poder só funciona **com as pessoas**.
- Achou o relógio do vô dentro do bug: `memória_do_vô.dat`. A vó chora e sorri.

## ENCERRAMENTO — "Compilando" (7:45–9:00)
- Dudu tira os óculos; mundo volta ao normal colorido. Lia pergunta "você tá estranho hoje". Ele: "Descobri que sou feito de código. Mas o que eu sinto... isso eu escrevi sozinho."
- Cena final (2ª pessoa): ele põe os óculos de novo no escuro do quarto e vê, no teto, uma linha nova: `// próximo episódio: quem escreveu o Dudu?`
- Gancho para série.

## CORTES PARA SHORTS (9:16)
| Short | Trecho | Gancho de abertura | Gancho de fechamento |
|---|---|---|---|
| 1 | Aquecimento + Virada (0:00–1:45) | "O Dudu achou um óculos grátis…" | mãos viram 0 e 1 |
| 2 | Ato 1 (1:30–3:00) | "O que você faria se visse o código do mundo?" | "…o relógio do vô." |
| 3 | Ato 2 (3:00–5:30), só as gags | "O Dudu zerou o preço da pizza." | ERRO: sentimentos não são editáveis / bug |
| 4 | Ato 3 + final (5:30–9:00) | "A cidade começou a sumir." | linha de código no teto |

## PRODUÇÃO (como executar)
- **Mundo código:** gerar cada cena em canvas/HTML (como o conceito) e exportar frames → vídeo. Cada objeto = máscara de forma → grade de caracteres com leve ruído de brilho; transição "montar/desmontar" (caracteres sobem do aleatório até formar a forma) = o efeito do vídeo de referência.
- **Mundo normal:** Dudu 2D como já usa nos vídeos (precisa me passar a arte dele; usei um rascunho genérico).
- **1ª pessoa:** mãos do Dudu na parte de baixo do quadro, HUD verde (REC / VISÃO: CÓDIGO), etiquetas flutuando sobre pessoas.
- **Cidadezinha:** ~6 locais (casa, rua, pizzaria, praça, escola, casa da vó) reaproveitados em câmera 1ª e 2ª pessoa.
- Áudio: narrador no início, trilha lo-fi que "glitcha" na troca de mundo, SFX de digitação.
