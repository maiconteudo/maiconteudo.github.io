# Fotos de referência dos personagens (geradas pelo motor em 2026-12-08)

Imagens renderizadas pelo próprio motor (Ep.11), fundo neutro, sem cenário. Servem para anexar no Flow / ChatGPT e manter o Dudu igual.

| Arquivo | Conteúdo |
|---|---|
| `dudu_folha_turnaround.jpg` | Dudu adulto: frente, 3/4 direita, perfil, costas, 3/4 esquerda |
| `dudu_folha_expressoes.jpg` | sorriso, susto, preocupado, irritado, rindo, deadpan |
| `dudu_folha_poses.jpg` | neutro, susto, de ombros, apontando |
| `elenco_folha.jpg` | Dudu, Dona Neide (mãe), Seu Zé, Dra. Vera, Marcão — **na escala relativa real** |
| `recortes/*.png` | cada vista com **fundo transparente** (alfa exato: render sobre branco e sobre preto) |

**Ainda não existem no motor (a construir para o Ep.11):** Dudu criança (escala ≈ .66 + parâmetro novo `headK`) e Neide jovem (cabelo escuro). Sugestão: o Maicon gera conceito deles no Flow usando estas folhas como referência; eu construo o 3D a partir disso.

## Ficha para prompt (fiel ao motor)
**Dudu (EN, para colar):** *stylized 3D cartoon man, huge round white head (about one third of his height), thick black outline, very large glossy black eyes with white highlights, tiny curved smile, soft pink blush, short dark purple-black hair, round yellow-framed sunglasses with brown lenses resting on top of his head, chunky silver chain necklace with a round pendant, plain white body with long thin arms and legs, rounded mitten hands, white shoes.*
**Dona Neide:** pele creme, coque grisalho/branco com elástico rosa, óculos redondos rosa, vestido rosa com avental branco, sapatos laranja (escala .95).
**Seu Zé:** pele creme, bigode e laterais castanhos com mecha no topo, camiseta vermelha, calça jeans azul, sapatos marrons, barriga (escala 1,0).
**Dra. Vera:** pele creme, coque castanho com elástico verde, óculos redondos escuros, blusa verde, calça cinza, sapatos pretos (escala .97).
**Marcão:** pele alaranjada, cabelo preto reto (flat-top), olhos muito grandes, regata ciano, calça escura, tênis laranja com sola branca (escala 1,12; o maior do elenco).

## Como foram feitas
`tools/charsheet.js` (render com Playwright no workspace do episódio: esconde cenário e céu, 2 passadas com fundo branco e preto) + `tools/charsheet_compose.py` (alfa, recortes, folhas) + `tools/charsheet_shots.json` (tomadas). Uso: `SHOTS="$(cat charsheet_shots.json)" DSF=3 node charsheet.js OUTDIR` dentro de `ws/` (`NODE_PATH=/opt/node-tools/node_modules`), depois `python3 charsheet_compose.py` em OUTDIR.
Limites: sombra de contato nos pés ficou nos recortes; o corpo do Dudu no motor é todo branco (a "camisa" do roteiro é só descrição).
