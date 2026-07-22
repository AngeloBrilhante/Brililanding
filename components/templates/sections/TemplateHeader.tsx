"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Menu, X } from "lucide-react";
import type { TemplateConfig } from "@/lib/templates/types";
import { useLenis } from "@/components/providers/LenisProvider";
import { EASE } from "@/lib/motion";

/**
 * Cabeçalho do template-demo: sticky, ganha fundo/sombra ao rolar.
 * Navegação por âncora usa o Lenis (herdado do root) com fallback nativo.
 * Cores 100% vindas do tema (CSS vars) para servir a qualquer nicho.
 */
export default function TemplateHeader({ config }: { config: TemplateConfig }) {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const lenis = useLenis();
  const wa = config.contact.whatsapp;

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const goTo = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    if (!href.startsWith("#")) return;
    e.preventDefault();
    setOpen(false);
    const el = document.querySelector(href);
    if (!el) return;
    if (lenis) lenis.scrollTo(el as HTMLElement, { offset: -80 });
    else el.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <header
      className="sticky top-0 z-40 transition-all duration-300"
      style={{
        background: scrolled ? "var(--t-surface)" : "transparent",
        borderBottom: scrolled
          ? "1px solid var(--t-border)"
          : "1px solid transparent",
        boxShadow: scrolled ? "0 10px 30px -20px rgba(0,0,0,0.35)" : "none",
        backdropFilter: scrolled ? "saturate(1.2) blur(8px)" : "none",
      }}
    >
      <div className="mx-auto flex max-w-6xl items-center justify-between px-5 py-4 sm:px-8">
        {/* Logo */}
        <a
          href="#inicio"
          onClick={(e) => goTo(e, "#inicio")}
          className="flex items-center gap-2.5"
        >
          <span
            className="grid h-10 w-10 place-items-center rounded-2xl text-xl"
            style={{ background: "var(--t-primary)" }}
          >
            {config.logoEmoji}
          </span>
          <span
            className="text-lg font-extrabold"
            style={{ color: "var(--t-ink)" }}
          >
            {config.businessName}
          </span>
        </a>

        {/* Nav desktop */}
        <nav className="hidden items-center gap-1 md:flex">
          {config.nav.map((item) => (
            <a
              key={item.href}
              href={item.href}
              onClick={(e) => goTo(e, item.href)}
              className="rounded-full px-4 py-2 text-sm font-semibold transition-colors hover:opacity-70"
              style={{ color: "var(--t-ink)" }}
            >
              {item.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <a
            href={wa ? `https://wa.me/${wa}` : "#contato"}
            target={wa ? "_blank" : undefined}
            rel={wa ? "noopener noreferrer" : undefined}
            onClick={wa ? undefined : (e) => goTo(e, "#contato")}
            className="hidden rounded-full px-5 py-2.5 text-sm font-bold shadow-sm transition-transform hover:-translate-y-0.5 sm:inline-flex"
            style={{ background: "var(--t-primary)", color: "var(--t-primary-ink)" }}
          >
            {config.contact.cta}
          </a>
          <button
            onClick={() => setOpen((v) => !v)}
            aria-label={open ? "Fechar menu" : "Abrir menu"}
            className="grid h-10 w-10 place-items-center rounded-full md:hidden"
            style={{ border: "1px solid var(--t-border)", color: "var(--t-ink)" }}
          >
            {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Menu mobile */}
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.3, ease: EASE }}
            className="overflow-hidden md:hidden"
            style={{ background: "var(--t-surface)", borderTop: "1px solid var(--t-border)" }}
          >
            <div className="mx-auto flex max-w-6xl flex-col px-5 py-3 sm:px-8">
              {config.nav.map((item) => (
                <a
                  key={item.href}
                  href={item.href}
                  onClick={(e) => goTo(e, item.href)}
                  className="rounded-xl px-3 py-3 text-base font-semibold"
                  style={{ color: "var(--t-ink)" }}
                >
                  {item.label}
                </a>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
