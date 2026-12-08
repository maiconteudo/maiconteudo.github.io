# Ep.11 — Prompts de OBJETOS sobre fundo branco (Flow / ChatGPT)

> Biblioteca de objetos para montar cenários em camadas (chão realista + fundo + objetos com sombra) com o Dudu 3D no meio. Eu recorto o fundo aqui (rembg) e coloco no motor na escala real (tabela abaixo).

## Como usar

1. **Um objeto por imagem** (nunca folha com vários, exceto onde o prompt pede: quadros, presentes). Cole o prompt inteiro (cada um já vem completo, em inglês, que o gerador entende melhor).
2. Peça 2–4 variações e escolha a melhor. **A primeira aprovada do Lote 1 vira referência de estilo**: nos próximos, anexe-a e diga *"same style, same lighting as the reference image"*.
3. **Evite objetos brancos** (some no fundo branco): por isso os prompts já pedem cores quentes/creme/prata.
4. Nome do arquivo = ID + nome (ex.: `A01_arvore_natal_lembranca.png`). Pode mandar JPG ou PNG; fundo branco é suficiente, eu recorto.
5. Se o gerador colocar sombra no chão, texto ou marca: peça de novo (sombra e texto atrapalham o recorte).
6. Texturas de chão (Lote 5): ao contrário dos objetos, **preenchem a imagem toda** (sem fundo branco). Eu faço a emenda invisível aqui.
7. Plano usado: confirme que permite uso comercial/monetizado e marque "conteúdo alterado/gerado por IA" no YouTube Studio.

Formato do prompt: `A single <objeto>, isolated on a pure flat white background …` — troque só o objeto se quiser variar. Tamanho real (m) é a medida que eu uso para escalar o objeto ao lado do Dudu (1,70 m); não precisa citar no prompt.

## LOTE 1 — Sala e cozinha da mãe (S2, S4, S8, S9) · FAÇA ESTE PRIMEIRO (mínimo para o teste: A01, A03, A04, A05, A06, A08, A09, A10, A11, A13)

| ID | Arquivo | Proporção | Tamanho real (m) |
|---|---|---|---|
| A01 | `arvore_natal_lembranca` | 9:16 | 1.8 |
| A02 | `arvore_natal_hoje` | 9:16 | 1.8 |
| A03 | `sofa_3_lugares` | 16:9 | 2.0 |
| A04 | `poltrona` | 1:1 | 0.85 |
| A05 | `rack_tv` | 16:9 | 1.4 |
| A06 | `tv_tubo` | 1:1 | 0.5 |
| A07 | `tv_plana` | 16:9 | 0.95 |
| A08 | `relogio_parede` | 1:1 | 0.35 |
| A09 | `tapete_croche` | 1:1 | 2.0 |
| A10 | `quadros_parede` | 16:9 | 0.5 |
| A11 | `caixa_sapato` | 1:1 | 0.33 |
| A12 | `pisca_pisca` | 16:9 | 3.0 |
| A13 | `presentes` | 1:1 | 0.5 |
| A14 | `meias_natal` | 16:9 | 0.4 |
| A15 | `mesa_cozinha` | 1:1 | 0.9 |
| A16 | `cadeira_cozinha` | 1:1 | 0.9 |
| A17 | `fogao_panela` | 1:1 | 0.9 |
| A18 | `geladeira` | 9:16 | 1.7 |
| A19 | `carrinho_controle_remoto` | 1:1 | 0.3 |
| A20 | `mesa_lateral_abajur` | 9:16 | 0.7 |

**A01 · arvore_natal_lembranca**
```
A single artificial Christmas tree about 1.8 m tall, slightly sparse and old, warm gold string lights ON (glow kept small and tight), colorful mismatched glass and plastic ornaments, a handmade star made of painted popsicle sticks on top, simple plastic tree stand, isolated on a pure flat white background (#FFFFFF), centered and fully visible with a white margin around it, nothing cropped. Straight front view, at eye level, minimal perspective distortion. Photorealistic with real materials, soft even warm studio lighting, no cast shadow, no reflection, no floor, no other objects, no people, no text, no letters, no logos, no brands, no watermark. Aspect ratio 9:16.
```

**A02 · arvore_natal_hoje**
```
A single artificial Christmas tree about 1.8 m tall, fuller and neater than an old one, warm gold string lights ON (glow kept small and tight), gold and red ornaments, a store-bought gold star on top, plastic tree stand, isolated on a pure flat white background (#FFFFFF), centered and fully visible with a white margin around it, nothing cropped. Straight front view, at eye level, minimal perspective distortion. Photorealistic with real materials, soft even warm studio lighting, no cast shadow, no reflection, no floor, no other objects, no people, no text, no letters, no logos, no brands, no watermark. Aspect ratio 9:16.
```

