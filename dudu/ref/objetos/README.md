# dudu/ref/objetos — biblioteca de objetos (fundo branco → PNG recortado)

Origem: imagens geradas pelo Maicon no Flow a partir de `dudu/ep11/PROMPTS_OBJETOS_FLOW.md`.
- `orig/` = imagem original (fundo branco). `png/` = recorte com alfa (`dudu/tools/cutout_branco.py`: rembg u2net + fundo branco ligado à borda + manchas brancas entre galhos + descontaminação de borda).
- Convenção de nome: `ID_objeto_vista` (`frente`, `3q`, `costas`, `topo`). Tamanho real (m) em `PROMPTS_OBJETOS_FLOW.md`.
- Lote 1 recebido (2026-12-08): A01 árvore (v1,v2,v3), A03 sofá (3q, costas, frente), A04 poltrona (3q_costas, costas, frente), A05 rack (frente, 3q, costas), A06 TV de tubo (3q), A08 relógio sem ponteiros (3q, frente), A09 tapete (3q, 3q_longo, topo).
- Limitação conhecida: árvores/plantas sobre fundo branco deixam "farelo" branco entre os galhos; para vegetação pedir fundo **magenta chapado (#FF00FF)**.
