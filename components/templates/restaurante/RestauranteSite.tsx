"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { Flame, Clock, Phone, MapPin, Star, Instagram } from "lucide-react";
import BriliBadge from "@/components/templates/BriliBadge";

/**
 * Template RESTAURANTE — "Fogo & Brasa" (churrascaria / steakhouse).
 * Pegada quente e robusta: fundo escuro (carvão), acento brasa + dourado,
 * títulos em serifada dramática (Playfair) e a carne como protagonista.
 *
 * Feito em Tailwind (do zero). Conteúdo fictício, porém realista. As fotos são
 * de banco com licença livre (Unsplash), em /public/restaurante.
 */

const WHATSAPP = "5585990001122"; // fictício — trocar pelo real do cliente
const waLink = (msg: string) =>
  `https://wa.me/${WHATSAPP}?text=${encodeURIComponent(msg)}`;

const FONE_DISPLAY = "(85) 3333-1200";
const FONE_TEL = "+558533331200";
const ENDERECO = "Av. Beira-Mar, 2100 — Meireles, Fortaleza — CE";
const ENDERECO_Q = "Av. Beira-Mar, 2100, Meireles, Fortaleza - CE";
const INSTAGRAM = "https://instagram.com/fogoebrasa";

const PLAYFAIR = "font-[family-name:var(--font-playfair)]";

/** Marca da Brili nas cores da casa: emblema dourado com detalhe em brasa. */
function BriliMark({ className = "" }: { className?: string }) {
  const main = "#C9A24B"; // dourado
  const accent = "#DB5A2A"; // brasa
  return (
    <svg viewBox="0 0 286 295" fill="none" xmlns="http://www.w3.org/2000/svg" className={className} role="img" aria-label="Brili">
      <path
        fillRule="evenodd"
        clipRule="evenodd"
        d="M31 293.549H71.5C85.4492 291.983 94.2699 284.859 110.5 269.049L280.5 99.5488C287.482 82.0295 286.049 73.0101 276 58.0488L228 11.5488C218.846 3.08773 212.329 0.0685486 196 0.548845H169C153.401 3.26254 146.42 7.42361 136 18.5488L33 122.53V39.5488C35.4757 36.8977 37.5694 36.0454 43 36.0488H83L93.5 46.5488L119 22.0488L103.5 7.04884C99.2054 2.20808 95.8491 0.891234 88.5 0.548845H38C20.5558 3.06422 10.7242 5.20194 0.5 23.5488V279.049C13.2593 290.579 19.941 293.73 31 293.549ZM243 88.5488L71.5 259.049H41.5C34.9028 259.018 33.0617 257.36 33 251.549V168.549L163.5 39.5488L171 36.0488H200.5L205.5 38.0488L243 76.0488V88.5488Z"
        fill={main}
      />
      <path
        d="M118.5 276.049L143.5 249.549L152.5 259.049H202L247 214.549C250.512 206.486 249.777 202.611 247 196.049L222 171.549L247 147.049L276 176.049C288.693 199.974 288.546 212.546 276 233.549L226 282.549C220.106 289.422 215.325 292.182 202 293.549H143.5C134.494 291.578 128.774 286.165 118.5 276.049Z"
        fill={main}
      />
      <path d="M93.4999 192.53V122.53L57.9999 158.53V197.53C57.7676 206.856 59.9999 207.03 62.9999 211.03C65.9999 215.03 84 233.03 84 233.03L108.5 207.03L93.4999 192.53Z" fill={accent} />
      <path d="M155.5 61.0488L133 85.5488L148 102.549V168.549L182.5 132.549V102.549C182.593 91.4482 181.81 87.1066 179 82.5488L155.5 61.0488Z" fill={accent} />
    </svg>
  );
}

const NAV = [
  { label: "Início", href: "#inicio" },
  { label: "A casa", href: "#sobre" },
  { label: "Cardápio", href: "#cardapio" },
  { label: "Ambiente", href: "#ambiente" },
  { label: "Contato", href: "#contato" },
];