**A03 · sofa_3_lugares**
```
A single three-seat fabric sofa in warm terracotta color, a crocheted blanket draped over one arm, two cushions, short wooden feet, lived-in and slightly worn, isolated on a pure flat white background (#FFFFFF), centered and fully visible with a white margin around it, nothing cropped. Straight front view, at eye level, minimal perspective distortion. Photorealistic with real materials, soft even warm studio lighting, no cast shadow, no reflection, no floor, no other objects, no people, no text, no letters, no logos, no brands, no watermark. Aspect ratio 16:9.
```

**A04 · poltrona**
```
A single single fabric armchair in warm mustard color with a small crocheted lace doily on the backrest, short wooden feet, lived-in, isolated on a pure flat white background (#FFFFFF), centered and fully visible with a white margin around it, nothing cropped. Straight front view, at eye level, minimal perspective distortion. Photorealistic with real materials, soft even warm studio lighting, no cast shadow, no reflection, no floor, no other objects, no people, no text, no letters, no logos, no brands, no watermark. Aspect ratio 1:1.
```

**A05 · rack_tv**
```
A single low wooden TV cabinet with two doors and an open shelf, warm brown wood veneer, 1.4 m wide, empty flat top with a small crocheted lace doily, isolated on a pure flat white background (#FFFFFF), centered and fully visible with a white margin around it, nothing cropped. Straight front view, at eye level, minimal perspective distortion. Photorealistic with real materials, soft even warm studio lighting, no cast shadow, no reflection, no floor, no other objects, no people, no text, no letters, no logos, no brands, no watermark. Aspect ratio 16:9.
```

**A06 · tv_tubo**
```
A single old 20-inch CRT television, screen OFF with dark curved glass, wood-grain plastic body, rabbit-ear antenna on top, no brand, no text, isolated on a pure flat white background (#FFFFFF), centered and fully visible with a white margin around it, nothing cropped. Three-quarter front view, at eye level, minimal perspective distortion. Photorealistic with real materials, soft even warm studio lighting, no cast shadow, no reflection, no floor, no other objects, no people, no text, no letters, no logos, no brands, no watermark. Aspect ratio 1:1.
```

**A07 · tv_plana**
```
A single modern 43-inch flat-screen TV on a small black stand, screen OFF, thin bezel, no logo, no text, isolated on a pure flat white background (#FFFFFF), centered and fully visible with a white margin around it, nothing cropped. Straight front view, at eye level, minimal perspective distortion. Photorealistic with real materials, soft even warm studio lighting, no cast shadow, no reflection, no floor, no other objects, no people, no text, no letters, no logos, no brands, no watermark. Aspect ratio 16:9.
```

**A08 · relogio_parede**
```
A single round wall clock with a wooden frame and a plain cream face with simple dot hour marks, NO hands at all (the hands will be added later), no numbers, no text, isolated on a pure flat white background (#FFFFFF), centered and fully visible with a white margin around it, nothing cropped. Straight front view, at eye level, minimal perspective distortion. Photorealistic with real materials, soft even warm studio lighting, no cast shadow, no reflection, no floor, no other objects, no people, no text, no letters, no logos, no brands, no watermark. Aspect ratio 1:1.
```

**A09 · tapete_croche**
```
A single oval crocheted rug 2 m long in warm cream, orange and brown concentric rings, slightly worn edges, isolated on a pure flat white background (#FFFFFF), centered and fully visible with a white margin around it, nothing cropped. Top-down flat view (seen exactly from above), at eye level, minimal perspective distortion. Photorealistic with real materials, soft even warm studio lighting, no cast shadow, no reflection, no floor, no other objects, no people, no text, no letters, no logos, no brands, no watermark. Aspect ratio 1:1.
```

**A10 · quadros_parede**
```
A single three separate framed wall pictures spaced apart in a row, wooden frames: a painted landscape of a small house on a hill, a bouquet of flowers, an abstract geometric painting; no people, no text, no signature, isolated on a pure flat white background (#FFFFFF), centered and fully visible with a white margin around it, nothing cropped. Straight front view, at eye level, minimal perspective distortion. Photorealistic with real materials, soft even warm studio lighting, no cast shadow, no reflection, no floor, no other objects, no people, no text, no letters, no logos, no brands, no watermark. Aspect ratio 16:9.
```

