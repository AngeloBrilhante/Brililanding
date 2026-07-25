"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import StoreMark from "./StoreMark";
import BriliBadge from "@/components/templates/BriliBadge";

/**
 * Template LOJA — "Brili" (moda & lifestyle, e-commerce).
 * Pegada urbana e clean inspirada em grandes lojas de moda: branco, texto
 * preto, acento VERMELHO em promoções/preços, cantos retos, grade de produtos
 * com preço/desconto/parcelamento.
 *
 * Feito em Tailwind (do zero). Por ser demonstração, sacola/checkout são
 * decorativos e os CTAs levam ao WhatsApp. As imagens são placeholders
 * elegantes ("sua foto aqui") — é só trocar pelos arquivos reais em /public.
 */

const WHATSAPP = "5585990000000"; // fictício — trocar pelo real do cliente
const waLink = (msg: string) =>
  `https://wa.me/${WHATSAPP}?text=${encodeURIComponent(msg)}`;

const INSTAGRAM = "https://instagram.com/brili.store";

const NAV = [
  { label: "Novidades", href: "#novidades" },
  { label: "Feminino", href: "#categorias" },
  { label: "Masculino", href: "#categorias" },
  { label: "Calçados", href: "#categorias" },
  { label: "Acessórios", href: "#categorias" },
  { label: "Outlet", href: "#produtos" },
];

const CATEGORIAS = [
  { name: "Novidades", tall: true },
  { name: "Feminino" },
  { name: "Masculino" },
  { name: "Calçados" },
  { name: "Acessórios" },
  { name: "Outlet", accent: true },
];

type Produto = {
  name: string;
  price: string;
  old?: string;
  off?: string;
  parcela: string;
  tag?: string;
};

const PRODUTOS: Produto[] = [
  { name: "Jaqueta Jeans Oversized", price: "R$ 299,90", old: "R$ 399,90", off: "-25%", parcela: "3x de R$ 99,97 sem juros" },
  { name: "Camiseta Pima Essential", price: "R$ 89,90", parcela: "2x de R$ 44,95 sem juros", tag: "Novo" },
  { name: "Calça Alfaiataria Slim", price: "R$ 249,90", old: "R$ 329,90", off: "-24%", parcela: "4x de R$ 62,47 sem juros" },
  { name: "Tênis Urban Low", price: "R$ 359,90", parcela: "6x de R$ 59,98 sem juros", tag: "Novo" },
  { name: "Vestido Midi Canelado", price: "R$ 229,90", old: "R$ 279,90", off: "-18%", parcela: "3x de R$ 76,63 sem juros" },
  { name: "Camisa Linho Manga Curta", price: "R$ 179,90", parcela: "3x de R$ 59,97 sem juros" },
  { name: "Moletom Boxy Fit", price: "R$ 199,90", old: "R$ 259,90", off: "-23%", parcela: "3x de R$ 66,63 sem juros" },
  { name: "Bolsa Tote Couro", price: "R$ 419,90", parcela: "6x de R$ 69,98 sem juros", tag: "Novo" },
];

const BENEFICIOS = [
  { icon: "truck", title: "Frete grátis", desc: "acima de R$ 199 para todo o Brasil" },
  { icon: "refresh", title: "Troca fácil", desc: "até 30 dias para trocar ou devolver" },
  { icon: "card", title: "Até 6x sem juros", desc: "no cartão, Pix com desconto" },
  { icon: "shield", title: "Compra segura", desc: "ambiente 100% protegido" },
];

const BENEF_ICON: Record<string, JSX.Element> = {
  truck: <path d="M3 7h11v8H3zM14 10h4l3 3v2h-7zM7 18a2 2 0 100-4 2 2 0 000 4zM18 18a2 2 0 100-4 2 2 0 000 4z" />,
  refresh: <path d="M4 12a8 8 0 0114-5m2-2v5h-5M20 12a8 8 0 01-14 5m-2 2v-5h5" />,
  card: <path d="M3 6h18v12H3zM3 10h18" />,
  shield: <path d="M12 3l8 3v6c0 5-3.5 8-8 9-4.5-1-8-4-8-9V6z" />,
};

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
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-70px" }}
      transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1], delay }}
    >
      {children}
    </motion.div>
  );
}

