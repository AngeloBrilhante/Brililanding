import type { TemplateConfig } from "./types";

/**
 * Template de demonstração — SERVIÇOS / REFORMAS ("Mestre Reformas").
 * Visual: profissional e confiável (verde + âmbar de segurança).
 * Sem loja → a seção de produtos se auto-oculta.
 */
export const servicos: TemplateConfig = {
  slug: "servicos",
  niche: "Serviços",
  businessName: "Mestre Reformas",
  logoEmoji: "🛠️",
  tagline: "Reformas & serviços gerais",
  metaDescription:
    "Mestre Reformas — reformas, pintura, elétrica e hidráulica com equipe de confiança. Modelo de site criado pela Brili.",

  theme: {
    bg: "#F4F7F4",
    surface: "#FFFFFF",
    ink: "#14231B",
    muted: "#5C6B60",
    border: "#E1EAE2",
    primary: "#15803D",
    primaryInk: "#FFFFFF",
    accent: "#F59E0B",
    heroFrom: "#DCEFE0",
    heroTo: "#F4F7F4",
    display: "var(--font-poppins)",
    body: "var(--font-sans)",
  },

  nav: [
    { label: "Início", href: "#inicio" },
    { label: "Serviços", href: "#servicos" },
    { label: "Sobre", href: "#sobre" },
    { label: "Orçamento", href: "#contato" },
  ],

  hero: {
    badge: "🛠️ Reformas & manutenção desde 2006",
    title: "Sua obra em mãos de",
    highlight: "confiança",
    subtitle:
      "Reformas, reparos e manutenção com equipe qualificada, prazo cumprido e orçamento sem surpresas.",
    ctaPrimary: "Pedir orçamento",
    ctaSecondary: "Ver serviços",
    emoji: "👷",
    floatingBadge: "Orçamento grátis",
    stats: [
      { value: "18 anos", label: "de experiência" },
      { value: "2 mil+", label: "obras entregues" },
      { value: "4,9 ★", label: "avaliação dos clientes" },
    ],
  },

  services: {
    eyebrow: "O que fazemos",
    title: "Da pequena manutenção à reforma completa",
    subtitle: "Uma equipe para resolver tudo, com garantia por escrito.",
    items: [
      {
        icon: "hammer",
        name: "Reformas em geral",
        desc: "Ampliações, acabamentos e reformas completas com projeto e execução.",
        price: "orçamento sob medida",
      },
      {
        icon: "brush",
        name: "Pintura",
        desc: "Pintura interna e externa com acabamento impecável e proteção.",
        price: "a partir de R$ 25/m²",
      },
      {
        icon: "zap",
        name: "Elétrica",
        desc: "Instalações, quadros e reparos com segurança e dentro das normas.",
        price: "visita técnica grátis",
      },
      {
        icon: "droplet",
        name: "Hidráulica",
        desc: "Vazamentos, encanamentos e instalações resolvidos rápido.",
        price: "atendimento ágil",
      },
      {
        icon: "ruler",
        name: "Pisos & Revestimentos",
        desc: "Assentamento de pisos, porcelanato e revestimentos com precisão.",
        price: "orçamento por m²",
      },
      {
        icon: "wrench",
        name: "Pequenos reparos",
        desc: "Aquele 'marido de aluguel' de confiança para o dia a dia.",
        price: "a partir de R$ 90",
      },
    ],
  },

  about: {
    eyebrow: "Quem somos",
    title: "Trabalho bem feito, do começo ao fim",
    text: "Há quase duas décadas a Mestre Reformas transforma casas e empresas com seriedade e capricho. Nossa equipe é própria e treinada, e cada obra sai com garantia — porque a sua tranquilidade vale mais que qualquer atalho.",
    emoji: "🏗️",
    points: [
      "Equipe própria, treinada e uniformizada",
      "Orçamento detalhado e sem surpresas",
      "Prazos cumpridos à risca",
      "Garantia por escrito em todo serviço",
    ],
    stats: [
      { value: "100%", label: "clientes recomendam" },
      { value: "12 meses", label: "de garantia" },
    ],
  },

  testimonials: {
    eyebrow: "Depoimentos",
    title: "Clientes que confiaram e recomendam",
    items: [
      {
        quote:
          "Reformaram meu apartamento no prazo e sem dor de cabeça. Equipe educada e caprichosa!",
        name: "Sérgio M.",
        role: "cliente",
        emoji: "👍",
      },
      {
        quote:
          "Chamei para um vazamento e resolveram no mesmo dia. Preço justo e serviço impecável.",
        name: "Helena R.",
        role: "cliente",
        emoji: "🙌",
      },
      {
        quote:
          "Já é a terceira obra que faço com eles. Confiança total, do orçamento à entrega.",
        name: "Paulo A.",
        role: "cliente recorrente",
        emoji: "🤝",
      },
    ],
  },

  contact: {
    eyebrow: "Orçamento grátis",
    title: "Peça seu orçamento sem compromisso",
    subtitle:
      "Mande uma mensagem no WhatsApp com o que você precisa — respondemos rapidinho com uma estimativa.",
    phone: "(11) 94002-8000",
    whatsapp: "5511940028000",
    address: "Atendemos toda a Grande São Paulo",
    hours: "Seg a Sáb, 7h às 18h",
    cta: "Pedir orçamento no WhatsApp",
  },
};