**A11 · caixa_sapato**
```
A single old cardboard shoebox with its lid slightly open, worn corners, a rubber band around it, folded papers and old photo edges peeking out, no brand, no text, isolated on a pure flat white background (#FFFFFF), centered and fully visible with a white margin around it, nothing cropped. Three-quarter front view, at eye level, minimal perspective distortion. Photorealistic with real materials, soft even warm studio lighting, no cast shadow, no reflection, no floor, no other objects, no people, no text, no letters, no logos, no brands, no watermark. Aspect ratio 1:1.
```

**A12 · pisca_pisca**
```
A single string of warm gold Christmas fairy lights hanging in a gentle sagging curve, thin dark green wire, bulbs lit warm gold with a small tight glow, isolated on a pure flat white background (#FFFFFF), centered and fully visible with a white margin around it, nothing cropped. Straight front view, at eye level, minimal perspective distortion. Photorealistic with real materials, soft even warm studio lighting, no cast shadow, no reflection, no floor, no other objects, no people, no text, no letters, no logos, no brands, no watermark. Aspect ratio 16:9.
```

**A13 · presentes**
```
A single pile of five wrapped gift boxes of different sizes, red, kraft-paper and gold wrapping with ribbons and bows, no text, isolated on a pure flat white background (#FFFFFF), centered and fully visible with a white margin around it, nothing cropped. Straight front view, at eye level, minimal perspective distortion. Photorealistic with real materials, soft even warm studio lighting, no cast shadow, no reflection, no floor, no other objects, no people, no text, no letters, no logos, no brands, no watermark. Aspect ratio 1:1.
```

**A14 · meias_natal**
```
A single three red knitted Christmas stockings with white cuffs hanging from a thin wooden rod, no names, no text, isolated on a pure flat white background (#FFFFFF), centered and fully visible with a white margin around it, nothing cropped. Straight front view, at eye level, minimal perspective distortion. Photorealistic with real materials, soft even warm studio lighting, no cast shadow, no reflection, no floor, no other objects, no people, no text, no letters, no logos, no brands, no watermark. Aspect ratio 16:9.
```

**A15 · mesa_cozinha**
```
A single square wooden kitchen table 0.9 m wide covered with a red-and-white checkered tablecloth hanging down the sides, isolated on a pure flat white background (#FFFFFF), centered and fully visible with a white margin around it, nothing cropped. Straight front view, at eye level, minimal perspective distortion. Photorealistic with real materials, soft even warm studio lighting, no cast shadow, no reflection, no floor, no other objects, no people, no text, no letters, no logos, no brands, no watermark. Aspect ratio 1:1.
```

**A16 · cadeira_cozinha**
```
A single simple wooden kitchen chair with a red seat cushion, isolated on a pure flat white background (#FFFFFF), centered and fully visible with a white margin around it, nothing cropped. Three-quarter front view, at eye level, minimal perspective distortion. Photorealistic with real materials, soft even warm studio lighting, no cast shadow, no reflection, no floor, no other objects, no people, no text, no letters, no logos, no brands, no watermark. Aspect ratio 1:1.
```

**A17 · fogao_panela**
```
A single 4-burner stainless steel stove with a large aluminum cooking pot on one burner, no brand, no text, isolated on a pure flat white background (#FFFFFF), centered and fully visible with a white margin around it, nothing cropped. Straight front view, at eye level, minimal perspective distortion. Photorealistic with real materials, soft even warm studio lighting, no cast shadow, no reflection, no floor, no other objects, no people, no text, no letters, no logos, no brands, no watermark. Aspect ratio 1:1.
```

**A18 · geladeira**
```
A single silver stainless-steel refrigerator with two doors, no brand, no magnets, no text, isolated on a pure flat white background (#FFFFFF), centered and fully visible with a white margin around it, nothing cropped. Straight front view, at eye level, minimal perspective distortion. Photorealistic with real materials, soft even warm studio lighting, no cast shadow, no reflection, no floor, no other objects, no people, no text, no letters, no logos, no brands, no watermark. Aspect ratio 9:16.
```

**A19 · carrinho_controle_remoto**
```
A single red toy remote-control car with big black wheels, next to its small black remote controller with an antenna, no brand, no text, isolated on a pure flat white background (#FFFFFF), centered and fully visible with a white margin around it, nothing cropped. Three-quarter front view, at eye level, minimal perspective distortion. Photorealistic with real materials, soft even warm studio lighting, no cast shadow, no reflection, no floor, no other objects, no people, no text, no letters, no logos, no brands, no watermark. Aspect ratio 1:1.
```

