# Guia de thumbs do Dudu

## Fluxo atual (Ep.10 em diante) — base do motor + acabamento no ChatGPT
Quem faz o quê: **o vídeo e o personagem saem do motor** (o Dudu fica sempre igual); a **thumb "profissional" é refinada pelo Maicon no ChatGPT** a partir da nossa imagem de referência. (Uma IA de imagem não cria a animação no estilo do Dudu, mas faz um ótimo acabamento quando recebe a nossa base como referência.)
1. **Eu entrego a base SEM texto**: horizontal 1920×1080 (`thumb_epN_h.jpg`) e vertical 1080×1920 (`thumb_epN_v.jpg`), mais os **recortes transparentes** (`thumb_epN_h_recorte.png`, `thumb_epN_v_recorte.png`: personagens/recibo/pão sem fundo) para ele pôr texto, contorno e setas por trás ou por cima. O fundo vai desfocado e escurecido; os personagens ganham leve "pop" de cor.
2. O Maicon anexa a base (e o recorte) no ChatGPT com o prompt abaixo, escolhe a melhor variação e **me manda a final**.
3. **Eu colo a final nos 0,8 s iniciais do Short** (única imagem do começo) com `dudu/tools/paste_thumb.sh THUMB.png in.mp4 out.mp4` — cerca de 1 minuto, **sem renderizar de novo** (copia o fluxo de vídeo e recodifica só os 48 quadros da thumb; confere duração, nº de quadros e erros de decodificação). O **longo não leva thumb embutida**: o Maicon sobe a horizontal como miniatura personalizada no YouTube.
4. Guardar a final em `dudu/epN/thumb_epN_v_publicada.png` (Ep.9 e Ep.10 já seguem isso). Eu **não** edito nem reescrevo o texto da thumb dele.

### Prompt para o ChatGPT (anexe a base e o recorte)
```
Use a imagem anexada como referência EXATA dos personagens: mantenha rostos,
roupas, proporções e o estilo 3D de desenho animado.
Faça uma thumbnail vertical 9:16 de YouTube Shorts, profissional e chamativa:
cores mais saturadas, contraste forte, contorno branco fino nos personagens,
fundo [cenário] desfocado, [personagem] com expressão de [emoção] exagerada,
[ação/ícone: ex. seta vermelha para o pão].
Texto grande no topo: "[2 a 4 palavras]" (fonte grossa, branca com contorno
preto, uma palavra em amarelo).
Sem logotipos, sem marca d'água, sem placas ou letreiros com palavras.
Maior resolução possível. Gere 3 variações.
```
(Para a horizontal do longo: troque 9:16 por 16:9 e "YouTube Shorts" por "YouTube".)

### Lições do Ep.10 ("E o Pão, comprou? 😡😂")
- Funcionou: gancho de 3 palavras, mãe apontando brava (gancho da mãe), Dudu em choque, objeto-chave com seta, rostos grandes, alto contraste.
- Peça o **maior tamanho possível**: a final veio em 941×1672 e foi ampliada para 1080×1920.
- A IA **inventa texto no fundo** (saiu "HILECO" na placa): sempre pedir "sem placas com palavras".
- Pode ficar um pouco mais "ilustração brilhante" que o vídeo; tudo bem, desde que Dudu e os outros continuem reconhecíveis.
- Teste do selo: reduza ao tamanho de um ícone; ainda dá para ler e entender?