const MENU: {
  cat: string;
  note?: string;
  items: { n: string; d?: string; p: string; tag?: string }[];
}[] = [
  {
    cat: "Para começar",
    items: [
      { n: "Bolinho de costela (6 un.)", d: "Costela desfiada com queijo, crocante por fora.", p: "R$ 38" },
      { n: "Linguiça artesanal", d: "Defumada na casa, com pão rústico e vinagrete.", p: "R$ 34" },
      { n: "Provolone na brasa", d: "Com mel, orégano e torradas quentes.", p: "R$ 32" },
      { n: "Pão de alho especial", d: "Massa da casa com manteiga de alho e ervas.", p: "R$ 22" },
    ],
  },
  {
    cat: "Cortes na brasa",
    note: "porções servem 2 pessoas · acompanham 2 guarnições",
    items: [
      { n: "Picanha premium", d: "Nossa especialidade, no ponto que você pedir.", p: "R$ 129", tag: "O clássico" },
      { n: "Ancho maturado", d: "Maciez e sabor intenso, maturação de 28 dias.", p: "R$ 145" },
      { n: "Fraldinha", d: "Suculenta, marinada e selada na brasa.", p: "R$ 98" },
      { n: "Costela 12 horas", d: "Assada lentamente até desmanchar no garfo.", p: "R$ 112" },
      { n: "Chorizo argentino", d: "Corte nobre com crosta dourada.", p: "R$ 119" },
      { n: "Tomahawk (serve 3)", d: "O corte imponente para compartilhar.", p: "R$ 210", tag: "Para a mesa" },
    ],
  },
  {
    cat: "Guarnições",
    items: [
      { n: "Farofa de ovo", p: "R$ 18" },
      { n: "Arroz biro-biro", p: "R$ 22" },
      { n: "Vinagrete da casa", p: "R$ 14" },
      { n: "Mandioca frita", p: "R$ 20" },
      { n: "Legumes grelhados", p: "R$ 24" },
    ],
  },
  {
    cat: "Sobremesas & adega",
    items: [
      { n: "Pudim de leite", p: "R$ 19" },
      { n: "Petit gâteau", p: "R$ 26" },
      { n: "Banana grelhada com sorvete", p: "R$ 22" },
      { n: "Vinhos (taça)", p: "a partir de R$ 28" },
      { n: "Caipirinha da casa", p: "R$ 24" },
    ],
  },
];

const GALERIA = [
  { src: "/restaurante/tabua.jpg", alt: "Tábua de carnes na brasa" },
  { src: "/restaurante/brasa.jpg", alt: "Corte sendo grelhado na brasa" },
  { src: "/restaurante/ambiente.jpg", alt: "Salão aconchegante do restaurante" },
  { src: "/restaurante/corte.jpg", alt: "Corte selado com sal grosso" },
];

const DEPOIMENTOS = [
  {
    quote:
      "A melhor picanha que já comi em Fortaleza. Ponto perfeito, atendimento impecável e um ambiente que dá vontade de ficar a noite toda.",
    name: "Rodrigo M.",
    role: "no Google",
  },
  {
    quote:
      "Fomos comemorar aniversário e foi impecável do começo ao fim. A costela de 12 horas desmancha na boca. Voltaremos com certeza.",
    name: "Aline F.",
    role: "no Instagram",
  },
  {
    quote:
      "Lugar perfeito para levar a família. Porções generosas, carne de primeira e um chopp sempre gelado. Nota dez.",
    name: "Carlos E.",
    role: "no Google",
  },
];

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
      initial={{ opacity: 0, y: 22 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-70px" }}
      transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1], delay }}
    >
      {children}
    </motion.div>
  );
}