**A20 · mesa_lateral_abajur**
```
A single small round wooden side table with a table lamp with a cream fabric shade, lamp ON with warm light, isolated on a pure flat white background (#FFFFFF), centered and fully visible with a white margin around it, nothing cropped. Straight front view, at eye level, minimal perspective distortion. Photorealistic with real materials, soft even warm studio lighting, no cast shadow, no reflection, no floor, no other objects, no people, no text, no letters, no logos, no brands, no watermark. Aspect ratio 9:16.
```

## LOTE 2 — Rua, praça e fachada (S1, S2, S3, S7, S8)

| ID | Arquivo | Proporção | Tamanho real (m) |
|---|---|---|---|
| B01 | `poste_rua` | 9:16 | 6.0 |
| B02 | `arvore_grande` | 9:16 | 7.0 |
| B03 | `arvore_pequena` | 9:16 | 3.0 |
| B04 | `arbusto` | 1:1 | 1.0 |
| B05 | `mato_grama_alta` | 1:1 | 0.5 |
| B06 | `canteiro_flores` | 16:9 | 1.2 |
| B07 | `banco_praca` | 16:9 | 1.8 |
| B08 | `carro_azul` | 16:9 | 4.0 |
| B09 | `carro_prata` | 16:9 | 4.0 |
| B10 | `moto` | 16:9 | 2.0 |
| B11 | `bicicleta` | 16:9 | 1.7 |
| B12 | `lixeira` | 1:1 | 0.9 |
| B13 | `fachada_casa_mae` | 16:9 | 8.0 |
| B14 | `muro_portao` | 16:9 | 3.0 |
| B15 | `barraca_roupas` | 16:9 | 2.5 |

**B01 · poste_rua**
```
A single city street lamp post, dark metal, one curved arm with an LED lamp head, 6 m tall, the whole pole visible from base to top, isolated on a pure flat white background (#FFFFFF), centered and fully visible with a white margin around it, nothing cropped. Straight front view, at eye level, minimal perspective distortion. Photorealistic with real materials, soft even warm studio lighting, no cast shadow, no reflection, no floor, no other objects, no people, no text, no letters, no logos, no brands, no watermark. Aspect ratio 9:16.
```

**B02 · arvore_grande**
```
A single large leafy city-square tree with a full round canopy and a visible trunk with its base, 7 m tall, isolated on a pure flat white background (#FFFFFF), centered and fully visible with a white margin around it, nothing cropped. Straight front view, at eye level, minimal perspective distortion. Photorealistic with real materials, soft even warm studio lighting, no cast shadow, no reflection, no floor, no other objects, no people, no text, no letters, no logos, no brands, no watermark. Aspect ratio 9:16.
```

**B03 · arvore_pequena**
```
A single small ornamental tree in a square concrete planter, 3 m tall, isolated on a pure flat white background (#FFFFFF), centered and fully visible with a white margin around it, nothing cropped. Straight front view, at eye level, minimal perspective distortion. Photorealistic with real materials, soft even warm studio lighting, no cast shadow, no reflection, no floor, no other objects, no people, no text, no letters, no logos, no brands, no watermark. Aspect ratio 9:16.
```

**B04 · arbusto**
```
A single round green bush hedge, dense leaves, about 1 m tall, with a flat-cut bottom, isolated on a pure flat white background (#FFFFFF), centered and fully visible with a white margin around it, nothing cropped. Straight front view, at eye level, minimal perspective distortion. Photorealistic with real materials, soft even warm studio lighting, no cast shadow, no reflection, no floor, no other objects, no people, no text, no letters, no logos, no brands, no watermark. Aspect ratio 1:1.
```

**B05 · mato_grama_alta**
```
A single tuft of tall grass and small weeds growing in a clump, roots cut flat at the bottom, isolated on a pure flat white background (#FFFFFF), centered and fully visible with a white margin around it, nothing cropped. Straight front view, at eye level, minimal perspective distortion. Photorealistic with real materials, soft even warm studio lighting, no cast shadow, no reflection, no floor, no other objects, no people, no text, no letters, no logos, no brands, no watermark. Aspect ratio 1:1.
```

**B06 · canteiro_flores**
```
A single flower bed with small colorful flowers (yellow, pink, red) in a strip of dark soil, low and wide, isolated on a pure flat white background (#FFFFFF), centered and fully visible with a white margin around it, nothing cropped. Straight front view, at eye level, minimal perspective distortion. Photorealistic with real materials, soft even warm studio lighting, no cast shadow, no reflection, no floor, no other objects, no people, no text, no letters, no logos, no brands, no watermark. Aspect ratio 16:9.
```

