# Cenários de imagem (Flow/ChatGPT) com profundidade + Dudu 3D — método testado em 2026-12-08

Teste feito com o palco da escola (imagem do Flow): câmera com push-in e giro de ~6° atrás do Dudu 3D animado, 5 s, 30 fps, H 1280×720 e V 1080×1920.

## Passos
1. **Modelo de profundidade (offline, roda no ambiente):** `curl -L -o depth_anything_vits14.onnx https://github.com/fabio-sim/Depth-Anything-ONNX/releases/download/v1.0.0/depth_anything_vits14.onnx` (99 MB; o HuggingFace é bloqueado no ambiente, o GitHub Releases não). `python3 -I tools/plate_depth.py MODELO.onnx PASTA_IMAGENS SAIDA` → `nome.jpg` + `nome_depth.png` (1 = perto), ~1 s por imagem na CPU. Precisa de `onnxruntime` (já instalado).
2. **Fundo limpo (sem o Dudu da imagem do Flow):** em produção pedir ao Maicon o cenário **vazio**. Para testes: máscara + `cv2.seamlessClone` com a própria imagem deslocada na horizontal (`pip install opencv-python-headless`), e o mapa de profundidade copiado igual.
3. **Embutir em `plate_X.js`** (`window.PLATE={img,depth,bg,w,h}` em data URIs; file:// não deixa o WebGL ler arquivos) e rodar `PLATE=... OUT=dir NF=150 [VERT=1] node tools/platetest.js` dentro de `ws/` com `?only=ZZ` (cena vazia).
4. **O que `platetest.js` faz:** malha 240×135 deslocada pelo mapa de profundidade (z = 1/(1/far + d·(1/near − 1/far)), fov horizontal 62°), calibrada para que o pé do Dudu caia numa profundidade conhecida (`zFoot`, `dFoot`, pixel `fx,fy`); fundo desfocado atrás para tapar buracos; descarte de triângulos nos saltos de profundidade (`THR`); Dudu em (0,0,0) com sombra de contato e luz quente; câmera em arco (`AZ1` graus, `DOLLY` metros), que começa idêntica à imagem original.

## Limites (medidos)
- Um quadro só **não gira 360°**: bom até ~6–8° de arco e ~1,5 m de aproximação; mais que isso abre buracos atrás de objetos próximos (cabeças da plateia, móveis). Para "girar" de verdade: vários ângulos do mesmo cenário (corte entre eles) ou fundos distantes.
- Resolução: as imagens do Flow de 1200 px ficam moles ao aproximar; pedir ≥ 2000 px de largura.
- Vertical (9:16) a partir de uma 16:9 corta o miolo; pedir também a versão 9:16.
- Texto/letreiros gerados pela IA saem errados: o texto entra pelo motor.
- O Dudu 3D é branco e com contorno: casar luz (hemi/dir quentes), sombra de contato, grão e vinheta no ffmpeg (`noise=alls=4:allf=t,vignette=PI/5`).

## Padrão de escala e anti-anomalias (2026-12-08, 2º teste com cenários remasterizados pelo Maicon)
**Padrão: o Dudu tem 1,70 m de altura** (o rig bruto mede ≈1,95 m com óculos na cabeça; `platetest.js` aplica `dus=.87`) **e cada plate é calibrado em metros** com objetos de referência de altura conhecida, nunca "a olho":
- referências: porta 2,05 m · carro 1,45 m · balcão 0,95 m · mesa 0,75 m · assento de banco 0,45 m;
- `python3 -I plate_scale.py PASTA nome far foot=fx,fy ref=px,py,h_px,Hm …` → `zFoot` (distância do Dudu à câmera; f = 800/tan 31° = 1331 px no plate 1600×900). Conferir pelo plano do chão: `z ∝ 1/(y − y_horizonte)` (cidade: depth-ratio 9,35 m × chão 8,9 m ✓; escritório: porta 7,3 m e mesas 16,6 m dão o mesmo horizonte, y≈345 ✓);
- onde o Dudu pisa define o tamanho (física, não opinião): resultado **rua/cruzamento ≈ 30% da altura do quadro, parque ≈ 45%, interiores ≈ 50%**. A rua antiga (zFoot 5,5 m, 53% do quadro) estava grande demais: o ponto certo é ≈ 8,4 m.
- `plate_prep.py MODELO.onnx SAIDA nome=img:fx:fy:zFoot:far[:hemi:key[:sx,sz,len]]` gera plate 16:9 (1600×900 + **margem de 8% por reflexão**), profundidade com **filtro guiado** (bordas alinhadas à imagem: poste, planta), fundo desfocado e o `plate_nome.js`; `platetest.js` lê tudo de `PLATE.foot`.
Anomalias corrigidas e como: (1) faixa preta/cinza na borda ao girar → margem por reflexão + câmera só gira em yaw (não inclina para baixo: `PK=0`) + zoom 1,04; (2) poste/planta esticados → filtro guiado + giro ≤ 3,5° (parque 2,5°) e aproximação ≤ 0,8 m; (3) Dudu gigante → calibração métrica acima; (4) sombra: contato + sombra projetada alongada na direção da luz do cenário (`shadow`).
**Limites que continuam:** fontes de 342 px (recortes das folhas) ficam moles e deixam borda serrilhada em copas/céu → pedir imagens **individuais ≥ 2000 px**; cenário com objeto grande e escuro colado na câmera (a porta preta do escritório antigo) estraga a profundidade → câmera dentro do cômodo, sem obstáculo na frente.
