import type { TemplateConfig } from "./types";

/**
 * Template de demonstração — CLÍNICA ("Brili Clínica", medicina estética).
 * Visual: sério e sofisticado (branco + azul, títulos em serifada Cormorant).
 *
 * Este config vale para os METADADOS da página e para a galeria — a rota
 * /templates/clinica renderiza um layout sob medida em
 * components/templates/clinica/ClinicaSite, não o motor genérico.
 */
export const clinica: TemplateConfig = {
  slug: "clinica",
  niche: "Clínica de estética",
  businessName: "Brili Clínica",
  logoEmoji: "🩺",
  tagline: "Medicina estética & longevidade",
  metaDescription:
    "Brili Clínica — medicina estética e longevidade: avaliação individual, tecnologia de ponta e resultados naturais. Modelo de site criado pela Brili.",

  theme: {
    bg: "#FFFFFF",
    surface: "#FAF7F2",
    ink: "#16293A",
    muted: "#5A6570",
    border: "#E6ECF0",
    primary: "#2F6E8F",
    primaryInk: "#FFFFFF",
    accent: "#4E86A8",
    heroFrom: "#EAF2F7",
    heroTo: "#FFFFFF",
    display: "var(--font-cormorant)",
    body: "var(--font-sans)",
  },

  nav: [
    { label: "Início", href: "#inicio" },
    { label: "Especialidades", href: "#servicos" },
    { label: "Sobre", href: "#sobre" },
    { label: "Contato", href: "#contato" },
  ],

  hero: {
    badge: "🩺 Saúde de confiança há 15 anos",
    title: "Cuidando de você e de",
    highlight: "quem você ama",
    subtitle:
      "Consultas, exames e acompanhamento com uma equipe médica atenciosa e estrutura completa — tudo em um só lugar.",
    ctaPrimary: "Agendar consulta",
    ctaSecondary: "Ver especialidades",
    emoji: "👩‍⚕️",
    floatingBadge: "Agende online",
    stats: [
      { value: "15+ anos", label: "de atendimento" },
      { value: "30 mil+", label: "pacientes atendidos" },
      { value: "4,9 ★", label: "avaliação dos pacientes" },
    ],
  },

  services: {
    eyebrow: "Especialidades",
    title: "Uma equipe completa para cuidar de você",
    subtitle: "Médicos especialistas e exames no mesmo lugar.",
    items: [
      {
        icon: "stethoscope",
        name: "Clínica Geral",
        desc: "Avaliação completa da sua saúde e encaminhamentos quando necessário.",
        price: "consultas a partir de R$ 150",
      },
      {
        icon: "pulse",
        name: "Cardiologia",
        desc: "Prevenção e acompanhamento da saúde do coração com exames modernos.",
        price: "consulta + ECG",
      },
      {
        icon: "baby",
        name: "Pediatria",
        desc: "Acompanhamento carinhoso do crescimento e da saúde do seu filho.",
        price: "consultas agendadas",
      },
      {
        icon: "heart",
        name: "Ginecologia",
        desc: "Saúde da mulher em todas as fases, com acolhimento e privacidade.",
        price: "consulta + exames",
      },
      {
        icon: "microscope",
        name: "Exames Laboratoriais",
        desc: "Coleta rápida e resultados online com toda a segurança.",
        price: "diversos convênios",
      },
      {
        icon: "shield",
        name: "Check-up Completo",
        desc: "Pacote de exames preventivos para você viver com mais tranquilidade.",
        price: "pacotes sob medida",
      },
    ],
  },

  about: {
    eyebrow: "Sobre a clínica",
    title: "Medicina séria, atendimento humano",
    text: "Desde 2009 a Clínica Vitalis une tecnologia e cuidado de verdade. Nossa missão é oferecer um atendimento acolhedor, com médicos qualificados e uma estrutura pensada para o seu conforto e segurança.",
    emoji: "🏥",
    points: [
      "Corpo clínico especializado e atencioso",
      "Estrutura moderna e ambiente acolhedor",
      "Resultados de exames online",
      "Atendimento a diversos convênios",
    ],
    stats: [
      { value: "98%", label: "pacientes satisfeitos" },
      { value: "20+", label: "especialidades" },
    ],
  },

  testimonials: {
    eyebrow: "Depoimentos",
    title: "Pacientes que confiam na gente",
    items: [
      {
        quote:
          "Atendimento impecável do início ao fim. Médicos atenciosos e nada de espera. Recomendo!",
        name: "Sandra M.",
        role: "paciente há 5 anos",
        emoji: "🙂",
      },
      {
        quote:
          "Fiz meu check-up completo e saí no mesmo dia com tudo resolvido. Estrutura excelente.",
        name: "Roberto A.",
        role: "paciente",
        emoji: "👍",
      },
      {
        quote:
          "Levo meus filhos na pediatria e sempre saímos tranquilos. Equipe maravilhosa com as crianças.",
        name: "Fernanda L.",
        role: "mãe de 2",
        emoji: "👩‍👧‍👦",
      },
    ],
  },

  contact: {
    eyebrow: "Agende agora",
    title: "Marque sua consulta em minutos",
    subtitle:
      "Fale com a nossa recepção pelo WhatsApp e escolha o melhor horário para você.",
    phone: "(11) 3200-4500",
    whatsapp: "5511932004500",
    address: "Av. Saúde, 1500 — Centro Médico, São Paulo/SP",
    hours: "Seg a Sex, 7h às 20h · Sáb, 8h às 13h",
    cta: "Agendar pelo WhatsApp",
  },
};