**B07 · banco_praca**
```
A single classic park bench with wooden slats and cast-iron sides, 1.8 m wide, isolated on a pure flat white background (#FFFFFF), centered and fully visible with a white margin around it, nothing cropped. Straight front view, at eye level, minimal perspective distortion. Photorealistic with real materials, soft even warm studio lighting, no cast shadow, no reflection, no floor, no other objects, no people, no text, no letters, no logos, no brands, no watermark. Aspect ratio 16:9.
```

**B08 · carro_azul**
```
A single small generic hatchback car in dark blue, no logo, no badges, no license plate text, isolated on a pure flat white background (#FFFFFF), centered and fully visible with a white margin around it, nothing cropped. Straight side view (profile), at eye level, minimal perspective distortion. Photorealistic with real materials, soft even warm studio lighting, no cast shadow, no reflection, no floor, no other objects, no people, no text, no letters, no logos, no brands, no watermark. Aspect ratio 16:9.
```

**B09 · carro_prata**
```
A single small generic sedan car in silver, no logo, no badges, no license plate text, isolated on a pure flat white background (#FFFFFF), centered and fully visible with a white margin around it, nothing cropped. Straight side view (profile), at eye level, minimal perspective distortion. Photorealistic with real materials, soft even warm studio lighting, no cast shadow, no reflection, no floor, no other objects, no people, no text, no letters, no logos, no brands, no watermark. Aspect ratio 16:9.
```

**B10 · moto**
```
A single small commuter motorcycle in red, no logo, no text, isolated on a pure flat white background (#FFFFFF), centered and fully visible with a white margin around it, nothing cropped. Straight side view (profile), at eye level, minimal perspective distortion. Photorealistic with real materials, soft even warm studio lighting, no cast shadow, no reflection, no floor, no other objects, no people, no text, no letters, no logos, no brands, no watermark. Aspect ratio 16:9.
```

**B11 · bicicleta**
```
A single city bicycle with a front basket, no logo, no text, isolated on a pure flat white background (#FFFFFF), centered and fully visible with a white margin around it, nothing cropped. Straight side view (profile), at eye level, minimal perspective distortion. Photorealistic with real materials, soft even warm studio lighting, no cast shadow, no reflection, no floor, no other objects, no people, no text, no letters, no logos, no brands, no watermark. Aspect ratio 16:9.
```

**B12 · lixeira**
```
A single city street trash bin on a post, dark green, no text, isolated on a pure flat white background (#FFFFFF), centered and fully visible with a white margin around it, nothing cropped. Straight front view, at eye level, minimal perspective distortion. Photorealistic with real materials, soft even warm studio lighting, no cast shadow, no reflection, no floor, no other objects, no people, no text, no letters, no logos, no brands, no watermark. Aspect ratio 1:1.
```

**B13 · fachada_casa_mae**
```
A single front facade of a small single-story Brazilian house: warm yellow painted walls, red ceramic-tile roof, wooden front door with a Christmas wreath, small front porch, window with a curtain, string lights along the eaves lit warm gold, no house number, no text, isolated on a pure flat white background (#FFFFFF), centered and fully visible with a white margin around it, nothing cropped. Straight front view, at eye level, minimal perspective distortion. Photorealistic with real materials, soft even warm studio lighting, no cast shadow, no reflection, no floor, no other objects, no people, no text, no letters, no logos, no brands, no watermark. Aspect ratio 16:9.
```

**B14 · muro_portao**
```
A single low brick wall with a black iron gate, small potted plants beside it, no text, isolated on a pure flat white background (#FFFFFF), centered and fully visible with a white margin around it, nothing cropped. Straight front view, at eye level, minimal perspective distortion. Photorealistic with real materials, soft even warm studio lighting, no cast shadow, no reflection, no floor, no other objects, no people, no text, no letters, no logos, no brands, no watermark. Aspect ratio 16:9.
```

**B15 · barraca_roupas**
```
A single street market stall with metal racks of colorful clothes on hangers under a plain striped canopy, no sign, no text, isolated on a pure flat white background (#FFFFFF), centered and fully visible with a white margin around it, nothing cropped. Straight front view, at eye level, minimal perspective distortion. Photorealistic with real materials, soft even warm studio lighting, no cast shadow, no reflection, no floor, no other objects, no people, no text, no letters, no logos, no brands, no watermark. Aspect ratio 16:9.
```

## LOTE 3 — Padaria e mercadinho (S5, S7)

