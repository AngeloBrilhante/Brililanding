"use client";

import { useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";
import ClinicMark from "./ClinicMark";
import BriliBadge from "@/components/templates/BriliBadge";

/**
 * Template CLÍNICA — "Brili Clínica" (medicina estética & longevidade).
 * Pegada séria e sofisticada: muito branco, serifada elegante (Cormorant) nos
 * títulos, cantos retos, fios finos, imagens grandes e poucos ícones.
 *
 * Feito em Tailwind (do zero — não é port), então nada de CSS escopado.
 * Conteúdo fictício, porém realista, para a galeria de modelos da Brili.
 * Onde falta foto real, entra um placeholder "sua foto aqui".
 */

const WHATSAPP = "5585991234567"; // fictício — trocar pelo real do cliente
const waLink = (msg: string) =>
  `https://wa.me/${WHATSAPP}?text=${encodeURIComponent(msg)}`;

const FONE_DISPLAY = "(85) 3221-7080";
const FONE_TEL = "+558532217080";
const ENDERECO = "Av. Dom Luís, 1200 — Meireles, Fortaleza — CE";
const ENDERECO_Q = "Av. Dom Luís, 1200, Meireles, Fortaleza - CE";
const INSTAGRAM = "https://instagram.com/brili.clinica";

const SERIF = "font-[family-name:var(--font-cormorant)]";

const NAV = [
  { label: "Início", href: "#inicio" },
  { label: "Tratamentos", href: "#tratamentos" },
  { label: "A clínica", href: "#sobre" },
  { label: "Equipe", href: "#equipe" },
  { label: "Contato", href: "#contato" },
];

const STATS = [
  { value: "4,8", label: "no Google" },
  { value: "+12 anos", label: "de experiência" },
  { value: "+8 mil", label: "procedimentos" },
  { value: "15", label: "especialistas" },
];

const TREATMENTS = [
  {
    name: "Harmonização facial",
    desc: "Equilíbrio e proporção com técnica minimalista — resultado natural, nunca artificial.",
  },
  {
    name: "Bioestimuladores de colágeno",
    desc: "Firmeza e viço que crescem com o tempo, estimulando a sua própria produção de colágeno.",
  },
  {
    name: "Ultrassonografia microfocada",
    desc: "Lifting sem cortes: retração e sustentação da pele em camadas profundas.",
  },
  {
    name: "Laser fracionado",
    desc: "Textura, manchas e cicatrizes tratadas com precisão e recuperação previsível.",
  },
  {
    name: "Lifting e blefaroplastia",
    desc: "Procedimentos do olhar e do contorno conduzidos por cirurgiões especializados.",
  },
  {
    name: "Longevidade & metabolismo",
    desc: "Nutrologia e acompanhamento clínico para que a estética acompanhe a sua saúde.",
  },
];

const STEPS = [
  {
    n: "01",
    title: "Agendamento",
    desc: "Você fala com a nossa recepção pelo WhatsApp e escolhe o melhor horário, sem burocracia.",
  },
  {
    n: "02",
    title: "Avaliação individual",
    desc: "Uma consulta aprofundada para entender a sua pele, a sua rotina e o que você deseja.",
  },
  {
    n: "03",
    title: "Protocolo personalizado",
    desc: "Um plano sob medida, com previsibilidade de resultados e acompanhamento próximo.",
  },
];

const DIFERENCIAIS = [
  "Avaliação médica antes de qualquer procedimento — nada de protocolo de prateleira.",
  "Equipe multidisciplinar: dermatologia, nutrologia e cirurgia no mesmo lugar.",
  "Tecnologia de ponta com indicação criteriosa, só quando faz sentido para você.",
  "Ambiente reservado e discreto, pensado para o seu conforto do início ao fim.",
];

const TEAM = [
  { name: "Dra. Helena Vasconcelos", role: "Dermatologia", crm: "CRM-CE 12345" },
  { name: "Dr. Rafael Pontes", role: "Medicina estética", crm: "CRM-CE 23456" },
  { name: "Dra. Marina Callado", role: "Nutrologia", crm: "CRM-CE 34567" },
  { name: "Dra. Beatriz Aragão", role: "Cirurgia plástica", crm: "CRM-CE 45678" },
];

const TESTIMONIALS = [
  {
    quote:
      "Fui recebida com uma atenção que eu não conhecia. Antes de qualquer procedimento, entenderam o que eu realmente precisava. O resultado ficou natural, exatamente como eu queria.",
    name: "Camila R.",
    role: "paciente há 2 anos",
  },
  {
    quote:
      "A avaliação foi minuciosa e honesta — me indicaram menos do que eu esperava, e o resultado superou. Confiança total na equipe.",
    name: "Patrícia M.",
    role: "paciente",
  },
  {
    quote:
      "Ambiente impecável, discrição e profissionais que dominam o que fazem. Virei cliente para a vida toda.",
    name: "Luciana A.",
    role: "paciente há 4 anos",
  },
];

const FAQ = [
  {
    q: "Preciso de indicação para agendar?",
    a: "Não. Tudo começa com uma avaliação individual, em que a nossa equipe médica entende o seu caso e indica — ou não — o melhor caminho para você.",
  },
  {
    q: "Os procedimentos doem?",
    a: "A maioria é minimamente desconfortável e usamos anestésicos tópicos quando necessário. Cada etapa é explicada antes, para você se sentir segura.",
  },
  {
    q: "Em quanto tempo vejo resultado?",
    a: "Depende do procedimento: alguns são imediatos, outros, como os bioestimuladores, evoluem ao longo de semanas. Na avaliação, alinhamos expectativas reais.",
  },
  {
    q: "A clínica atende convênio?",
    a: "O atendimento é particular, com condições e pacotes pensados para cada protocolo. Emitimos toda a documentação para reembolso quando aplicável.",
  },
  {
    q: "Como é a primeira consulta?",
    a: "É uma conversa sem pressa: histórico, objetivos e avaliação da pele. Você sai com um plano claro e sem compromisso de fechar na hora.",
  },
  {
    q: "Quais as formas de pagamento?",
    a: "Cartão, Pix e parcelamento. Os valores são apresentados de forma transparente ainda na avaliação, sem surpresas.",
  },
];

/* Revela suavemente ao entrar na viewport. */
function Reveal({
  children,
  className = "",
  delay = 0,
}: {
  children: React.ReactNode;
  className?: string;
  delay?: number;
}) {
  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-80px" }}
      transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1], delay }}
    >
      {children}
    </motion.div>
  );
}

