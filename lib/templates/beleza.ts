import type { TemplateConfig } from "./types";

/**
 * Template de demonstração — BELEZA / SALÃO ("Studio Belle").
 * Visual: elegante e feminino (rosa/vinho + creme, títulos Poppins).
 */
export const beleza: TemplateConfig = {
  slug: "beleza",
  niche: "Beleza",
  businessName: "Studio Belle",
  logoEmoji: "💅",
  tagline: "Cabelo, unhas & estética",
  metaDescription:
    "Studio Belle — cabelo, unhas, estética e maquiagem em um ambiente acolhedor. Modelo de site criado pela Brili.",

  theme: {
    bg: "#FDF6F8",
    surface: "#FFFFFF",
    ink: "#2A1622",
    muted: "#7A6070",
    border: "#F3E1EA",
    primary: "#DB2777",
    primaryInk: "#FFFFFF",
    accent: "#9333EA",
    heroFrom: "#FBE0EC",
    heroTo: "#FDF6F8",
    display: "var(--font-poppins)",
    body: "var(--font-nunito)",
  },

  nav: [
    { label: "Início", href: "#inicio" },
    { label: "Serviços", href: "#servicos" },
    { label: "Produtos", href: "#loja" },
    { label: "Sobre", href: "#sobre" },
    { label: "Contato", href: "#contato" },
  ],

  hero: {
    badge: "💅 Beleza & bem-estar",
    title: "Realce a sua",
    highlight: "beleza natural",
    subtitle:
      "Cabelo, unhas, sobrancelhas e estética com profissionais que amam o que fazem — num espaço feito para você relaxar.",
    ctaPrimary: "Agendar horário",
    ctaSecondary: "Ver serviços",
    emoji: "💇‍♀️",
    floatingBadge: "Agende online",
    stats: [
      { value: "10 anos", label: "cuidando de você" },
      { value: "12 mil+", label: "clientes atendidas" },
      { value: "4,9 ★", label: "avaliação das clientes" },
    ],
  },

  services: {
    eyebrow: "Nossos serviços",
    title: "Tudo para você se sentir incrível",
    subtitle: "Profissionais especializados e produtos de primeira.",
    items: [
      {
        icon: "scissors",
        name: "Corte & Escova",
        desc: "Cortes modernos e escova modeladora que valorizam o seu rosto.",
        price: "a partir de R$ 70",
      },
      {
        icon: "sparkles",
        name: "Coloração & Luzes",
        desc: "Colorimetria profissional para o tom perfeito, sem danificar.",
        price: "a partir de R$ 180",
      },
      {
        icon: "gem",
        name: "Manicure & Pedicure",
        desc: "Mãos e pés impecáveis, com esmaltação em gel e nail art.",
        price: "a partir de R$ 45",
      },
      {
        icon: "eye",
        name: "Design de Sobrancelha",
        desc: "Design personalizado que harmoniza com o seu olhar.",
        price: "a partir de R$ 40",
      },
      {
        icon: "palette",
        name: "Maquiagem",
        desc: "Make para o dia a dia, festas e noivas, com produtos premium.",
        price: "sob agendamento",
      },
      {
        icon: "droplet",
        name: "Tratamentos Capilares",
        desc: "Hidratação, reconstrução e cronograma para cabelos saudáveis.",
        price: "pacotes mensais",
      },
    ],
  },

  products: {
    eyebrow: "Nossa vitrine",
    title: "Leve o cuidado do salão pra casa",
    subtitle: "Os produtos que usamos, disponíveis para você.",
    cta: "Ver todos os produtos",
    items: [
      { name: "Kit Hidratação", price: "R$ 120", tag: "Queridinho", emoji: "🧴" },
      { name: "Óleo Capilar", price: "R$ 45", emoji: "💧" },
      { name: "Esmalte Premium", price: "R$ 25", emoji: "💅" },
      { name: "Máscara Facial", price: "R$ 60", tag: "Novo", emoji: "🧖‍♀️" },
      { name: "Perfume Capilar", price: "R$ 38", emoji: "🌸" },
      { name: "Kit Sobrancelha", price: "R$ 54", emoji: "✨" },
    ],
  },

  about: {
    eyebrow: "Sobre o studio",
    title: "Um espaço feito para o seu bem-estar",
    text: "No Studio Belle, beleza é autoestima. Há 10 anos cuidamos das nossas clientes com carinho, técnica e um ambiente que convida a relaxar. Aqui, cada detalhe é pensado para você sair ainda mais radiante.",
    emoji: "💆‍♀️",
    points: [
      "Profissionais qualificadas e atualizadas",
      "Produtos premium e cruelty-free",
      "Ambiente aconchegante e higienizado",
      "Atendimento personalizado para cada cliente",
    ],
    stats: [
      { value: "100%", label: "clientes satisfeitas" },
      { value: "+15", label: "profissionais no time" },
    ],
  },

  testimonials: {
    eyebrow: "Depoimentos",
    title: "Clientes que se sentem em casa",
    items: [
      {
        quote:
          "Saio sempre me sentindo outra pessoa! As meninas são maravilhosas e o ambiente é um mimo.",
        name: "Amanda R.",
        role: "cliente há 4 anos",
        emoji: "💖",
      },
      {
        quote:
          "Fiz minha make de noiva aqui e ficou perfeita, durou o dia todo. Recomendo de olhos fechados.",
        name: "Jéssica M.",
        role: "noiva",
        emoji: "👰",
      },
      {
        quote:
          "O tratamento capilar salvou meu cabelo. Profissionais que realmente entendem do assunto.",
        name: "Patrícia S.",
        role: "cliente",
        emoji: "💁‍♀️",
      },
    ],
  },

  contact: {
    eyebrow: "Agende agora",
    title: "Reserve o seu horário",
    subtitle:
      "Chame a gente no WhatsApp e garanta o melhor horário com a sua profissional favorita.",
    phone: "(11) 98765-4321",
    whatsapp: "5511987654321",
    address: "Rua das Flores, 320 — Jardim Belle, São Paulo/SP",
    hours: "Ter a Sáb, 9h às 20h",
    cta: "Agendar pelo WhatsApp",
  },
};