| ID | Arquivo | Proporção | Tamanho real (m) |
|---|---|---|---|
| C01 | `balcao_padaria` | 16:9 | 2.0 |
| C02 | `panetones` | 1:1 | 0.2 |
| C03 | `rabanadas_bandeja` | 1:1 | 0.35 |
| C04 | `cesta_paes` | 1:1 | 0.4 |
| C05 | `gondola_mercado` | 16:9 | 1.2 |
| C06 | `cartela_pilhas` | 1:1 | 0.15 |
| C07 | `carrinho_mercado` | 1:1 | 0.95 |

**C01 · balcao_padaria**
```
A single bakery glass display counter with trays of bread and sweet rolls, no price tags, no text, isolated on a pure flat white background (#FFFFFF), centered and fully visible with a white margin around it, nothing cropped. Straight front view, at eye level, minimal perspective distortion. Photorealistic with real materials, soft even warm studio lighting, no cast shadow, no reflection, no floor, no other objects, no people, no text, no letters, no logos, no brands, no watermark. Aspect ratio 16:9.
```

**C02 · panetones**
```
A single two panettone cakes in plain unbranded paper wrappers: one with candied fruit, one with chocolate chips; no text, isolated on a pure flat white background (#FFFFFF), centered and fully visible with a white margin around it, nothing cropped. Three-quarter front view, at eye level, minimal perspective distortion. Photorealistic with real materials, soft even warm studio lighting, no cast shadow, no reflection, no floor, no other objects, no people, no text, no letters, no logos, no brands, no watermark. Aspect ratio 1:1.
```

**C03 · rabanadas_bandeja**
```
A single tray of rabanadas (Brazilian French toast) dusted with sugar and cinnamon, isolated on a pure flat white background (#FFFFFF), centered and fully visible with a white margin around it, nothing cropped. Three-quarter front view, at eye level, minimal perspective distortion. Photorealistic with real materials, soft even warm studio lighting, no cast shadow, no reflection, no floor, no other objects, no people, no text, no letters, no logos, no brands, no watermark. Aspect ratio 1:1.
```

**C04 · cesta_paes**
```
A single wicker basket full of French bread rolls, isolated on a pure flat white background (#FFFFFF), centered and fully visible with a white margin around it, nothing cropped. Three-quarter front view, at eye level, minimal perspective distortion. Photorealistic with real materials, soft even warm studio lighting, no cast shadow, no reflection, no floor, no other objects, no people, no text, no letters, no logos, no brands, no watermark. Aspect ratio 1:1.
```

**C05 · gondola_mercado**
```
A single supermarket shelving unit (gondola) filled with generic colored boxes and cans with plain unlabeled packaging, no text, no logos, isolated on a pure flat white background (#FFFFFF), centered and fully visible with a white margin around it, nothing cropped. Straight front view, at eye level, minimal perspective distortion. Photorealistic with real materials, soft even warm studio lighting, no cast shadow, no reflection, no floor, no other objects, no people, no text, no letters, no logos, no brands, no watermark. Aspect ratio 16:9.
```

**C06 · cartela_pilhas**
```
A single blister card with four AA batteries, plain generic packaging, no brand, no text, isolated on a pure flat white background (#FFFFFF), centered and fully visible with a white margin around it, nothing cropped. Straight front view, at eye level, minimal perspective distortion. Photorealistic with real materials, soft even warm studio lighting, no cast shadow, no reflection, no floor, no other objects, no people, no text, no letters, no logos, no brands, no watermark. Aspect ratio 1:1.
```

**C07 · carrinho_mercado**
```
A single supermarket shopping cart, metal and plastic handle, isolated on a pure flat white background (#FFFFFF), centered and fully visible with a white margin around it, nothing cropped. Straight side view (profile), at eye level, minimal perspective distortion. Photorealistic with real materials, soft even warm studio lighting, no cast shadow, no reflection, no floor, no other objects, no people, no text, no letters, no logos, no brands, no watermark. Aspect ratio 1:1.
```

## LOTE 4 — Escritório e escola (S0, S6)

| ID | Arquivo | Proporção | Tamanho real (m) |
|---|---|---|---|
| D01 | `mesa_escritorio` | 16:9 | 1.4 |
| D02 | `cadeira_escritorio` | 1:1 | 1.0 |
| D03 | `monitor` | 1:1 | 0.5 |
| D04 | `abajur_mesa` | 1:1 | 0.5 |
| D05 | `mini_arvore_papel` | 1:1 | 0.3 |
| D06 | `caneca_post_it` | 1:1 | 0.12 |
| D07 | `planta_vaso` | 9:16 | 0.8 |
| E01 | `microfone_pedestal` | 9:16 | 1.6 |
| E02 | `cadeira_escolar_plastico` | 1:1 | 0.8 |
| E03 | `cortinas_palco` | 16:9 | 3.0 |
| E04 | `fantasia_papai_noel` | 9:16 | 1.0 |

