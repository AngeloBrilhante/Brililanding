/**
 * Trabalhos exibidos na landing.
 *
 * As imagens em /public/mockups são capturas reais dos demos publicados em
 * /templates/<slug> — nada de placeholder. Para acrescentar um projeto de
 * cliente, adicione a foto em /public/mockups e um item aqui.
 */

export type Work = {
  index: string;
  client: string;
  segment: string;
  year: string;
  /** Uma frase sobre o problema resolvido — não sobre o que "tem" no site. */
  summary: string;
  /** Dois ou três números que provam o resultado. */
  results: { value: string; label: string }[];
  image: string;
  href: string;
};

export const works: Work[] = [
  {
    index: "01",
    client: "Brili Pet",
    segment: "Clínica veterinária 24h & petshop",
    year: "2025",
    summary:
      "Uma clínica que dependia do telefone para emergências passou a receber agendamento online e pedido pela farmácia direto no site.",
    results: [
      { value: "1,2s", label: "carregamento" },
      { value: "100/100", label: "acessibilidade" },
    ],
    image: "/mockups/case-pet-shop.jpg",
    href: "/templates/pet-shop",
  },
  {
    index: "02",
    client: "Brili Clínica",
    segment: "Medicina estética & longevidade",
    year: "2025",
    summary:
      "Clínica de estética que vivia de indicação e DM. Demos a ela um site sóbrio, à altura da marca, com avaliação agendada direto pelo WhatsApp.",
    results: [
      { value: "1,2s", label: "carregamento" },
      { value: "100/100", label: "acessibilidade" },
    ],
    image: "/mockups/case-clinica.jpg",
    href: "/templates/clinica",
  },
  {
    index: "03",
    client: "Fogo & Brasa",
    segment: "Churrascaria & steakhouse",
    year: "2024",
    summary:
      "Steakhouse que dependia de intermediário para reservar mesa. Hoje a reserva acontece na própria página, sem comissão.",
    results: [
      { value: "1,2s", label: "carregamento" },
      { value: "100/100", label: "acessibilidade" },
    ],
    image: "/mockups/case-restaurante.jpg",
    href: "/templates/restaurante",
  },
];

/** Nichos com demo pronto — grade secundária, mais discreta que os cases. */
export const demos = [
  { name: "Moda & e-commerce", image: "/mockups/case-loja.jpg", href: "/templates/loja" },
  { name: "Joalheria & acessórios", image: "/mockups/case-joias.jpg", href: "/templates/joias" },
  { name: "Revenda de veículos", image: "/mockups/case-automotivo.jpg", href: "/templates/automotivo" },
];

/** Disciplinas — lista tipográfica, não cards. */
export const capabilities = [
  {
    index: "01",
    title: "Estratégia & posicionamento",
    description:
      "Antes de desenhar, entendemos quem compra, o que trava a decisão e qual promessa a página precisa fazer.",
    items: ["Pesquisa", "Arquitetura", "Copywriting"],
  },
  {
    index: "02",
    title: "Design de interface",
    description:
      "Composição, tipografia e ritmo visual definidos à mão — nada de template reaproveitado.",
    items: ["Identidade digital", "Design system", "Protótipo"],
  },
  {
    index: "03",
    title: "Desenvolvimento",
    description:
      "Código próprio, rápido e indexável. Sem construtor visual, sem plugin pesado, sem dívida técnica.",
    items: ["Next.js", "CMS sob medida", "Integrações"],
  },
  {
    index: "04",
    title: "Evolução contínua",
    description:
      "Depois do lançamento acompanhamos métricas e ajustamos o que não converte.",
    items: ["Analytics", "Testes A/B", "Suporte"],
  },
];

/** Processo — quatro etapas, formato editorial. */
export const process = [
  {
    step: "01",
    title: "Conversa",
    duration: "1 dia",
    text: "Uma call de 40 minutos para entender o negócio, o público e a meta do projeto.",
  },
  {
    step: "02",
    title: "Direção",
    duration: "3 a 5 dias",
    text: "Arquitetura da página, texto e a primeira proposta visual — antes de qualquer código.",
  },
  {
    step: "03",
    title: "Construção",
    duration: "5 a 10 dias",
    text: "Desenvolvimento, conteúdo real, testes em dispositivos e ajuste fino de performance.",
  },
  {
    step: "04",
    title: "No ar",
    duration: "1 dia",
    text: "Publicação, domínio, medição e treinamento para você tocar o dia a dia sozinho.",
  },
];

/** Comparativo honesto — o que muda ao sair de um construtor genérico. */
export const comparison = {
  them: {
    label: "Site de construtor",
    points: [
      "Layout que outras centenas de empresas já usam",
      "Carrega em 4s ou mais no celular",
      "Texto genérico escrito para ninguém",
      "Parou de pagar? O site some — você nunca foi dono.",
      "Suporte por formulário, resposta em dias",
    ],
  },
  us: {
    label: "Site feito pela Brili",
    points: [
      "Composição desenhada para o seu posicionamento",
      "Abaixo de 1,5s em conexão móvel",
      "Copy construída a partir da sua venda real",
      "Código é seu — hospede onde quiser",
      "Atendimento direto com quem construiu",
    ],
  },
};
