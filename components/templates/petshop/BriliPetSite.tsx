"use client";

import { useEffect, useRef } from "react";
import BriliBadge from "@/components/templates/BriliBadge";
import "./brili-pet.css";
import "./brili-pet.overrides.css";

/**
 * Template BRILI PET — Clínica Veterinária 24h (versão sob medida).
 *
 * Porte fiel do site institucional HTML/CSS/JS que estava em "Brili Pet/":
 * - o CSS foi escopado sob .brilipet (ver brili-pet.css, gerado por
 *   scratchpad/scope-css.js) para não vazar no resto do app;
 * - o script.js virou o useEffect abaixo (menu mobile, sombra do header,
 *   scrollspy, animação de entrada, máscara de telefone e envio do formulário
 *   pelo WhatsApp), tudo escopado ao rootRef;
 * - os assets moram em /public/brili-pet.
 *
 * Conteúdo fictício, porém realista, para a demo da galeria da Brili.
 */

const WHATSAPP = "5585988770123"; // fictício — trocar pelo real do cliente
const MSG_PADRAO = "Olá! Vim pelo site e gostaria de falar com a clínica.";
const waLink = (msg?: string) =>
  `https://wa.me/${WHATSAPP}?text=${encodeURIComponent(msg || MSG_PADRAO)}`;

const FONE_DISPLAY = "(85) 3011-4050";
const FONE_TEL = "+558530114050";
const ENDERECO_MAPS = "Av. Santos Dumont, 3131, Fortaleza - CE";

/** Ícone do WhatsApp (repetido no header, no hero e no botão flutuante). */
function WaGlyph({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 32 32" aria-hidden="true">
      <path d="M16 0a15.9 15.9 0 0 0-13.6 24.3L0 32l7.9-2.4A16 16 0 1 0 16 0Zm0 29.2a13.2 13.2 0 0 1-6.7-1.8l-.5-.3-5 1.5 1.5-4.8-.3-.5A13.2 13.2 0 1 1 16 29.2Zm7.3-9.9c-.4-.2-2.4-1.2-2.7-1.3-.4-.1-.6-.2-.9.2-.3.4-1 1.3-1.2 1.5-.2.3-.4.3-.8.1a10.8 10.8 0 0 1-5.4-4.7c-.4-.7.4-.6 1.1-2.1.1-.3 0-.5 0-.7l-1.3-3c-.3-.7-.6-.6-.9-.7h-.7c-.3 0-.7.1-1 .5-.4.4-1.4 1.3-1.4 3.2s1.4 3.7 1.6 4c.2.3 2.8 4.3 6.9 6 2.5 1.1 3.5 1.2 4.8 1 .8-.1 2.4-1 2.7-1.9.3-1 .3-1.8.2-2-.1-.2-.4-.3-.8-.5Z" />
    </svg>
  );
}