**D01 · mesa_escritorio**
```
A single plain wooden office desk with drawers on one side, empty top, isolated on a pure flat white background (#FFFFFF), centered and fully visible with a white margin around it, nothing cropped. Straight front view, at eye level, minimal perspective distortion. Photorealistic with real materials, soft even warm studio lighting, no cast shadow, no reflection, no floor, no other objects, no people, no text, no letters, no logos, no brands, no watermark. Aspect ratio 16:9.
```

**D02 · cadeira_escritorio**
```
A single black office swivel chair with armrests and wheels, isolated on a pure flat white background (#FFFFFF), centered and fully visible with a white margin around it, nothing cropped. Three-quarter front view, at eye level, minimal perspective distortion. Photorealistic with real materials, soft even warm studio lighting, no cast shadow, no reflection, no floor, no other objects, no people, no text, no letters, no logos, no brands, no watermark. Aspect ratio 1:1.
```

**D03 · monitor**
```
A single computer monitor on a small stand with a keyboard and mouse in front, screen BLACK/OFF, no logo, no text, isolated on a pure flat white background (#FFFFFF), centered and fully visible with a white margin around it, nothing cropped. Straight front view, at eye level, minimal perspective distortion. Photorealistic with real materials, soft even warm studio lighting, no cast shadow, no reflection, no floor, no other objects, no people, no text, no letters, no logos, no brands, no watermark. Aspect ratio 1:1.
```

**D04 · abajur_mesa**
```
A single desk lamp with a warm yellow shade, ON with warm light, isolated on a pure flat white background (#FFFFFF), centered and fully visible with a white margin around it, nothing cropped. Straight front view, at eye level, minimal perspective distortion. Photorealistic with real materials, soft even warm studio lighting, no cast shadow, no reflection, no floor, no other objects, no people, no text, no letters, no logos, no brands, no watermark. Aspect ratio 1:1.
```

**D05 · mini_arvore_papel**
```
A single small desktop Christmas tree made of folded green paper with a few paper ornaments, isolated on a pure flat white background (#FFFFFF), centered and fully visible with a white margin around it, nothing cropped. Straight front view, at eye level, minimal perspective distortion. Photorealistic with real materials, soft even warm studio lighting, no cast shadow, no reflection, no floor, no other objects, no people, no text, no letters, no logos, no brands, no watermark. Aspect ratio 1:1.
```

**D06 · caneca_post_it**
```
A single white ceramic mug next to a small stack of blank yellow sticky notes, isolated on a pure flat white background (#FFFFFF), centered and fully visible with a white margin around it, nothing cropped. Three-quarter front view, at eye level, minimal perspective distortion. Photorealistic with real materials, soft even warm studio lighting, no cast shadow, no reflection, no floor, no other objects, no people, no text, no letters, no logos, no brands, no watermark. Aspect ratio 1:1.
```

**D07 · planta_vaso**
```
A single potted green office plant (peace lily) in a plain pot, isolated on a pure flat white background (#FFFFFF), centered and fully visible with a white margin around it, nothing cropped. Straight front view, at eye level, minimal perspective distortion. Photorealistic with real materials, soft even warm studio lighting, no cast shadow, no reflection, no floor, no other objects, no people, no text, no letters, no logos, no brands, no watermark. Aspect ratio 9:16.
```

**E01 · microfone_pedestal**
```
A single microphone on a black stand with a round base, no brand, no text, isolated on a pure flat white background (#FFFFFF), centered and fully visible with a white margin around it, nothing cropped. Straight front view, at eye level, minimal perspective distortion. Photorealistic with real materials, soft even warm studio lighting, no cast shadow, no reflection, no floor, no other objects, no people, no text, no letters, no logos, no brands, no watermark. Aspect ratio 9:16.
```

**E02 · cadeira_escolar_plastico**
```
A single plastic school-hall chair in blue, isolated on a pure flat white background (#FFFFFF), centered and fully visible with a white margin around it, nothing cropped. Three-quarter front view, at eye level, minimal perspective distortion. Photorealistic with real materials, soft even warm studio lighting, no cast shadow, no reflection, no floor, no other objects, no people, no text, no letters, no logos, no brands, no watermark. Aspect ratio 1:1.
```

