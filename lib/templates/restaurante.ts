import type { TemplateConfig } from "./types";

/**
 * Template de demonstração — RESTAURANTE ("Fogo & Brasa").
 * Visual: quente e sofisticado (vermelho/brasa + creme, títulos em serif
 * itálica — Instrument Serif, herdada do root layout).
 * A seção "loja" vira o cardápio.
 */
export const restaurante: TemplateConfig = {
  slug: "restaurante",
  niche: "Restaurante",
  businessName: "Fogo & Brasa",
  logoEmoji: "🔥",
  tagline: "Steakhouse & bar",
  metaDescription:
    "Fogo & Brasa — carnes na brasa, chopp gelado e ambiente aconchegante. Modelo de site criado pela Brili.",

  theme: {
    bg: "#FBF6EF",
    surface: "#FFFFFF",
    ink: "#2A1A12",
    muted: "#6F5B4E",
    border: "#EFE3D5",
    primary: "#C2410C",
    primaryInk: "#FFFFFF",
    accent: "#B45309",
    heroFrom: "#F6E3CE",
    heroTo: "#FBF6EF",
    display: "var(--font-serif)",
    body: "var(--font-sans)",
  },

  nav: [
    { label: "Início", href: "#inicio" },
    { label: "Cardápio", href: "#loja" },
    { label: "Sobre", href: "#sobre" },
    { label: "Reservas", href: "#contato" },
  ],

  hero: {
    badge: "🔥 Steakhouse artesanal desde 2004",
    title: "Sabor que vem",
    highlight: "da brasa",
    subtitle:
      "Cortes nobres no ponto certo, chopp sempre gelado e um ambiente feito para reunir quem você ama.",
    ctaPrimary: "Reservar mesa",
    ctaSecondary: "Ver cardápio",
    emoji: "🥩",
    floatingBadge: "Reserve online",
    stats: [
      { value: "20 anos", label: "de tradição" },
      { value: "50 mil+", label: "clientes por ano" },
      { value: "4,8 ★", label: "avaliação no Google" },
    ],
  },

  services: {
    eyebrow: "A experiência",
    title: "Muito além de um jantar",
    subtitle: "Cada detalhe pensado para você voltar sempre.",
    items: [
      {
        icon: "beef",
        name: "Cortes nobres",
        desc: "Carnes selecionadas e maturadas, assadas na brasa por mestres do fogo.",
      },
      {
        icon: "beer",
        name: "Chopp & drinks",
        desc: "Chopp artesanal sempre gelado e uma carta de drinks autorais.",
      },
      {
        icon: "users",
        name: "Ambiente família",
        desc: "Espaço aconchegante e acolhedor para grupos e crianças.",
      },
      {
        icon: "music",
        name: "Música ao vivo",
        desc: "MPB e voz e violão nas sextas e sábados à noite.",
      },
      {
        icon: "truck",
        name: "Delivery",
        desc: "A brasa na sua casa, embalada para chegar quentinha.",
      },
      {
        icon: "car",
        name: "Estacionamento",
        desc: "Valet e estacionamento próprio para o seu conforto.",
      },
    ],
  },

  products: {
    eyebrow: "Nosso cardápio",
    title: "Os campeões da casa",
    subtitle: "Uma seleção do que sai mais da nossa brasa.",
    cta: "Ver cardápio completo",
    items: [
      { name: "Picanha na Brasa", price: "R$ 89", tag: "Mais pedido", emoji: "🥩" },
      { name: "Costela 12 horas", price: "R$ 79", emoji: "🍖" },
      { name: "Chopp Artesanal", price: "R$ 18", emoji: "🍺" },
      { name: "Tábua de Frios", price: "R$ 65", tag: "Pra dividir", emoji: "🧀" },
      { name: "Salmão Grelhado", price: "R$ 72", emoji: "🐟" },
      { name: "Petit Gâteau", price: "R$ 28", tag: "Sobremesa", emoji: "🍰" },
    ],
  },

  about: {
    eyebrow: "Nossa história",
    title: "Vinte anos alimentando boas histórias",
    text: "Tudo começou com uma churrasqueira, uma receita de família e a vontade de reunir pessoas. Hoje, o Fogo & Brasa é ponto de encontro de quem ama carne bem feita e um brinde sincero.",
    emoji: "🍽️",
    points: [
      "Carnes selecionadas e maturadas na casa",
      "Receitas de família passadas por gerações",
      "Chef premiado à frente da cozinha",
      "Ingredientes frescos de produtores locais",
    ],
    stats: [
      { value: "4,8/5", label: "no Google" },
      { value: "Top 10", label: "steakhouses da cidade" },
    ],
  },

  testimonials: {
    eyebrow: "O que dizem",
    title: "Clientes que viram fãs",
    items: [
      {
        quote:
          "A melhor picanha que já comi na vida. Ambiente incrível e atendimento nota 10!",
        name: "Anderson R.",
        role: "cliente frequente",
        emoji: "🤤",
      },
      {
        quote:
          "Fomos comemorar aniversário e foi perfeito. A música ao vivo deu o clima certo.",
        name: "Carla e Tiago",
        role: "clientes",
        emoji: "🎉",
      },
      {
        quote:
          "Pedi delivery e chegou quentinho, do jeitinho que eu queria. Virou meu restaurante favorito.",
        name: "Marcelo D.",
        role: "cliente",
        emoji: "👌",
      },
    ],
  },

  contact: {
    eyebrow: "Reservas",
    title: "Garanta a sua mesa",
    subtitle:
      "Reserve pelo WhatsApp e evite espera — perfeito para grupos e ocasiões especiais.",
    phone: "(11) 3555-7788",
    whatsapp: "5511935557788",
    address: "Rua da Brasa, 45 — Vila Grill, São Paulo/SP",
    hours: "Ter a Dom, 18h às 00h",
    cta: "Reservar pelo WhatsApp",
  },
};
