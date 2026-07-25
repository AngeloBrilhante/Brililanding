import type { TemplateConfig } from "./types";

/**
 * Template de demonstração — BRILI PET (clínica veterinária 24h + petshop).
 * Conteúdo fictício, porém realista, para a Brili mostrar ao cliente.
 * Visual: quente e amigável (laranja + verde, fontes arredondadas Poppins/Nunito).
 *
 * Este config vale para os METADADOS da página (título/descrição) e para a
 * galeria — a rota /templates/pet-shop renderiza um layout sob medida em
 * components/templates/petshop/BriliPetSite, não o motor genérico.
 */
export const petShop: TemplateConfig = {
  slug: "pet-shop",
  niche: "Clínica veterinária 24h",
  businessName: "Brili Pet",
  logoEmoji: "🐾",
  tagline: "Clínica veterinária, petshop e táxi pet 24 horas",
  metaDescription:
    "Brili Pet — clínica veterinária 24 horas: emergências, consultas, exames, cirurgias, internação, banho e tosa, táxi pet e petshop. Modelo de site criado pela Brili.",

  theme: {
    bg: "#FFF7F0",
    surface: "#FFFFFF",
    ink: "#22303F",
    muted: "#5F7183",
    border: "#EFE7DF",
    primary: "#F5822B",
    primaryInk: "#FFFFFF",
    accent: "#3E8E41",
    heroFrom: "#FFE2C9",
    heroTo: "#FFF7F0",
    display: "var(--font-poppins)",
    body: "var(--font-nunito)",
  },

  nav: [
    { label: "Início", href: "#inicio" },
    { label: "Serviços", href: "#servicos" },
    { label: "Loja", href: "#loja" },
    { label: "Sobre", href: "#sobre" },
    { label: "Contato", href: "#contato" },
  ],

  hero: {
    badge: "🐾 Clínica veterinária 24 horas",
    title: "Atendimento imediato para quem é",
    highlight: "da família",
    subtitle:
      "Emergência, consultas, exames, cirurgias e internação — saúde de qualidade para o seu pet a qualquer hora do dia ou da noite.",
    ctaPrimary: "Falar no WhatsApp",
    ctaSecondary: "Ver serviços",
    emoji: "🐶",
    // Só valeria se o pet-shop voltasse ao motor genérico: hoje a rota
    // /templates/pet-shop renderiza components/templates/petshop/BriliPetSite.
    // Este config segue valendo para os metadados da página e a galeria.
    art: "vet",
    stats: [
      { value: "12 anos", label: "cuidando de pets" },
      { value: "24h", label: "plantão veterinário" },
      { value: "4,8 ★", label: "avaliação dos tutores" },
    ],
  },

  services: {
    eyebrow: "Nossos serviços",
    title: "Tudo para o seu pet em um só lugar",
    subtitle: "Profissionais apaixonados por animais e estrutura completa.",
    items: [
      {
        icon: "scissors",
        name: "Banho & Tosa",
        desc: "Higiene completa, tosa na tesoura ou máquina e perfuminho especial.",
        price: "a partir de R$ 45",
      },
      {
        icon: "stethoscope",
        name: "Clínica Veterinária",
        desc: "Consultas, exames e acompanhamento com veterinários de plantão.",
        price: "a partir de R$ 90",
      },
      {
        icon: "syringe",
        name: "Vacinação",
        desc: "Calendário completo de vacinas com lembrete pra você não esquecer.",
        price: "sob consulta",
      },
      {
        icon: "home",
        name: "Hotelzinho",
        desc: "Hospedagem segura e monitorada quando você precisar viajar.",
        price: "a partir de R$ 70/dia",
      },
      {
        icon: "graduation",
        name: "Adestramento",
        desc: "Educação positiva para um convívio mais leve e feliz em casa.",
        price: "pacotes mensais",
      },
      {
        icon: "truck",
        name: "Leva & Traz",
        desc: "Buscamos e devolvemos seu pet em casa com todo o cuidado.",
        price: "consulte a área",
      },
    ],
  },

  products: {
    eyebrow: "Nossa loja",
    title: "Rações, brinquedos e mimos",
    subtitle: "Retire na loja ou receba em casa no mesmo dia.",
    items: [
      { name: "Ração Premium 15kg", price: "R$ 189", tag: "Mais vendida", emoji: "🦴" },
      { name: "Brinquedo Mordedor", price: "R$ 29", emoji: "🧸" },
      { name: "Caminha Fofa", price: "R$ 149", tag: "Novidade", emoji: "🛏️" },
      { name: "Coleira & Guia", price: "R$ 59", emoji: "🐕" },
      { name: "Petiscos Naturais", price: "R$ 24", emoji: "🍖" },
      { name: "Shampoo Neutro", price: "R$ 34", emoji: "🧴" },
    ],
  },

  about: {
    eyebrow: "Sobre nós",
    title: "Um lugar feito com amor por quem ama animais",
    text: "Há mais de 12 anos a Patas & Cia cuida dos pets do bairro como se fossem nossos. Nossa equipe é formada por profissionais apaixonados, e nossa estrutura foi pensada para o conforto e a segurança do seu melhor amigo.",
    emoji: "🐱",
    points: [
      "Equipe veterinária qualificada e carinhosa",
      "Ambiente climatizado, limpo e seguro",
      "Produtos e rações das melhores marcas",
      "Atendimento humanizado do início ao fim",
    ],
    stats: [
      { value: "100%", label: "tutores satisfeitos" },
      { value: "24h", label: "suporte para emergências" },
    ],
  },

  testimonials: {
    eyebrow: "Quem confia na gente",
    title: "Tutores (e pets) apaixonados",
    items: [
      {
        quote:
          "Levo a Mel pra banho e tosa todo mês. Sempre volta cheirosa e feliz! Equipe maravilhosa.",
        name: "Juliana R.",
        role: "tutora da Mel 🐩",
        emoji: "🐩",
      },
      {
        quote:
          "O veterinário salvou meu gato numa emergência. Atendimento rápido e muito atencioso.",
        name: "Marcos T.",
        role: "tutor do Thor 🐈",
        emoji: "🐈",
      },
      {
        quote:
          "Uso o hotelzinho sempre que viajo. Recebo fotos e fico super tranquila. Recomendo demais!",
        name: "Patrícia L.",
        role: "tutora do Bob 🐕",
        emoji: "🐕",
      },
    ],
  },

  contact: {
    eyebrow: "Vem pra cá",
    title: "Agende o cuidado do seu pet",
    subtitle:
      "Fale com a gente pelo WhatsApp e garanta o melhor horário para o seu melhor amigo.",
    phone: "(85) 3011-4050",
    whatsapp: "5585988770123",
    address: "Av. Santos Dumont, 3131 — Aldeota, Fortaleza/CE",
    hours: "Aberto 24 horas, todos os dias",
    cta: "Agendar pelo WhatsApp",
  },
};