export default function BriliPetSite() {
  const rootRef = useRef<HTMLDivElement>(null);
  const ano = new Date().getFullYear();

  // Toda a interatividade do script.js original, escopada ao rootRef.
  useEffect(() => {
    const root = rootRef.current;
    if (!root) return;
    const cleanups: Array<() => void> = [];

    /* ---------- Menu mobile ---------- */
    const nav = root.querySelector<HTMLElement>("#nav");
    const navToggle = root.querySelector<HTMLButtonElement>("#navToggle");
    if (nav && navToggle) {
      const fechar = () => {
        nav.classList.remove("is-open");
        navToggle.setAttribute("aria-expanded", "false");
        navToggle.setAttribute("aria-label", "Abrir menu");
      };
      const onToggle = () => {
        const aberto = nav.classList.toggle("is-open");
        navToggle.setAttribute("aria-expanded", String(aberto));
        navToggle.setAttribute("aria-label", aberto ? "Fechar menu" : "Abrir menu");
      };
      navToggle.addEventListener("click", onToggle);
      const navLinks = Array.from(nav.querySelectorAll("a"));
      navLinks.forEach((a) => a.addEventListener("click", fechar));
      const onKey = (e: KeyboardEvent) => {
        if (e.key === "Escape" && nav.classList.contains("is-open")) {
          fechar();
          navToggle.focus();
        }
      };
      document.addEventListener("keydown", onKey);
      cleanups.push(() => {
        navToggle.removeEventListener("click", onToggle);
        navLinks.forEach((a) => a.removeEventListener("click", fechar));
        document.removeEventListener("keydown", onKey);
      });
    }

    /* ---------- Sombra do header ao rolar ---------- */
    const header = root.querySelector<HTMLElement>("#header");
    if (header) {
      const onScroll = () => header.classList.toggle("is-scrolled", window.scrollY > 8);
      window.addEventListener("scroll", onScroll, { passive: true });
      onScroll();
      cleanups.push(() => window.removeEventListener("scroll", onScroll));
    }

    /* ---------- Link ativo conforme a seção visível ---------- */
    const secoes = Array.from(root.querySelectorAll<HTMLElement>("main section[id]"));
    const linksNav = new Map<string, Element>();
    root
      .querySelectorAll<HTMLAnchorElement>('#nav a[href^="#"]')
      .forEach((a) => linksNav.set(a.getAttribute("href")!.slice(1), a));
    const spy = new IntersectionObserver(
      (entradas) => {
        entradas.forEach((entrada) => {
          const link = linksNav.get((entrada.target as HTMLElement).id);
          if (!link) return;
          if (entrada.isIntersecting) {
            linksNav.forEach((l) => l.classList.remove("is-active"));
            link.classList.add("is-active");
          }
        });
      },
      { rootMargin: "-45% 0px -50% 0px" }
    );
    secoes.forEach((s) => spy.observe(s));
    cleanups.push(() => spy.disconnect());

    /* ---------- Animação de entrada ---------- */
    const alvos = Array.from(
      root.querySelectorAll<HTMLElement>(
        ".card, .plan, .product, .testimonial, .post, .split__media, .split__content, .trust__item"
      )
    );
    alvos.forEach((el) => el.classList.add("reveal"));
    const revelador = new IntersectionObserver(
      (entradas, obs) => {
        entradas.forEach((entrada) => {
          if (!entrada.isIntersecting) return;
          entrada.target.classList.add("is-visible");
          obs.unobserve(entrada.target);
        });
      },
      { threshold: 0.12 }
    );
    alvos.forEach((el) => revelador.observe(el));
    cleanups.push(() => revelador.disconnect());

    /* ---------- Máscara de telefone ---------- */
    const telefone = root.querySelector<HTMLInputElement>("#telefone");
    if (telefone) {
      const onInput = (e: Event) => {
        const t = e.target as HTMLInputElement;
        const d = t.value.replace(/\D/g, "").slice(0, 11);
        let v = d;
        if (d.length > 2) v = `(${d.slice(0, 2)}) ${d.slice(2)}`;
        if (d.length > 6) {
          const corte = d.length > 10 ? 7 : 6; // celular (9 dígitos) x fixo (8)
          v = `(${d.slice(0, 2)}) ${d.slice(2, corte)}-${d.slice(corte)}`;
        }
        t.value = v;
      };
      telefone.addEventListener("input", onInput);
      cleanups.push(() => telefone.removeEventListener("input", onInput));
    }

    /* ---------- Validação e envio do formulário ---------- */
    const form = root.querySelector<HTMLFormElement>("#agendamentoForm");
    const status = root.querySelector<HTMLElement>("#formStatus");
    if (form && status) {
      const REGRAS: Record<string, (v: string) => string> = {
        nome: (v) => (v.trim().length >= 2 ? "" : "Informe o seu nome."),
        telefone: (v) =>
          v.replace(/\D/g, "").length >= 10 ? "" : "Informe um telefone válido com DDD.",
        servico: (v) => (v ? "" : "Escolha um serviço."),
      };
      const el = (campo: string) => form.elements.namedItem(campo) as HTMLInputElement;
      const mostrarErro = (campo: string, msg: string) => {
        const alvo = form.querySelector(`[data-error-for="${campo}"]`);
        const input = el(campo);
        if (alvo) alvo.textContent = msg;
        input.classList.toggle("is-invalid", Boolean(msg));
        input.setAttribute("aria-invalid", String(Boolean(msg)));
      };
      const fieldCleanups: Array<() => void> = [];
      Object.keys(REGRAS).forEach((campo) => {
        const input = el(campo);
        const onBlur = () => mostrarErro(campo, REGRAS[campo](input.value));
        const onFieldInput = () => {
          if (input.classList.contains("is-invalid")) mostrarErro(campo, REGRAS[campo](input.value));
        };
        input.addEventListener("blur", onBlur);
        input.addEventListener("input", onFieldInput);
        fieldCleanups.push(() => {
          input.removeEventListener("blur", onBlur);
          input.removeEventListener("input", onFieldInput);
        });
      });
      const onSubmit = (e: Event) => {
        e.preventDefault();
        status.textContent = "";
        let primeiroInvalido: HTMLInputElement | null = null;
        Object.keys(REGRAS).forEach((campo) => {
          const input = el(campo);
          const erro = REGRAS[campo](input.value);
          mostrarErro(campo, erro);
          if (erro && !primeiroInvalido) primeiroInvalido = input;
        });
        if (primeiroInvalido) {
          (primeiroInvalido as HTMLInputElement).focus();
          return;
        }
        const d = new FormData(form);
        const linhas = [
          "Olá! Gostaria de agendar um atendimento na clínica.",
          "",
          `*Tutor:* ${d.get("nome")}`,
          `*WhatsApp:* ${d.get("telefone")}`,
          d.get("pet") ? `*Pet:* ${d.get("pet")}` : null,
          `*Serviço:* ${d.get("servico")}`,
          d.get("mensagem") ? `*Detalhes:* ${d.get("mensagem")}` : null,
        ].filter(Boolean) as string[];
        window.open(waLink(linhas.join("\n")), "_blank", "noopener");
        status.textContent = "Abrimos o WhatsApp com a sua mensagem. É só enviar!";
        form.reset();
      };
      form.addEventListener("submit", onSubmit);
      cleanups.push(() => {
        form.removeEventListener("submit", onSubmit);
        fieldCleanups.forEach((fn) => fn());
      });
    }

    return () => cleanups.forEach((fn) => fn());
  }, []);

  const schema = {
    "@context": "https://schema.org",
    "@type": "VeterinaryCare",
    name: "Brili Pet",
    description:
      "Clínica veterinária e petshop 24 horas. Emergências, consultas, exames, cirurgias, internação, banho e tosa, táxi pet e farmácia veterinária.",
    url: "https://www.brilipet.com.br/",
    logo: "https://www.brilipet.com.br/brili-pet/logo-brili.svg",
    image: "https://www.brilipet.com.br/brili-pet/og-fachada.jpg",
    telephone: "+55-85-3011-4050",
    priceRange: "$$",
    address: {
      "@type": "PostalAddress",
      streetAddress: "Av. Santos Dumont, 3131 — sala 2",
      addressLocality: "Fortaleza",
      addressRegion: "CE",
      postalCode: "60150-162",
      addressCountry: "BR",
    },
    openingHoursSpecification: [
      {
        "@type": "OpeningHoursSpecification",
        dayOfWeek: [
          "Monday",
          "Tuesday",
          "Wednesday",
          "Thursday",
          "Friday",
          "Saturday",
          "Sunday",
        ],
        opens: "00:00",
        closes: "23:59",
      },
    ],
    sameAs: ["https://instagram.com/brilipet.vet"],
    areaServed: { "@type": "City", name: "Fortaleza" },
  };

  return (
    <>
    <div ref={rootRef} className="brilipet min-h-screen">
      <a className="skip-link" href="#main">
        Pular para o conteúdo
      </a>

      {/* ============================================================
          Biblioteca de ícones. Tudo aqui herda `currentColor`, então
          a cor vem do CSS.
          ============================================================ */}
      <svg
        width="0"
        height="0"
        style={{ position: "absolute" }}
        aria-hidden="true"
        focusable="false"
      >
        {/* Cachorro: dedos ovais inclinados para fora, coxim grande */}
        <symbol id="paw" viewBox="0 0 64 64">
          <g fill="none" stroke="currentColor" strokeWidth="3.5">
            <ellipse cx="14" cy="23" rx="5" ry="6.6" transform="rotate(-22 14 23)" />
            <ellipse cx="26" cy="15" rx="5.2" ry="7" transform="rotate(-8 26 15)" />
            <ellipse cx="39" cy="15" rx="5.2" ry="7" transform="rotate(8 39 15)" />
            <ellipse cx="51" cy="23" rx="5" ry="6.6" transform="rotate(22 51 23)" />
            <path d="M32.5 31c9.4 0 17 6.9 17 15.4 0 6.3-4.7 10.5-11 10.5-3.2 0-4.2-1.6-6-1.6s-2.8 1.6-6 1.6c-6.3 0-11-4.2-11-10.5C15.5 37.9 23.1 31 32.5 31Z" />
          </g>
        </symbol>

        {/* Gato: dedos redondos e mais espaçados, coxim menor e mais largo */}
        <symbol id="paw-gato" viewBox="0 0 64 64">
          <g fill="none" stroke="currentColor" strokeWidth="3.5">
            <circle cx="12.5" cy="27" r="4.8" />
            <circle cx="24.5" cy="17.5" r="5.1" />
            <circle cx="39.5" cy="17.5" r="5.1" />
            <circle cx="51.5" cy="27" r="4.8" />
            <path d="M32 33c8.8 0 15.9 5.6 15.9 12.4 0 5.4-4.3 8.9-10.1 8.9-3 0-4-1.4-5.8-1.4s-2.8 1.4-5.8 1.4c-5.8 0-10.1-3.5-10.1-8.9C16.1 38.6 23.2 33 32 33Z" />
          </g>
        </symbol>

        {/* Blog: sirene (emergência) */}
        <symbol id="i-alerta" viewBox="0 0 48 48">
          <g
            fill="none"
            stroke="currentColor"
            strokeWidth="3.2"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <path d="M24 6a10 10 0 0 1 10 10v14H14V16A10 10 0 0 1 24 6z" />
            <path d="M10 36h28M24 30V18" />
            <path d="M24 12v0" />
          </g>
        </symbol>

        {/* Blog: escudo (prevenção) */}
        <symbol id="i-escudo" viewBox="0 0 48 48">
          <g
            fill="none"
            stroke="currentColor"
            strokeWidth="3.2"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <path d="M24 5l15 6v11c0 10-6.5 17.5-15 21-8.5-3.5-15-11-15-21V11z" />
            <path d="M17 23l5 5 10-10" />
          </g>
        </symbol>

        {/* Blog: termômetro (calor) */}
        <symbol id="i-termometro" viewBox="0 0 48 48">
          <g
            fill="none"
            stroke="currentColor"
            strokeWidth="3.2"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <path d="M28 27V10a5 5 0 0 0-10 0v17a9 9 0 1 0 10 0z" />
            <path d="M23 32V16" />
            <path d="M34 12h8M34 20h6M34 28h8" />
          </g>
        </symbol>

        {/* Estrela cheia */}
        <symbol id="i-estrela" viewBox="0 0 24 24">
          <path
            fill="currentColor"
            d="M12 1.8l3.1 6.3 7 1-5 4.9 1.2 6.9-6.3-3.3-6.3 3.3L6.9 14l-5-4.9 7-1z"
          />
        </symbol>

        {/* Cruz dos botões de emergência */}
        <symbol id="i-cruz" viewBox="0 0 24 24">
          <path fill="currentColor" d="M9.5 2h5v7.5H22v5h-7.5V22h-5v-7.5H2v-5h7.5z" />
        </symbol>
      </svg>

      <div className="emergency-bar">
        <span className="pulse-dot" aria-hidden="true" />
        <p>
          <strong>Emergência 24h:</strong> estamos abertos agora.{" "}
          <a href={`tel:${FONE_TEL}`}>Ligue {FONE_DISPLAY}</a>
        </p>
      </div>

      <header className="header" id="header">
        <div className="container header__inner">
          <a className="logo" href="#inicio" aria-label="Início">
            <img src="/brili-pet/logo-brili.svg" alt="" width={44} height={44} />
            <span className="logo__text">Brili Pet</span>
          </a>

          <nav className="nav" id="nav" aria-label="Navegação principal">
            <ul>
              <li>
                <a href="#inicio">Início</a>
              </li>
              <li>
                <a href="#servicos">Serviços</a>
              </li>
              <li>
                <a href="#sobre">Sobre</a>
              </li>
              <li>
                <a href="#plano">Plano Pet</a>
              </li>
              <li>
                <a href="#loja">Loja</a>
              </li>
              <li>
                <a href="#taxi">Táxi Pet</a>
              </li>
              <li>
                <a href="#dicas">Dicas</a>
              </li>
              <li>
                <a href="#contato">Contato</a>
              </li>
            </ul>
          </nav>

          <div className="header__cta">
            <a
              className="btn btn--verde"
              href={waLink()}
              target="_blank"
              rel="noopener noreferrer"
            >
              <WaGlyph className="btn__ico" />
              atendimento
            </a>
            <a className="btn btn--laranja" href={`tel:${FONE_TEL}`}>
              <svg className="btn__ico" viewBox="0 0 24 24" aria-hidden="true">
                <use href="#i-cruz" />
              </svg>
              emergência
            </a>
          </div>

          <button
            className="nav-toggle"
            id="navToggle"
            aria-expanded="false"
            aria-controls="nav"
            aria-label="Abrir menu"
          >
            <span />
            <span />
            <span />
          </button>
        </div>
      </header>

      <main id="main">
        {/* HERO */}
        <section className="hero" id="inicio">
          <svg className="paw paw--1" viewBox="0 0 64 64" aria-hidden="true">
            <use href="#paw" />
          </svg>
          <svg className="paw paw--2" viewBox="0 0 64 64" aria-hidden="true">
            <use href="#paw-gato" />
          </svg>
          <svg className="paw paw--3" viewBox="0 0 64 64" aria-hidden="true">
            <use href="#paw" />
          </svg>

          <div className="container hero__inner">
            <div className="hero__content">
              <h1>
                <span className="hero__kicker">Clínica Veterinária 24 Horas</span>
                <span className="hero__display">Atendimento imediato</span>
              </h1>
              <p className="hero__lead">
                Saúde de qualidade para o seu pet, a qualquer hora do dia ou da noite.
              </p>

              <div className="hero__actions">
                <a
                  className="btn btn--verde btn--lg"
                  href={waLink()}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <WaGlyph className="btn__ico" />
                  atendimento
                </a>
                <a className="btn btn--laranja btn--lg" href={`tel:${FONE_TEL}`}>
                  <svg className="btn__ico" viewBox="0 0 24 24" aria-hidden="true">
                    <use href="#i-cruz" />
                  </svg>
                  emergência
                </a>
              </div>

              <p className="hero__note">
                Emergência, consultas, exames, cirurgias e internação — aberto todos os
                dias, inclusive feriados.
              </p>
            </div>

            <div className="hero__media">
              <span className="hero__blob hero__blob--1" aria-hidden="true" />
              <span className="hero__blob hero__blob--2" aria-hidden="true" />
              <span className="hero__blob hero__blob--3" aria-hidden="true" />

              <svg className="doodle doodle--crown" viewBox="0 0 100 62" aria-hidden="true">
                <path
                  d="M6 56 2 10l26 20L50 4l22 26 26-20-4 46Z"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="6"
                  strokeLinejoin="round"
                  strokeLinecap="round"
                />
              </svg>
              <svg className="doodle doodle--spark" viewBox="0 0 40 40" aria-hidden="true">
                <g fill="none" stroke="currentColor" strokeWidth="5" strokeLinecap="round">
                  <path d="M20 3v10M4 12l7 6M36 12l-7 6" />
                </g>
              </svg>

              <img
                className="hero__pet"
                src="/brili-pet/mascote-hero.webp"
                alt="Ilustração de um cachorro caramelo sorrindo, com uma calopsita azul na cabeça e um gato siamês ao lado"
                width={760}
                height={1116}
                fetchPriority="high"
              />
            </div>
          </div>
        </section>

        {/* FAIXA ROLANTE */}
        <div className="marquee" aria-hidden="true">
          <div className="marquee__track">
            <span className="marquee__group">
              <span>Emergência 24h</span>
              <i>
                <svg viewBox="0 0 24 24" aria-hidden="true">
                  <use href="#i-cruz" />
                </svg>
              </i>
              <span>Aberto todos os dias</span>
              <i>
                <svg viewBox="0 0 24 24" aria-hidden="true">
                  <use href="#i-cruz" />
                </svg>
              </i>
              <span>Plantão veterinário</span>
              <i>
                <svg viewBox="0 0 24 24" aria-hidden="true">
                  <use href="#i-cruz" />
                </svg>
              </i>
              <span>Aldeota, Fortaleza</span>
              <i>
                <svg viewBox="0 0 24 24" aria-hidden="true">
                  <use href="#i-cruz" />
                </svg>
              </i>
            </span>
            <span className="marquee__group">
              <span>Emergência 24h</span>
              <i>
                <svg viewBox="0 0 24 24" aria-hidden="true">
                  <use href="#i-cruz" />
                </svg>
              </i>
              <span>Aberto todos os dias</span>
              <i>
                <svg viewBox="0 0 24 24" aria-hidden="true">
                  <use href="#i-cruz" />
                </svg>
              </i>
              <span>Plantão veterinário</span>
              <i>
                <svg viewBox="0 0 24 24" aria-hidden="true">
                  <use href="#i-cruz" />
                </svg>
              </i>
              <span>Aldeota, Fortaleza</span>
              <i>
                <svg viewBox="0 0 24 24" aria-hidden="true">
                  <use href="#i-cruz" />
                </svg>
              </i>
            </span>
          </div>
        </div>

        {/* DIFERENCIAIS */}
        <section className="features" aria-label="Nossos diferenciais">
          <div className="container">
            <div className="features__panel">
              <div className="feature">
                <span className="feature__icon">
                  <img src="/brili-pet/ico-loja.svg" alt="" width={34} height={34} loading="lazy" />
                </span>
                <div>
                  <h3>Estrutura Completa</h3>
                  <p>Equipamentos modernos, centro cirúrgico e internação monitorada</p>
                </div>
              </div>
              <div className="feature">
                <span className="feature__icon">
                  <img src="/brili-pet/ico-24h.svg" alt="" width={34} height={34} loading="lazy" />
                </span>
                <div>
                  <h3>Atendimento 24 horas</h3>
                  <p>Plantão veterinário todos os dias, inclusive feriados e fins de semana</p>
                </div>
              </div>
              <div className="feature">
                <span className="feature__icon">
                  <img src="/brili-pet/ico-maos.svg" alt="" width={34} height={34} loading="lazy" />
                </span>
                <div>
                  <h3>Profissionais Qualificados</h3>
                  <p>Equipe de veterinários e técnicos especializados</p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* ATALHOS */}
        <div className="container">
          <div className="shortcuts">
            <a className="shortcut shortcut--verde" href="#loja">
              <img
                src="/brili-pet/atalho-medicamentos.webp"
                alt="Prateleiras da farmácia veterinária"
                loading="lazy"
              />
              <span className="shortcut__bar">
                <span>
                  <small>Comprar</small>
                  <strong>Medicamentos</strong>
                </span>
                <span className="shortcut__arrow" aria-hidden="true">
                  →
                </span>
              </span>
            </a>
            <a className="shortcut shortcut--laranja" href="#servicos">
              <img
                src="/brili-pet/atalho-vacinas.webp"
                alt="Veterinária segurando um cachorro branco"
                loading="lazy"
              />
              <span className="shortcut__bar">
                <span>
                  <small>Serviços</small>
                  <strong>Vacinas</strong>
                </span>
                <span className="shortcut__arrow" aria-hidden="true">
                  →
                </span>
              </span>
            </a>
            <a className="shortcut shortcut--verde-escuro" href="#loja">
              <img
                src="/brili-pet/atalho-acessorios.webp"
                alt="Brinquedos e acessórios para pets na loja"
                loading="lazy"
              />
              <span className="shortcut__bar">
                <span>
                  <small>Comprar</small>
                  <strong>Acessórios</strong>
                </span>
                <span className="shortcut__arrow" aria-hidden="true">
                  →
                </span>
              </span>
            </a>
            <a className="shortcut shortcut--amarelo" href="#servicos">
              <img
                src="/brili-pet/atalho-ultrassom.webp"
                alt="Veterinária realizando ultrassonografia em um gato"
                loading="lazy"
              />
              <span className="shortcut__bar">
                <span>
                  <small>Serviços</small>
                  <strong>Ultrassonografia</strong>
                </span>
                <span className="shortcut__arrow" aria-hidden="true">
                  →
                </span>
              </span>
            </a>
          </div>
        </div>

        {/* SOBRE */}
        <section className="has-paws section" id="sobre">
          <svg className="paw paw--tr paw--verde" viewBox="0 0 64 64" aria-hidden="true">
            <use href="#paw-gato" />
          </svg>
          <svg className="paw paw--bl" viewBox="0 0 64 64" aria-hidden="true">
            <use href="#paw" />
          </svg>
          <svg className="paw paw--lc" viewBox="0 0 64 64" aria-hidden="true">
            <use href="#paw-gato" />
          </svg>
          <div className="container about">
            <div className="about__panel">
              <h2>Há 12 anos cuidando com amor e dedicação dos pets da cidade.</h2>
              <p>
                Nossa missão é proporcionar saúde, bem-estar e felicidade ao seu companheiro.
                Mantemos plantão 24 horas, exames e internação no mesmo endereço — porque pet
                não escolhe hora para precisar de ajuda.
              </p>
              <a className="btn btn--laranja" href="#agendar">
                Agende uma consulta
              </a>
            </div>
            <figure className="about__media">
              <img
                src="/brili-pet/fachada.webp"
                alt="Veterinária sorrindo ao acariciar um cão durante o atendimento"
                width={678}
                height={452}
                loading="lazy"
              />
            </figure>
          </div>
        </section>

        {/* SERVIÇOS */}
        <section className="has-paws section section--creme" id="servicos">
          <svg className="paw paw--tl" viewBox="0 0 64 64" aria-hidden="true">
            <use href="#paw" />
          </svg>
          <svg className="paw paw--br paw--verde" viewBox="0 0 64 64" aria-hidden="true">
            <use href="#paw-gato" />
          </svg>
          <svg className="paw paw--mr" viewBox="0 0 64 64" aria-hidden="true">
            <use href="#paw-gato" />
          </svg>
          <svg className="paw paw--bc paw--verde" viewBox="0 0 64 64" aria-hidden="true">
            <use href="#paw" />
          </svg>
          <div className="container">
            <header className="section__head">
              <span className="eyebrow">Serviços</span>
              <h2>Tudo o que o seu pet precisa, em um só lugar</h2>
              <p>Da consulta de rotina à emergência de madrugada.</p>
            </header>

            <ul className="cards">
              <li className="card">
                <span className="card__icon">
                  <i className="ico ico--consulta" />
                </span>
                <h3>Consultas</h3>
                <p>Avaliação clínica com veterinários de plantão, sem hora marcada em urgências.</p>
              </li>
              <li className="card">
                <span className="card__icon">
                  <i className="ico ico--vacina" />
                </span>
                <h3>Vacinação</h3>
                <p>Vacinas essenciais e reforços, com carteirinha e lembrete das próximas doses.</p>
              </li>
              <li className="card">
                <span className="card__icon">
                  <i className="ico ico--exame" />
                </span>
                <h3>Exames e Ultrassonografia</h3>
                <p>Sangue, urina, ultrassom e raio-X com resultado ágil para decidir o tratamento.</p>
              </li>
              <li className="card">
                <span className="card__icon">
                  <i className="ico ico--cirurgia" />
                </span>
                <h3>Cirurgias</h3>
                <p>Centro cirúrgico equipado, da castração a procedimentos mais complexos.</p>
              </li>
              <li className="card">
                <span className="card__icon">
                  <i className="ico ico--internacao" />
                </span>
                <h3>Internação</h3>
                <p>Acompanhamento contínuo, com monitoramento por profissionais 24 horas.</p>
              </li>
              <li className="card">
                <span className="card__icon">
                  <i className="ico ico--banho" />
                </span>
                <h3>Banho e Tosa</h3>
                <p>Higiene e estética com produtos adequados para cada pelagem e pele.</p>
              </li>
              <li className="card">
                <span className="card__icon">
                  <i className="ico ico--farmacia" />
                </span>
                <h3>Farmácia Veterinária</h3>
                <p>Medicamentos de uso veterinário, com orientação da nossa equipe.</p>
              </li>
              <li className="card">
                <span className="card__icon">
                  <i className="ico ico--taxi" />
                </span>
                <h3>Táxi Pet</h3>
                <p>Buscamos e levamos o seu pet com conforto e segurança.</p>
              </li>
            </ul>
          </div>
        </section>

        {/* CATEGORIAS */}
        <section className="has-paws section" id="categorias">
          <svg className="paw paw--bl paw--verde" viewBox="0 0 64 64" aria-hidden="true">
            <use href="#paw-gato" />
          </svg>
          <svg className="paw paw--tr" viewBox="0 0 64 64" aria-hidden="true">
            <use href="#paw" />
          </svg>
          <svg className="paw paw--ml" viewBox="0 0 64 64" aria-hidden="true">
            <use href="#paw-gato" />
          </svg>
          <svg className="paw paw--tc paw--verde" viewBox="0 0 64 64" aria-hidden="true">
            <use href="#paw" />
          </svg>
          <div className="container">
            <header className="section__head">
              <span className="eyebrow">Quem atendemos</span>
              <h2>Categorias de animais de estimação</h2>
              <p>Atendimento para cada tipo de companheiro — dos mais tradicionais aos silvestres.</p>
            </header>

            <ul className="categories">
              <li className="category category--1">
                <div className="category__tile">
                  <img
                    src="/brili-pet/cat-caes.webp"
                    alt="Cachorro filhote de pelo claro"
                    width={170}
                    height={170}
                    loading="lazy"
                  />
                </div>
                <span>Cães</span>
              </li>
              <li className="category category--2">
                <div className="category__tile">
                  <img
                    src="/brili-pet/cat-gatos.webp"
                    alt="Gato filhote rajado"
                    width={170}
                    height={170}
                    loading="lazy"
                  />
                </div>
                <span>Gatos</span>
              </li>
              <li className="category category--3">
                <div className="category__tile">
                  <img
                    src="/brili-pet/cat-roedores.webp"
                    alt="Hamster segurando uma semente"
                    width={170}
                    height={170}
                    loading="lazy"
                  />
                </div>
                <span>Roedores</span>
              </li>
              <li className="category category--4">
                <div className="category__tile">
                  <img
                    src="/brili-pet/cat-peixes.webp"
                    alt="Peixe beta azul"
                    width={170}
                    height={170}
                    loading="lazy"
                  />
                </div>
                <span>Peixes</span>
              </li>
              <li className="category category--5">
                <div className="category__tile">
                  <img
                    src="/brili-pet/cat-repteis.webp"
                    alt="Lagartixa leopardo"
                    width={170}
                    height={170}
                    loading="lazy"
                  />
                </div>
                <span>Répteis</span>
              </li>
              <li className="category category--6">
                <div className="category__tile">
                  <img
                    src="/brili-pet/cat-aves.webp"
                    alt="Papagaio roxo"
                    width={170}
                    height={170}
                    loading="lazy"
                  />
                </div>
                <span>Aves</span>
              </li>
            </ul>
          </div>
        </section>

        {/* EMERGÊNCIA */}
        <section className="has-paws urgent" aria-labelledby="urgent-title">
          <svg className="paw paw--tl paw--branca" viewBox="0 0 64 64" aria-hidden="true">
            <use href="#paw" />
          </svg>
          <svg className="paw paw--br paw--branca" viewBox="0 0 64 64" aria-hidden="true">
            <use href="#paw-gato" />
          </svg>
          <svg className="paw paw--ml paw--branca" viewBox="0 0 64 64" aria-hidden="true">
            <use href="#paw-gato" />
          </svg>
          <svg className="paw paw--tr paw--branca" viewBox="0 0 64 64" aria-hidden="true">
            <use href="#paw" />
          </svg>
          <div className="container urgent__inner">
            <div>
              <span className="badge badge--light">
                <span className="pulse-dot" aria-hidden="true" /> Aberto agora
              </span>
              <h2 id="urgent-title">É emergência? Não espere amanhecer.</h2>
              <p>
                Vômito persistente, dificuldade para respirar, convulsão, atropelamento,
                ingestão de veneno ou objeto, barriga inchada, sangramento. Nesses casos cada
                minuto conta — venha direto ou ligue no caminho para que a equipe já prepare o
                atendimento.
              </p>
            </div>
            <div className="urgent__actions">
              <a className="btn btn--light btn--lg" href={`tel:${FONE_TEL}`}>
                Ligar {FONE_DISPLAY}
              </a>
              <a
                className="btn btn--outline-light btn--lg"
                href={waLink()}
                target="_blank"
                rel="noopener noreferrer"
              >
                Chamar no WhatsApp
              </a>
            </div>
          </div>
        </section>

        {/* PLANO DE SAÚDE PET */}
        <section className="section section--padrao" id="plano">
          <div className="container">
            <header className="section__head">
              <span className="eyebrow">Plano de Saúde Pet</span>
              <h2>Cuidado o ano inteiro, cabendo no orçamento</h2>
              <p>Uma mensalidade previsível no lugar de sustos com contas de emergência.</p>
            </header>

            <ul className="plans">
              <li className="plan">
                <h3>Essencial</h3>
                <p className="plan__price plan__price--consulta">sob consulta</p>
                <ul className="checklist checklist--sm">
                  <li>Consultas de rotina inclusas</li>
                  <li>Vacinas do calendário anual</li>
                  <li>Desconto em exames laboratoriais</li>
                  <li>Desconto na farmácia e no petshop</li>
                </ul>
                <a
                  className="btn btn--ghost btn--block"
                  href={waLink("Olá! Quero saber mais sobre o plano Essencial.")}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Quero este plano
                </a>
              </li>

              <li className="plan plan--featured">
                <span className="plan__tag">Mais escolhido</span>
                <h3>Completo</h3>
                <p className="plan__price plan__price--consulta">sob consulta</p>
                <ul className="checklist checklist--sm">
                  <li>Tudo do plano Essencial</li>
                  <li>Exames de imagem inclusos</li>
                  <li>Atendimento de urgência 24h</li>
                  <li>Banho e tosa mensal</li>
                </ul>
                <a
                  className="btn btn--laranja btn--block"
                  href={waLink("Olá! Quero saber mais sobre o plano Completo.")}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Quero este plano
                </a>
              </li>

              <li className="plan">
                <h3>Premium</h3>
                <p className="plan__price plan__price--consulta">sob consulta</p>
                <ul className="checklist checklist--sm">
                  <li>Tudo do plano Completo</li>
                  <li>Cirurgias eletivas inclusas</li>
                  <li>Internação com cobertura</li>
                  <li>Táxi pet incluso</li>
                </ul>
                <a
                  className="btn btn--ghost btn--block"
                  href={waLink("Olá! Quero saber mais sobre o plano Premium.")}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Quero este plano
                </a>
              </li>
            </ul>

            <p className="plans__note">
              Valores e coberturas sob consulta. Fale com a nossa equipe para montar o plano
              ideal para a idade e a raça do seu pet.
            </p>
          </div>
        </section>

        {/* LOJA */}
        <section className="has-paws section section--creme" id="loja">
          <svg className="paw paw--tl paw--verde" viewBox="0 0 64 64" aria-hidden="true">
            <use href="#paw-gato" />
          </svg>
          <svg className="paw paw--br" viewBox="0 0 64 64" aria-hidden="true">
            <use href="#paw" />
          </svg>
          <svg className="paw paw--mr paw--verde" viewBox="0 0 64 64" aria-hidden="true">
            <use href="#paw" />
          </svg>
          <svg className="paw paw--lc" viewBox="0 0 64 64" aria-hidden="true">
            <use href="#paw-gato" />
          </svg>
          <div className="container">
            <header className="section__head section__head--esq">
              <div>
                <span className="eyebrow">Petshop</span>
                <h2>Loja de animais online</h2>
              </div>
              <p>
                Os melhores produtos para o seu pet, com entrega rápida. Peça pelo WhatsApp e
                retire na loja.
              </p>
            </header>

            <ul className="products">
              <li className="product">
                <div className="product__img">
                  <img
                    src="/brili-pet/atalho-medicamentos.webp"
                    alt="Medicamentos na farmácia veterinária"
                    loading="lazy"
                  />
                </div>
                <h3>Medicamentos</h3>
                <p>Farmácia veterinária completa, com orientação profissional.</p>
                <a
                  href={waLink("Olá! Preciso de um medicamento veterinário.")}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Consultar disponibilidade →
                </a>
              </li>
              <li className="product">
                <div className="product__img">
                  <img
                    src="/brili-pet/atalho-acessorios.webp"
                    alt="Coleiras, brinquedos e acessórios para pets"
                    loading="lazy"
                  />
                </div>
                <h3>Acessórios</h3>
                <p>Coleiras, camas, brinquedos, comedouros e transporte.</p>
                <a
                  href={waLink("Olá! Quero ver os acessórios da loja.")}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Consultar disponibilidade →
                </a>
              </li>
            </ul>
          </div>
        </section>

        {/* TÁXI PET */}
        <section className="has-paws section" id="taxi">
          <svg className="paw paw--tr" viewBox="0 0 64 64" aria-hidden="true">
            <use href="#paw-gato" />
          </svg>
          <svg className="paw paw--bl paw--verde" viewBox="0 0 64 64" aria-hidden="true">
            <use href="#paw" />
          </svg>
          <svg className="paw paw--rc paw--verde" viewBox="0 0 64 64" aria-hidden="true">
            <use href="#paw-gato" />
          </svg>
          <div className="container taxi">
            <div className="taxi__content">
              <h2>
                <span className="hl">Táxi Pet</span> transporte com carinho e segurança
              </h2>
              <p>
                Nossos motoristas são treinados e apaixonados por animais, garantindo conforto,
                cuidado e pontualidade em cada trajeto. Ideal para tutores sem carro, pets
                grandes ou animais que se estressam no transporte comum.
              </p>
              <a
                className="btn btn--verde btn--lg"
                href={waLink("Olá! Quero agendar o Táxi Pet.")}
                target="_blank"
                rel="noopener noreferrer"
              >
                Agendar o Táxi Pet
              </a>
            </div>
            <figure className="taxi__media">
              <img
                src="/brili-pet/taxi-pet.webp"
                alt="Ilustração de um cão dentro de um carro — serviço de táxi pet"
                width={447}
                height={447}
                loading="lazy"
              />
            </figure>
          </div>
        </section>

        {/* DEPOIMENTOS */}
        <section className="has-paws section section--creme" id="depoimentos">
          <svg className="paw paw--tl paw--verde" viewBox="0 0 64 64" aria-hidden="true">
            <use href="#paw-gato" />
          </svg>
          <svg className="paw paw--br" viewBox="0 0 64 64" aria-hidden="true">
            <use href="#paw" />
          </svg>
          <svg className="paw paw--ml paw--verde" viewBox="0 0 64 64" aria-hidden="true">
            <use href="#paw-gato" />
          </svg>
          <svg className="paw paw--tr" viewBox="0 0 64 64" aria-hidden="true">
            <use href="#paw" />
          </svg>
          <div className="container">
            <header className="section__head">
              <span className="eyebrow">Depoimentos</span>
              <h2>O que os tutores dizem</h2>
            </header>

            <p className="trust-line">
              <span className="stars" role="img" aria-label="4,8 de 5 estrelas no Google">
                <svg viewBox="0 0 24 24" aria-hidden="true">
                  <use href="#i-estrela" />
                </svg>
                <svg viewBox="0 0 24 24" aria-hidden="true">
                  <use href="#i-estrela" />
                </svg>
                <svg viewBox="0 0 24 24" aria-hidden="true">
                  <use href="#i-estrela" />
                </svg>
                <svg viewBox="0 0 24 24" aria-hidden="true">
                  <use href="#i-estrela" />
                </svg>
                <svg viewBox="0 0 24 24" aria-hidden="true">
                  <use href="#i-estrela" />
                </svg>
              </span>
              4,8/5 — mais de 320 avaliações no Google
            </p>

            <ul className="testimonials">
              <li className="testimonial">
                <span className="stars" role="img" aria-label="5 de 5 estrelas">
                  <svg viewBox="0 0 24 24" aria-hidden="true">
                    <use href="#i-estrela" />
                  </svg>
                  <svg viewBox="0 0 24 24" aria-hidden="true">
                    <use href="#i-estrela" />
                  </svg>
                  <svg viewBox="0 0 24 24" aria-hidden="true">
                    <use href="#i-estrela" />
                  </svg>
                  <svg viewBox="0 0 24 24" aria-hidden="true">
                    <use href="#i-estrela" />
                  </svg>
                  <svg viewBox="0 0 24 24" aria-hidden="true">
                    <use href="#i-estrela" />
                  </svg>
                </span>
                <blockquote>
                  <p>
                    Chegamos de madrugada com a nossa cachorra passando mal e fomos atendidos
                    na hora. A equipe explicou cada passo e ligou no dia seguinte para saber
                    como ela estava.
                  </p>
                </blockquote>
                <footer>
                  <strong>Camila Nogueira</strong>
                  <span>tutora da Aurora 🐕</span>
                </footer>
              </li>
              <li className="testimonial">
                <span className="stars" role="img" aria-label="5 de 5 estrelas">
                  <svg viewBox="0 0 24 24" aria-hidden="true">
                    <use href="#i-estrela" />
                  </svg>
                  <svg viewBox="0 0 24 24" aria-hidden="true">
                    <use href="#i-estrela" />
                  </svg>
                  <svg viewBox="0 0 24 24" aria-hidden="true">
                    <use href="#i-estrela" />
                  </svg>
                  <svg viewBox="0 0 24 24" aria-hidden="true">
                    <use href="#i-estrela" />
                  </svg>
                  <svg viewBox="0 0 24 24" aria-hidden="true">
                    <use href="#i-estrela" />
                  </svg>
                </span>
                <blockquote>
                  <p>
                    Levei meu gato para o ultrassom e o resultado saiu no mesmo dia. Estrutura
                    completa e preço justo — não precisei correr para outra clínica.
                  </p>
                </blockquote>
                <footer>
                  <strong>Rafael Menezes</strong>
                  <span>tutor do Simba 🐈</span>
                </footer>
              </li>
              <li className="testimonial">
                <span className="stars" role="img" aria-label="5 de 5 estrelas">
                  <svg viewBox="0 0 24 24" aria-hidden="true">
                    <use href="#i-estrela" />
                  </svg>
                  <svg viewBox="0 0 24 24" aria-hidden="true">
                    <use href="#i-estrela" />
                  </svg>
                  <svg viewBox="0 0 24 24" aria-hidden="true">
                    <use href="#i-estrela" />
                  </svg>
                  <svg viewBox="0 0 24 24" aria-hidden="true">
                    <use href="#i-estrela" />
                  </svg>
                  <svg viewBox="0 0 24 24" aria-hidden="true">
                    <use href="#i-estrela" />
                  </svg>
                </span>
                <blockquote>
                  <p>
                    Uso o táxi pet toda semana para o banho. Os motoristas são cuidadosos e
                    sempre chegam no horário combinado.
                  </p>
                </blockquote>
                <footer>
                  <strong>Beatriz Furtado</strong>
                  <span>tutora do Thor 🐩</span>
                </footer>
              </li>
            </ul>

            <p className="center" style={{ marginTop: 32 }}>
              <a
                className="btn btn--ghost"
                target="_blank"
                rel="noopener noreferrer"
                href="https://www.google.com/maps/search/?api=1&query=Brili+Pet+Fortaleza"
              >
                Ver todas as avaliações no Google
              </a>
            </p>
          </div>
        </section>

        {/* DICAS */}
        <section className="has-paws section" id="dicas">
          <svg className="paw paw--ml paw--verde" viewBox="0 0 64 64" aria-hidden="true">
            <use href="#paw" />
          </svg>
          <svg className="paw paw--tr" viewBox="0 0 64 64" aria-hidden="true">
            <use href="#paw-gato" />
          </svg>
          <svg className="paw paw--br paw--verde" viewBox="0 0 64 64" aria-hidden="true">
            <use href="#paw-gato" />
          </svg>
          <svg className="paw paw--tc" viewBox="0 0 64 64" aria-hidden="true">
            <use href="#paw" />
          </svg>
          <div className="container">
            <header className="section__head section__head--esq">
              <div>
                <span className="eyebrow">Dicas</span>
                <h2>Conteúdo para cuidar melhor</h2>
              </div>
              <p>Orientações da nossa equipe sobre prevenção, rotina e sinais de alerta.</p>
            </header>

            <ul className="posts">
              <li className="post">
                <a href="#dicas">
                  <div className="post__img post__img--1">
                    <svg className="post__ico" viewBox="0 0 48 48" aria-hidden="true">
                      <use href="#i-alerta" />
                    </svg>
                  </div>
                  <span className="post__tag">Emergência</span>
                  <h3>7 sinais de que o seu pet precisa de atendimento agora</h3>
                  <p>Como diferenciar um mal-estar passageiro de uma urgência real.</p>
                </a>
              </li>
              <li className="post">
                <a href="#dicas">
                  <div className="post__img post__img--2">
                    <svg className="post__ico" viewBox="0 0 48 48" aria-hidden="true">
                      <use href="#i-escudo" />
                    </svg>
                  </div>
                  <span className="post__tag">Prevenção</span>
                  <h3>Calendário de vacinas: o que cães e gatos precisam</h3>
                  <p>Quais vacinas são obrigatórias e quando aplicar cada reforço.</p>
                </a>
              </li>
              <li className="post">
                <a href="#dicas">
                  <div className="post__img post__img--3">
                    <svg className="post__ico" viewBox="0 0 48 48" aria-hidden="true">
                      <use href="#i-termometro" />
                    </svg>
                  </div>
                  <span className="post__tag">Rotina</span>
                  <h3>Calor no verão: como proteger o pet da desidratação</h3>
                  <p>Cuidados simples que evitam problemas sérios no verão.</p>
                </a>
              </li>
            </ul>
          </div>
        </section>

        {/* AGENDAMENTO */}
        <section className="has-paws section section--creme" id="agendar">
          <svg className="paw paw--bl" viewBox="0 0 64 64" aria-hidden="true">
            <use href="#paw-gato" />
          </svg>
          <svg className="paw paw--tr paw--verde" viewBox="0 0 64 64" aria-hidden="true">
            <use href="#paw" />
          </svg>
          <svg className="paw paw--mr paw--verde" viewBox="0 0 64 64" aria-hidden="true">
            <use href="#paw-gato" />
          </svg>
          <div className="container split split--form">
            <div className="split__content">
              <span className="eyebrow">Agendamento</span>
              <h2>Agende a consulta do seu pet</h2>
              <p>
                Preencha os dados e a nossa equipe confirma o horário pelo WhatsApp. Em caso de
                emergência, não aguarde a resposta — <a href={`tel:${FONE_TEL}`}>ligue agora</a>{" "}
                ou venha direto à clínica.
              </p>

              <div className="info-box">
                <h3>Atendimento</h3>
                <p>
                  <strong>24 horas</strong>, todos os dias, inclusive fins de semana e feriados.
                </p>
                <p>
                  Av. Santos Dumont, 3131 — sala 2<br />
                  Aldeota, Fortaleza — CE, 60150-162
                </p>
              </div>
            </div>

            <form className="form" id="agendamentoForm" noValidate>
              <div className="field">
                <label htmlFor="nome">Seu nome *</label>
                <input type="text" id="nome" name="nome" required autoComplete="name" />
                <p className="error" data-error-for="nome" />
              </div>

              <div className="field">
                <label htmlFor="telefone">WhatsApp *</label>
                <input
                  type="tel"
                  id="telefone"
                  name="telefone"
                  required
                  inputMode="tel"
                  placeholder="(85) 90000-0000"
                  autoComplete="tel"
                />
                <p className="error" data-error-for="telefone" />
              </div>

              <div className="field-row">
                <div className="field">
                  <label htmlFor="pet">Nome do pet</label>
                  <input type="text" id="pet" name="pet" />
                </div>
                <div className="field">
                  <label htmlFor="servico">Serviço *</label>
                  <select id="servico" name="servico" required defaultValue="">
                    <option value="">Selecione…</option>
                    <option>Consulta</option>
                    <option>Vacinação</option>
                    <option>Exames / Ultrassonografia</option>
                    <option>Cirurgia</option>
                    <option>Banho e Tosa</option>
                    <option>Táxi Pet</option>
                    <option>Plano de Saúde Pet</option>
                    <option>Outro</option>
                  </select>
                  <p className="error" data-error-for="servico" />
                </div>
              </div>

              <div className="field">
                <label htmlFor="mensagem">Conte o que está acontecendo</label>
                <textarea
                  id="mensagem"
                  name="mensagem"
                  rows={4}
                  placeholder="Ex.: minha cachorra está comendo pouco há dois dias."
                />
              </div>

              <button type="submit" className="btn btn--laranja btn--block btn--lg">
                Enviar pelo WhatsApp
              </button>
              <p className="form__note">Ao enviar, abrimos o WhatsApp com a sua mensagem pronta.</p>
              <p className="form__status" id="formStatus" role="status" aria-live="polite" />
            </form>
          </div>
        </section>

        {/* CONTATO */}
        <section className="contact-band" id="contato">
          <div className="section" style={{ paddingBottom: "clamp(28px,4vw,44px)" }}>
            <div className="container">
              <header className="section__head">
                <span className="eyebrow">Contato</span>
                <h2>Onde estamos</h2>
                <p>Aldeota, Fortaleza — fácil de chegar de qualquer ponto da cidade.</p>
              </header>
            </div>
          </div>

          <div className="container contact">
            <div className="contact__card">
              <h2>
                Brili Pet
                <br />
                Clínica Veterinária
                <br />
                24 Horas
              </h2>
              <address>
                Av. Santos Dumont, 3131 — sala 2
                <br />
                Aldeota, Fortaleza — CE, 60150-162
              </address>
              <ul>
                <li>
                  Telefone: <a href={`tel:${FONE_TEL}`}>{FONE_DISPLAY}</a>
                </li>
                <li>
                  WhatsApp:{" "}
                  <a href={waLink()} target="_blank" rel="noopener noreferrer">
                    iniciar conversa
                  </a>
                </li>
                <li>
                  Instagram:{" "}
                  <a
                    href="https://instagram.com/brilipet.vet"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    @brilipet.vet
                  </a>
                </li>
                <li>
                  <strong>Aberto 24 horas, todos os dias</strong>
                </li>
              </ul>
              <a
                className="btn btn--light"
                href={`https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(
                  ENDERECO_MAPS
                )}`}
                target="_blank"
                rel="noopener noreferrer"
              >
                Ver no mapa →
              </a>
            </div>

            <div className="contact__map">
              <iframe
                title="Mapa com a localização da clínica"
                src={`https://www.google.com/maps?q=${encodeURIComponent(
                  ENDERECO_MAPS
                )}&output=embed`}
                width="100%"
                height="100%"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                allowFullScreen
              />
            </div>
          </div>
        </section>
      </main>

      <footer className="footer">
        <div className="container footer__grid">
          <div className="footer__brand">
            <img
              src="/brili-pet/logo-brili.svg"
              alt=""
              width={40}
              height={40}
              className="footer__logo-icon"
            />
            <span className="logo__text logo__text--footer">Brili Pet</span>
            <p>Clínica veterinária e petshop 24 horas. Cuidando de quem cuida de você.</p>
            <div className="social">
              <a
                href="https://instagram.com/brilipet.vet"
                target="_blank"
                rel="noopener noreferrer"
              >
                Instagram
              </a>
              <a href={waLink()} target="_blank" rel="noopener noreferrer">
                WhatsApp
              </a>
            </div>
          </div>

          <nav className="footer__nav" aria-label="Rodapé">
            <h3>Navegação</h3>
            <ul>
              <li>
                <a href="#servicos">Serviços</a>
              </li>
              <li>
                <a href="#sobre">Sobre</a>
              </li>
              <li>
                <a href="#plano">Plano de Saúde Pet</a>
              </li>
              <li>
                <a href="#loja">Loja</a>
              </li>
              <li>
                <a href="#taxi">Táxi Pet</a>
              </li>
              <li>
                <a href="#contato">Contato</a>
              </li>
            </ul>
          </nav>

          <div className="footer__contact">
            <h3>Contato</h3>
            <ul>
              <li>
                <a href={`tel:${FONE_TEL}`}>{FONE_DISPLAY}</a>
              </li>
              <li>
                Av. Santos Dumont, 3131 — sala 2<br />
                Aldeota — Fortaleza — CE, 60150-162
              </li>
              <li>
                <strong>Aberto 24 horas</strong>
              </li>
            </ul>
          </div>
        </div>

        <div className="container footer__bottom">
          <p>© {ano} Brili Pet. CNPJ 12.345.678/0001-90.</p>
          <p>Responsável técnico: Dra. Marina Alves — CRMV-CE 08421.</p>
        </div>
      </footer>

      <a
        className="wa-float"
        href={waLink()}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Falar no WhatsApp"
      >
        <WaGlyph />
        <span className="wa-float__label">Fale conosco</span>
      </a>

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
      />
    </div>

      {/* Fora do escopo .brilipet de propósito: dentro, as regras globais do
          site (ex.: `.brilipet a{color:verde}`) sobrescreviam as cores do selo. */}
      <BriliBadge />
    </>
  );
}
