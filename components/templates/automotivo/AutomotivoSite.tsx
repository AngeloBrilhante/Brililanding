"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { Gauge, Fuel, Settings2, Calendar, ShieldCheck, BadgeCheck, Banknote, RefreshCw, Phone, MapPin, Clock, Search, Star } from "lucide-react";
import BriliBadge from "@/components/templates/BriliBadge";

/**
 * Template AUTOMOTIVO — "Brili Motors" (revenda / concessionária de seminovos).
 * Pegada showroom moderna: fundo quase-preto, acento azul elétrico, títulos em
 * Space Grotesk e o carro como protagonista. Vitrine de veículos com ficha.
 *
 * Feito em Tailwind (do zero). Conteúdo fictício, porém realista. As fotos são
 * de banco com licença livre (Unsplash), em /public/automotivo. Por ser demo,
 * a busca/filtro são decorativos e os CTAs levam ao WhatsApp.
 */

const WHATSAPP = "5585990003344"; // fictício — trocar pelo real do cliente
const waLink = (msg: string) => `https://wa.me/${WHATSAPP}?text=${encodeURIComponent(msg)}`;

const FONE_DISPLAY = "(85) 3040-9000";
const FONE_TEL = "+558530409000";
const ENDERECO = "Av. Washington Soares, 4200 — Água Fria, Fortaleza — CE";
const ENDERECO_Q = "Av. Washington Soares, 4200, Fortaleza - CE";
const INSTAGRAM = "https://instagram.com/brili.motors";
const DISPLAY = "font-display";

const NAV = [
  { label: "Estoque", href: "#estoque" },
  { label: "Financiamento", href: "#financiamento" },
  { label: "A loja", href: "#sobre" },
  { label: "Contato", href: "#contato" },
];

const FILTROS = ["Todos", "SUV", "Sedã", "Esportivo", "Elétrico", "Coleção"];

type Carro = { nome: string; ano: string; preco: string; km: string; cambio: string; comb: string; img: string; tag?: string };
const ESTOQUE: Carro[] = [
  { nome: "SUV Crossover Turbo", ano: "2023", preco: "R$ 289.900", km: "18 mil km", cambio: "Automático", comb: "Flex", img: "/automotivo/suv-1.jpg", tag: "Novo" },
  { nome: "SUV 7 Lugares", ano: "2022", preco: "R$ 319.900", km: "42 mil km", cambio: "Automático", comb: "Diesel", img: "/automotivo/suv-2.jpg" },
  { nome: "Cupê Esportivo Elétrico", ano: "2023", preco: "R$ 549.900", km: "12 mil km", cambio: "Automático", comb: "Elétrico", img: "/automotivo/show-3.jpg", tag: "Elétrico" },
  { nome: "Sedã Executivo", ano: "2022", preco: "R$ 274.900", km: "31 mil km", cambio: "Automático", comb: "Gasolina", img: "/automotivo/show-1.jpg" },
  { nome: "SUV Off-road Premium", ano: "2021", preco: "R$ 649.900", km: "55 mil km", cambio: "Automático", comb: "Gasolina", img: "/automotivo/suv-4.jpg", tag: "Premium" },
  { nome: "Sedã Clássico", ano: "1990", preco: "R$ 89.900", km: "raridade", cambio: "Manual", comb: "Gasolina", img: "/automotivo/sedan.jpg", tag: "Coleção" },
];

const DIFERENCIAIS = [
  { icon: BadgeCheck, t: "Procedência garantida", d: "Todos os veículos com laudo cautelar e histórico verificado." },
  { icon: ShieldCheck, t: "Garantia de motor e câmbio", d: "3 meses de garantia em todos os seminovos da loja." },
  { icon: Banknote, t: "Financiamento em até 60x", d: "Aprovação na hora com as melhores taxas do mercado." },
  { icon: RefreshCw, t: "Aceitamos seu usado", d: "Avaliamos o seu carro na troca, com pagamento justo." },
];

const STATS = [
  { v: "+500", l: "carros no estoque" },
  { v: "15 anos", l: "de mercado" },
  { v: "4,9", l: "no Google" },
  { v: "100%", l: "procedência" },
];

