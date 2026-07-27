"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { Search, ShoppingBag, Sparkles, ShieldCheck, Truck, RefreshCw } from "lucide-react";
import BriliBadge from "@/components/templates/BriliBadge";

/**
 * Template JOIAS — "Brili Joias" (joalheria contemporânea/delicada).
 * Pegada clara e sofisticada: off-white, muito espaço, acento dourado e
 * títulos em serifada elegante (Cormorant). Storytelling + coleções.
 *
 * Feito em Tailwind (do zero). Conteúdo fictício, porém realista. As fotos são
 * de banco com licença livre (Unsplash), em /public/joias. Por ser demo, a
 * sacola/checkout são decorativos e os CTAs levam ao WhatsApp.
 */

const WHATSAPP = "5585990002233"; // fictício — trocar pelo real do cliente
const waLink = (msg: string) =>
  `https://wa.me/${WHATSAPP}?text=${encodeURIComponent(msg)}`;

const INSTAGRAM = "https://instagram.com/brili.joias";
const SERIF = "font-[family-name:var(--font-cormorant)]";

const NAV = [
  { label: "Coleções", href: "#colecoes" },
  { label: "Anéis", href: "#novidades" },
  { label: "Colares", href: "#novidades" },
  { label: "Brincos", href: "#novidades" },
  { label: "Sobre", href: "#sobre" },
  { label: "Contato", href: "#contato" },
];

const BENEFICIOS = [
  { icon: Sparkles, t: "Ouro 18k & prata 925", d: "matéria-prima nobre" },
  { icon: ShieldCheck, t: "Garantia vitalícia", d: "contra defeitos de fabricação" },
  { icon: Truck, t: "Entrega segura", d: "para todo o Brasil" },
  { icon: RefreshCw, t: "Troca fácil", d: "até 30 dias" },
];

const COLECOES = [
  { nome: "Anéis", img: "/joias/anel-3.jpg" },
  { nome: "Colares", img: "/joias/pendant.jpg" },
  { nome: "Brincos", img: "/joias/brinco.jpg" },
  { nome: "Alianças", img: "/joias/anel-2.jpg" },
];

type Produto = { nome: string; material: string; preco: string; img: string; tag?: string };
const PRODUTOS: Produto[] = [
  { nome: "Anel Solitário", material: "Ouro 18k · zircônia", preco: "R$ 2.490", img: "/joias/anel-1.jpg", tag: "Ícone" },
  { nome: "Par de Alianças", material: "Ouro 18k", preco: "R$ 3.900", img: "/joias/anel-2.jpg" },
  { nome: "Anel Abelha", material: "Banhado a ouro", preco: "R$ 179", img: "/joias/anel-4.jpg", tag: "Novo" },
  { nome: "Brinco Argola Dupla", material: "Prata 925", preco: "R$ 149", img: "/joias/brinco.jpg" },
  { nome: "Brinco Flor de Cristal", material: "Prata 925 · cristais", preco: "R$ 229", img: "/joias/brinco-2.jpg", tag: "Novo" },
  { nome: "Trio de Anéis Finos", material: "Banhado a ouro", preco: "R$ 259", img: "/joias/anel-3.jpg" },
];

const PROCESSO = [
  { n: "01", t: "Criação", d: "Cada peça nasce de um desenho pensado para durar além das tendências." },
  { n: "02", t: "Seleção", d: "Metais nobres e pedras escolhidas uma a uma, com procedência garantida." },
  { n: "03", t: "Feito à mão", d: "Mãos artesãs dão forma, textura e alma a cada detalhe." },
  { n: "04", t: "Acabamento", d: "Polimento e conferência final para chegar impecável até você." },
];

const DEPOIMENTOS = [
  { quote: "Comprei o colar de camadas e uso todos os dias. A delicadeza é exatamente como nas fotos e a qualidade impressiona.", name: "Marina C.", role: "cliente" },
  { quote: "Ganhei o anel solitário no meu pedido de casamento. Atendimento pelo WhatsApp foi um sonho, me ajudaram a escolher tudo.", name: "Letícia R.", role: "cliente" },
  { quote: "As peças chegam numa embalagem linda, dá até dó de abrir. Já é a terceira vez que compro. Vício!", name: "Juliana P.", role: "cliente" },
];

function Reveal({ children, className = "", delay = 0 }: { children: React.ReactNode; className?: string; delay?: number }) {
  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-70px" }}
      transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1], delay }}
    >
      {children}
    </motion.div>
  );
}

