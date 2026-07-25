import type { TemplateConfig } from "./types";

/**
 * Template de demonstração — AUTOMOTIVO ("Brili Motors", revenda de seminovos).
 * Visual: showroom moderno e escuro (quase-preto + azul elétrico, títulos em
 * Space Grotesk), com vitrine de veículos.
 *
 * Este config vale para os METADADOS e a galeria — a rota /templates/automotivo
 * renderiza um layout sob medida em
 * components/templates/automotivo/AutomotivoSite, não o motor genérico.
 */
export const automotivo: TemplateConfig = {
  slug: "automotivo",
  niche: "Revenda de veículos",
  businessName: "Brili Motors",
  logoEmoji: "🚗",
  tagline: "Seminovos com procedência e garantia",
  metaDescription:
    "Brili Motors — revenda de seminovos com procedência, garantia e financiamento em até 60x. Estoque selecionado em Fortaleza. Modelo de site criado pela Brili.",

  theme: {
    bg: "#0E1116",
    surface: "#161B24",
    ink: "#E7EAF0",
    muted: "#93A0B2",
    border: "#212836",
    primary: "#2F6BFF",
    primaryInk: "#FFFFFF",
    accent: "#5B8CFF",
    heroFrom: "#0A0C10",
    heroTo: "#0E1116",
    display: "var(--font-display)",
    body: "var(--font-sans)",
  },

  nav: [
    { label: "Estoque", href: "#estoque" },
    { label: "Financiamento", href: "#financiamento" },
    { label: "A loja", href: "#sobre" },
    { label: "Contato", href: "#contato" },
  ],

  hero: {
    badge: "🚗 Seminovos selecionados",
    title: "O seu próximo carro está",
    highlight: "aqui",
    subtitle:
      "Veículos com procedência garantida, laudo cautelar e financiamento aprovado na hora. A sua próxima conquista começa aqui.",
    ctaPrimary: "Ver estoque",
    ctaSecondary: "Simular financiamento",
    emoji: "🚗",
    stats: [
      { value: "+500", label: "carros no estoque" },
      { value: "15 anos", label: "de mercado" },
      { value: "4,9 ★", label: "no Google" },
    ],
  },

  services: {
    eyebrow: "Por que a Brili Motors",
    title: "Comprar carro sem dor de cabeça",
    subtitle: "Procedência, garantia e o melhor negócio para você.",
    items: [
      { icon: "shield", name: "Procedência garantida", desc: "Laudo cautelar e histórico verificado em todos os veículos.", price: "" },
      { icon: "shield", name: "Garantia de motor e câmbio", desc: "3 meses de garantia em todos os seminovos.", price: "" },
      { icon: "truck", name: "Financiamento em até 60x", desc: "Aprovação na hora com as melhores taxas.", price: "" },
      { icon: "heart", name: "Aceitamos seu usado", desc: "Avaliamos o seu carro na troca, com pagamento justo.", price: "" },
    ],
  },

  about: {
    eyebrow: "A loja",
    title: "15 anos ajudando você a sair de carro novo",
    text: "A Brili Motors é uma revenda de seminovos com procedência garantida, financiamento facilitado e um atendimento que resolve. Cada carro passa por checklist e laudo antes de entrar no estoque.",
    emoji: "🚗",
    points: [
      "Estoque com laudo cautelar e procedência",
      "Financiamento em até 60x, aprovação na hora",
      "Aceitamos o seu usado na troca",
      "Garantia de motor e câmbio",
    ],
    stats: [
      { value: "+500", label: "carros no estoque" },
      { value: "4,9", label: "no Google" },
    ],
  },

  testimonials: {
    eyebrow: "Depoimentos",
    title: "Quem comprou, aprova",
    items: [
      { quote: "Comprei meu SUV e o financiamento saiu no mesmo dia. Rápido e transparente.", name: "Diego M.", role: "cliente", emoji: "🚙" },
      { quote: "Vendi meu carro na troca e saí com um seminovo impecável. Equipe honesta.", name: "Renata S.", role: "cliente", emoji: "🚗" },
      { quote: "Me mandaram vídeo do carro por dentro pelo WhatsApp antes de eu ir à loja. Top!", name: "Paulo H.", role: "cliente", emoji: "👍" },
    ],
  },

  contact: {
    eyebrow: "Fale com a gente",
    title: "Venha fazer um test-drive",
    subtitle: "Fale pelo WhatsApp e agende a sua visita ou test-drive.",
    phone: "(85) 3040-9000",
    whatsapp: "5585990003344",
    address: "Av. Washington Soares, 4200 — Água Fria, Fortaleza — CE",
    hours: "Seg a Sáb, 8h às 18h",
    cta: "Falar no WhatsApp",
  },
};