export default function RestauranteSite() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [form, setForm] = useState({ nome: "", telefone: "", data: "", pessoas: "2", obs: "" });
  const [enviado, setEnviado] = useState("");

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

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
    if (form.nome.trim().length < 2 || form.telefone.replace(/\D/g, "").length < 10) {
      setEnviado("Preencha nome e telefone para reservar.");
      return;
    }
    const linhas = [
      "Olá! Gostaria de reservar uma mesa no Fogo & Brasa.",
      "",
      `*Nome:* ${form.nome}`,
      `*Telefone:* ${form.telefone}`,
      form.data ? `*Data/horário:* ${form.data}` : "",
      `*Pessoas:* ${form.pessoas}`,
      form.obs ? `*Observações:* ${form.obs}` : "",
    ].filter(Boolean);
    window.open(waLink(linhas.join("\n")), "_blank", "noopener");
    setEnviado("Abrimos o WhatsApp com a sua reserva. É só enviar!");
    setForm({ nome: "", telefone: "", data: "", pessoas: "2", obs: "" });
  };

  return (
    <div className="min-h-screen bg-[#17110D] font-sans text-[#F2E7D8] antialiased">
      {/* ===================== TOP BAR ===================== */}
      <div className="hidden border-b border-white/10 bg-[#120C09] text-[12.5px] text-[#B7A794] md:block">
        <div className="mx-auto flex max-w-[1240px] items-center justify-between px-6 py-2.5">
          <span className="flex items-center gap-2">
            <Clock className="h-3.5 w-3.5 text-[#DB5A2A]" /> Ter a Dom · 18h às 00h
          </span>
          <span className="flex items-center gap-5">
            <a href={`tel:${FONE_TEL}`} className="flex items-center gap-2 hover:text-[#F2E7D8]">
              <Phone className="h-3.5 w-3.5 text-[#DB5A2A]" /> {FONE_DISPLAY}
            </a>
            <a href={waLink("Olá! Gostaria de fazer uma reserva.")} target="_blank" rel="noopener noreferrer" className="hover:text-[#F2E7D8]">
              Reservas pelo WhatsApp
            </a>
          </span>
        </div>
      </div>

      {/* ===================== HEADER ===================== */}
      <header
        className={`fixed inset-x-0 z-50 transition-colors duration-300 md:top-[41px] ${
          scrolled ? "top-0 border-b border-white/10 bg-[#17110D]/95 backdrop-blur md:top-0" : "top-0 border-b border-transparent"
        }`}
      >
        <div className="mx-auto flex h-[70px] max-w-[1240px] items-center justify-between px-6">
          <a href="#inicio" className="flex items-center gap-2.5" aria-label="Fogo & Brasa">
            <BriliMark className="h-8 w-8" />
            <span className={`${PLAYFAIR} text-xl font-bold tracking-wide`}>Fogo &amp; Brasa</span>
          </a>

          <nav className="hidden items-center gap-8 lg:flex">
            {NAV.map((n) => (
              <a key={n.href} href={n.href} className="text-[13px] uppercase tracking-[0.12em] text-[#D8C9B7] transition-colors hover:text-[#DB5A2A]">
                {n.label}
              </a>
            ))}
          </nav>

          <div className="hidden lg:block">
            <a href="#reservar" className="bg-[#DB5A2A] px-6 py-3 text-[12.5px] font-semibold uppercase tracking-[0.14em] text-white transition-colors hover:bg-[#c24a1f]">
              Reservar mesa
            </a>
          </div>

          <button onClick={() => setMenuOpen(true)} aria-label="Abrir menu" className="lg:hidden">
            <svg viewBox="0 0 24 24" className="h-6 w-6" fill="none" stroke="currentColor" strokeWidth="1.6">
              <path d="M4 7h16M4 12h16M4 17h16" strokeLinecap="round" />
            </svg>
          </button>
        </div>
      </header>

      {menuOpen && (
        <div className="fixed inset-0 z-[70] bg-[#17110D] lg:hidden">
          <div className="flex h-[70px] items-center justify-between px-6">
            <span className="flex items-center gap-2.5">
              <BriliMark className="h-7 w-7" />
              <span className={`${PLAYFAIR} text-xl font-bold`}>Fogo &amp; Brasa</span>
            </span>
            <button onClick={() => setMenuOpen(false)} aria-label="Fechar menu">
              <svg viewBox="0 0 24 24" className="h-6 w-6" fill="none" stroke="currentColor" strokeWidth="1.6">
                <path d="M6 6l12 12M18 6L6 18" strokeLinecap="round" />
              </svg>
            </button>
          </div>
          <nav className="flex flex-col px-6 pt-4">
            {NAV.map((n) => (
              <a key={n.href} href={n.href} onClick={() => setMenuOpen(false)} className={`${PLAYFAIR} border-b border-white/10 py-4 text-2xl`}>
                {n.label}
              </a>
            ))}
            <a href="#reservar" onClick={() => setMenuOpen(false)} className="mt-8 bg-[#DB5A2A] px-6 py-4 text-center text-sm font-semibold uppercase tracking-[0.14em] text-white">
              Reservar mesa
            </a>
          </nav>
        </div>
      )}

      <main id="inicio">
        {/* ===================== HERO ===================== */}
        <section className="relative flex min-h-[100svh] items-center overflow-hidden">
          <img src="/restaurante/hero-grelha.jpg" alt="Corte na brasa" className="absolute inset-0 h-full w-full object-cover" />
          <div className="absolute inset-0 bg-gradient-to-r from-[#100a07]/92 via-[#100a07]/70 to-[#100a07]/40" />
          <div className="absolute inset-0 bg-gradient-to-t from-[#17110D] via-transparent to-[#17110D]/50" />

          <div className="relative mx-auto w-full max-w-[1240px] px-6 pt-24">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
              className="max-w-2xl"
            >
              <span className="flex items-center gap-3 text-[12.5px] uppercase tracking-[0.3em] text-[#DB5A2A]">
                <span className="h-px w-8 bg-[#DB5A2A]" /> Churrascaria · desde 1998
              </span>
              <h1 className={`${PLAYFAIR} mt-6 text-[clamp(3rem,7vw,5.75rem)] font-bold leading-[0.98]`}>
                O sabor
                <br />
                da <span className="italic text-[#DB5A2A]">brasa</span> de verdade.
              </h1>
              <p className="mt-7 max-w-lg text-[17px] leading-relaxed text-[#CDBBA6]">
                Cortes nobres no ponto certo, fogo de chão e aquele tempero de
                casa. Um encontro entre amigos que começa na primeira mordida.
              </p>
              <div className="mt-10 flex flex-wrap gap-4">
                <a href="#reservar" className="bg-[#DB5A2A] px-8 py-4 text-[13px] font-semibold uppercase tracking-[0.14em] text-white transition-colors hover:bg-[#c24a1f]">
                  Reservar mesa
                </a>
                <a href="#cardapio" className="border border-[#C9A24B]/60 px-8 py-4 text-[13px] font-semibold uppercase tracking-[0.14em] text-[#F2E7D8] transition-colors hover:bg-[#C9A24B]/10">
                  Ver cardápio
                </a>
              </div>
              <div className="mt-10 flex items-center gap-3 text-[14px] text-[#CDBBA6]">
                <span className="flex text-[#C9A24B]">
                  {[0, 1, 2, 3, 4].map((i) => (
                    <Star key={i} className="h-4 w-4 fill-current" />
                  ))}
                </span>
                4,9 · mais de 1.800 avaliações no Google
              </div>
            </motion.div>
          </div>
        </section>

        {/* ===================== SOBRE ===================== */}
        <section id="sobre" className="py-24 md:py-32">
          <div className="mx-auto grid max-w-[1240px] items-center gap-14 px-6 lg:grid-cols-2 lg:gap-20">
            <Reveal>
              <div className="relative">
                <img loading="lazy" decoding="async" src="/restaurante/ambiente.jpg" alt="Salão do Fogo & Brasa" className="aspect-[4/5] w-full object-cover" />
                <div className="absolute -bottom-6 -right-6 hidden bg-[#DB5A2A] px-8 py-6 text-white md:block">
                  <div className={`${PLAYFAIR} text-3xl font-bold`}>25 anos</div>
                  <div className="text-[12px] uppercase tracking-[0.16em] text-white/80">acendendo a brasa</div>
                </div>
              </div>
            </Reveal>
            <Reveal delay={0.1}>
              <span className="text-[12px] uppercase tracking-[0.3em] text-[#DB5A2A]">A casa</span>
              <h2 className={`${PLAYFAIR} mt-5 text-[clamp(2.2rem,4vw,3.4rem)] font-bold leading-[1.08]`}>
                Tradição no fogo,
                <br />
                carinho na mesa.
              </h2>
              <p className="mt-7 text-[16.5px] leading-relaxed text-[#CDBBA6]">
                Há mais de duas décadas o Fogo &amp; Brasa reúne famílias e amigos
                em torno do que a gente faz de melhor: carne de primeira, assada
                no tempo certo, com o sabor inconfundível da brasa.
              </p>
              <p className="mt-4 text-[16.5px] leading-relaxed text-[#CDBBA6]">
                Do primeiro corte à última sobremesa, cada detalhe é pensado para
                que a sua noite seja memorável.
              </p>
              <div className="mt-9 grid grid-cols-3 gap-6 border-t border-white/10 pt-8">
                {[
                  { v: "25+", l: "anos de casa" },
                  { v: "12", l: "cortes na brasa" },
                  { v: "4,9", l: "no Google" },
                ].map((s) => (
                  <div key={s.l}>
                    <div className={`${PLAYFAIR} text-3xl font-bold text-[#C9A24B]`}>{s.v}</div>
                    <div className="mt-1 text-[12px] uppercase tracking-[0.14em] text-[#9E8E7C]">{s.l}</div>
                  </div>
                ))}
              </div>
            </Reveal>
          </div>
        </section>

        {/* ===================== CARDÁPIO ===================== */}
        <section id="cardapio" className="border-y border-white/10 bg-[#1E1610] py-24 md:py-32">
          <div className="mx-auto max-w-[1080px] px-6">
            <Reveal className="text-center">
              <span className="text-[12px] uppercase tracking-[0.3em] text-[#DB5A2A]">Cardápio</span>
              <h2 className={`${PLAYFAIR} mx-auto mt-5 max-w-xl text-[clamp(2.2rem,4vw,3.4rem)] font-bold leading-[1.08]`}>
                Feito para compartilhar
              </h2>
              <p className="mx-auto mt-5 max-w-md text-[15px] text-[#A79684]">
                Uma seleção da casa. Cardápio completo e valores atualizados no local.
              </p>
            </Reveal>

            <div className="mt-16 space-y-16">
              {MENU.map((bloco, bi) => (
                <Reveal key={bloco.cat} delay={bi * 0.05}>
                  <div className="mb-7 flex items-center gap-4">
                    <Flame className="h-5 w-5 text-[#DB5A2A]" />
                    <h3 className={`${PLAYFAIR} text-2xl font-bold text-[#F2E7D8]`}>{bloco.cat}</h3>
                    <span className="h-px flex-1 bg-white/10" />
                    {bloco.note && <span className="hidden text-[12px] italic text-[#9E8E7C] sm:inline">{bloco.note}</span>}
                  </div>
                  <div className="grid gap-x-12 gap-y-6 md:grid-cols-2">
                    {bloco.items.map((it) => (
                      <div key={it.n} className="flex items-baseline gap-3">
                        <span className="flex items-center gap-2 font-medium text-[#F2E7D8]">
                          {it.n}
                          {it.tag && (
                            <span className="rounded-full bg-[#DB5A2A]/15 px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wide text-[#DB5A2A]">
                              {it.tag}
                            </span>
                          )}
                        </span>
                        <span className="mb-1 flex-1 border-b border-dotted border-white/20" />
                        <span className={`${PLAYFAIR} whitespace-nowrap text-[17px] text-[#C9A24B]`}>{it.p}</span>
                        {it.d && <p className="sr-only">{it.d}</p>}
                      </div>
                    ))}
                  </div>
                  {/* descrições dos itens com texto (entradas/cortes) */}
                  {bloco.items.some((i) => i.d) && (
                    <div className="mt-4 grid gap-x-12 gap-y-1 md:grid-cols-2">
                      {bloco.items.map((it) =>
                        it.d ? (
                          <p key={it.n} className="text-[13.5px] leading-snug text-[#9E8E7C]">
                            <span className="text-[#B7A794]">{it.n}:</span> {it.d}
                          </p>
                        ) : null
                      )}
                    </div>
                  )}
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        {/* ===================== CORTE ASSINATURA ===================== */}
        <section className="py-24 md:py-32">
          <div className="mx-auto grid max-w-[1240px] items-center gap-14 px-6 lg:grid-cols-2 lg:gap-20">
            <Reveal delay={0.1} className="order-2 lg:order-1">
              <span className="text-[12px] uppercase tracking-[0.3em] text-[#DB5A2A]">Corte assinatura</span>
              <h2 className={`${PLAYFAIR} mt-5 text-[clamp(2.2rem,4vw,3.4rem)] font-bold leading-[1.08]`}>
                A picanha que
                <br />
                virou tradição.
              </h2>
              <p className="mt-7 max-w-md text-[16.5px] leading-relaxed text-[#CDBBA6]">
                Selada na brasa alta para formar a crosta perfeita e finalizada no
                ponto que você pedir. Servida com sal grosso, farofa da casa e
                aquele molho que é segredo de família.
              </p>
              <a href="#reservar" className="mt-9 inline-block border border-[#C9A24B]/60 px-8 py-4 text-[13px] font-semibold uppercase tracking-[0.14em] text-[#F2E7D8] transition-colors hover:bg-[#C9A24B]/10">
                Quero provar
              </a>
            </Reveal>
            <Reveal className="order-1 lg:order-2">
              <img loading="lazy" decoding="async" src="/restaurante/corte.jpg" alt="Corte selado com sal grosso" className="aspect-[4/5] w-full object-cover" />
            </Reveal>
          </div>
        </section>

        {/* ===================== AMBIENTE / GALERIA ===================== */}
        <section id="ambiente" className="border-t border-white/10 py-24 md:py-32">
          <div className="mx-auto max-w-[1240px] px-6">
            <Reveal className="mb-12 text-center">
              <span className="text-[12px] uppercase tracking-[0.3em] text-[#DB5A2A]">O ambiente</span>
              <h2 className={`${PLAYFAIR} mx-auto mt-5 max-w-xl text-[clamp(2.2rem,4vw,3.4rem)] font-bold leading-[1.08]`}>
                Um lugar para ficar
              </h2>
            </Reveal>
            <div className="grid grid-cols-2 gap-4 md:grid-cols-4">
              {GALERIA.map((g, i) => (
                <Reveal key={g.src} delay={(i % 4) * 0.06}>
                  <div className="group overflow-hidden">
                    <img loading="lazy" decoding="async" src={g.src} alt={g.alt} className="aspect-[3/4] w-full object-cover transition-transform duration-700 group-hover:scale-105" />
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        {/* ===================== DEPOIMENTOS ===================== */}
        <section className="border-t border-white/10 bg-[#1E1610] py-24 md:py-32">
          <div className="mx-auto max-w-[1240px] px-6">
            <Reveal className="mb-12 text-center">
              <span className="text-[12px] uppercase tracking-[0.3em] text-[#DB5A2A]">Depoimentos</span>
              <h2 className={`${PLAYFAIR} mx-auto mt-5 max-w-xl text-[clamp(2.2rem,4vw,3.4rem)] font-bold leading-[1.08]`}>
                Quem senta à mesa, volta
              </h2>
            </Reveal>
            <div className="grid gap-8 md:grid-cols-3">
              {DEPOIMENTOS.map((d, i) => (
                <Reveal key={d.name} delay={(i % 3) * 0.08}>
                  <figure className="flex h-full flex-col border border-white/10 bg-[#17110D] p-8">
                    <span className="flex text-[#C9A24B]">
                      {[0, 1, 2, 3, 4].map((s) => (
                        <Star key={s} className="h-4 w-4 fill-current" />
                      ))}
                    </span>
                    <blockquote className="mt-5 flex-1 text-[15.5px] leading-relaxed text-[#D8C9B7]">
                      “{d.quote}”
                    </blockquote>
                    <figcaption className="mt-6 border-t border-white/10 pt-4">
                      <div className="font-semibold text-[#F2E7D8]">{d.name}</div>
                      <div className="text-[13px] text-[#9E8E7C]">{d.role}</div>
                    </figcaption>
                  </figure>
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        {/* ===================== RESERVA ===================== */}
        <section id="reservar" className="relative overflow-hidden py-24 md:py-32">
          <img loading="lazy" decoding="async" src="/restaurante/mesa.jpg" alt="" aria-hidden className="absolute inset-0 h-full w-full object-cover" />
          <div className="absolute inset-0 bg-[#100a07]/85" />
          <div className="relative mx-auto grid max-w-[1240px] items-center gap-14 px-6 lg:grid-cols-2 lg:gap-20">
            <div>
              <span className="text-[12px] uppercase tracking-[0.3em] text-[#DB5A2A]">Reservas</span>
              <h2 className={`${PLAYFAIR} mt-5 text-[clamp(2.2rem,4.4vw,3.6rem)] font-bold leading-[1.05]`}>
                Garanta a sua mesa.
              </h2>
              <p className="mt-6 max-w-md text-[16px] leading-relaxed text-[#CDBBA6]">
                Preencha os dados e a nossa equipe confirma pelo WhatsApp. Para
                grupos grandes e eventos, fale direto com a gente.
              </p>
              <div className="mt-8 space-y-3 text-[15px] text-[#D8C9B7]">
                <p className="flex items-center gap-3"><Clock className="h-4 w-4 text-[#DB5A2A]" /> Ter a Dom · 18h às 00h</p>
                <p className="flex items-center gap-3"><MapPin className="h-4 w-4 text-[#DB5A2A]" /> {ENDERECO}</p>
                <p className="flex items-center gap-3"><Phone className="h-4 w-4 text-[#DB5A2A]" /> {FONE_DISPLAY}</p>
              </div>
            </div>

            <form onSubmit={submit} className="bg-[#17110D]/90 p-8 backdrop-blur md:p-10">
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div className="sm:col-span-2">
                  <label htmlFor="r-nome" className="mb-1.5 block text-[12px] uppercase tracking-wide text-[#A79684]">Nome</label>
                  <input id="r-nome" value={form.nome} onChange={(e) => setForm({ ...form, nome: e.target.value })} className="w-full border border-white/15 bg-transparent px-4 py-3 text-[15px] text-[#F2E7D8] outline-none focus:border-[#DB5A2A]" />
                </div>
                <div>
                  <label htmlFor="r-tel" className="mb-1.5 block text-[12px] uppercase tracking-wide text-[#A79684]">Telefone</label>
                  <input id="r-tel" inputMode="tel" placeholder="(85) 90000-0000" value={form.telefone} onChange={(e) => setForm({ ...form, telefone: maskPhone(e.target.value) })} className="w-full border border-white/15 bg-transparent px-4 py-3 text-[15px] text-[#F2E7D8] outline-none placeholder:text-[#6E6156] focus:border-[#DB5A2A]" />
                </div>
                <div>
                  <label htmlFor="r-pessoas" className="mb-1.5 block text-[12px] uppercase tracking-wide text-[#A79684]">Pessoas</label>
                  <select id="r-pessoas" value={form.pessoas} onChange={(e) => setForm({ ...form, pessoas: e.target.value })} className="w-full border border-white/15 bg-[#17110D] px-4 py-3 text-[15px] text-[#F2E7D8] outline-none focus:border-[#DB5A2A]">
                    {["1", "2", "3", "4", "5", "6", "7", "8+"].map((o) => <option key={o}>{o}</option>)}
                  </select>
                </div>
                <div className="sm:col-span-2">
                  <label htmlFor="r-data" className="mb-1.5 block text-[12px] uppercase tracking-wide text-[#A79684]">Data e horário</label>
                  <input id="r-data" placeholder="Ex.: sábado, 20h" value={form.data} onChange={(e) => setForm({ ...form, data: e.target.value })} className="w-full border border-white/15 bg-transparent px-4 py-3 text-[15px] text-[#F2E7D8] outline-none placeholder:text-[#6E6156] focus:border-[#DB5A2A]" />
                </div>
                <div className="sm:col-span-2">
                  <button type="submit" className="w-full bg-[#DB5A2A] py-4 text-[13px] font-semibold uppercase tracking-[0.14em] text-white transition-colors hover:bg-[#c24a1f]">
                    Reservar pelo WhatsApp
                  </button>
                  {enviado && <p className="mt-3 text-center text-[13px] text-[#C9A24B]">{enviado}</p>}
                </div>
              </div>
            </form>
          </div>
        </section>

        {/* ===================== CONTATO ===================== */}
        <section id="contato" className="border-t border-white/10 py-20">
          <div className="mx-auto grid max-w-[1240px] gap-10 px-6 lg:grid-cols-[1fr_1.2fr]">
            <div>
              <div className="flex items-center gap-2.5">
                <BriliMark className="h-8 w-8" />
                <span className={`${PLAYFAIR} text-2xl font-bold`}>Fogo &amp; Brasa</span>
              </div>
              <p className="mt-5 max-w-xs text-[14.5px] leading-relaxed text-[#A79684]">
                Churrascaria em Fortaleza. O ponto de encontro de quem ama uma
                boa carne na brasa.
              </p>
              <div className="mt-6 flex gap-4">
                <a href={INSTAGRAM} target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 text-[14px] text-[#D8C9B7] hover:text-[#DB5A2A]">
                  <Instagram className="h-4 w-4" /> @fogoebrasa
                </a>
              </div>
              <div className="mt-6 space-y-2 text-[14.5px] text-[#D8C9B7]">
                <p className="flex items-center gap-3"><MapPin className="h-4 w-4 text-[#DB5A2A]" /> {ENDERECO}</p>
                <p className="flex items-center gap-3"><Phone className="h-4 w-4 text-[#DB5A2A]" /> <a href={`tel:${FONE_TEL}`} className="hover:text-[#DB5A2A]">{FONE_DISPLAY}</a></p>
                <p className="flex items-center gap-3"><Clock className="h-4 w-4 text-[#DB5A2A]" /> Ter a Dom · 18h às 00h</p>
              </div>
            </div>
            <div className="min-h-[300px]">
              <iframe
                title="Mapa do Fogo & Brasa"
                src={`https://www.google.com/maps?q=${encodeURIComponent(ENDERECO_Q)}&output=embed`}
                className="h-full min-h-[300px] w-full border border-white/10"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>
          </div>
        </section>
      </main>

      <footer className="border-t border-white/10 bg-[#120C09] py-7">
        <div className="mx-auto flex max-w-[1240px] flex-col gap-2 px-6 text-[12.5px] text-[#8A7C6C] md:flex-row md:items-center md:justify-between">
          <p>© {new Date().getFullYear()} Fogo &amp; Brasa. CNPJ 12.345.678/0001-90.</p>
          <p>Consumo consciente de bebida alcoólica. Se beber, não dirija.</p>
        </div>
      </footer>

      <BriliBadge />
    </div>
  );
}
