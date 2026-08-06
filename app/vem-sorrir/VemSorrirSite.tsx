"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { Heart, Award, Sparkles, ShieldCheck, Smile, Stethoscope, Wrench, Sun, Baby, Star, Clock, Phone, MapPin, Instagram, Camera } from "lucide-react";

/**
 * Site (MVP) da Clínica Vem Sorrir — odontologia humanizada.
 * Isolado em app/vem-sorrir. Estética DELICADA: serifada Cormorant nos títulos,
 * magenta da marca como acento, muito rosa-claro e branco, traços finos.
 *
 * Logo oficial: coloque o arquivo em /public/vem-sorrir/logo.png — o header e
 * o rodapé usam ele automaticamente (com um selo provisório como fallback).
 * WhatsApp/Instagram reais; endereço, horário e fotos de sorriso/infantil são
 * placeholder para a clínica substituir.
 */

const WHATSAPP = "5585989820404"; // confirmar (o link do perfil tinha um 0 a mais)
const waLink = (msg: string) => `https://wa.me/${WHATSAPP}?text=${encodeURIComponent(msg)}`;
const FONE_DISPLAY = "(85) 98982-0404";
const INSTAGRAM = "https://instagram.com/clinicavemsorrirof";
const SERIF = "font-[family-name:var(--font-vs-display)]";

const NAV = [
  { label: "Tratamentos", href: "#tratamentos" },
  { label: "A clínica", href: "#sobre" },
  { label: "Depoimentos", href: "#depoimentos" },
  { label: "Contato", href: "#contato" },
];

const DIFERENCIAIS = [
  { icon: Heart, t: "Atendimento humanizado", d: "Cuidado, escuta e acolhimento do começo ao fim." },
  { icon: Award, t: "Equipe especializada", d: "Profissionais dedicados a cada tipo de tratamento." },
  { icon: Sparkles, t: "Tecnologia moderna", d: "Estrutura e equipamentos para resultados precisos." },
  { icon: ShieldCheck, t: "Segurança e conforto", d: "Ambiente higienizado e pensado para você relaxar." },
];

const TRATAMENTOS = [
  { icon: Sparkles, nome: "Facetas", d: "Desenho de sorriso com naturalidade e harmonia." },
  { icon: Smile, nome: "Próteses", d: "Recupere a função e a estética do seu sorriso." },
  { icon: Stethoscope, nome: "Clínica geral", d: "Prevenção, limpeza e cuidado de rotina." },
  { icon: Wrench, nome: "Restaurações", d: "Tratamento de cáries com acabamento invisível." },
  { icon: Sun, nome: "Clareamento", d: "Um sorriso mais branco com segurança." },
  { icon: Baby, nome: "Odontopediatria", d: "Atendimento infantil leve e sem medo." },
];

const STATS = [
  { v: "+10 anos", l: "cuidando de sorrisos" },
  { v: "+5 mil", l: "sorrisos transformados" },
  { v: "4,9 ★", l: "avaliação dos pacientes" },
];

const DEPOIMENTOS = [
  { quote: "Tinha pavor de dentista e aqui me senti acolhida do início ao fim. Minhas facetas ficaram perfeitas!", name: "Amanda R." },
  { quote: "Atendimento humano de verdade. Explicaram cada etapa com calma e o resultado superou minha expectativa.", name: "Carlos M." },
  { quote: "Levo meus filhos e eles adoram ir! A equipe de odontopediatria é maravilhosa com as crianças.", name: "Juliana P." },
];

function Reveal({ children, className = "", delay = 0 }: { children: React.ReactNode; className?: string; delay?: number }) {
  return (
    <motion.div className={className} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, margin: "-70px" }} transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1], delay }}>
      {children}
    </motion.div>
  );
}

/** Selo provisório (dente) — só aparece se a logo oficial não estiver no /public. */
function ToothMark({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={className} fill="currentColor" aria-hidden="true">
      <path d="M12 3c-2 0-2.5-1-4.2-1C5.7 2 4 3.6 4 6.2c0 2 .5 3.6.9 5.5.4 1.7.5 3.8 1.1 5.4.4 1.2 1.8 1.2 2.2 0 .5-1.4.7-3.1 1.1-3.9.3-.6 1.1-.6 1.4 0 .4.8.6 2.5 1.1 3.9.4 1.2 1.8 1.2 2.2 0 .6-1.6.7-3.7 1.1-5.4.4-1.9.9-3.5.9-5.5C20 3.6 18.3 2 16.2 2 14.5 2 14 3 12 3z" />
    </svg>
  );
}

/** Logo oficial (public/vem-sorrir/logo.png) com fallback delicado. */
function Logo({ className = "h-12" }: { className?: string }) {
  const [err, setErr] = useState(false);
  if (!err) return <img src="/vem-sorrir/logo.png" alt="Clínica Vem Sorrir" className={`${className} w-auto`} onError={() => setErr(true)} />;
  return (
    <span className="flex items-center gap-2.5">
      <span className="grid h-10 w-10 place-items-center rounded-full bg-[#8E2E6D] text-white"><ToothMark className="h-5 w-5" /></span>
      <span className={`${SERIF} text-2xl font-medium tracking-tight text-[#5A2150]`}>Vem Sorrir</span>
    </span>
  );
}

