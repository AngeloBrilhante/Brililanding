# Imagens do site

Coloque nesta pasta os arquivos abaixo, **com exatamente estes nomes**.
Enquanto não existirem, o site funciona, mas as imagens aparecem quebradas.

## Marca

| Arquivo | O que é | Formato |
|---|---|---|
| `logo.png` | Logo para fundo claro (header) | PNG transparente, altura ≥ 96px |
| `logo-branco.png` | Logo em versão clara para o rodapé azul | PNG transparente, altura ≥ 100px |
| `favicon.png` | Ícone da aba do navegador | PNG 512×512 |

## Hero — mascotes recortados (fundo transparente!)

Estas duas **precisam ser PNG com fundo transparente**. Elas ficam por cima dos
círculos laranja e verde; com fundo branco o efeito se perde.

| Arquivo | O que é |
|---|---|
| `mascote-cachorro.png` | Cachorro caramelo com a calopsita na cabeça |
| `mascote-gato.png` | Gatinho laranja brincando com o brinquedo de penas |

> As duas imagens que você enviou no chat servem exatamente para isso.
> A do gatinho tem uma **borda vermelha/serrilhada** de recorte no contorno —
> vale refazer o recorte antes de publicar.

## Fotos da clínica

| Arquivo | O que é | Proporção |
|---|---|---|
| `fachada.jpg` | Fachada com o jardim de flores (seção Sobre + compartilhamento social) | 3:2, ~1440×960 |
| `taxi-pet.jpg` | Van do Táxi Pet em frente à clínica | 16:10, ~1440×900 |
| `atalho-medicamentos.jpg` | Prateleiras da farmácia | 4:3.4 |
| `atalho-vacinas.jpg` | Veterinária com o cachorro branco | 4:3.4 |
| `atalho-acessorios.jpg` | Brinquedos e acessórios | 4:3.4 |
| `atalho-ultrassom.jpg` | Ultrassom no gato | 4:3.4 |

## Categorias (recortes em PNG transparente, 1:1)

`cat-caes.png`, `cat-gatos.png`, `cat-roedores.png`,
`cat-peixes.png`, `cat-repteis.png`, `cat-aves.png`

Cada uma aparece sobre um quadrado colorido (marrom, laranja, verde, azul, amarelo, roxo).
Fundo transparente deixa o resultado bem melhor que foto recortada em quadrado.

## Loja

`produto-racao.jpg`, `produto-medicamentos.jpg`, `produto-acessorios.jpg`,
`produto-higiene.jpg` — proporção 4:3, ~800×600.

## Marcas parceiras

`marca-whiskas.png`, `marca-elanco.png`, `marca-zeedog.png`, `marca-nutrifresh.png`,
`marca-purina.png`, `marca-hills.png`, `marca-premier.png`, `marca-nd.png`
— PNG transparente, altura ~80px.

> ⚠️ Logos de terceiros. Confirme com cada fornecedor se a clínica pode exibi-los
> como marcas parceiras antes de publicar.

## Blog

`post-1.jpg`, `post-2.jpg`, `post-3.jpg` — proporção 16:9, ~800×450.

## Dicas

- Exporte em **WebP** quando possível (para fotos). Se trocar a extensão,
  atualize o `src` correspondente no `index.html`.
- Comprima antes de subir (squoosh.app ou tinypng.com). Mire em **menos de 200 KB por foto** —
  boa parte dos tutores abre o site pelo celular, no 4G.
- PNGs de recorte não podem virar JPG: JPG não tem transparência.