/* Placeholder elegante para as fotos que o cliente ainda vai enviar. */
function PhotoPlaceholder({
  label,
  className = "",
}: {
  label: string;
  className?: string;
}) {
  return (
    <div
      className={`flex flex-col items-center justify-center gap-3 border border-dashed border-[#CFC7BB] bg-[#F4F0EA] text-center ${className}`}
    >
      <svg
        viewBox="0 0 24 24"
        className="h-8 w-8 text-[#B8AE9E]"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.4"
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
      >
        <rect x="3" y="5" width="18" height="14" rx="1.5" />
        <circle cx="8.5" cy="10" r="1.5" />
        <path d="M21 16l-5-5L5 19" />
      </svg>
      <span className="px-6 text-[13px] tracking-wide text-[#9C9280]">{label}</span>
    </div>
  );
}

export default function ClinicaSite() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [faqOpen, setFaqOpen] = useState<number | null>(0);

  // Formulário de agendamento
  const [form, setForm] = useState({ nome: "", telefone: "", tratamento: "", mensagem: "" });
  const [erros, setErros] = useState<Record<string, string>>({});
  const [enviado, setEnviado] = useState("");

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Trava o scroll do corpo quando o menu mobile está aberto.
  useEffect(() => {
    document.body.style.overflow = menuOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [menuOpen]);

  const maskPhone = (v: string) => {
    const d = v.replace(/\D/g, "").slice(0, 11);
    if (d.length <= 2) return d;
    if (d.length <= 6) return `(${d.slice(0, 2)}) ${d.slice(2)}`;
    const corte = d.length > 10 ? 7 : 6;
    return `(${d.slice(0, 2)}) ${d.slice(2, corte)}-${d.slice(corte)}`;
  };

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    const novos: Record<string, string> = {};
    if (form.nome.trim().length < 2) novos.nome = "Informe o seu nome.";
    if (form.telefone.replace(/\D/g, "").length < 10)
      novos.telefone = "Informe um telefone válido com DDD.";
    if (!form.tratamento) novos.tratamento = "Escolha um tratamento.";
    setErros(novos);
    if (Object.keys(novos).length) return;

    const linhas = [
      "Olá! Gostaria de agendar uma avaliação na Brili Clínica.",
      "",
      `*Nome:* ${form.nome}`,
      `*WhatsApp:* ${form.telefone}`,
      `*Interesse:* ${form.tratamento}`,
      form.mensagem ? `*Mensagem:* ${form.mensagem}` : "",
    ].filter(Boolean);
    window.open(waLink(linhas.join("\n")), "_blank", "noopener");
    setEnviado("Abrimos o WhatsApp com a sua mensagem. É só enviar!");
    setForm({ nome: "", telefone: "", tratamento: "", mensagem: "" });
  };

  const navText = scrolled ? "text-[#16293A]" : "text-white";

  return (
    <div className="min-h-screen bg-white font-sans text-[#1C2A36] antialiased">
      {/* ===================== HEADER ===================== */}
      <header
        className={`fixed inset-x-0 top-0 z-50 transition-colors duration-300 ${
          scrolled
            ? "border-b border-[#ECEEF0] bg-white/85 backdrop-blur-md"
            : "border-b border-transparent"
        }`}
      >
        <div className="mx-auto flex h-[76px] max-w-[1240px] items-center justify-between px-6">
          <a href="#inicio" aria-label="Brili Clínica — início" className="flex items-center gap-2.5">
            <ClinicMark tone={scrolled ? "dark" : "light"} className="h-9 w-9" />
            <span className={`text-lg font-semibold tracking-tight transition-colors ${navText}`}>
              Brili <span className="font-normal opacity-70">Clínica</span>
            </span>
          </a>

          <nav className="hidden items-center gap-9 lg:flex">
            {NAV.map((n) => (
              <a
                key={n.href}
                href={n.href}
                className={`text-[13px] tracking-wide transition-colors hover:opacity-70 ${navText}`}
              >
                {n.label}
              </a>
            ))}
          </nav>

          <div className="hidden items-center gap-3 lg:flex">
            <a
              href="#agendar"
              className={`rounded-none border px-5 py-2.5 text-[13px] font-medium tracking-wide transition-colors ${
                scrolled
                  ? "border-[#2F6E8F] bg-[#2F6E8F] text-white hover:bg-[#255a76]"
                  : "border-white/70 text-white hover:bg-white hover:text-[#16293A]"
              }`}
            >
              Agendar avaliação
            </a>
          </div>

          {/* botão mobile */}
          <button
            onClick={() => setMenuOpen(true)}
            aria-label="Abrir menu"
            className={`lg:hidden ${navText}`}
          >
            <svg viewBox="0 0 24 24" className="h-7 w-7" fill="none" stroke="currentColor" strokeWidth="1.5">
              <path d="M4 7h16M4 12h16M4 17h16" strokeLinecap="round" />
            </svg>
          </button>
        </div>
      </header>

      {/* menu mobile */}
      {menuOpen && (
        <div className="fixed inset-0 z-[70] bg-white lg:hidden">
          <div className="flex h-[76px] items-center justify-between px-6">
            <span className="text-lg font-semibold tracking-tight text-[#16293A]">
              Brili <span className="font-normal opacity-70">Clínica</span>
            </span>
            <button onClick={() => setMenuOpen(false)} aria-label="Fechar menu" className="text-[#16293A]">
              <svg viewBox="0 0 24 24" className="h-7 w-7" fill="none" stroke="currentColor" strokeWidth="1.5">
                <path d="M6 6l12 12M18 6L6 18" strokeLinecap="round" />
              </svg>
            </button>
          </div>
          <nav className="flex flex-col px-6 pt-6">
            {NAV.map((n) => (
              <a
                key={n.href}
                href={n.href}
                onClick={() => setMenuOpen(false)}
                className={`border-b border-[#EEEFF0] py-4 text-2xl ${SERIF} text-[#16293A]`}
              >
                {n.label}
              </a>
            ))}
            <a
              href="#agendar"
              onClick={() => setMenuOpen(false)}
              className="mt-8 bg-[#2F6E8F] px-6 py-4 text-center text-sm font-medium tracking-wide text-white"
            >
              Agendar avaliação
            </a>
          </nav>
        </div>
      )}

      {/* ===================== HERO ===================== */}
      <section id="inicio" className="relative flex min-h-[92vh] items-end overflow-hidden">
        <img
          src="/clinica/hero.jpg"
          alt="Recepção da Brili Clínica — ambiente sofisticado e acolhedor"
          className="absolute inset-0 h-full w-full object-cover"
        />
        {/* véus para legibilidade do texto */}
        <div className="absolute inset-0 bg-gradient-to-r from-black/70 via-black/35 to-transparent" />
        <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-black/20" />

        <div className="relative mx-auto w-full max-w-[1240px] px-6 pb-24 pt-40">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
            className="max-w-2xl"
          >
            <span className="text-[12px] uppercase tracking-[0.28em] text-[#BFE1F2]">
              Medicina estética &amp; longevidade
            </span>
            <h1 className={`mt-6 ${SERIF} text-[clamp(2.7rem,6vw,5rem)] font-light leading-[1.03] text-white`}>
              Beleza que nasce
              <br />
              do cuidado com a
              <br />
              <span className="italic">sua saúde.</span>
            </h1>
            <p className="mt-7 max-w-lg text-[17px] leading-relaxed text-white/85">
              Uma clínica onde estética e medicina caminham juntas — avaliação
              individual, tecnologia de ponta e resultados naturais, no seu tempo.
            </p>
            <div className="mt-10 flex flex-wrap items-center gap-4">
              <a
                href="#agendar"
                className="bg-white px-8 py-4 text-[13px] font-medium uppercase tracking-[0.15em] text-[#16293A] transition-colors hover:bg-[#EAF2F7]"
              >
                Agendar avaliação
              </a>
              <a
                href={waLink("Olá! Vim pelo site e gostaria de mais informações.")}
                target="_blank"
                rel="noopener noreferrer"
                className="border border-white/60 px-8 py-4 text-[13px] font-medium uppercase tracking-[0.15em] text-white transition-colors hover:bg-white/10"
              >
                Falar no WhatsApp
              </a>
            </div>
          </motion.div>
        </div>
      </section>

      {/* ===================== STATS ===================== */}
      <section className="border-b border-[#ECEEF0] bg-white">
        <div className="mx-auto grid max-w-[1240px] grid-cols-2 divide-x divide-[#ECEEF0] px-6 md:grid-cols-4">
          {STATS.map((s, i) => (
            <div key={s.label} className={`px-4 py-8 text-center ${i >= 2 ? "border-t md:border-t-0" : ""} border-[#ECEEF0]`}>
              <div className={`${SERIF} text-3xl font-medium text-[#16293A] md:text-4xl`}>{s.value}</div>
              <div className="mt-1 text-[12px] uppercase tracking-[0.18em] text-[#8A94A0]">{s.label}</div>
            </div>
          ))}
        </div>
      </section>

      {/* ===================== SOBRE ===================== */}
      <section id="sobre" className="bg-white py-24 md:py-32">
        <div className="mx-auto grid max-w-[1240px] items-center gap-14 px-6 lg:grid-cols-2 lg:gap-20">
          <Reveal className="order-2 lg:order-1">
            <span className="text-[12px] uppercase tracking-[0.28em] text-[#4E86A8]">A clínica</span>
            <h2 className={`mt-5 ${SERIF} text-[clamp(2rem,4vw,3.2rem)] font-light leading-[1.1] text-[#16293A]`}>
              Sofisticação a serviço
              <br />
              da sua confiança.
            </h2>
            <p className="mt-7 text-[17px] leading-relaxed text-[#5A6570]">
              Na Brili Clínica, cada detalhe foi pensado para unir o rigor da
              medicina à delicadeza da estética. Não trabalhamos com fórmulas
              prontas: partimos de uma avaliação profunda para desenhar o cuidado
              que faz sentido para você.
            </p>
            <p className="mt-4 text-[17px] leading-relaxed text-[#5A6570]">
              É um lugar para quem entende que se cuidar bem é, antes de tudo, um
              gesto de saúde — e que resultado bonito é aquele que respeita a sua
              naturalidade.
            </p>
            <div className="mt-9 h-px w-16 bg-[#4E86A8]" />
            <p className="mt-6 text-[15px] italic leading-relaxed text-[#6B7580]">
              “Menos é mais quando cada escolha é feita com intenção.”
            </p>
          </Reveal>

          <Reveal className="order-1 lg:order-2" delay={0.1}>
            <div className="relative">
              <img
                src="/clinica/sala-1.jpg"
                alt="Sala de atendimento da Brili Clínica"
                className="aspect-[4/5] w-full object-cover"
              />
              <div className="absolute -bottom-6 -left-6 hidden bg-[#16293A] px-8 py-6 text-white md:block">
                <div className={`${SERIF} text-3xl font-medium`}>+12</div>
                <div className="text-[12px] uppercase tracking-[0.18em] text-white/70">anos cuidando</div>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* ===================== TRATAMENTOS ===================== */}
      <section id="tratamentos" className="bg-[#FAF7F2] py-24 md:py-32">
        <div className="mx-auto max-w-[1240px] px-6">
          <Reveal className="max-w-2xl">
            <span className="text-[12px] uppercase tracking-[0.28em] text-[#4E86A8]">Tratamentos</span>
            <h2 className={`mt-5 ${SERIF} text-[clamp(2rem,4vw,3.2rem)] font-light leading-[1.1] text-[#16293A]`}>
              Protocolos que unem
              <br />
              ciência e estética.
            </h2>
          </Reveal>

          <div className="mt-16 grid gap-px overflow-hidden border border-[#E7E1D7] bg-[#E7E1D7] md:grid-cols-2 lg:grid-cols-3">
            {TREATMENTS.map((t, i) => (
              <Reveal key={t.name} delay={(i % 3) * 0.08}>
                <div className="group flex h-full flex-col bg-[#FAF7F2] p-10 transition-colors hover:bg-white">
                  <span className={`${SERIF} text-2xl text-[#C3BAA9]`}>
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <h3 className="mt-5 text-lg font-medium tracking-tight text-[#16293A]">{t.name}</h3>
                  <p className="mt-3 flex-1 text-[15px] leading-relaxed text-[#6B7580]">{t.desc}</p>
                  <span className="mt-6 text-[12px] uppercase tracking-[0.18em] text-[#4E86A8] opacity-0 transition-opacity group-hover:opacity-100">
                    Saber mais →
                  </span>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ===================== JORNADA ===================== */}
      <section className="bg-white py-24 md:py-32">
        <div className="mx-auto max-w-[1240px] px-6">
          <Reveal className="max-w-2xl">
            <span className="text-[12px] uppercase tracking-[0.28em] text-[#4E86A8]">Como funciona</span>
            <h2 className={`mt-5 ${SERIF} text-[clamp(2rem,4vw,3.2rem)] font-light leading-[1.1] text-[#16293A]`}>
              Uma jornada simples,
              <br />
              do primeiro contato ao resultado.
            </h2>
          </Reveal>

          <div className="mt-16 grid gap-12 md:grid-cols-3">
            {STEPS.map((s, i) => (
              <Reveal key={s.n} delay={i * 0.1}>
                <div className="border-t border-[#E6ECF0] pt-8">
                  <span className={`${SERIF} text-5xl font-light text-[#4E86A8]`}>{s.n}</span>
                  <h3 className="mt-5 text-xl font-medium tracking-tight text-[#16293A]">{s.title}</h3>
                  <p className="mt-3 text-[15px] leading-relaxed text-[#6B7580]">{s.desc}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ===================== DIFERENCIAIS ===================== */}
      <section className="bg-[#16293A] py-24 text-white md:py-32">
        <div className="mx-auto grid max-w-[1240px] items-center gap-14 px-6 lg:grid-cols-2 lg:gap-20">
          <Reveal>
            <div className="relative">
              <img
                src="/clinica/sala-2.jpg"
                alt="Sala de procedimentos da Brili Clínica"
                className="aspect-[4/5] w-full object-cover"
              />
            </div>
          </Reveal>
          <Reveal delay={0.1}>
            <span className="text-[12px] uppercase tracking-[0.28em] text-[#BFE1F2]">Por que a Brili</span>
            <h2 className={`mt-5 ${SERIF} text-[clamp(2rem,4vw,3.2rem)] font-light leading-[1.1] text-white`}>
              O cuidado que faz
              <br />
              toda a diferença.
            </h2>
            <ul className="mt-10 space-y-6">
              {DIFERENCIAIS.map((d) => (
                <li key={d} className="flex gap-4 border-b border-white/10 pb-6">
                  <span className="mt-1.5 h-1.5 w-1.5 flex-shrink-0 rounded-full bg-[#BFE1F2]" />
                  <p className="text-[16px] leading-relaxed text-white/80">{d}</p>
                </li>
              ))}
            </ul>
          </Reveal>
        </div>
      </section>

      {/* ===================== EQUIPE ===================== */}
      <section id="equipe" className="bg-white py-24 md:py-32">
        <div className="mx-auto max-w-[1240px] px-6">
          <Reveal className="max-w-2xl">
            <span className="text-[12px] uppercase tracking-[0.28em] text-[#4E86A8]">Equipe</span>
            <h2 className={`mt-5 ${SERIF} text-[clamp(2rem,4vw,3.2rem)] font-light leading-[1.1] text-[#16293A]`}>
              Especialistas que
              <br />
              cuidam de você.
            </h2>
            <p className="mt-6 max-w-lg text-[15px] leading-relaxed text-[#6B7580]">
              Um corpo clínico multidisciplinar, unido pela mesma filosofia de
              cuidado sério e resultado natural.
            </p>
          </Reveal>

          <div className="mt-16 grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
            {TEAM.map((m, i) => (
              <Reveal key={m.name} delay={(i % 4) * 0.08}>
                <div>
                  <PhotoPlaceholder label="foto da sua equipe aqui" className="aspect-[3/4] w-full" />
                  <h3 className="mt-5 text-[17px] font-medium tracking-tight text-[#16293A]">{m.name}</h3>
                  <p className="mt-1 text-[14px] text-[#6B7580]">{m.role}</p>
                  <p className="mt-0.5 text-[12px] uppercase tracking-[0.14em] text-[#A6AEB8]">{m.crm}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ===================== DEPOIMENTOS ===================== */}
      <section className="bg-[#FAF7F2] py-24 md:py-32">
        <div className="mx-auto max-w-[1240px] px-6">
          <Reveal className="max-w-2xl">
            <span className="text-[12px] uppercase tracking-[0.28em] text-[#4E86A8]">Depoimentos</span>
            <h2 className={`mt-5 ${SERIF} text-[clamp(2rem,4vw,3.2rem)] font-light leading-[1.1] text-[#16293A]`}>
              Quem confia,
              <br />
              volta e indica.
            </h2>
          </Reveal>

          <div className="mt-16 grid gap-px overflow-hidden border border-[#E7E1D7] bg-[#E7E1D7] md:grid-cols-3">
            {TESTIMONIALS.map((t, i) => (
              <Reveal key={t.name} delay={(i % 3) * 0.08}>
                <figure className="flex h-full flex-col bg-[#FAF7F2] p-10">
                  <span className={`${SERIF} text-5xl leading-none text-[#C3BAA9]`}>&ldquo;</span>
                  <blockquote className="mt-4 flex-1 text-[16px] leading-relaxed text-[#3D4752]">
                    {t.quote}
                  </blockquote>
                  <figcaption className="mt-8 border-t border-[#E7E1D7] pt-5">
                    <div className="text-[15px] font-medium text-[#16293A]">{t.name}</div>
                    <div className="text-[13px] text-[#8A94A0]">{t.role}</div>
                  </figcaption>
                </figure>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ===================== FAQ ===================== */}
      <section className="bg-white py-24 md:py-32">
        <div className="mx-auto grid max-w-[1240px] gap-14 px-6 lg:grid-cols-[0.8fr_1.2fr] lg:gap-20">
          <Reveal>
            <span className="text-[12px] uppercase tracking-[0.28em] text-[#4E86A8]">Dúvidas</span>
            <h2 className={`mt-5 ${SERIF} text-[clamp(2rem,4vw,3.2rem)] font-light leading-[1.1] text-[#16293A]`}>
              Perguntas
              <br />
              frequentes.
            </h2>
            <p className="mt-6 max-w-sm text-[15px] leading-relaxed text-[#6B7580]">
              Não encontrou o que procurava? Fale com a nossa recepção — a gente
              responde tudo pelo WhatsApp.
            </p>
          </Reveal>

          <Reveal delay={0.1}>
            <div className="border-t border-[#E6ECF0]">
              {FAQ.map((f, i) => {
                const open = faqOpen === i;
                return (
                  <div key={f.q} className="border-b border-[#E6ECF0]">
                    <button
                      onClick={() => setFaqOpen(open ? null : i)}
                      aria-expanded={open}
                      className="flex w-full items-center justify-between gap-6 py-6 text-left"
                    >
                      <span className="text-[17px] font-medium text-[#16293A]">{f.q}</span>
                      <svg
                        viewBox="0 0 24 24"
                        className={`h-5 w-5 flex-shrink-0 text-[#4E86A8] transition-transform duration-300 ${
                          open ? "rotate-45" : ""
                        }`}
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="1.5"
                      >
                        <path d="M12 5v14M5 12h14" strokeLinecap="round" />
                      </svg>
                    </button>
                    <div
                      className={`grid transition-all duration-300 ${
                        open ? "grid-rows-[1fr] pb-6" : "grid-rows-[0fr]"
                      }`}
                    >
                      <div className="overflow-hidden">
                        <p className="text-[15px] leading-relaxed text-[#6B7580]">{f.a}</p>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </Reveal>
        </div>
      </section>

      {/* ===================== AGENDAR ===================== */}
      <section id="agendar" className="bg-[#16293A] py-24 text-white md:py-32">
        <div className="mx-auto grid max-w-[1240px] gap-14 px-6 lg:grid-cols-2 lg:gap-20">
          <div>
            <span className="text-[12px] uppercase tracking-[0.28em] text-[#BFE1F2]">Agende</span>
            <h2 className={`mt-5 ${SERIF} text-[clamp(2rem,4vw,3.4rem)] font-light leading-[1.08] text-white`}>
              Comece pela sua
              <br />
              avaliação individual.
            </h2>
            <p className="mt-7 max-w-md text-[16px] leading-relaxed text-white/75">
              Preencha os dados e a nossa recepção confirma o melhor horário pelo
              WhatsApp. Sem compromisso — o primeiro passo é entender você.
            </p>

            <div className="mt-10 space-y-4 text-[15px] text-white/80">
              <p className="flex items-center gap-3">
                <span className="text-[#BFE1F2]">Endereço</span> {ENDERECO}
              </p>
              <p className="flex items-center gap-3">
                <span className="text-[#BFE1F2]">Horário</span> Seg a Sex, 9h às 19h · Sáb, 9h às 13h
              </p>
            </div>
          </div>

          <form onSubmit={submit} noValidate className="bg-white p-8 text-[#1C2A36] md:p-10">
            <div className="space-y-5">
              <div>
                <label htmlFor="c-nome" className="mb-2 block text-[13px] font-medium tracking-wide text-[#4A5560]">
                  Nome *
                </label>
                <input
                  id="c-nome"
                  value={form.nome}
                  onChange={(e) => setForm({ ...form, nome: e.target.value })}
                  className="w-full border border-[#D9DFE4] px-4 py-3 text-[15px] outline-none transition-colors focus:border-[#2F6E8F]"
                />
                {erros.nome && <p className="mt-1.5 text-[12px] text-[#C0392B]">{erros.nome}</p>}
              </div>

              <div>
                <label htmlFor="c-tel" className="mb-2 block text-[13px] font-medium tracking-wide text-[#4A5560]">
                  WhatsApp *
                </label>
                <input
                  id="c-tel"
                  inputMode="tel"
                  placeholder="(85) 90000-0000"
                  value={form.telefone}
                  onChange={(e) => setForm({ ...form, telefone: maskPhone(e.target.value) })}
                  className="w-full border border-[#D9DFE4] px-4 py-3 text-[15px] outline-none transition-colors focus:border-[#2F6E8F]"
                />
                {erros.telefone && <p className="mt-1.5 text-[12px] text-[#C0392B]">{erros.telefone}</p>}
              </div>

              <div>
                <label htmlFor="c-trat" className="mb-2 block text-[13px] font-medium tracking-wide text-[#4A5560]">
                  Interesse *
                </label>
                <select
                  id="c-trat"
                  value={form.tratamento}
                  onChange={(e) => setForm({ ...form, tratamento: e.target.value })}
                  className="w-full border border-[#D9DFE4] bg-white px-4 py-3 text-[15px] outline-none transition-colors focus:border-[#2F6E8F]"
                >
                  <option value="">Selecione…</option>
                  {TREATMENTS.map((t) => (
                    <option key={t.name}>{t.name}</option>
                  ))}
                  <option>Outro / não sei ainda</option>
                </select>
                {erros.tratamento && <p className="mt-1.5 text-[12px] text-[#C0392B]">{erros.tratamento}</p>}
              </div>

              <div>
                <label htmlFor="c-msg" className="mb-2 block text-[13px] font-medium tracking-wide text-[#4A5560]">
                  Mensagem
                </label>
                <textarea
                  id="c-msg"
                  rows={3}
                  value={form.mensagem}
                  onChange={(e) => setForm({ ...form, mensagem: e.target.value })}
                  className="w-full resize-none border border-[#D9DFE4] px-4 py-3 text-[15px] outline-none transition-colors focus:border-[#2F6E8F]"
                />
              </div>

              <button
                type="submit"
                className="w-full bg-[#2F6E8F] py-4 text-[13px] font-medium uppercase tracking-[0.15em] text-white transition-colors hover:bg-[#255a76]"
              >
                Enviar pelo WhatsApp
              </button>
              {enviado && <p className="text-center text-[13px] text-[#2F6E8F]">{enviado}</p>}
            </div>
          </form>
        </div>
      </section>

      {/* ===================== CONTATO ===================== */}
      <section id="contato" className="bg-white py-24 md:py-32">
        <div className="mx-auto max-w-[1240px] px-6">
          <Reveal className="max-w-2xl">
            <span className="text-[12px] uppercase tracking-[0.28em] text-[#4E86A8]">Contato</span>
            <h2 className={`mt-5 ${SERIF} text-[clamp(2rem,4vw,3.2rem)] font-light leading-[1.1] text-[#16293A]`}>
              Onde estamos.
            </h2>
          </Reveal>

          <div className="mt-14 grid gap-10 lg:grid-cols-[1fr_1.3fr]">
            <div className="space-y-8">
              <div>
                <div className="text-[12px] uppercase tracking-[0.18em] text-[#8A94A0]">Endereço</div>
                <p className="mt-2 text-[16px] leading-relaxed text-[#3D4752]">{ENDERECO}</p>
              </div>
              <div>
                <div className="text-[12px] uppercase tracking-[0.18em] text-[#8A94A0]">Telefone</div>
                <a href={`tel:${FONE_TEL}`} className="mt-2 block text-[16px] text-[#3D4752] hover:text-[#2F6E8F]">
                  {FONE_DISPLAY}
                </a>
              </div>
              <div>
                <div className="text-[12px] uppercase tracking-[0.18em] text-[#8A94A0]">Redes</div>
                <div className="mt-2 flex gap-5 text-[16px]">
                  <a href={INSTAGRAM} target="_blank" rel="noopener noreferrer" className="text-[#3D4752] hover:text-[#2F6E8F]">
                    Instagram
                  </a>
                  <a
                    href={waLink("Olá! Vim pelo site.")}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-[#3D4752] hover:text-[#2F6E8F]"
                  >
                    WhatsApp
                  </a>
                </div>
              </div>
              <a
                href={`https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(ENDERECO_Q)}`}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-block border border-[#2F6E8F] px-7 py-3.5 text-[13px] font-medium uppercase tracking-[0.15em] text-[#2F6E8F] transition-colors hover:bg-[#2F6E8F] hover:text-white"
              >
                Ver rota no mapa
              </a>
            </div>

            <div className="min-h-[340px]">
              <iframe
                title="Mapa da Brili Clínica"
                src={`https://www.google.com/maps?q=${encodeURIComponent(ENDERECO_Q)}&output=embed`}
                className="h-full min-h-[340px] w-full grayscale"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>
          </div>
        </div>
      </section>

      {/* ===================== FOOTER ===================== */}
      <footer className="bg-[#0F1E2C] py-16 text-white/70">
        <div className="mx-auto max-w-[1240px] px-6">
          <div className="grid gap-10 md:grid-cols-[1.4fr_1fr_1fr]">
            <div>
              <div className="flex items-center gap-2.5">
                <ClinicMark tone="light" className="h-9 w-9" />
                <span className="text-lg font-semibold tracking-tight text-white">
                  Brili <span className="font-normal opacity-70">Clínica</span>
                </span>
              </div>
              <p className="mt-5 max-w-xs text-[14px] leading-relaxed text-white/55">
                Medicina estética e longevidade em Fortaleza. Cuidado sério,
                resultado natural.
              </p>
            </div>

            <div>
              <div className="text-[12px] uppercase tracking-[0.18em] text-white/40">Navegação</div>
              <ul className="mt-4 space-y-3 text-[14px]">
                {NAV.map((n) => (
                  <li key={n.href}>
                    <a href={n.href} className="text-white/60 hover:text-white">
                      {n.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <div className="text-[12px] uppercase tracking-[0.18em] text-white/40">Contato</div>
              <ul className="mt-4 space-y-3 text-[14px] text-white/60">
                <li>
                  <a href={`tel:${FONE_TEL}`} className="hover:text-white">{FONE_DISPLAY}</a>
                </li>
                <li>{ENDERECO}</li>
                <li>Seg a Sex, 9h às 19h</li>
              </ul>
            </div>
          </div>

          <div className="mt-14 flex flex-col gap-2 border-t border-white/10 pt-8 text-[12px] text-white/40 md:flex-row md:items-center md:justify-between">
            <p>© {new Date().getFullYear()} Brili Clínica. CNPJ 12.345.678/0001-90.</p>
            <p>Responsável técnico: Dra. Helena Vasconcelos — CRM-CE 12345.</p>
          </div>
        </div>
      </footer>

      <BriliBadge />
    </div>
  );
}
