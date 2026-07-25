import type { TemplateConfig } from "./types";

/**
 * Template de demonstração — LOJA / E-COMMERCE ("Brili", moda).
 * Visual: e-commerce de moda urbano e clean (branco + preto, acento vermelho).
 *
 * Este config vale para os METADADOS da página e para a galeria — a rota
 * /templates/loja renderiza um layout sob medida em
 * components/templates/loja/LojaSite, não o motor genérico.
 */
export const loja: TemplateConfig = {
  slug: "loja",
  niche: "Moda & e-commerce",
  businessName: "Brili Store",
  logoEmoji: "🛍️",
  tagline: "Moda & lifestyle",
  metaDescription:
    "Brili Store — moda e lifestyle com estilo, entrega rápida e troca fácil. Modelo de site criado pela Brili.",

  theme: {
    bg: "#FFFFFF",
    surface: "#F6F5F3",
    ink: "#141414",
    muted: "#6A6A6A",
    border: "#ECEAE6",
    primary: "#141414",
    primaryInk: "#FFFFFF",
    accent: "#E4002B",
    heroFrom: "#F6F5F3",
    heroTo: "#FFFFFF",
    display: "var(--font-poppins)",
    body: "var(--font-sans)",
  },

  nav: [
    { label: "Início", href: "#inicio" },
    { label: "Produtos", href: "#loja" },
    { label: "Sobre", href: "#sobre" },
    { label: "Contato", href: "#contato" },
  ],

  hero: {
    badge: "✨ Nova coleção disponível",
    title: "Seu estilo, entregue na sua",
    highlight: "porta",
    subtitle:
      "Peças selecionadas de moda e lifestyle, com pagamento seguro e entrega rápida para todo o Brasil.",
    ctaPrimary: "Comprar agora",
    ctaSecondary: "Ver coleção",
    emoji: "🛍️",
    floatingBadge: "Frete grátis",
    stats: [
      { value: "50 mil+", label: "pedidos entregues" },
      { value: "4,8 ★", label: "avaliação dos clientes" },
      { value: "24h", label: "envio expresso" },
    ],
  },

  services: {
    eyebrow: "Por que comprar aqui",
    title: "Uma experiência de compra sem atrito",
    subtitle: "Tudo pensado para você comprar com tranquilidade.",
    items: [
      {
        icon: "truck",
        name: "Entrega rápida",
        desc: "Envio expresso em 24h e frete grátis acima de R$ 199.",
      },
      {
        icon: "refresh",
        name: "Troca fácil",
        desc: "Não serviu? Você tem 30 dias para trocar sem burocracia.",
      },
      {
        icon: "card",
        name: "Pagamento seguro",
        desc: "Pix, cartão em até 12x e ambiente 100% protegido.",
      },
      {
        icon: "shield",
        name: "Compra garantida",
        desc: "Seus dados e seu pedido protegidos do início ao fim.",
      },
      {
        icon: "tag",
        name: "Ofertas toda semana",
        desc: "Descontos exclusivos para quem acompanha a loja.",
      },
      {
        icon: "package",
        name: "Embalagem premium",
        desc: "Seu pedido chega com um cuidado que faz diferença.",
      },
    ],
  },

  products: {
    eyebrow: "Mais vendidos",
    title: "Os queridinhos da estação",
    subtitle: "Peças que saem voando — garanta a sua.",
    cta: "Ver catálogo completo",
    items: [
      { name: "Jaqueta Oversized", price: "R$ 289", tag: "Top 1", emoji: "🧥" },
      { name: "Tênis Urban", price: "R$ 349", tag: "Novo", emoji: "👟" },
      { name: "Óculos de Sol", price: "R$ 159", emoji: "🕶️" },
      { name: "Bolsa Estruturada", price: "R$ 219", emoji: "👜" },
      { name: "Relógio Minimal", price: "R$ 399", tag: "Premium", emoji: "⌚" },
      { name: "Camiseta Premium", price: "R$ 89", emoji: "👕" },
    ],
  },

  about: {
    eyebrow: "Nossa marca",
    title: "Moda com propósito e qualidade",
    text: "A Lumina nasceu para provar que estilo e consciência andam juntos. Selecionamos cada peça pensando em qualidade, caimento e durabilidade — porque o seu guarda-roupa merece o melhor.",
    emoji: "🧥",
    points: [
      "Curadoria de peças com qualidade real",
      "Marcas nacionais e independentes",
      "Atendimento humano no pós-venda",
      "Compromisso com embalagens sustentáveis",
    ],
    stats: [
      { value: "4,8/5", label: "avaliação média" },
      { value: "+120", label: "marcas parceiras" },
    ],
  },

  testimonials: {
    eyebrow: "Quem já comprou",
    title: "Clientes apaixonados",
    items: [
      {
        quote:
          "Chegou super rápido e a qualidade é incrível. Virei cliente fiel da Lumina!",
        name: "Bruna S.",
        role: "cliente",
        emoji: "😍",
      },
      {
        quote:
          "Precisei trocar o tamanho e foi tudo resolvido em 2 dias. Atendimento nota 10.",
        name: "Diego P.",
        role: "cliente",
        emoji: "👏",
      },
      {
        quote:
          "As peças têm um caimento perfeito e a embalagem é linda. Recomendo demais.",
        name: "Larissa C.",
        role: "cliente",
        emoji: "💜",
      },
    ],
  },

  contact: {
    eyebrow: "Fale com a loja",
    title: "Precisa de ajuda com o seu pedido?",
    subtitle:
      "Nosso time responde rapidinho no WhatsApp — dúvidas, trocas ou uma dica de look.",
    phone: "(11) 91234-5678",
    whatsapp: "5511912345678",
    address: "Rua da Moda, 88 — Loja física, São Paulo/SP",
    hours: "Loja: Seg a Sáb, 10h às 22h · Online 24h",
    cta: "Falar no WhatsApp",
  },
};