function Ph({ label, className = "" }: { label: string; className?: string }) {
  return (
    <div className={`flex flex-col items-center justify-center gap-2 bg-[#F5E7EF] text-center text-[#C79ABA] ${className}`}>
      <Camera className="h-7 w-7" strokeWidth={1.3} />
      <span className="px-6 text-[11px] font-semibold uppercase tracking-[0.16em]">{label}</span>
    </div>
  );
}

/* eyebrow delicado com fio */
function Eyebrow({ children, center = false }: { children: React.ReactNode; center?: boolean }) {
  return (
    <span className={`inline-flex items-center gap-3 text-[11px] font-semibold uppercase tracking-[0.24em] text-[#8E2E6D] ${center ? "justify-center" : ""}`}>
      <span className="h-px w-6 bg-[#D8A9C6]" />
      {children}
    </span>
  );
}

export default function VemSorrirSite() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [form, setForm] = useState({ nome: "", email: "", telefone: "", tratamento: "", mensagem: "", website: "" });
  const [enviado, setEnviado] = useState("");
  const [enviando, setEnviando] = useState(false);
  const [modalQuickOpen, setModalQuickOpen] = useState(false);
  const [quickForm, setQuickForm] = useState({ nome: "", telefone: "", website: "" });
  const [quickEnviando, setQuickEnviando] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 16);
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

  const submitQuickForm = async (e: React.FormEvent) => {
    e.preventDefault();
    if (quickForm.nome.trim().length < 2 || quickForm.telefone.replace(/\D/g, "").length < 10) {
      alert("Preencha nome e WhatsApp para continuar.");
      return;
    }

    setQuickEnviando(true);

    try {
      const fd = new FormData();
      fd.append("key", "5YVjEEbE2cfpn8fi8ji1r80_hIg3FCzR");
      fd.append("full_name", quickForm.nome);
      fd.append("phone", quickForm.telefone.replace(/\D/g, ""));
      fd.append("message", "Contato via botão flutuante de WhatsApp");
      fd.append("website", quickForm.website);

      console.log("📤 Enviando lead rápido ao CRM:", { full_name: quickForm.nome, phone: quickForm.telefone.replace(/\D/g, "") });

      const res = await fetch("https://basecrm.up.railway.app/api/leads/capture/", {
        method: "POST",
        body: fd,
      });

      const data = await res.json();
      console.log("📨 Resposta CRM:", { status: res.status, data });

      if (!res.ok) throw new Error(`CRM error: ${JSON.stringify(data)}`);

      console.log("✅ Lead capturado! Abrindo WhatsApp...");

      // Abrir WhatsApp após sucesso
      const waMsg = `Olá! Gostaria de agendar uma avaliação na Clínica Vem Sorrir.\n\n*Nome:* ${quickForm.nome}\n*WhatsApp:* ${quickForm.telefone}`;
      window.open(waLink(waMsg), "_blank", "noopener");

      setModalQuickOpen(false);
      setQuickForm({ nome: "", telefone: "", website: "" });
    } catch (e) {
      console.error("❌ Erro ao capturar lead:", e);
      alert("Não foi possível capturar o lead, mas pode continuar pelo WhatsApp.");
      setModalQuickOpen(false);
    } finally {
      setQuickEnviando(false);
    }
  };

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (form.nome.trim().length < 2 || form.telefone.replace(/\D/g, "").length < 10) {
      setEnviado("Preencha nome e WhatsApp para agendar.");
      return;
    }

    setEnviando(true);
    setEnviado("");

    try {
      // Enviar ao CRM
      const fd = new FormData();
      fd.append("key", "5YVjEEbE2cfpn8fi8ji1r80_hIg3FCzR");
      fd.append("full_name", form.nome);
      form.email && fd.append("email", form.email);
      fd.append("phone", form.telefone.replace(/\D/g, "")); // Apenas dígitos
      form.tratamento && fd.append("message", `Interesse: ${form.tratamento}. ${form.mensagem || ""}`);
      form.mensagem && !form.tratamento && fd.append("message", form.mensagem);
      fd.append("website", form.website);

      console.log("📤 Enviando ao CRM:", {
        full_name: form.nome,
        phone: form.telefone.replace(/\D/g, ""),
        message: form.tratamento || form.mensagem,
      });

      const res = await fetch("https://basecrm.up.railway.app/api/leads/capture/", {
        method: "POST",
        body: fd,
      });

      const data = await res.json();
      console.log("📨 Resposta CRM:", { status: res.status, data });

      if (!res.ok) throw new Error(`CRM error: ${JSON.stringify(data)}`);

      setEnviado("✓ Lead capturado! Abrindo WhatsApp...");

      // Abrir WhatsApp após sucesso
      setTimeout(() => {
        const linhas = [
          "Olá! Gostaria de agendar uma avaliação na Clínica Vem Sorrir.",
          "",
          `*Nome:* ${form.nome}`,
          `*WhatsApp:* ${form.telefone}`,
          form.tratamento ? `*Interesse:* ${form.tratamento}` : "",
          form.mensagem ? `*Mensagem:* ${form.mensagem}` : "",
        ].filter(Boolean);
        window.open(waLink(linhas.join("\n")), "_blank", "noopener");
        setForm({ nome: "", email: "", telefone: "", tratamento: "", mensagem: "", website: "" });
        setEnviado("");
      }, 1000);
    } catch (e) {
      console.error("❌ Erro ao capturar lead:", e);
      setEnviado("Não foi possível capturar o lead, mas pode tentar abrir o WhatsApp manualmente.");
    } finally {
      setEnviando(false);
    }
  };

  const btnPrimary =
    "inline-flex items-center justify-center rounded-full bg-[#8E2E6D] px-8 py-3.5 text-[13px] font-semibold tracking-wide text-white transition-colors hover:bg-[#7A2760]";
  const btnOutline =
    "inline-flex items-center justify-center rounded-full border border-[#8E2E6D]/40 px-8 py-3.5 text-[13px] font-semibold tracking-wide text-[#8E2E6D] transition-colors hover:bg-[#8E2E6D]/[0.06]";

  return (
    <div className="min-h-screen bg-white font-[family-name:var(--font-vs-body)] font-light text-[#4A3D46] antialiased">
      {/* ===================== TOP BAR ===================== */}
      <div className="bg-[#5A2150] text-center text-[12px] tracking-wide text-[#EDD3E3]">
        <div className="mx-auto max-w-[1180px] px-4 py-2">
          Transformando sorrisos com excelência · atendimento humanizado
        </div>
      </div>

      {/* ===================== HEADER ===================== */}
      <header className={`sticky top-0 z-40 transition-colors duration-300 ${scrolled ? "border-b border-[#F0E4EC] bg-white/90 backdrop-blur" : "bg-transparent"}`}>
        <div className="mx-auto flex h-[76px] max-w-[1180px] items-center justify-between px-5">
          <a href="#topo" aria-label="Clínica Vem Sorrir"><Logo className="h-12" /></a>
          <nav className="hidden items-center gap-9 lg:flex">
            {NAV.map((n) => (
              <a key={n.href} href={n.href} className="text-[14px] tracking-wide text-[#6A5B66] transition-colors hover:text-[#8E2E6D]">{n.label}</a>
            ))}
          </nav>
          <div className="hidden lg:block">
            <a href={waLink("Olá! Gostaria de agendar uma avaliação.")} target="_blank" rel="noopener noreferrer" className={btnPrimary}>Agendar avaliação</a>
          </div>
          <button onClick={() => setMenuOpen(true)} aria-label="Abrir menu" className="text-[#5A2150] lg:hidden">
            <svg viewBox="0 0 24 24" className="h-7 w-7" fill="none" stroke="currentColor" strokeWidth="1.5"><path d="M4 7h16M4 12h16M4 17h16" strokeLinecap="round" /></svg>
          </button>
        </div>
      </header>

      {menuOpen && (
        <div className="fixed inset-0 z-[70] bg-white lg:hidden">
          <div className="flex h-[76px] items-center justify-between px-5"><Logo className="h-11" /><button onClick={() => setMenuOpen(false)} aria-label="Fechar menu" className="text-[#5A2150]"><svg viewBox="0 0 24 24" className="h-7 w-7" fill="none" stroke="currentColor" strokeWidth="1.5"><path d="M6 6l12 12M18 6L6 18" strokeLinecap="round" /></svg></button></div>
          <nav className="flex flex-col px-5">
            {NAV.map((n) => (
              <a key={n.href} href={n.href} onClick={() => setMenuOpen(false)} className={`${SERIF} border-b border-[#F2E6EE] py-4 text-3xl text-[#5A2150]`}>{n.label}</a>
            ))}
            <a href={waLink("Olá! Gostaria de agendar uma avaliação.")} target="_blank" rel="noopener noreferrer" onClick={() => setMenuOpen(false)} className={`${btnPrimary} mt-8`}>Agendar avaliação</a>
          </nav>
        </div>
      )}

      <main id="topo">
        {/* ===================== HERO ===================== */}
        <section className="relative isolate overflow-hidden bg-[#FCF6FA]">
          <div aria-hidden className="pointer-events-none absolute -left-24 top-0 -z-10 h-[420px] w-[420px] rounded-full bg-[#8E2E6D]/[0.06] blur-[120px]" />
          <div className="mx-auto grid max-w-[1180px] items-center gap-14 px-5 py-16 lg:grid-cols-2 lg:py-24">
            <Reveal>
              <Eyebrow>Odontologia humanizada</Eyebrow>
              <h1 className={`${SERIF} mt-6 text-[clamp(2.8rem,6vw,4.8rem)] font-medium leading-[1.02] text-[#3E2038]`}>
                Transformando sorrisos com <span className="italic text-[#8E2E6D]">excelência</span>.
              </h1>
              <p className="mt-7 max-w-md text-[17px] leading-relaxed text-[#6A5B66]">
                Facetas, próteses, clínica geral e muito mais — com um cuidado
                delicado, acolhedor e especializado, pertinho de você.
              </p>
              <div className="mt-10 flex flex-wrap gap-3">
                <a href="#agendar" className={btnPrimary}>Agendar avaliação</a>
                <a href="#tratamentos" className={btnOutline}>Ver tratamentos</a>
              </div>
              <div className="mt-9 flex items-center gap-3 text-[14px] text-[#8A7E88]">
                <span className="flex text-[#D9A441]">{[0, 1, 2, 3, 4].map((i) => <Star key={i} className="h-4 w-4 fill-current" />)}</span>
                Pacientes que amam sorrir
              </div>
            </Reveal>

            <Reveal delay={0.1}>
              <div className="relative">
                <img src="/vem-sorrir/imagem das doutoras.png" alt="Equipe da Clínica Vem Sorrir" className="aspect-[4/5] w-full rounded-[2rem] object-cover shadow-[0_30px_60px_-30px_rgba(142,46,109,0.35)]" />
                <div className="absolute -bottom-6 -left-6 hidden rounded-2xl border border-[#F0E4EC] bg-white px-6 py-4 shadow-lg sm:block">
                  <div className={`${SERIF} text-3xl font-medium text-[#8E2E6D]`}>+5 mil</div>
                  <div className="text-[11px] uppercase tracking-[0.14em] text-[#948A92]">sorrisos transformados</div>
                </div>
              </div>
            </Reveal>
          </div>
        </section>

        {/* ===================== DIFERENCIAIS ===================== */}
        <section className="mx-auto max-w-[1180px] px-5 py-20 md:py-24">
          <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
            {DIFERENCIAIS.map((d, i) => (
              <Reveal key={d.t} delay={(i % 4) * 0.06} className="text-center">
                <span className="mx-auto grid h-16 w-16 place-items-center rounded-full border border-[#8E2E6D]/15 bg-[#F9EFF5] text-[#8E2E6D]"><d.icon className="h-6 w-6" strokeWidth={1.4} /></span>
                <h3 className={`${SERIF} mt-5 text-xl font-medium text-[#3E2038]`}>{d.t}</h3>
                <p className="mt-2 text-[14px] leading-relaxed text-[#8A7E88]">{d.d}</p>
              </Reveal>
            ))}
          </div>
        </section>

        {/* ===================== TRATAMENTOS ===================== */}
        <section id="tratamentos" className="bg-[#FCF6FA] py-20 md:py-28">
          <div className="mx-auto max-w-[1180px] px-5">
            <Reveal className="mx-auto max-w-xl text-center">
              <Eyebrow center>Tratamentos</Eyebrow>
              <h2 className={`${SERIF} mt-4 text-[clamp(2rem,4vw,3.2rem)] font-medium leading-[1.1] text-[#3E2038]`}>Tudo para o seu sorriso</h2>
              <p className="mt-4 text-[16px] leading-relaxed text-[#6A5B66]">Da rotina ao sorriso dos sonhos, com quem entende do assunto.</p>
            </Reveal>
            <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {TRATAMENTOS.map((t, i) => (
                <Reveal key={t.nome} delay={(i % 3) * 0.06}>
                  <div className="group h-full rounded-2xl border border-[#F0E4EC] bg-white p-8 transition-shadow hover:shadow-[0_24px_50px_-30px_rgba(142,46,109,0.35)]">
                    <span className="grid h-12 w-12 place-items-center rounded-full border border-[#8E2E6D]/15 bg-[#F9EFF5] text-[#8E2E6D]"><t.icon className="h-6 w-6" strokeWidth={1.4} /></span>
                    <h3 className={`${SERIF} mt-5 text-2xl font-medium text-[#3E2038]`}>{t.nome}</h3>
                    <p className="mt-2 text-[14.5px] leading-relaxed text-[#8A7E88]">{t.d}</p>
                    <a href={waLink(`Olá! Quero saber mais sobre ${t.nome}.`)} target="_blank" rel="noopener noreferrer" className="mt-5 inline-block text-[12px] font-semibold uppercase tracking-[0.14em] text-[#8E2E6D] opacity-0 transition-opacity group-hover:opacity-100">
                      Saber mais →
                    </a>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        {/* ===================== SOBRE ===================== */}
        <section id="sobre" className="mx-auto grid max-w-[1180px] items-center gap-14 px-5 py-20 md:py-28 lg:grid-cols-2 lg:gap-16">
          <Reveal>
            <img src="/vem-sorrir/sala.jpg" alt="Estrutura da Clínica Vem Sorrir" className="aspect-[4/3] w-full rounded-[2rem] object-cover" />
          </Reveal>
          <Reveal delay={0.1}>
            <Eyebrow>A clínica</Eyebrow>
            <h2 className={`${SERIF} mt-4 text-[clamp(2rem,4vw,3.2rem)] font-medium leading-[1.1] text-[#3E2038]`}>Odontologia que cuida de você</h2>
            <p className="mt-6 text-[16.5px] leading-relaxed text-[#6A5B66]">
              Na Vem Sorrir, cada paciente é tratado com atenção, respeito e
              carinho. Unimos uma equipe especializada a uma estrutura moderna
              para que o seu sorriso receba o melhor cuidado — sem medo e sem
              pressa.
            </p>
            <div className="mt-9 grid grid-cols-3 gap-4 border-t border-[#F0E4EC] pt-8">
              {STATS.map((s) => (
                <div key={s.l}>
                  <div className={`${SERIF} text-3xl font-medium text-[#8E2E6D]`}>{s.v}</div>
                  <div className="mt-1 text-[11px] uppercase tracking-[0.12em] text-[#948A92]">{s.l}</div>
                </div>
              ))}
            </div>
          </Reveal>
        </section>

        {/* ===================== FACETAS ===================== */}
        <section className="bg-[#FCF6FA] py-20 md:py-28">
          <div className="mx-auto max-w-[1180px] px-5">
            <Reveal className="mx-auto max-w-xl text-center">
              <Eyebrow center>Facetas & desenho de sorriso</Eyebrow>
              <h2 className={`${SERIF} mt-4 text-[clamp(2rem,4vw,3.2rem)] font-medium leading-[1.1] text-[#3E2038]`}>O sorriso que você sempre quis</h2>
              <p className="mt-4 text-[16px] leading-relaxed text-[#6A5B66]">Resultados naturais, planejados de acordo com o seu rosto.</p>
            </Reveal>
            <div className="mt-14 grid gap-6 md:grid-cols-2">
              {["Antes", "Depois"].map((etapa) => (
                <Reveal key={etapa}>
                  <div className="relative overflow-hidden rounded-[2rem]">
                    <Ph label={`foto ${etapa.toLowerCase()} aqui`} className="aspect-[4/3] w-full" />
                    <span className="absolute left-4 top-4 rounded-full bg-white/90 px-4 py-1 text-[11px] font-semibold uppercase tracking-[0.14em] text-[#8E2E6D] backdrop-blur">{etapa}</span>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        {/* ===================== ESTRUTURA (cadeira roxa) ===================== */}
        <section className="mx-auto grid max-w-[1180px] items-center gap-14 px-5 py-20 md:py-28 lg:grid-cols-2 lg:gap-16">
          <Reveal delay={0.1} className="order-2 lg:order-1">
            <Eyebrow>Estrutura & conforto</Eyebrow>
            <h2 className={`${SERIF} mt-4 text-[clamp(2rem,4vw,3.2rem)] font-medium leading-[1.1] text-[#3E2038]`}>Um ambiente feito para relaxar</h2>
            <p className="mt-6 text-[16.5px] leading-relaxed text-[#6A5B66]">
              Consultórios equipados, higienizados e acolhedores. Aqui, ir ao
              dentista deixa de ser um problema e vira uma experiência tranquila —
              do primeiro contato ao seu novo sorriso.
            </p>
            <ul className="mt-8 space-y-3.5">
              {["Equipamentos modernos", "Ambiente higienizado e seguro", "Atendimento no seu tempo"].map((p) => (
                <li key={p} className="flex items-center gap-3 text-[15.5px] text-[#4A3D46]">
                  <span className="grid h-6 w-6 place-items-center rounded-full bg-[#F3E0EE] text-[#8E2E6D]"><ShieldCheck className="h-3.5 w-3.5" strokeWidth={1.6} /></span>
                  {p}
                </li>
              ))}
            </ul>
          </Reveal>
          <Reveal className="order-1 lg:order-2">
            <img src="/vem-sorrir/cadeira-roxa.jpg" alt="Consultório com cadeira odontológica" className="aspect-[4/3] w-full rounded-[2rem] object-cover" />
          </Reveal>
        </section>

        {/* ===================== ODONTOPEDIATRIA ===================== */}
        <section className="bg-[#F7EAF2] py-20 md:py-28">
          <div className="mx-auto grid max-w-[1180px] items-center gap-14 px-5 lg:grid-cols-2 lg:gap-16">
            <Reveal>
              <Ph label="foto do atendimento infantil aqui" className="aspect-[4/3] w-full rounded-[2rem]" />
            </Reveal>
            <Reveal delay={0.1}>
              <Eyebrow>Odontopediatria</Eyebrow>
              <h2 className={`${SERIF} mt-4 text-[clamp(2rem,4vw,3.2rem)] font-medium leading-[1.1] text-[#3E2038]`}>Sorrisos que começam cedo</h2>
              <p className="mt-6 max-w-md text-[16.5px] leading-relaxed text-[#6A5B66]">
                Atendimento infantil leve, lúdico e sem medo. Cuidamos dos
                pequenos com muita paciência para que criem uma relação saudável
                (e feliz) com o dentista.
              </p>
              <a href={waLink("Olá! Quero agendar o atendimento infantil (odontopediatria).")} target="_blank" rel="noopener noreferrer" className={`${btnPrimary} mt-8`}>Agendar para meu filho(a)</a>
            </Reveal>
          </div>
        </section>

        {/* ===================== DEPOIMENTOS ===================== */}
        <section id="depoimentos" className="mx-auto max-w-[1180px] px-5 py-20 md:py-28">
          <Reveal className="mx-auto max-w-xl text-center">
            <Eyebrow center>Depoimentos</Eyebrow>
            <h2 className={`${SERIF} mt-4 text-[clamp(2rem,4vw,3.2rem)] font-medium leading-[1.1] text-[#3E2038]`}>Quem sorri, recomenda</h2>
          </Reveal>
          <div className="mt-14 grid gap-6 md:grid-cols-3">
            {DEPOIMENTOS.map((d, i) => (
              <Reveal key={d.name} delay={(i % 3) * 0.08}>
                <figure className="flex h-full flex-col rounded-2xl border border-[#F0E4EC] bg-white p-8">
                  <span className={`${SERIF} text-5xl leading-none text-[#E0BBD3]`}>&ldquo;</span>
                  <blockquote className="mt-3 flex-1 text-[15.5px] leading-relaxed text-[#5A4E56]">{d.quote}</blockquote>
                  <figcaption className="mt-6 flex items-center justify-between border-t border-[#F0E4EC] pt-4">
                    <span className={`${SERIF} text-lg font-medium text-[#3E2038]`}>{d.name}</span>
                    <span className="flex text-[#D9A441]">{[0, 1, 2, 3, 4].map((s) => <Star key={s} className="h-3.5 w-3.5 fill-current" />)}</span>
                  </figcaption>
                </figure>
              </Reveal>
            ))}
          </div>
        </section>

        {/* ===================== AGENDAR ===================== */}
        <section id="agendar" className="bg-[#FCF6FA] py-20 md:py-28">
          <div className="mx-auto grid max-w-[1180px] items-center gap-14 px-5 lg:grid-cols-2 lg:gap-16">
            <div>
              <Eyebrow>Agende</Eyebrow>
              <h2 className={`${SERIF} mt-4 text-[clamp(2rem,4.4vw,3.4rem)] font-medium leading-[1.05] text-[#3E2038]`}>Vamos cuidar do seu sorriso?</h2>
              <p className="mt-6 max-w-md text-[16px] leading-relaxed text-[#6A5B66]">
                Preencha os dados e a nossa equipe confirma o melhor horário pelo
                WhatsApp. É rápido, delicado e sem compromisso.
              </p>
              <div className="mt-8 space-y-3 text-[15px] text-[#4A3D46]">
                <p className="flex items-center gap-3"><Phone className="h-4 w-4 text-[#8E2E6D]" strokeWidth={1.6} /> {FONE_DISPLAY}</p>
                <p className="flex items-center gap-3"><Clock className="h-4 w-4 text-[#8E2E6D]" strokeWidth={1.6} /> Seg a Sex, 8h às 18h · Sáb, 8h às 12h</p>
                <p className="flex items-center gap-3"><Instagram className="h-4 w-4 text-[#8E2E6D]" strokeWidth={1.6} /> @clinicavemsorrirof</p>
              </div>
            </div>
            <form onSubmit={submit} className="rounded-[2rem] border border-[#F0E4EC] bg-white p-8 shadow-[0_30px_60px_-40px_rgba(142,46,109,0.35)] md:p-10">
              <div className="space-y-4">
                <div>
                  <label htmlFor="v-nome" className="mb-1.5 block text-[12px] font-semibold uppercase tracking-wide text-[#8E2E6D]">Seu nome</label>
                  <input id="v-nome" value={form.nome} onChange={(e) => setForm({ ...form, nome: e.target.value })} disabled={enviando} className="w-full rounded-xl border border-[#E7D3E1] px-4 py-3 text-[15px] outline-none transition-colors focus:border-[#8E2E6D] disabled:bg-[#F5F0F3]" />
                </div>
                <div>
                  <label htmlFor="v-email" className="mb-1.5 block text-[12px] font-semibold uppercase tracking-wide text-[#8E2E6D]">E-mail (opcional)</label>
                  <input id="v-email" type="email" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} disabled={enviando} className="w-full rounded-xl border border-[#E7D3E1] px-4 py-3 text-[15px] outline-none transition-colors focus:border-[#8E2E6D] disabled:bg-[#F5F0F3]" />
                </div>
                <div>
                  <label htmlFor="v-tel" className="mb-1.5 block text-[12px] font-semibold uppercase tracking-wide text-[#8E2E6D]">WhatsApp</label>
                  <input id="v-tel" inputMode="tel" placeholder="(85) 90000-0000" value={form.telefone} onChange={(e) => setForm({ ...form, telefone: maskPhone(e.target.value) })} disabled={enviando} className="w-full rounded-xl border border-[#E7D3E1] px-4 py-3 text-[15px] outline-none transition-colors focus:border-[#8E2E6D] disabled:bg-[#F5F0F3]" />
                </div>
                <div>
                  <label htmlFor="v-trat" className="mb-1.5 block text-[12px] font-semibold uppercase tracking-wide text-[#8E2E6D]">Tratamento de interesse</label>
                  <select id="v-trat" value={form.tratamento} onChange={(e) => setForm({ ...form, tratamento: e.target.value })} disabled={enviando} className="w-full rounded-xl border border-[#E7D3E1] bg-white px-4 py-3 text-[15px] outline-none transition-colors focus:border-[#8E2E6D] disabled:bg-[#F5F0F3]">
                    <option value="">Selecione…</option>
                    {TRATAMENTOS.map((t) => <option key={t.nome}>{t.nome}</option>)}
                    <option>Outro / não sei ainda</option>
                  </select>
                </div>
                <div>
                  <label htmlFor="v-msg" className="mb-1.5 block text-[12px] font-semibold uppercase tracking-wide text-[#8E2E6D]">Mensagem</label>
                  <textarea id="v-msg" rows={3} value={form.mensagem} onChange={(e) => setForm({ ...form, mensagem: e.target.value })} disabled={enviando} className="w-full resize-none rounded-xl border border-[#E7D3E1] px-4 py-3 text-[15px] outline-none transition-colors focus:border-[#8E2E6D] disabled:bg-[#F5F0F3]" />
                </div>
                <input type="text" name="website" value={form.website} onChange={(e) => setForm({ ...form, website: e.target.value })} tabIndex={-1} autoComplete="off" aria-hidden="true" className="hidden" style={{ position: "absolute", left: "-9999px" }} />
                <button type="submit" disabled={enviando} className={`${btnPrimary} w-full disabled:opacity-60 disabled:cursor-not-allowed`}>
                  {enviando ? "Enviando..." : "Agendar pelo WhatsApp"}
                </button>
                {enviado && <p className={`text-center text-[13px] font-semibold ${enviado.startsWith("✓") ? "text-green-600" : "text-red-600"}`}>{enviado}</p>}
              </div>
            </form>
          </div>
        </section>

        {/* ===================== CONTATO ===================== */}
        <section id="contato" className="mx-auto max-w-[1180px] px-5 py-20 md:py-24">
          <Reveal className="mx-auto mb-10 max-w-xl text-center">
            <Eyebrow center>Onde estamos</Eyebrow>
            <h2 className={`${SERIF} mt-4 text-[clamp(2rem,4vw,3.2rem)] font-medium leading-[1.1] text-[#3E2038]`}>Venha nos visitar</h2>
            <p className="mt-3 text-[15px] text-[#8A7E88]">[Endereço da clínica aqui — bairro, cidade/UF]</p>
          </Reveal>
          <div className="overflow-hidden rounded-[2rem] border border-[#F0E4EC]">
            <iframe title="Mapa da Clínica Vem Sorrir" src="https://www.google.com/maps?q=Fortaleza%20CE&output=embed" className="h-[360px] w-full grayscale" loading="lazy" referrerPolicy="no-referrer-when-downgrade" />
          </div>
        </section>
      </main>

      {/* ===================== FOOTER ===================== */}
      <footer className="border-t border-[#F0E4EC] bg-[#F7EAF2] py-14 text-[#6A5B66]">
        <div className="mx-auto max-w-[1180px] px-5">
          <div className="grid gap-10 md:grid-cols-[1.5fr_1fr_1fr]">
            <div>
              <Logo className="h-14" />
              <p className="mt-5 max-w-xs text-[14.5px] leading-relaxed text-[#8A7E88]">
                Odontologia humanizada e especializada. Transformando sorrisos com
                excelência, todos os dias.
              </p>
            </div>
            <div>
              <div className="text-[11px] font-semibold uppercase tracking-[0.16em] text-[#B89AAD]">Tratamentos</div>
              <ul className="mt-4 space-y-2.5 text-[14px]">
                {TRATAMENTOS.map((t) => <li key={t.nome}><a href="#tratamentos" className="transition-colors hover:text-[#8E2E6D]">{t.nome}</a></li>)}
              </ul>
            </div>
            <div>
              <div className="text-[11px] font-semibold uppercase tracking-[0.16em] text-[#B89AAD]">Contato</div>
              <ul className="mt-4 space-y-2.5 text-[14px]">
                <li><a href={waLink("Olá! Vim pelo site.")} target="_blank" rel="noopener noreferrer" className="transition-colors hover:text-[#8E2E6D]">{FONE_DISPLAY} (WhatsApp)</a></li>
                <li><a href={INSTAGRAM} target="_blank" rel="noopener noreferrer" className="transition-colors hover:text-[#8E2E6D]">@clinicavemsorrirof</a></li>
                <li>Seg a Sex, 8h às 18h</li>
                <li>[Endereço aqui]</li>
              </ul>
            </div>
          </div>
          <div className="mt-12 border-t border-[#E7D3E1] pt-7 text-[12.5px] text-[#948A92]">
            © {new Date().getFullYear()} Clínica Vem Sorrir. Todos os direitos reservados.
          </div>
        </div>
      </footer>

      {/* botão flutuante de WhatsApp */}
      <button onClick={() => setModalQuickOpen(true)} aria-label="Falar no WhatsApp" className="group fixed bottom-5 right-5 z-50 inline-flex items-center gap-2.5 rounded-full bg-[#25D366] px-4 py-3.5 font-semibold text-white shadow-lg shadow-black/20 transition-transform hover:-translate-y-0.5 hover:bg-[#1EB855] sm:bottom-6 sm:right-6">
        <svg viewBox="0 0 32 32" className="h-6 w-6" fill="currentColor" aria-hidden="true"><path d="M16 0a15.9 15.9 0 0 0-13.6 24.3L0 32l7.9-2.4A16 16 0 1 0 16 0Zm0 29.2a13.2 13.2 0 0 1-6.7-1.8l-.5-.3-5 1.5 1.5-4.8-.3-.5A13.2 13.2 0 1 1 16 29.2Zm7.3-9.9c-.4-.2-2.4-1.2-2.7-1.3-.4-.1-.6-.2-.9.2-.3.4-1 1.3-1.2 1.5-.2.3-.4.3-.8.1a10.8 10.8 0 0 1-5.4-4.7c-.4-.7.4-.6 1.1-2.1.1-.3 0-.5 0-.7l-1.3-3c-.3-.7-.6-.6-.9-.7h-.7c-.3 0-.7.1-1 .5-.4.4-1.4 1.3-1.4 3.2s1.4 3.7 1.6 4c.2.3 2.8 4.3 6.9 6 2.5 1.1 3.5 1.2 4.8 1 .8-.1 2.4-1 2.7-1.9.3-1 .3-1.8.2-2-.1-.2-.4-.3-.8-.5Z" /></svg>
        <span className="hidden max-w-0 overflow-hidden whitespace-nowrap transition-all duration-300 group-hover:max-w-[130px] sm:inline">Fale conosco</span>
      </button>

      {/* modal rápido de lead */}
      {modalQuickOpen && (
        <div className="fixed inset-0 z-[100] flex items-end sm:items-center justify-center bg-black/40 p-4">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: 20 }} className="w-full max-w-md rounded-2xl bg-white p-6 shadow-2xl">
            <div className="mb-5">
              <h3 className={`${SERIF} text-2xl font-medium text-[#3E2038]`}>Vamos marcar?</h3>
              <p className="mt-1 text-[14px] text-[#8A7E88]">Nos envie seus dados para agendar uma avaliação</p>
            </div>

            <form onSubmit={submitQuickForm} className="space-y-3">
              <div>
                <label htmlFor="q-nome" className="mb-1 block text-[11px] font-semibold uppercase tracking-wide text-[#8E2E6D]">Nome</label>
                <input id="q-nome" value={quickForm.nome} onChange={(e) => setQuickForm({ ...quickForm, nome: e.target.value })} disabled={quickEnviando} className="w-full rounded-lg border border-[#E7D3E1] px-3 py-2.5 text-[14px] outline-none transition-colors focus:border-[#8E2E6D] disabled:bg-[#F5F0F3]" />
              </div>
              <div>
                <label htmlFor="q-tel" className="mb-1 block text-[11px] font-semibold uppercase tracking-wide text-[#8E2E6D]">WhatsApp</label>
                <input id="q-tel" inputMode="tel" placeholder="(85) 90000-0000" value={quickForm.telefone} onChange={(e) => setQuickForm({ ...quickForm, telefone: maskPhone(e.target.value) })} disabled={quickEnviando} className="w-full rounded-lg border border-[#E7D3E1] px-3 py-2.5 text-[14px] outline-none transition-colors focus:border-[#8E2E6D] disabled:bg-[#F5F0F3]" />
              </div>
              <input type="text" name="website" value={quickForm.website} onChange={(e) => setQuickForm({ ...quickForm, website: e.target.value })} tabIndex={-1} autoComplete="off" aria-hidden="true" className="hidden" style={{ position: "absolute", left: "-9999px" }} />

              <div className="flex gap-3 pt-2">
                <button type="button" onClick={() => setModalQuickOpen(false)} disabled={quickEnviando} className="flex-1 rounded-lg border border-[#8E2E6D]/40 px-4 py-2.5 text-[13px] font-semibold text-[#8E2E6D] transition-colors hover:bg-[#8E2E6D]/[0.06] disabled:opacity-50">
                  Cancelar
                </button>
                <button type="submit" disabled={quickEnviando} className="flex-1 rounded-lg bg-[#25D366] px-4 py-2.5 text-[13px] font-semibold text-white transition-colors hover:bg-[#1EB855] disabled:opacity-60">
                  {quickEnviando ? "Enviando..." : "Continuar"}
                </button>
              </div>
            </form>
          </motion.div>
        </div>
      )}
    </div>
  );
}