/* Placeholder de foto, no clima de catálogo (troque pelos arquivos reais). */
function Ph({ label, className = "", withHanger = true }: { label: string; className?: string; withHanger?: boolean }) {
  return (
    <div className={`flex items-center justify-center bg-[#F1EFEC] ${className}`}>
      <div className="flex flex-col items-center gap-2 text-[#C4BDB2]">
        {withHanger && (
          <svg viewBox="0 0 24 24" className="h-9 w-9" fill="none" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" strokeLinejoin="round">
            <path d="M12 5a1.6 1.6 0 011 2.9L4.5 14.5A1.5 1.5 0 005.4 17h13.2a1.5 1.5 0 00.9-2.5L12 7.9" />
            <path d="M12 5v2.9" />
          </svg>
        )}
        <span className="text-[11px] uppercase tracking-[0.15em]">{label}</span>
      </div>
    </div>
  );
}

export default function LojaSite() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [email, setEmail] = useState("");
  const [news, setNews] = useState("");

  useEffect(() => {
    document.body.style.overflow = menuOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [menuOpen]);

  const submitNews = (e: React.FormEvent) => {
    e.preventDefault();
    if (!/.+@.+\..+/.test(email)) {
      setNews("Digite um e-mail válido.");
      return;
    }
    setNews("Pronto! Você entrou na lista — fique de olho no seu e-mail. 💌");
    setEmail("");
  };

  return (
    <div className="min-h-screen bg-white font-sans text-[#141414] antialiased">
      {/* ===================== PROMO ===================== */}
      <div className="bg-[#141414] text-center text-[12px] tracking-wide text-white">
        <div className="mx-auto flex max-w-[1320px] items-center justify-center gap-2 px-4 py-2.5">
          <span className="font-semibold text-[#FF5A5F]">FRETE GRÁTIS</span>
          <span className="text-white/80">acima de R$ 199 · 10% OFF na 1ª compra com o cupom</span>
          <span className="font-semibold">BEMVINDO10</span>
        </div>
      </div>

      {/* ===================== HEADER ===================== */}
      <header className="sticky top-0 z-40 border-b border-[#ECEAE6] bg-white/95 backdrop-blur">
        <div className="mx-auto flex h-[68px] max-w-[1320px] items-center justify-between gap-6 px-5">
          <div className="flex items-center gap-8">
            <a href="#topo" aria-label="Brili — início" className="flex items-center gap-2">
              <StoreMark className="h-8 w-8" />
              <span className="text-xl font-extrabold tracking-tight">BRILI</span>
            </a>
          </div>

          <nav className="hidden items-center gap-7 lg:flex">
            {NAV.map((n) => (
              <a key={n.label} href={n.href} className="text-[13px] font-medium uppercase tracking-wide text-[#3A3A3A] transition-colors hover:text-[#E4002B]">
                {n.label}
              </a>
            ))}
          </nav>

          <div className="flex items-center gap-4">
            <button aria-label="Buscar" className="text-[#141414] transition-colors hover:text-[#E4002B]">
              <svg viewBox="0 0 24 24" className="h-[22px] w-[22px]" fill="none" stroke="currentColor" strokeWidth="1.6">
                <circle cx="11" cy="11" r="7" />
                <path d="M21 21l-4.3-4.3" strokeLinecap="round" />
              </svg>
            </button>
            <a href={waLink("Olá! Vim pelo site da Brili e quero ajuda com um pedido.")} target="_blank" rel="noopener noreferrer" aria-label="Sacola" className="relative text-[#141414] transition-colors hover:text-[#E4002B]">
              <svg viewBox="0 0 24 24" className="h-[22px] w-[22px]" fill="none" stroke="currentColor" strokeWidth="1.6">
                <path d="M6 8h12l-1 12H7L6 8z" />
                <path d="M9 8V6a3 3 0 016 0v2" />
              </svg>
              <span className="absolute -right-1.5 -top-1.5 flex h-4 w-4 items-center justify-center rounded-full bg-[#E4002B] text-[10px] font-bold text-white">2</span>
            </a>
            <button onClick={() => setMenuOpen(true)} aria-label="Abrir menu" className="lg:hidden">
              <svg viewBox="0 0 24 24" className="h-6 w-6" fill="none" stroke="currentColor" strokeWidth="1.6">
                <path d="M4 7h16M4 12h16M4 17h16" strokeLinecap="round" />
              </svg>
            </button>
          </div>
        </div>
      </header>

      {/* menu mobile */}
      {menuOpen && (
        <div className="fixed inset-0 z-[70] bg-white lg:hidden">
          <div className="flex h-[68px] items-center justify-between border-b border-[#ECEAE6] px-5">
            <span className="text-xl font-extrabold tracking-tight">BRILI</span>
            <button onClick={() => setMenuOpen(false)} aria-label="Fechar menu">
              <svg viewBox="0 0 24 24" className="h-6 w-6" fill="none" stroke="currentColor" strokeWidth="1.6">
                <path d="M6 6l12 12M18 6L6 18" strokeLinecap="round" />
              </svg>
            </button>
          </div>
          <nav className="flex flex-col px-5">
            {NAV.map((n) => (
              <a key={n.label} href={n.href} onClick={() => setMenuOpen(false)} className="border-b border-[#F0EEEA] py-4 text-lg font-medium uppercase tracking-wide">
                {n.label}
              </a>
            ))}
          </nav>
        </div>
      )}

      <main id="topo">
        {/* ===================== HERO ===================== */}
        <section className="mx-auto grid max-w-[1320px] items-stretch gap-6 px-5 py-6 lg:grid-cols-2 lg:gap-8 lg:py-8">
          <div className="flex flex-col justify-center bg-[#F6F5F3] px-8 py-16 md:px-14 lg:py-24">
            <span className="text-[13px] font-semibold uppercase tracking-[0.22em] text-[#E4002B]">Nova coleção · Inverno</span>
            <h1 className="mt-6 font-display text-[clamp(2.6rem,5.5vw,4.5rem)] font-bold leading-[0.98] tracking-[-0.02em]">
              Estilo que
              <br />
              veste a sua
              <br />
              atitude.
            </h1>
            <p className="mt-6 max-w-md text-[16px] leading-relaxed text-[#5A5A5A]">
              Peças atemporais, caimento impecável e um jeito único de ser você.
              Descubra a coleção que acabou de chegar.
            </p>
            <div className="mt-9 flex flex-wrap gap-3">
              <a href="#produtos" className="bg-[#141414] px-9 py-4 text-[13px] font-semibold uppercase tracking-[0.12em] text-white transition-colors hover:bg-[#E4002B]">
                Comprar agora
              </a>
              <a href="#categorias" className="border border-[#141414] px-9 py-4 text-[13px] font-semibold uppercase tracking-[0.12em] transition-colors hover:bg-[#141414] hover:text-white">
                Ver categorias
              </a>
            </div>
          </div>
          <Ph label="foto de campanha aqui" className="min-h-[420px] lg:min-h-[560px]" />
        </section>

        {/* ===================== CATEGORIAS ===================== */}
        <section id="categorias" className="mx-auto max-w-[1320px] px-5 py-16 md:py-24">
          <Reveal className="mb-10 flex items-end justify-between border-b border-[#ECEAE6] pb-5">
            <h2 className="font-display text-[clamp(1.6rem,3vw,2.4rem)] font-bold tracking-tight">Compre por categoria</h2>
            <a href="#produtos" className="hidden text-[13px] font-medium uppercase tracking-wide text-[#5A5A5A] hover:text-[#E4002B] sm:inline">Ver tudo →</a>
          </Reveal>

          <div className="grid grid-cols-2 gap-4 md:grid-cols-3 lg:grid-cols-6">
            {CATEGORIAS.map((c, i) => (
              <Reveal key={c.name} delay={(i % 6) * 0.05} className={c.tall ? "col-span-2 row-span-2 md:col-span-1 md:row-span-2" : ""}>
                <a href="#produtos" className="group block">
                  <div className="relative overflow-hidden">
                    <Ph label="" withHanger={false} className={`w-full transition-transform duration-700 group-hover:scale-105 ${c.tall ? "aspect-[3/4] md:h-full" : "aspect-[4/5]"}`} />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent" />
                    <div className="absolute inset-x-0 bottom-0 flex items-center justify-between p-4">
                      <span className={`text-[15px] font-semibold uppercase tracking-wide text-white ${c.accent ? "text-[#FF5A5F]" : ""}`}>{c.name}</span>
                      <span className="text-white transition-transform duration-300 group-hover:translate-x-1">→</span>
                    </div>
                  </div>
                </a>
              </Reveal>
            ))}
          </div>
        </section>

        {/* ===================== PRODUTOS ===================== */}
        <section id="produtos" className="mx-auto max-w-[1320px] px-5 py-16 md:py-24">
          <Reveal className="mb-10 flex items-end justify-between border-b border-[#ECEAE6] pb-5">
            <div>
              <span className="text-[13px] font-semibold uppercase tracking-[0.18em] text-[#E4002B]">Seleção da semana</span>
              <h2 className="mt-2 font-display text-[clamp(1.6rem,3vw,2.4rem)] font-bold tracking-tight">Destaques da coleção</h2>
            </div>
            <a href="#novidades" className="hidden text-[13px] font-medium uppercase tracking-wide text-[#5A5A5A] hover:text-[#E4002B] sm:inline">Ver tudo →</a>
          </Reveal>

          <div className="grid grid-cols-2 gap-x-4 gap-y-10 md:grid-cols-3 lg:grid-cols-4">
            {PRODUTOS.map((p, i) => (
              <Reveal key={p.name} delay={(i % 4) * 0.05}>
                <div className="group">
                  <a href={waLink(`Olá! Tenho interesse na peça: ${p.name}.`)} target="_blank" rel="noopener noreferrer" className="relative block overflow-hidden">
                    <Ph label="foto do produto" className="aspect-[3/4] w-full transition-transform duration-700 group-hover:scale-105" />
                    {p.off && (
                      <span className="absolute left-3 top-3 bg-[#E4002B] px-2 py-1 text-[11px] font-bold text-white">{p.off}</span>
                    )}
                    {p.tag && !p.off && (
                      <span className="absolute left-3 top-3 bg-[#141414] px-2 py-1 text-[11px] font-bold uppercase tracking-wide text-white">{p.tag}</span>
                    )}
                    <span className="absolute bottom-0 left-0 right-0 translate-y-full bg-[#141414] py-3 text-center text-[12px] font-semibold uppercase tracking-[0.12em] text-white transition-transform duration-300 group-hover:translate-y-0">
                      Comprar
                    </span>
                  </a>
                  <div className="mt-3">
                    <h3 className="text-[14px] text-[#3A3A3A]">{p.name}</h3>
                    <div className="mt-1.5 flex items-center gap-2">
                      {p.old && <span className="text-[13px] text-[#A9A9A9] line-through">{p.old}</span>}
                      <span className={`text-[16px] font-bold ${p.off ? "text-[#E4002B]" : "text-[#141414]"}`}>{p.price}</span>
                    </div>
                    <p className="mt-0.5 text-[12px] text-[#8A8A8A]">{p.parcela}</p>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </section>

        {/* ===================== COLEÇÃO (banners) ===================== */}
        <section id="novidades" className="mx-auto max-w-[1320px] px-5 py-8">
          <div className="grid gap-4 md:grid-cols-2">
            {[
              { eyebrow: "Denim Collection", title: "O jeans que\ncombina com tudo", cta: "Explorar denim" },
              { eyebrow: "Alfaiataria", title: "Elegância para\no dia a dia", cta: "Ver alfaiataria" },
            ].map((b, i) => (
              <Reveal key={b.eyebrow} delay={i * 0.1}>
                <div className="relative overflow-hidden">
                  <Ph label="foto de coleção aqui" className="aspect-[16/10] w-full" />
                  <div className="absolute inset-0 bg-gradient-to-r from-black/55 via-black/20 to-transparent" />
                  <div className="absolute inset-0 flex flex-col justify-center gap-4 p-8 md:p-12">
                    <span className="text-[12px] font-semibold uppercase tracking-[0.2em] text-[#FF5A5F]">{b.eyebrow}</span>
                    <h3 className="whitespace-pre-line font-display text-[clamp(1.8rem,3.2vw,2.6rem)] font-bold leading-[1.05] text-white">{b.title}</h3>
                    <a href="#produtos" className="mt-2 inline-flex w-fit bg-white px-7 py-3 text-[12px] font-semibold uppercase tracking-[0.12em] text-[#141414] transition-colors hover:bg-[#E4002B] hover:text-white">
                      {b.cta}
                    </a>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </section>

        {/* ===================== BENEFÍCIOS ===================== */}
        <section className="border-y border-[#ECEAE6] bg-[#F6F5F3]">
          <div className="mx-auto grid max-w-[1320px] grid-cols-2 gap-8 px-5 py-12 lg:grid-cols-4">
            {BENEFICIOS.map((b) => (
              <div key={b.title} className="flex items-center gap-4">
                <svg viewBox="0 0 24 24" className="h-8 w-8 flex-shrink-0 text-[#141414]" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round">
                  {BENEF_ICON[b.icon]}
                </svg>
                <div>
                  <div className="text-[14px] font-bold uppercase tracking-wide">{b.title}</div>
                  <div className="text-[13px] text-[#6A6A6A]">{b.desc}</div>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* ===================== NEWSLETTER ===================== */}
        <section className="bg-[#141414] py-20 text-white md:py-24">
          <div className="mx-auto max-w-[640px] px-5 text-center">
            <h2 className="font-display text-[clamp(1.8rem,3.4vw,2.6rem)] font-bold tracking-tight">Entre pra lista Brili</h2>
            <p className="mx-auto mt-4 max-w-md text-[15px] leading-relaxed text-white/70">
              Novidades, lançamentos e ofertas exclusivas antes de todo mundo — e
              10% OFF na primeira compra.
            </p>
            <form onSubmit={submitNews} className="mx-auto mt-8 flex max-w-md flex-col gap-3 sm:flex-row">
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="seu@email.com"
                className="flex-1 border border-white/20 bg-transparent px-5 py-4 text-[15px] text-white outline-none placeholder:text-white/40 focus:border-white"
              />
              <button type="submit" className="bg-white px-8 py-4 text-[13px] font-semibold uppercase tracking-[0.12em] text-[#141414] transition-colors hover:bg-[#E4002B] hover:text-white">
                Assinar
              </button>
            </form>
            {news && <p className="mt-4 text-[13px] text-[#FF9AA0]">{news}</p>}
          </div>
        </section>
      </main>

      {/* ===================== FOOTER ===================== */}
      <footer className="bg-white pt-16">
        <div className="mx-auto max-w-[1320px] px-5">
          <div className="grid gap-10 pb-12 md:grid-cols-[1.4fr_1fr_1fr_1fr]">
            <div>
              <div className="flex items-center gap-2">
                <StoreMark className="h-8 w-8" />
                <span className="text-xl font-extrabold tracking-tight">BRILI</span>
              </div>
              <p className="mt-5 max-w-xs text-[14px] leading-relaxed text-[#6A6A6A]">
                Moda & lifestyle para quem veste a própria atitude. Peças pensadas
                para durar, do básico ao statement.
              </p>
              <div className="mt-6 flex gap-4 text-[13px] font-medium uppercase tracking-wide">
                <a href={INSTAGRAM} target="_blank" rel="noopener noreferrer" className="hover:text-[#E4002B]">Instagram</a>
                <a href={waLink("Olá! Vim pelo site da Brili.")} target="_blank" rel="noopener noreferrer" className="hover:text-[#E4002B]">WhatsApp</a>
              </div>
            </div>

            {[
              { title: "Institucional", links: ["Sobre a Brili", "Nossas lojas", "Trabalhe conosco", "Sustentabilidade"] },
              { title: "Ajuda", links: ["Trocas e devoluções", "Prazos de entrega", "Formas de pagamento", "Central de atendimento"] },
              { title: "Categorias", links: ["Feminino", "Masculino", "Calçados", "Acessórios", "Outlet"] },
            ].map((col) => (
              <div key={col.title}>
                <div className="text-[12px] font-bold uppercase tracking-[0.15em] text-[#141414]">{col.title}</div>
                <ul className="mt-4 space-y-3 text-[14px] text-[#6A6A6A]">
                  {col.links.map((l) => (
                    <li key={l}><a href="#topo" className="hover:text-[#141414]">{l}</a></li>
                  ))}
                </ul>
              </div>
            ))}
          </div>

          <div className="flex flex-col gap-3 border-t border-[#ECEAE6] py-7 text-[12px] text-[#8A8A8A] md:flex-row md:items-center md:justify-between">
            <p>© {new Date().getFullYear()} Brili Store. CNPJ 12.345.678/0001-90.</p>
            <div className="flex flex-wrap items-center gap-2">
              {["Pix", "Visa", "Master", "Elo", "Amex", "Boleto"].map((m) => (
                <span key={m} className="border border-[#E6E4E0] px-2.5 py-1 text-[11px] font-medium text-[#6A6A6A]">{m}</span>
              ))}
            </div>
          </div>
        </div>
      </footer>

      <BriliBadge />
    </div>
  );
}