const DEPOIMENTOS = [
  { quote: "Comprei meu SUV e o processo foi rápido e transparente. Financiamento aprovado no mesmo dia, sem enrolação.", name: "Diego M." },
  { quote: "Vendi meu carro na troca e ainda saí com um seminovo impecável. Equipe honesta, recomendo de olhos fechados.", name: "Renata S." },
  { quote: "Atendimento nota mil pelo WhatsApp. Me mandaram vídeo do carro por dentro antes de eu ir à loja. Top!", name: "Paulo H." },
];

function Reveal({ children, className = "", delay = 0 }: { children: React.ReactNode; className?: string; delay?: number }) {
  return (
    <motion.div className={className} initial={{ opacity: 0, y: 22 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, margin: "-70px" }} transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1], delay }}>
      {children}
    </motion.div>
  );
}

/** Marca da Brili nas cores da loja: branco com detalhe azul elétrico. */
function BriliMark({ className = "" }: { className?: string }) {
  const main = "#FFFFFF";
  const accent = "#2F6BFF";
  return (
    <svg viewBox="0 0 286 295" fill="none" xmlns="http://www.w3.org/2000/svg" className={className} role="img" aria-label="Brili">
      <path fillRule="evenodd" clipRule="evenodd" d="M31 293.549H71.5C85.4492 291.983 94.2699 284.859 110.5 269.049L280.5 99.5488C287.482 82.0295 286.049 73.0101 276 58.0488L228 11.5488C218.846 3.08773 212.329 0.0685486 196 0.548845H169C153.401 3.26254 146.42 7.42361 136 18.5488L33 122.53V39.5488C35.4757 36.8977 37.5694 36.0454 43 36.0488H83L93.5 46.5488L119 22.0488L103.5 7.04884C99.2054 2.20808 95.8491 0.891234 88.5 0.548845H38C20.5558 3.06422 10.7242 5.20194 0.5 23.5488V279.049C13.2593 290.579 19.941 293.73 31 293.549ZM243 88.5488L71.5 259.049H41.5C34.9028 259.018 33.0617 257.36 33 251.549V168.549L163.5 39.5488L171 36.0488H200.5L205.5 38.0488L243 76.0488V88.5488Z" fill={main} />
      <path d="M118.5 276.049L143.5 249.549L152.5 259.049H202L247 214.549C250.512 206.486 249.777 202.611 247 196.049L222 171.549L247 147.049L276 176.049C288.693 199.974 288.546 212.546 276 233.549L226 282.549C220.106 289.422 215.325 292.182 202 293.549H143.5C134.494 291.578 128.774 286.165 118.5 276.049Z" fill={main} />
      <path d="M93.4999 192.53V122.53L57.9999 158.53V197.53C57.7676 206.856 59.9999 207.03 62.9999 211.03C65.9999 215.03 84 233.03 84 233.03L108.5 207.03L93.4999 192.53Z" fill={accent} />
      <path d="M155.5 61.0488L133 85.5488L148 102.549V168.549L182.5 132.549V102.549C182.593 91.4482 181.81 87.1066 179 82.5488L155.5 61.0488Z" fill={accent} />
    </svg>
  );
}