**E03 · cortinas_palco**
```
A single pair of red velvet stage curtains tied open at the sides, floor-length, plain, isolated on a pure flat white background (#FFFFFF), centered and fully visible with a white margin around it, nothing cropped. Straight front view, at eye level, minimal perspective distortion. Photorealistic with real materials, soft even warm studio lighting, no cast shadow, no reflection, no floor, no other objects, no people, no text, no letters, no logos, no brands, no watermark. Aspect ratio 16:9.
```

**E04 · fantasia_papai_noel**
```
A single Santa Claus costume (red coat with white fur trim, belt, hat and beard) hanging on a wooden hanger, no face, no person, isolated on a pure flat white background (#FFFFFF), centered and fully visible with a white margin around it, nothing cropped. Straight front view, at eye level, minimal perspective distortion. Photorealistic with real materials, soft even warm studio lighting, no cast shadow, no reflection, no floor, no other objects, no people, no text, no letters, no logos, no brands, no watermark. Aspect ratio 9:16.
```

## LOTE 5 — Texturas de chão (preenchem a imagem toda)

**F01 · piso_madeira**
```
Seamless tileable texture of wood plank floor boards in warm medium brown, slightly worn, seen exactly from above (top-down, flat, no perspective), even lighting, no shadows, no objects, no people, no text, no logos, filling the ENTIRE image edge to edge (NO white background), repeating pattern with no visible seams, sharp and high resolution. Aspect ratio 1:1.
```

**F02 · piso_cozinha_antigo**
```
Seamless tileable texture of old Brazilian kitchen floor tiles, beige and burnt-orange checker pattern, slightly worn grout, seen exactly from above (top-down, flat, no perspective), even lighting, no shadows, no objects, no people, no text, no logos, filling the ENTIRE image edge to edge (NO white background), repeating pattern with no visible seams, sharp and high resolution. Aspect ratio 1:1.
```

**F03 · grama**
```
Seamless tileable texture of short green lawn grass with small patches of clover, seen exactly from above (top-down, flat, no perspective), even lighting, no shadows, no objects, no people, no text, no logos, filling the ENTIRE image edge to edge (NO white background), repeating pattern with no visible seams, sharp and high resolution. Aspect ratio 1:1.
```

**F04 · asfalto**
```
Seamless tileable texture of dark gray city asphalt, fine grain, a few tiny cracks, no road markings, seen exactly from above (top-down, flat, no perspective), even lighting, no shadows, no objects, no people, no text, no logos, filling the ENTIRE image edge to edge (NO white background), repeating pattern with no visible seams, sharp and high resolution. Aspect ratio 1:1.
```

**F05 · calcada_concreto**
```
Seamless tileable texture of light gray concrete sidewalk slabs with thin expansion joints, seen exactly from above (top-down, flat, no perspective), even lighting, no shadows, no objects, no people, no text, no logos, filling the ENTIRE image edge to edge (NO white background), repeating pattern with no visible seams, sharp and high resolution. Aspect ratio 1:1.
```

**F06 · paralelepipedo**
```
Seamless tileable texture of granite cobblestone street, gray and brownish stones, seen exactly from above (top-down, flat, no perspective), even lighting, no shadows, no objects, no people, no text, no logos, filling the ENTIRE image edge to edge (NO white background), repeating pattern with no visible seams, sharp and high resolution. Aspect ratio 1:1.
```

**F07 · piso_padaria_mercado**
```
Seamless tileable texture of glossy black-and-cream checkerboard tile floor, seen exactly from above (top-down, flat, no perspective), even lighting, no shadows, no objects, no people, no text, no logos, filling the ENTIRE image edge to edge (NO white background), repeating pattern with no visible seams, sharp and high resolution. Aspect ratio 1:1.
```

**F08 · carpete_escritorio**
```
Seamless tileable texture of dark gray office carpet tile, fine texture, seen exactly from above (top-down, flat, no perspective), even lighting, no shadows, no objects, no people, no text, no logos, filling the ENTIRE image edge to edge (NO white background), repeating pattern with no visible seams, sharp and high resolution. Aspect ratio 1:1.
```

**F09 · tablado_palco**
```
Seamless tileable texture of varnished wooden stage floorboards, dark honey color, seen exactly from above (top-down, flat, no perspective), even lighting, no shadows, no objects, no people, no text, no logos, filling the ENTIRE image edge to edge (NO white background), repeating pattern with no visible seams, sharp and high resolution. Aspect ratio 1:1.
```