/** Marca da Brili nas cores da joalheria: grafite com detalhe dourado. */
function BriliMark({ className = "" }: { className?: string }) {
  const main = "#2A2420";
  const accent = "#B08D57";
  return (
    <svg viewBox="0 0 286 295" fill="none" xmlns="http://www.w3.org/2000/svg" className={className} role="img" aria-label="Brili">
      <path fillRule="evenodd" clipRule="evenodd" d="M31 293.549H71.5C85.4492 291.983 94.2699 284.859 110.5 269.049L280.5 99.5488C287.482 82.0295 286.049 73.0101 276 58.0488L228 11.5488C218.846 3.08773 212.329 0.0685486 196 0.548845H169C153.401 3.26254 146.42 7.42361 136 18.5488L33 122.53V39.5488C35.4757 36.8977 37.5694 36.0454 43 36.0488H83L93.5 46.5488L119 22.0488L103.5 7.04884C99.2054 2.20808 95.8491 0.891234 88.5 0.548845H38C20.5558 3.06422 10.7242 5.20194 0.5 23.5488V279.049C13.2593 290.579 19.941 293.73 31 293.549ZM243 88.5488L71.5 259.049H41.5C34.9028 259.018 33.0617 257.36 33 251.549V168.549L163.5 39.5488L171 36.0488H200.5L205.5 38.0488L243 76.0488V88.5488Z" fill={main} />
      <path d="M118.5 276.049L143.5 249.549L152.5 259.049H202L247 214.549C250.512 206.486 249.777 202.611 247 196.049L222 171.549L247 147.049L276 176.049C288.693 199.974 288.546 212.546 276 233.549L226 282.549C220.106 289.422 215.325 292.182 202 293.549H143.5C134.494 291.578 128.774 286.165 118.5 276.049Z" fill={main} />
      <path d="M93.4999 192.53V122.53L57.9999 158.53V197.53C57.7676 206.856 59.9999 207.03 62.9999 211.03C65.9999 215.03 84 233.03 84 233.03L108.5 207.03L93.4999 192.53Z" fill={accent} />
      <path d="M155.5 61.0488L133 85.5488L148 102.549V168.549L182.5 132.549V102.549C182.593 91.4482 181.81 87.1066 179 82.5488L155.5 61.0488Z" fill={accent} />
    </svg>
  );
}