export default function AutomotivoSite() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [filtro, setFiltro] = useState("Todos");
  const [form, setForm] = useState({ nome: "", telefone: "", interesse: "" });
  const [enviado, setEnviado] = useState("");

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = menuOpen ? "hidden" : "";
    return () => { document.body.style.overflow = ""; };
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
      setEnviado("Preencha nome e telefone para simular.");
      return;
    }
    const linhas = [
      "Olá! Quero simular um financiamento na Brili Motors.",
      "",
      `*Nome:* ${form.nome}`,
      `*Telefone:* ${form.telefone}`,
      form.interesse ? `*Carro de interesse:* ${form.interesse}` : "",
    ].filter(Boolean);
    window.open(waLink(linhas.join("\n")), "_blank", "noopener");
    setEnviado("Abrimos o WhatsApp com a sua simulação. É só enviar!");
    setForm({ nome: "", telefone: "", interesse: "" });
  };

  return (
    <div className="min-h-screen bg-[#0E1116] font-sans text-[#E7EAF0] antialiased">
      {/* ===================== TOP BAR ===================== */}
      <div className="hidden border-b border-white/10 bg-[#0A0C10] text-[12.5px] text-[#93A0B2] md:block">
        <div className="mx-auto flex max-w-[1280px] items-center justify-between px-6 py-2.5">
          <span className="flex items-center gap-2"><Clock className="h-3.5 w-3.5 text-[#2F6BFF]" /> Seg a Sáb · 8h às 18h</span>
          <span className="flex items-center gap-5">
            <a href={`tel:${FONE_TEL}`} className="flex items-center gap-2 hover:text-white"><Phone className="h-3.5 w-3.5 text-[#2F6BFF]" /> {FONE_DISPLAY}</a>
            <span className="text-[#2F6BFF]">Financiamento aprovado na hora</span>
          </span>
        </div>
      </div>

      {/* ===================== HEADER ===================== */}
      <header className={`fixed inset-x-0 z-50 transition-colors duration-300 md:top-[41px] ${scrolled ? "top-0 border-b border-white/10 bg-[#0E1116]/95 backdrop-blur md:top-0" : "top-0 border-b border-transparent"}`}>
        <div className="mx-auto flex h-[68px] max-w-[1280px] items-center justify-between px-6">
          <a href="#topo" className="flex items-center gap-2.5" aria-label="Brili Motors">
            <BriliMark className="h-8 w-8" />
            <span className={`${DISPLAY} text-lg font-bold tracking-tight`}>Brili Motors</span>
          </a>
          <nav className="hidden items-center gap-8 lg:flex">
            {NAV.map((n) => (
              <a key={n.href} href={n.href} className="text-[13px] font-medium uppercase tracking-[0.1em] text-[#B7C0CE] transition-colors hover:text-[#5B8CFF]">{n.label}</a>
            ))}
          </nav>
          <div className="hidden lg:block">
            <a href={waLink("Olá! Quero vender/avaliar o meu carro.")} target="_blank" rel="noopener noreferrer" className="border border-white/20 px-5 py-2.5 text-[12.5px] font-semibold uppercase tracking-[0.1em] text-white transition-colors hover:border-[#2F6BFF] hover:text-[#5B8CFF]">
              Vender meu carro
            </a>
          </div>
          <button onClick={() => setMenuOpen(true)} aria-label="Abrir menu" className="lg:hidden">
            <svg viewBox="0 0 24 24" className="h-6 w-6" fill="none" stroke="currentColor" strokeWidth="1.6"><path d="M4 7h16M4 12h16M4 17h16" strokeLinecap="round" /></svg>
          </button>
        </div>
      </header>

      {menuOpen && (
        <div className="fixed inset-0 z-[70] bg-[#0E1116] lg:hidden">
          <div className="flex h-[68px] items-center justify-between px-6">
            <span className="flex items-center gap-2.5"><BriliMark className="h-8 w-8" /><span className={`${DISPLAY} text-lg font-bold`}>Brili Motors</span></span>
            <button onClick={() => setMenuOpen(false)} aria-label="Fechar menu"><svg viewBox="0 0 24 24" className="h-6 w-6" fill="none" stroke="currentColor" strokeWidth="1.6"><path d="M6 6l12 12M18 6L6 18" strokeLinecap="round" /></svg></button>
          </div>
          <nav className="flex flex-col px-6 pt-4">
            {NAV.map((n) => (
              <a key={n.href} href={n.href} onClick={() => setMenuOpen(false)} className={`${DISPLAY} border-b border-white/10 py-4 text-2xl font-bold`}>{n.label}</a>
            ))}
            <a href={waLink("Olá! Quero vender/avaliar o meu carro.")} target="_blank" rel="noopener noreferrer" onClick={() => setMenuOpen(false)} className="mt-8 bg-[#2F6BFF] px-6 py-4 text-center text-sm font-semibold uppercase tracking-[0.1em] text-white">Vender meu carro</a>
          </nav>
        </div>
      )}

      <main id="topo">
        {/* ===================== HERO ===================== */}
        <section className="relative flex min-h-[100svh] items-center overflow-hidden">
          <img src="/automotivo/hero-2.jpg" alt="Carro em destaque" className="absolute inset-0 h-full w-full object-cover" />
          <div className="absolute inset-0 bg-gradient-to-r from-[#0A0C10] via-[#0A0C10]/80 to-transparent" />
          <div className="absolute inset-0 bg-gradient-to-t from-[#0E1116] via-transparent to-[#0E1116]/60" />

          <div className="relative mx-auto w-full max-w-[1280px] px-6 pt-24">
            <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }} className="max-w-2xl">
              <span className="flex items-center gap-3 text-[12.5px] font-semibold uppercase tracking-[0.24em] text-[#5B8CFF]">
                <span className="h-px w-8 bg-[#2F6BFF]" /> Seminovos selecionados
              </span>
              <h1 className={`${DISPLAY} mt-6 text-[clamp(2.8rem,6.5vw,5.5rem)] font-bold leading-[0.98] tracking-tight`}>
                O seu próximo
                <br />
                carro está <span className="text-[#2F6BFF]">aqui.</span>
              </h1>
              <p className="mt-7 max-w-lg text-[17px] leading-relaxed text-[#AEB9C7]">
                Veículos com procedência garantida, laudo cautelar e financiamento
                aprovado na hora. A sua próxima conquista começa aqui.
              </p>

              {/* busca rápida (decorativa) */}
              <div className="mt-9 flex flex-wrap items-center gap-3 rounded-none border border-white/10 bg-white/[0.04] p-3 backdrop-blur sm:flex-nowrap">
                <select aria-label="Tipo" className="flex-1 border border-white/10 bg-[#0E1116] px-4 py-3 text-[14px] text-[#E7EAF0] outline-none focus:border-[#2F6BFF]">
                  <option>Todos os tipos</option>
                  <option>SUV</option>
                  <option>Sedã</option>
                  <option>Esportivo</option>
                  <option>Elétrico</option>
                </select>
                <select aria-label="Preço" className="flex-1 border border-white/10 bg-[#0E1116] px-4 py-3 text-[14px] text-[#E7EAF0] outline-none focus:border-[#2F6BFF]">
                  <option>Preço até</option>
                  <option>R$ 100 mil</option>
                  <option>R$ 200 mil</option>
                  <option>R$ 400 mil</option>
                  <option>Acima de R$ 400 mil</option>
                </select>
                <a href="#estoque" className="flex items-center justify-center gap-2 bg-[#2F6BFF] px-6 py-3 text-[13px] font-semibold uppercase tracking-[0.1em] text-white transition-colors hover:bg-[#2557d6]">
                  <Search className="h-4 w-4" /> Buscar
                </a>
              </div>

              <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-2 text-[13px] text-[#AEB9C7]">
                <span className="flex items-center gap-2"><BadgeCheck className="h-4 w-4 text-[#2F6BFF]" /> Procedência garantida</span>
                <span className="flex items-center gap-2"><ShieldCheck className="h-4 w-4 text-[#2F6BFF]" /> Garantia de motor e câmbio</span>
                <span className="flex items-center gap-2"><Star className="h-4 w-4 fill-[#2F6BFF] text-[#2F6BFF]" /> 4,9 no Google</span>
              </div>
            </motion.div>
          </div>
        </section>

        {/* ===================== STATS ===================== */}
        <section className="border-b border-white/10 bg-[#0A0C10]">
          <div className="mx-auto grid max-w-[1280px] grid-cols-2 divide-x divide-white/10 px-6 md:grid-cols-4">
            {STATS.map((s, i) => (
              <div key={s.l} className={`px-4 py-8 text-center ${i >= 2 ? "border-t border-white/10 md:border-t-0" : ""}`}>
                <div className={`${DISPLAY} text-3xl font-bold text-white md:text-4xl`}>{s.v}</div>
                <div className="mt-1 text-[12px] uppercase tracking-[0.14em] text-[#8A97A8]">{s.l}</div>
              </div>
            ))}
          </div>
        </section>

        {/* ===================== ESTOQUE ===================== */}
        <section id="estoque" className="mx-auto max-w-[1280px] px-6 py-20 md:py-28">
          <Reveal className="mb-8 flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <span className="text-[12px] font-semibold uppercase tracking-[0.24em] text-[#5B8CFF]">Estoque</span>
              <h2 className={`${DISPLAY} mt-3 text-[clamp(2rem,4vw,3.2rem)] font-bold leading-[1.05]`}>Escolha o seu</h2>
            </div>
            <div className="flex flex-wrap gap-2">
              {FILTROS.map((f) => (
                <button key={f} onClick={() => setFiltro(f)} className={`border px-4 py-2 text-[12.5px] font-medium uppercase tracking-wide transition-colors ${filtro === f ? "border-[#2F6BFF] bg-[#2F6BFF] text-white" : "border-white/15 text-[#AEB9C7] hover:border-white/40"}`}>
                  {f}
                </button>
              ))}
            </div>
          </Reveal>

          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {ESTOQUE.map((c, i) => (
              <Reveal key={c.nome} delay={(i % 3) * 0.06}>
                <div className="group flex h-full flex-col border border-white/10 bg-[#161B24] transition-colors hover:border-[#2F6BFF]/50">
                  <div className="relative overflow-hidden">
                    <img loading="lazy" decoding="async" src={c.img} alt={c.nome} className="aspect-[4/3] w-full object-cover transition-transform duration-700 group-hover:scale-105" />
                    {c.tag && <span className="absolute left-3 top-3 bg-[#2F6BFF] px-2.5 py-1 text-[10px] font-bold uppercase tracking-wide text-white">{c.tag}</span>}
                  </div>
                  <div className="flex flex-1 flex-col p-5">
                    <div className="flex items-start justify-between gap-3">
                      <h3 className={`${DISPLAY} text-lg font-bold leading-tight`}>{c.nome}</h3>
                      <span className="whitespace-nowrap text-[13px] text-[#8A97A8]">{c.ano}</span>
                    </div>
                    <div className="mt-4 grid grid-cols-3 gap-2 border-y border-white/10 py-3 text-[12px] text-[#AEB9C7]">
                      <span className="flex flex-col items-center gap-1 text-center"><Gauge className="h-4 w-4 text-[#5B8CFF]" />{c.km}</span>
                      <span className="flex flex-col items-center gap-1 text-center"><Settings2 className="h-4 w-4 text-[#5B8CFF]" />{c.cambio}</span>
                      <span className="flex flex-col items-center gap-1 text-center"><Fuel className="h-4 w-4 text-[#5B8CFF]" />{c.comb}</span>
                    </div>
                    <div className="mt-4 flex items-end justify-between">
                      <div>
                        <div className="text-[11px] uppercase tracking-wide text-[#8A97A8]">à vista</div>
                        <div className={`${DISPLAY} text-xl font-bold text-white`}>{c.preco}</div>
                      </div>
                    </div>
                    <a href={waLink(`Olá! Tenho interesse no ${c.nome} ${c.ano} (${c.preco}).`)} target="_blank" rel="noopener noreferrer" className="mt-5 block bg-[#2F6BFF] py-3 text-center text-[12.5px] font-semibold uppercase tracking-[0.1em] text-white transition-colors hover:bg-[#2557d6]">
                      Tenho interesse
                    </a>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </section>

        {/* ===================== DIFERENCIAIS ===================== */}
        <section id="sobre" className="border-y border-white/10 bg-[#141922] py-20 md:py-28">
          <div className="mx-auto grid max-w-[1280px] items-center gap-14 px-6 lg:grid-cols-2 lg:gap-20">
            <Reveal>
              <span className="text-[12px] font-semibold uppercase tracking-[0.24em] text-[#5B8CFF]">Por que a Brili Motors</span>
              <h2 className={`${DISPLAY} mt-3 text-[clamp(2rem,4vw,3.2rem)] font-bold leading-[1.05]`}>
                Comprar carro
                <br />
                sem dor de cabeça.
              </h2>
              <div className="mt-10 space-y-7">
                {DIFERENCIAIS.map((d) => (
                  <div key={d.t} className="flex gap-4">
                    <span className="flex h-11 w-11 flex-shrink-0 items-center justify-center border border-[#2F6BFF]/40 bg-[#2F6BFF]/10 text-[#5B8CFF]"><d.icon className="h-5 w-5" /></span>
                    <div>
                      <h3 className="text-[16px] font-semibold text-white">{d.t}</h3>
                      <p className="mt-1 text-[14.5px] leading-relaxed text-[#AEB9C7]">{d.d}</p>
                    </div>
                  </div>
                ))}
              </div>
            </Reveal>
            <Reveal delay={0.1}>
              <img loading="lazy" decoding="async" src="/automotivo/show-mb.jpg" alt="Showroom da Brili Motors" className="aspect-[3/4] w-full object-cover" />
            </Reveal>
          </div>
        </section>

        {/* ===================== FINANCIAMENTO ===================== */}
        <section id="financiamento" className="relative overflow-hidden py-20 md:py-28">
          <img loading="lazy" decoding="async" src="/automotivo/show-1.jpg" alt="" aria-hidden className="absolute inset-0 h-full w-full object-cover" />
          <div className="absolute inset-0 bg-[#0A0C10]/90" />
          <div className="relative mx-auto grid max-w-[1280px] items-center gap-14 px-6 lg:grid-cols-2 lg:gap-20">
            <div>
              <span className="text-[12px] font-semibold uppercase tracking-[0.24em] text-[#5B8CFF]">Financiamento</span>
              <h2 className={`${DISPLAY} mt-3 text-[clamp(2rem,4.4vw,3.4rem)] font-bold leading-[1.03]`}>Simule em 1 minuto.</h2>
              <p className="mt-6 max-w-md text-[16px] leading-relaxed text-[#AEB9C7]">
                Em até 60x, com aprovação na hora e as melhores taxas. Preencha os
                dados e a nossa equipe faz a simulação pelo WhatsApp.
              </p>
              <div className="mt-8 flex flex-wrap gap-x-8 gap-y-3 text-[14px] text-[#C7D0DC]">
                <span className="flex items-center gap-2"><Banknote className="h-4 w-4 text-[#2F6BFF]" /> Até 60x</span>
                <span className="flex items-center gap-2"><RefreshCw className="h-4 w-4 text-[#2F6BFF]" /> Aceitamos seu usado</span>
                <span className="flex items-center gap-2"><Calendar className="h-4 w-4 text-[#2F6BFF]" /> Aprovação na hora</span>
              </div>
            </div>
            <form onSubmit={submit} className="border border-white/10 bg-[#12161D]/90 p-8 backdrop-blur md:p-10">
              <div className="space-y-4">
                <div>
                  <label htmlFor="a-nome" className="mb-1.5 block text-[12px] uppercase tracking-wide text-[#8A97A8]">Nome</label>
                  <input id="a-nome" value={form.nome} onChange={(e) => setForm({ ...form, nome: e.target.value })} className="w-full border border-white/15 bg-transparent px-4 py-3 text-[15px] text-white outline-none focus:border-[#2F6BFF]" />
                </div>
                <div>
                  <label htmlFor="a-tel" className="mb-1.5 block text-[12px] uppercase tracking-wide text-[#8A97A8]">Telefone</label>
                  <input id="a-tel" inputMode="tel" placeholder="(85) 90000-0000" value={form.telefone} onChange={(e) => setForm({ ...form, telefone: maskPhone(e.target.value) })} className="w-full border border-white/15 bg-transparent px-4 py-3 text-[15px] text-white outline-none placeholder:text-[#5A6675] focus:border-[#2F6BFF]" />
                </div>
                <div>
                  <label htmlFor="a-int" className="mb-1.5 block text-[12px] uppercase tracking-wide text-[#8A97A8]">Carro de interesse</label>
                  <select id="a-int" value={form.interesse} onChange={(e) => setForm({ ...form, interesse: e.target.value })} className="w-full border border-white/15 bg-[#12161D] px-4 py-3 text-[15px] text-white outline-none focus:border-[#2F6BFF]">
                    <option value="">Selecione…</option>
                    {ESTOQUE.map((c) => <option key={c.nome}>{c.nome} {c.ano}</option>)}
                    <option>Ainda não sei</option>
                  </select>
                </div>
                <button type="submit" className="w-full bg-[#2F6BFF] py-4 text-[13px] font-semibold uppercase tracking-[0.12em] text-white transition-colors hover:bg-[#2557d6]">Simular pelo WhatsApp</button>
                {enviado && <p className="text-center text-[13px] text-[#5B8CFF]">{enviado}</p>}
              </div>
            </form>
          </div>
        </section>

        {/* ===================== DEPOIMENTOS ===================== */}
        <section className="mx-auto max-w-[1280px] px-6 py-20 md:py-28">
          <Reveal className="mb-12 text-center">
            <span className="text-[12px] font-semibold uppercase tracking-[0.24em] text-[#5B8CFF]">Depoimentos</span>
            <h2 className={`${DISPLAY} mx-auto mt-3 max-w-xl text-[clamp(2rem,4vw,3.2rem)] font-bold leading-[1.05]`}>Quem comprou, aprova</h2>
          </Reveal>
          <div className="grid gap-6 md:grid-cols-3">
            {DEPOIMENTOS.map((d, i) => (
              <Reveal key={d.name} delay={(i % 3) * 0.08}>
                <figure className="flex h-full flex-col border border-white/10 bg-[#161B24] p-8">
                  <span className="flex text-[#2F6BFF]">{[0, 1, 2, 3, 4].map((s) => <Star key={s} className="h-4 w-4 fill-current" />)}</span>
                  <blockquote className="mt-5 flex-1 text-[15.5px] leading-relaxed text-[#C7D0DC]">“{d.quote}”</blockquote>
                  <figcaption className="mt-6 border-t border-white/10 pt-4 text-[15px] font-semibold text-white">{d.name}</figcaption>
                </figure>
              </Reveal>
            ))}
          </div>
        </section>

        {/* ===================== CONTATO ===================== */}
        <section id="contato" className="border-t border-white/10 bg-[#0A0C10] py-20">
          <div className="mx-auto grid max-w-[1280px] gap-10 px-6 lg:grid-cols-[1fr_1.2fr]">
            <div>
              <div className="flex items-center gap-2.5">
                <BriliMark className="h-8 w-8" />
                <span className={`${DISPLAY} text-xl font-bold`}>Brili Motors</span>
              </div>
              <p className="mt-5 max-w-xs text-[14.5px] leading-relaxed text-[#8A97A8]">
                Revenda de seminovos em Fortaleza. Procedência, garantia e o melhor
                negócio para você sair de carro novo.
              </p>
              <div className="mt-6 space-y-2 text-[14.5px] text-[#C7D0DC]">
                <p className="flex items-center gap-3"><MapPin className="h-4 w-4 text-[#2F6BFF]" /> {ENDERECO}</p>
                <p className="flex items-center gap-3"><Phone className="h-4 w-4 text-[#2F6BFF]" /> <a href={`tel:${FONE_TEL}`} className="hover:text-white">{FONE_DISPLAY}</a></p>
                <p className="flex items-center gap-3"><Clock className="h-4 w-4 text-[#2F6BFF]" /> Seg a Sáb · 8h às 18h</p>
              </div>
              <div className="mt-6 flex gap-4 text-[13px] uppercase tracking-wide">
                <a href={INSTAGRAM} target="_blank" rel="noopener noreferrer" className="hover:text-[#5B8CFF]">Instagram</a>
                <a href={waLink("Olá! Vim pelo site da Brili Motors.")} target="_blank" rel="noopener noreferrer" className="hover:text-[#5B8CFF]">WhatsApp</a>
              </div>
            </div>
            <div className="min-h-[300px]">
              <iframe title="Mapa da Brili Motors" src={`https://www.google.com/maps?q=${encodeURIComponent(ENDERECO_Q)}&output=embed`} className="h-full min-h-[300px] w-full border border-white/10 grayscale" loading="lazy" referrerPolicy="no-referrer-when-downgrade" />
            </div>
          </div>
        </section>
      </main>

      <footer className="border-t border-white/10 bg-[#0A0C10] py-7">
        <div className="mx-auto flex max-w-[1280px] flex-col gap-2 px-6 text-[12.5px] text-[#6E7B8C] md:flex-row md:items-center md:justify-between">
          <p>© {new Date().getFullYear()} Brili Motors. CNPJ 12.345.678/0001-90.</p>
          <p>Imagens meramente ilustrativas. Sujeito à análise de crédito.</p>
        </div>
      </footer>

      <BriliBadge />
    </div>
  );
}