### Como a base é gerada (comandos usados no Ep.10, dentro do workspace de `dudu/tools/sync.sh ep10`)
```bash
export NODE_PATH=/opt/node-tools/node_modules
# conceitos em thumbs10.json (A recibo · B carrinho · C mãe · D pilha · E sacola · F1–F4 mãe+Dudu lado a lado); escolhidos: F4 (H) e F3 (V)
K=F4 MASKOUT=H_mask.png node thumb10.js H_base.png                # horizontal: base + máscara (personagens em branco)
VERT=1 K=F3 MASKOUT=V_mask.png node thumb10.js V_base.png          # vertical
python3 thumb_compose.py H_base.png H_mask.png thumb_ep10_H        # → .png/.jpg (fundo desfocado), _recorte.png (RGBA), _fundo.png
python3 thumb_compose.py V_base.png V_mask.png thumb_ep10_V
```
`thumb10.js` aceita `CFG=outro.json` e `DSF` (3 = 1920×1080); sem `MASKOUT` gera só a base. Para outro episódio, copiar `thumbN.js`/`thumbsN.json` e criar um conceito (câmera `cam`, posições `du`/`ne`, poses `uL/fL/uR/fR`, `rec` = recibo, `paoSc`).

## Modelo antigo (palitos) — só como exemplo de prompt para geradores externos
> O visual do Dudu atual é o 3D branco com contorno preto grosso, cabelo curto e óculos na testa (ver IDENTIDADE_DUDU.md). O "bloco fixo" abaixo é do conceito antigo de palitos.

### Como usar (antigo)

1. Abra o gerador de imagem que você tem no celular (Nano Banana / Gemini, ChatGPT imagens, Flow).
2. Anexe 1 a 3 imagens de referência do Dudu (as da pasta "referencias").
3. Cole um dos prompts abaixo, trocando o que está entre [colchetes].
4. Peça SEM texto na imagem. Gerador de imagem erra palavra em português. O texto eu coloco depois, certinho.
5. Escolha a melhor e me mande. Eu aplico título, contorno e brilho, e entrego a thumb pronta (1280x720 e versão vertical 1080x1920).

### Bloco fixo do personagem (antigo)
Personagem "Dudu": boneco 3D de palitos fofo, cabeça grande, esfera preta lustrosa com reflexo de janela,
olhos grandes brancos com íris verde e brilho, mãos com luvas, pernas e braços finos e pretos com juntas redondas.
Mantenha exatamente o mesmo rosto e proporções das imagens de referência. Estilo render 3D de desenho animado, cores vivas, iluminação de cinema.

### Prompts (antigos)
#### 1) Susto / pergunta "E se...?"
[Bloco fixo]. Dudu de olhos enormes e boca aberta, suando, de [roupa], dentro de [cenário com perigo, ex.: padaria em chamas].
Luz laranja forte vinda de um lado e luz azul-esverdeada atrás. Fumaça, faíscas. Personagem no centro-baixo, bem grande,
espaço livre no topo para título. Fundo desfocado. SEM TEXTO.

#### 2) Bravo / vilão (estilo "fumaça viva")
[Bloco fixo]. Dudu com sobrancelhas grossas bravas e dentes cerrados, de máscara de gás e jaqueta de couro, apontando o dedo para a câmera.
Cenário industrial escuro com fumaça colorida e brilho laranja e verde. Contraste alto. SEM TEXTO.

#### 3) Engraçado / desastre
[Bloco fixo]. Dudu caído de costas, olhos em espiral, estrelinhas girando sobre a cabeça, com [objeto do desastre] ao lado.
Cenário claro e colorido, poeira no chão. SEM TEXTO.

#### 4) Conquista / alegria
[Bloco fixo]. Dudu pulando de braços para cima, boca aberta sorrindo, confete, [objeto da conquista, ex.: pão gigante dourado]. Luz quente. SEM TEXTO.

## Regras de composição (do que funciona nos shorts que você me mandou)
- Rosto do personagem ocupa 35 a 50% da altura. Expressão exagerada.
- Duas ou três cores fortes e contraste alto (preto + amarelo + laranja ou verde-água).
- Título curto, no máximo 4 palavras, em amarelo e branco com contorno preto grosso.
- Uma ideia só por thumb. Pergunta ou número funciona ("10x MAIS PESADO?!").
- Fundo mais escuro e desfocado, personagem iluminado.
- Teste: reduza a imagem para o tamanho de um selo. Ainda dá para ler e entender?
