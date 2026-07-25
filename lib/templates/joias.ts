import type { TemplateConfig } from "./types";

/**
 * Template de demonstração — JOIAS ("Brili Joias", joalheria contemporânea).
 * Visual: claro e sofisticado (off-white + dourado, títulos em serifada
 * Cormorant), com storytelling e coleções.
 *
 * Este config vale para os METADADOS e a galeria — a rota /templates/joias
 * renderiza um layout sob medida em components/templates/joias/JoiasSite,
 * não o motor genérico.
 */
export const joias: TemplateConfig = {
  slug: "joias",
  niche: "Joalheria & acessórios",
  businessName: "Brili Joias",
  logoEmoji: "💍",
  tagline: "Joias delicadas feitas à mão",
  metaDescription:
    "Brili Joias — joalheria contemporânea feita à mão em ouro 18k e prata 925. Anéis, colares, brincos e alianças. Modelo de site criado pela Brili.",

  theme: {
    bg: "#FBF9F6",
    surface: "#F4EFE9",
    ink: "#2A2420",
    muted: "#8C8177",
    border: "#E8E1D8",
    primary: "#2A2420",
    primaryInk: "#FFFFFF",
    accent: "#B08D57",
    heroFrom: "#F4EFE9",
    heroTo: "#FBF9F6",
    display: "var(--font-cormorant)",
    body: "var(--font-sans)",
  },

  nav: [
    { label: "Coleções", href: "#colecoes" },
    { label: "Novidades", href: "#novidades" },
    { label: "Sobre", href: "#sobre" },
    { label: "Contato", href: "#contato" },
  ],

  hero: {
    badge: "💍 Joias delicadas feitas à mão",
    title: "A delicadeza que combina com",
    highlight: "você",
    subtitle:
      "Peças atemporais em ouro 18k e prata 925, feitas à mão para acompanhar os seus dias e guardar as suas histórias.",
    ctaPrimary: "Ver coleções",
    ctaSecondary: "Falar no WhatsApp",
    emoji: "💍",
    stats: [
      { value: "+8 mil", label: "clientes felizes" },
      { value: "10 anos", label: "de história" },
      { value: "4,9 ★", label: "avaliação média" },
    ],
  },

  services: {
    eyebrow: "Coleções",
    title: "Encontre o seu brilho",
    subtitle: "Peças pensadas para durar além das tendências.",
    items: [
      { icon: "sparkles", name: "Anéis", desc: "De solitários a trios finos, para todos os dias.", price: "" },
      { icon: "heart", name: "Colares", desc: "Correntes e pingentes delicados em camadas.", price: "" },
      { icon: "star", name: "Brincos", desc: "Argolas, pontos de luz e peças statement.", price: "" },
      { icon: "shield", name: "Alianças", desc: "Símbolos de histórias que duram para sempre.", price: "" },
    ],
  },

  about: {
    eyebrow: "Nossa história",
    title: "Feitas à mão, feitas para durar",
    text: "A Brili Joias nasceu do amor por pequenos detalhes. Cada peça é pensada e finalizada à mão, com metais nobres e um cuidado que se sente ao toque — para durar por gerações.",
    emoji: "💍",
    points: [
      "Ouro 18k e prata 925 com procedência garantida",
      "Acabamento artesanal peça a peça",
      "Garantia vitalícia contra defeitos",
      "Embalagem premium pronta para presente",
    ],
    stats: [
      { value: "+8 mil", label: "clientes felizes" },
      { value: "4,9", label: "avaliação média" },
    ],
  },

  testimonials: {
    eyebrow: "Quem usa, ama",
    title: "Histórias que brilham",
    items: [
      { quote: "Uso o colar de camadas todos os dias. Delicadeza e qualidade impecáveis.", name: "Marina C.", role: "cliente", emoji: "✨" },
      { quote: "Ganhei o solitário no meu pedido de casamento. Atendimento nota mil.", name: "Letícia R.", role: "cliente", emoji: "💍" },
      { quote: "Já é a terceira vez que compro. A embalagem é linda demais!", name: "Juliana P.", role: "cliente", emoji: "💛" },
    ],
  },

  contact: {
    eyebrow: "Fale com a gente",
    title: "Vamos encontrar a sua joia",
    subtitle: "Atendimento pelo WhatsApp para escolher a peça perfeita para você.",
    phone: "(85) 99000-2233",
    whatsapp: "5585990002233",
    address: "Fortaleza — CE (atendimento online e ateliê com hora marcada)",
    hours: "Seg a Sex, 9h às 18h",
    cta: "Falar no WhatsApp",
  },
};
