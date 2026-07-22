# Brili — Landing Page

Landing page single-page premium da **Brili** (site builder + serviço), no estilo
GoDaddy Airo / Squarespace / Linear. Tema escuro, gradientes violeta, muitas
micro-interações — construída com foco em performance e acessibilidade.

## Stack

- **Next.js 14 (App Router) + TypeScript**
- **Tailwind CSS** (tokens da marca em `tailwind.config.ts`)
- **Framer Motion** — reveals, tabs, hovers, count-up
- **GSAP + ScrollTrigger** — parallax dos mockups
- **Lenis** — smooth scroll global
- **lucide-react** — ícones
- Fontes via `next/font`: **Inter** (corpo), **Space Grotesk** (títulos), **Instrument Serif** (acentos itálicos)

## Rodando

```bash
npm install
npm run dev      # http://localhost:3000
npm run build    # build de produção
npm run start    # serve o build
```

## Estrutura de pastas

```
app/
  layout.tsx        # fontes, metadata, fundo ambiente, LenisProvider
  page.tsx          # monta as seções na ordem
  globals.css       # base, grain, keyframes, utilidades
components/
  layout/           # PromoBar, Navbar, Footer, BrandLogo
  sections/         # Hero, LogoMarquee, ProductGrid, VibeCoding,
                    # TemplateGallery, FeatureTabs, Metrics, Pricing, FinalCTA
    hero/AiInput.tsx
  mockups/          # mockups ilustrativos (dashboard, phone, code, browser…)
  providers/        # LenisProvider (smooth scroll + ponte GSAP)
  ui/               # Button, Magnetic, Reveal, CountUp, Pill, SectionHeading, Aurora
lib/
  config/           # 👉 DADOS EDITÁVEIS (textos, planos, templates, features…)
  hooks/            # useGsapParallax
  motion.ts         # curvas de easing e variantes compartilhadas
```

## Como editar

### Textos e dados
Tudo o que muda com frequência está em **`lib/config/`** — não precisa mexer em componentes:

| Arquivo | O que controla |
|---|---|
| `site.ts` | Nome, **WhatsApp**, menu, CTAs, cupom e logos do marquee |
| `products.ts` | Os 4 cards da seção "produtos" |
| `templates.ts` | Cards da galeria de templates (nome, categoria, cor) |
| `features.ts` | Abas (Empresas/Tecnologia/Criativos) e seus cards |
| `metrics.ts` | Números com count-up (valor, sufixo, label) |

### Cores
Edite a paleta em **`tailwind.config.ts`** → `theme.extend.colors`:

- `ink` — fundos (quase-preto)
- `brand` — roxos/lilás (o `brand-600` é o principal, `brand-400` o acento)
- `cloud` — tons de texto off-white

O gradiente da marca (`bg-brand-gradient`) também está definido lá em
`backgroundImage`. Mudou as cores do `brand`? O site inteiro acompanha.

### Fontes
Em **`app/layout.tsx`**, troque as importações do `next/font/google`
(ex.: `Space_Grotesk` → `Sora`). Cada fonte expõe uma CSS variable
(`--font-sans/display/serif`) já ligada ao Tailwind.

### Mockups → imagens reais
Os mockups em **`components/mockups/index.tsx`** são placeholders (blocos e
gradientes). Para usar screenshots reais, substitua o **conteúdo interno** de cada
componente por `<Image src="/mockups/...png" .../>`, mantendo o wrapper
`BrowserFrame`/`PhoneMock`. Coloque os assets em `public/`.

## Animações (onde estão)

- **Smooth scroll**: `components/providers/LenisProvider.tsx`
- **Reveal on scroll**: `components/ui/Reveal.tsx` + `lib/motion.ts` (variantes)
- **Parallax dos mockups**: `lib/hooks/useGsapParallax.ts` (GSAP ScrollTrigger)
- **Float loop / gradiente / glow / marquee**: keyframes em `tailwind.config.ts`
- **Count-up**: `components/ui/CountUp.tsx`
- **Magnético**: `components/ui/Magnetic.tsx`

Todas usam a curva `[0.22, 1, 0.36, 1]` e respeitam `prefers-reduced-motion`
(o Lenis nem inicializa, e os deslocamentos viram só fade).

## Templates-demo por segmento (a "isca de venda")

A galeria da home tem cards por nicho. Os que têm demo pronto abrem uma
**página real em nova aba** (`/templates/<slug>`) — é o site que a Brili mostra
ao cliente. Cada demo tem seu **próprio visual** (cores/fontes do segmento) e um
**selo flutuante da Brili** ("Modelo criado pela Brili") que puxa de volta pro
contato.

Demos disponíveis (cada um com visual próprio do segmento):

| Nicho | Rota | Estabelecimento (fictício) | Visual |
|---|---|---|---|
| Pet Shop | `/templates/pet-shop` | Patas & Cia | laranja/verde, amigável |
| Clínica | `/templates/clinica` | Clínica Vitalis | azul/teal, limpo e sério |
| Loja | `/templates/loja` | Lumina Store | preto/índigo, moda minimalista |
| Restaurante | `/templates/restaurante` | Fogo & Brasa | brasa/creme, títulos em serif |
| Beleza | `/templates/beleza` | Studio Belle | rosa/vinho, elegante |
| Serviços | `/templates/servicos` | Mestre Reformas | verde/âmbar, profissional |

### Como funciona o motor de templates

```
lib/templates/
  types.ts        # formato de um template (tema + conteúdo)
  pet-shop.ts     # 👉 conteúdo e cores do Pet Shop (edite aqui)
  registry.ts     # slug -> config (lista de demos publicados)
components/templates/
  TemplateSite.tsx        # injeta o tema (CSS vars) e monta as seções
  BriliBadge.tsx          # selo flutuante da Brili
  sections/               # header, hero, serviços, loja, sobre, depoimentos, contato, footer
app/templates/[slug]/page.tsx   # rota dinâmica (SSG) de cada demo
app/templates/layout.tsx        # fontes amigáveis (Poppins/Nunito) dos demos
```

### Adicionar um novo segmento (ex.: Clínica)

1. Copie `lib/templates/pet-shop.ts` → `clinica.ts`, ajuste **cores do tema**
   e **textos** (serviços, produtos, depoimentos, contato).
2. Registre em `lib/templates/registry.ts`.
3. Em `lib/config/templates.ts`, no card correspondente, troque para
   `available: true` e adicione o `slug`.

Pronto: o card passa a abrir `/templates/clinica` em nova aba — sem tocar em
componente nenhum.

### Editar o Pet Shop

Tudo (nome do estabelecimento, serviços, preços, produtos, depoimentos,
telefone/WhatsApp, endereço, horário) está em **`lib/templates/pet-shop.ts`**.
As "fotos" são emojis/gradientes — para fotos reais, troque os blocos de emoji
por `<img>` nas seções (`components/templates/sections/`), mantendo o wrapper.

> A versão estática antiga (HTML/CSS/JS) continua na pasta `brililanding/`
> apenas como referência — não faz parte do app Next.js.