export default function JoiasSite() {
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
    setNews("Bem-vinda! Você entrou na nossa lista. ✨");
    setEmail("");
  };

  return (
    <div className="min-h-screen bg-[#FBF9F6] font-sans text-[#2A2420] antialiased">
      {/* ===================== ANÚNCIO ===================== */}
      <div className="bg-[#2A2420] text-center text-[12px] tracking-wide text-[#EFE7DB]">
        <div className="mx-auto max-w-[1280px] px-6 py-2.5">
          Frete grátis acima de R$ 250 · Parcele em até 6x sem juros · Peças em <span className="text-[#D9B87E]">ouro 18k e prata 925</span>
        </div>
      </div>

      {/* ===================== HEADER ===================== */}
      <header className="sticky top-0 z-40 border-b border-[#E8E1D8] bg-[#FBF9F6]/95 backdrop-blur">
        <div className="mx-auto flex h-[72px] max-w-[1280px] items-center justify-between px-6">
          <a href="#topo" className="flex items-center gap-2.5" aria-label="Brili Joias">
            <BriliMark className="h-8 w-8" />
            <span className="text-lg tracking-tight">
              <span className="font-semibold">Brili</span> <span className="font-light text-[#8C8177]">Joias</span>
            </span>
          </a>

          <nav className="hidden items-center gap-8 lg:flex">
            {NAV.map((n) => (
              <a key={n.label} href={n.href} className="text-[13px] uppercase tracking-[0.12em] text-[#5C544C] transition-colors hover:text-[#B08D57]">
                {n.label}
              </a>
            ))}
          </nav>

          <div className="flex items-center gap-4">
            <button aria-label="Buscar" className="text-[#2A2420] transition-colors hover:text-[#B08D57]">
              <Search className="h-[21px] w-[21px]" strokeWidth={1.5} />
            </button>
            <a href={waLink("Olá! Vim pelo site da Brili Joias e quero ajuda com um pedido.")} target="_blank" rel="noopener noreferrer" aria-label="Sacola" className="relative text-[#2A2420] transition-colors hover:text-[#B08D57]">
              <ShoppingBag className="h-[21px] w-[21px]" strokeWidth={1.5} />
              <span className="absolute -right-1.5 -top-1.5 flex h-4 w-4 items-center justify-center rounded-full bg-[#B08D57] text-[10px] font-bold text-white">1</span>
            </a>
            <button onClick={() => setMenuOpen(true)} aria-label="Abrir menu" className="lg:hidden">
              <svg viewBox="0 0 24 24" className="h-6 w-6" fill="none" stroke="currentColor" strokeWidth="1.5">
                <path d="M4 7h16M4 12h16M4 17h16" strokeLinecap="round" />
              </svg>
            </button>
          </div>
        </div>
      </header>

      {menuOpen && (
        <div className="fixed inset-0 z-[70] bg-[#FBF9F6] lg:hidden">
          <div className="flex h-[72px] items-center justify-between border-b border-[#E8E1D8] px-6">
            <span className="flex items-center gap-2.5">
              <BriliMark className="h-8 w-8" />
              <span className="text-lg"><span className="font-semibold">Brili</span> <span className="font-light text-[#8C8177]">Joias</span></span>
            </span>
            <button onClick={() => setMenuOpen(false)} aria-label="Fechar menu">
              <svg viewBox="0 0 24 24" className="h-6 w-6" fill="none" stroke="currentColor" strokeWidth="1.5">
                <path d="M6 6l12 12M18 6L6 18" strokeLinecap="round" />
              </svg>
            </button>
          </div>
          <nav className="flex flex-col px-6">
            {NAV.map((n) => (
              <a key={n.label} href={n.href} onClick={() => setMenuOpen(false)} className={`${SERIF} border-b border-[#EDE6DC] py-4 text-2xl`}>
                {n.label}
              </a>
            ))}
          </nav>
        </div>
      )}

      <main id="topo">
        {/* ===================== HERO ===================== */}
        <section className="mx-auto grid max-w-[1280px] items-center gap-10 px-6 py-14 lg:grid-cols-2 lg:gap-16 lg:py-20">
          <Reveal>
            <span className="text-[12px] uppercase tracking-[0.3em] text-[#B08D57]">Nova coleção · Aura</span>
            <h1 className={`${SERIF} mt-6 text-[clamp(2.8rem,6vw,4.8rem)] font-medium leading-[1.02]`}>
              A delicadeza
              <br />
              que combina
              <br />
              <span className="italic text-[#B08D57]">com você.</span>
            </h1>
            <p className="mt-7 max-w-md text-[16.5px] leading-relaxed text-[#6B6259]">
              Joias feitas à mão para acompanhar os seus dias e guardar as suas
              histórias. Peças atemporais em ouro 18k e prata 925.
            </p>
            <div className="mt-9 flex flex-wrap gap-4">
              <a href="#colecoes" className="bg-[#2A2420] px-8 py-4 text-[12.5px] font-medium uppercase tracking-[0.14em] text-white transition-colors hover:bg-[#B08D57]">
                Ver coleções
              </a>
              <a href={waLink("Olá! Gostaria de ajuda para escolher uma joia.")} target="_blank" rel="noopener noreferrer" className="border border-[#2A2420] px-8 py-4 text-[12.5px] font-medium uppercase tracking-[0.14em] transition-colors hover:bg-[#2A2420] hover:text-white">
                Falar no WhatsApp
              </a>
            </div>
          </Reveal>
          <Reveal delay={0.1}>
            <img src="/joias/pendant.jpg" alt="Modelo usando colares delicados em camadas" className="aspect-[4/5] w-full object-cover" />
          </Reveal>
        </section>

        {/* ===================== BENEFÍCIOS ===================== */}
        <section className="border-y border-[#E8E1D8] bg-[#F4EFE9]">
          <div className="mx-auto grid max-w-[1280px] grid-cols-2 gap-6 px-6 py-10 lg:grid-cols-4">
            {BENEFICIOS.map((b) => (
              <div key={b.t} className="flex items-center gap-3.5">
                <b.icon className="h-6 w-6 flex-shrink-0 text-[#B08D57]" strokeWidth={1.4} />
                <div>
                  <div className="text-[13.5px] font-semibold">{b.t}</div>
                  <div className="text-[12.5px] text-[#8C8177]">{b.d}</div>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* ===================== COLEÇÕES ===================== */}
        <section id="colecoes" className="mx-auto max-w-[1280px] px-6 py-20 md:py-28">
          <Reveal className="mb-12 text-center">
            <span className="text-[12px] uppercase tracking-[0.3em] text-[#B08D57]">Coleções</span>
            <h2 className={`${SERIF} mx-auto mt-4 max-w-xl text-[clamp(2rem,4vw,3.2rem)] font-medium leading-[1.1]`}>
              Encontre o seu brilho
            </h2>
          </Reveal>
          <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
            {COLECOES.map((c, i) => (
              <Reveal key={c.nome} delay={(i % 4) * 0.06}>
                <a href="#novidades" className="group block">
                  <div className="overflow-hidden">
                    <img loading="lazy" decoding="async" src={c.img} alt={c.nome} className="aspect-[3/4] w-full object-cover transition-transform duration-700 group-hover:scale-105" />
                  </div>
                  <div className="mt-4 flex items-center justify-between">
                    <span className={`${SERIF} text-xl`}>{c.nome}</span>
                    <span className="text-[12px] uppercase tracking-[0.14em] text-[#B08D57] transition-transform duration-300 group-hover:translate-x-1">Explorar →</span>
                  </div>
                </a>
              </Reveal>
            ))}
          </div>
        </section>

        {/* ===================== NOVIDADES (produtos) ===================== */}
        <section id="novidades" className="bg-[#F4EFE9] py-20 md:py-28">
          <div className="mx-auto max-w-[1280px] px-6">
            <Reveal className="mb-12 flex items-end justify-between">
              <div>
                <span className="text-[12px] uppercase tracking-[0.3em] text-[#B08D57]">Novidades</span>
                <h2 className={`${SERIF} mt-4 text-[clamp(2rem,4vw,3.2rem)] font-medium leading-[1.1]`}>Peças que amamos</h2>
              </div>
              <a href={waLink("Olá! Quero ver o catálogo completo de joias.")} target="_blank" rel="noopener noreferrer" className="hidden text-[13px] uppercase tracking-[0.12em] text-[#5C544C] hover:text-[#B08D57] sm:inline">
                Ver catálogo →
              </a>
            </Reveal>
            <div className="grid grid-cols-2 gap-x-4 gap-y-10 md:grid-cols-3 lg:grid-cols-3">
              {PRODUTOS.map((p, i) => (
                <Reveal key={p.nome} delay={(i % 3) * 0.05}>
                  <div className="group">
                    <a href={waLink(`Olá! Tenho interesse na joia: ${p.nome} (${p.material}).`)} target="_blank" rel="noopener noreferrer" className="relative block overflow-hidden bg-white">
                      <img loading="lazy" decoding="async" src={p.img} alt={p.nome} className="aspect-square w-full object-cover transition-transform duration-700 group-hover:scale-105" />
                      {p.tag && (
                        <span className="absolute left-3 top-3 bg-[#2A2420] px-2.5 py-1 text-[10px] font-semibold uppercase tracking-wide text-white">{p.tag}</span>
                      )}
                      <span className="absolute inset-x-0 bottom-0 translate-y-full bg-[#2A2420] py-3 text-center text-[11.5px] font-medium uppercase tracking-[0.14em] text-white transition-transform duration-300 group-hover:translate-y-0">
                        Tenho interesse
                      </span>
                    </a>
                    <div className="mt-4">
                      <h3 className={`${SERIF} text-[19px] leading-tight`}>{p.nome}</h3>
                      <p className="mt-0.5 text-[12.5px] text-[#8C8177]">{p.material}</p>
                      <p className="mt-1.5 text-[15px] font-medium text-[#2A2420]">{p.preco}</p>
                    </div>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        {/* ===================== SOBRE / HISTÓRIA ===================== */}
        <section id="sobre" className="mx-auto grid max-w-[1280px] items-center gap-14 px-6 py-20 md:py-28 lg:grid-cols-2 lg:gap-20">
          <Reveal>
            <img loading="lazy" decoding="async" src="/joias/anel-4.jpg" alt="Anel delicado sobre linho" className="aspect-[4/5] w-full object-cover" />
          </Reveal>
          <Reveal delay={0.1}>
            <span className="text-[12px] uppercase tracking-[0.3em] text-[#B08D57]">Nossa história</span>
            <h2 className={`${SERIF} mt-4 text-[clamp(2rem,4vw,3.2rem)] font-medium leading-[1.1]`}>
              Feitas à mão,
              <br />
              feitas para durar.
            </h2>
            <p className="mt-7 text-[16.5px] leading-relaxed text-[#6B6259]">
              A Brili Joias nasceu do amor por pequenos detalhes. Cada peça é
              pensada e finalizada à mão, com metais nobres e um cuidado que se
              sente ao toque — para durar por gerações.
            </p>
            <p className="mt-4 text-[16.5px] leading-relaxed text-[#6B6259]">
              Acreditamos que joia boa não é a mais cara, é aquela que tem
              significado e combina com quem você é.
            </p>
            <div className="mt-9 grid grid-cols-3 gap-6 border-t border-[#E8E1D8] pt-8">
              {[
                { v: "+8 mil", l: "clientes felizes" },
                { v: "10 anos", l: "de história" },
                { v: "4,9", l: "avaliação média" },
              ].map((s) => (
                <div key={s.l}>
                  <div className={`${SERIF} text-3xl font-medium text-[#B08D57]`}>{s.v}</div>
                  <div className="mt-1 text-[12px] uppercase tracking-[0.12em] text-[#8C8177]">{s.l}</div>
                </div>
              ))}
            </div>
          </Reveal>
        </section>

        {/* ===================== PROCESSO ===================== */}
        <section className="border-y border-[#E8E1D8] bg-[#2A2420] py-20 text-[#EFE7DB] md:py-28">
          <div className="mx-auto max-w-[1280px] px-6">
            <Reveal className="mb-14 text-center">
              <span className="text-[12px] uppercase tracking-[0.3em] text-[#D9B87E]">Como fazemos</span>
              <h2 className={`${SERIF} mx-auto mt-4 max-w-xl text-[clamp(2rem,4vw,3.2rem)] font-medium leading-[1.1] text-white`}>
                Do desenho ao seu colo
              </h2>
            </Reveal>
            <div className="grid gap-10 md:grid-cols-4">
              {PROCESSO.map((s, i) => (
                <Reveal key={s.n} delay={i * 0.08}>
                  <div className="border-t border-white/15 pt-6">
                    <span className={`${SERIF} text-4xl font-medium text-[#D9B87E]`}>{s.n}</span>
                    <h3 className="mt-4 text-lg font-medium text-white">{s.t}</h3>
                    <p className="mt-2 text-[14px] leading-relaxed text-[#B9AE9E]">{s.d}</p>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        {/* ===================== DEPOIMENTOS ===================== */}
        <section className="mx-auto max-w-[1280px] px-6 py-20 md:py-28">
          <Reveal className="mb-12 text-center">
            <span className="text-[12px] uppercase tracking-[0.3em] text-[#B08D57]">Quem usa, ama</span>
            <h2 className={`${SERIF} mx-auto mt-4 max-w-xl text-[clamp(2rem,4vw,3.2rem)] font-medium leading-[1.1]`}>Histórias que brilham</h2>
          </Reveal>
          <div className="grid gap-8 md:grid-cols-3">
            {DEPOIMENTOS.map((d, i) => (
              <Reveal key={d.name} delay={(i % 3) * 0.08}>
                <figure className="flex h-full flex-col border border-[#E8E1D8] bg-white p-8">
                  <div className="text-[#B08D57]">{"★★★★★"}</div>
                  <blockquote className="mt-4 flex-1 text-[15.5px] leading-relaxed text-[#4A423B]">“{d.quote}”</blockquote>
                  <figcaption className="mt-6 border-t border-[#E8E1D8] pt-4">
                    <div className="font-semibold">{d.name}</div>
                    <div className="text-[13px] text-[#8C8177]">{d.role}</div>
                  </figcaption>
                </figure>
              </Reveal>
            ))}
          </div>
        </section>

        {/* ===================== INSTAGRAM ===================== */}
        <section className="mx-auto max-w-[1280px] px-6 pb-20 md:pb-28">
          <Reveal className="mb-8 text-center">
            <a href={INSTAGRAM} target="_blank" rel="noopener noreferrer" className={`${SERIF} text-2xl hover:text-[#B08D57]`}>@brili.joias</a>
            <p className="mt-1 text-[13px] uppercase tracking-[0.16em] text-[#8C8177]">Siga e inspire-se</p>
          </Reveal>
          <div className="grid grid-cols-3 gap-2 md:grid-cols-6">
            {["/joias/anel-1.jpg", "/joias/pendant.jpg", "/joias/brinco.jpg", "/joias/anel-3.jpg", "/joias/brinco-2.jpg", "/joias/anel-2.jpg"].map((src, i) => (
              <a key={i} href={INSTAGRAM} target="_blank" rel="noopener noreferrer" className="group block overflow-hidden">
                <img loading="lazy" decoding="async" src={src} alt="Publicação no Instagram" className="aspect-square w-full object-cover transition-transform duration-700 group-hover:scale-110" />
              </a>
            ))}
          </div>
        </section>

        {/* ===================== NEWSLETTER ===================== */}
        <section className="bg-[#F4EFE9] py-20 md:py-24">
          <div className="mx-auto max-w-[620px] px-6 text-center">
            <h2 className={`${SERIF} text-[clamp(1.9rem,3.6vw,2.8rem)] font-medium leading-[1.1]`}>Entre para o clube Brili</h2>
            <p className="mx-auto mt-4 max-w-md text-[15px] leading-relaxed text-[#6B6259]">
              Lançamentos, bastidores do ateliê e um mimo especial na primeira compra.
            </p>
            <form onSubmit={submitNews} className="mx-auto mt-8 flex max-w-md flex-col gap-3 sm:flex-row">
              <input type="email" value={email} onChange={(e) => setEmail(e.target.value)} placeholder="seu@email.com" className="flex-1 border border-[#D8CFC2] bg-white px-5 py-4 text-[15px] outline-none focus:border-[#B08D57]" />
              <button type="submit" className="bg-[#2A2420] px-8 py-4 text-[12.5px] font-medium uppercase tracking-[0.14em] text-white transition-colors hover:bg-[#B08D57]">
                Quero receber
              </button>
            </form>
            {news && <p className="mt-4 text-[13px] text-[#B08D57]">{news}</p>}
          </div>
        </section>
      </main>

      {/* ===================== FOOTER ===================== */}
      <footer id="contato" className="bg-[#FBF9F6] pt-16">
        <div className="mx-auto max-w-[1280px] px-6">
          <div className="grid gap-10 pb-12 md:grid-cols-[1.4fr_1fr_1fr_1fr]">
            <div>
              <div className="flex items-center gap-2.5">
                <BriliMark className="h-8 w-8" />
                <span className="text-lg"><span className="font-semibold">Brili</span> <span className="font-light text-[#8C8177]">Joias</span></span>
              </div>
              <p className="mt-5 max-w-xs text-[14px] leading-relaxed text-[#8C8177]">
                Joalheria contemporânea feita à mão. Peças em ouro 18k e prata 925
                para durar por gerações.
              </p>
              <div className="mt-6 flex gap-4 text-[13px] uppercase tracking-wide">
                <a href={INSTAGRAM} target="_blank" rel="noopener noreferrer" className="hover:text-[#B08D57]">Instagram</a>
                <a href={waLink("Olá! Vim pelo site da Brili Joias.")} target="_blank" rel="noopener noreferrer" className="hover:text-[#B08D57]">WhatsApp</a>
              </div>
            </div>
            {[
              { title: "Coleções", links: ["Anéis", "Colares", "Brincos", "Alianças", "Pulseiras"] },
              { title: "Ajuda", links: ["Guia de tamanhos", "Cuidados com a joia", "Trocas e devoluções", "Frete e prazos"] },
              { title: "A marca", links: ["Sobre a Brili", "Nosso ateliê", "Sustentabilidade", "Contato"] },
            ].map((col) => (
              <div key={col.title}>
                <div className="text-[12px] font-semibold uppercase tracking-[0.15em]">{col.title}</div>
                <ul className="mt-4 space-y-3 text-[14px] text-[#8C8177]">
                  {col.links.map((l) => (
                    <li key={l}><a href="#topo" className="hover:text-[#2A2420]">{l}</a></li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
          <div className="flex flex-col gap-3 border-t border-[#E8E1D8] py-7 text-[12px] text-[#8C8177] md:flex-row md:items-center md:justify-between">
            <p>© {new Date().getFullYear()} Brili Joias. CNPJ 12.345.678/0001-90.</p>
            <div className="flex flex-wrap items-center gap-2">
              {["Pix", "Visa", "Master", "Elo", "Boleto"].map((m) => (
                <span key={m} className="border border-[#E0D8CC] px-2.5 py-1 text-[11px] text-[#8C8177]">{m}</span>
              ))}
            </div>
          </div>
        </div>
      </footer>

      <BriliBadge />
    </div>
  );
}
