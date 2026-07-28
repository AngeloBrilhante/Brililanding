"use client";

import { useCallback, useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Menu, X } from "lucide-react";
import BrandLogo from "./BrandLogo";
import Button from "@/components/ui/Button";
import WhatsAppIcon from "@/components/ui/WhatsAppIcon";
import { navItems, site } from "@/lib/config/site";
import { useLenis } from "@/components/providers/LenisProvider";
import { EASE } from "@/lib/motion";

/**
 * Navbar flutuante: faixa fina e translúcida, blur discreto, raio pequeno.
 * Não encolhe no scroll — apenas ganha fundo e o fio de borda aparece.
 * Menu minimalista com sublinhado animado; um único CTA em destaque.
 * A navegação por âncora passa pelo Lenis (com offset da barra).
 */
export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const lenis = useLenis();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 16);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Trava o scroll do body com o menu mobile aberto.
  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  const goTo = useCallback(
    (href: string) => (e: React.MouseEvent) => {
      if (!href.startsWith("#")) return;
      const el = document.querySelector(href);
      if (!el) return;
      e.preventDefault();
      setOpen(false);
      if (lenis) lenis.scrollTo(el as HTMLElement, { offset: -96 });
      else el.scrollIntoView({ behavior: "smooth" });
    },
    [lenis]
  );

  return (
    <header className="fixed inset-x-0 top-0 z-50 px-4 pt-4 sm:px-6 sm:pt-5">
      <nav
        className={`mx-auto flex h-16 w-full max-w-[1180px] items-center gap-6 rounded-xl px-4 transition-colors duration-500 sm:px-5 ${
          scrolled
            ? "border border-white/[0.08] bg-ink/70 backdrop-blur-xl"
            : "border border-transparent"
        }`}
      >
        <BrandLogo onClick={undefined} />

        <ul className="mx-auto hidden items-center gap-8 md:flex">
          {navItems.map((item) => (
            <li key={item.href}>
              <a
                href={item.href}
                onClick={goTo(item.href)}
                className="link-underline text-[15px] text-cloud-muted transition-colors duration-200 hover:text-cloud"
              >
                {item.label}
              </a>
            </li>
          ))}
        </ul>

        <div className="ml-auto flex items-center gap-4 md:ml-0">
          <a
            href={site.ctaLogin.href}
            onClick={goTo(site.ctaLogin.href)}
            className="link-underline hidden text-[15px] text-cloud-muted transition-colors duration-200 hover:text-cloud lg:inline-block"
          >
            {site.ctaLogin.label}
          </a>
          <Button
            href={site.ctaPrimary.href}
            target="_blank"
            rel="noopener noreferrer"
            size="md"
            className="hidden sm:inline-flex"
          >
            <WhatsAppIcon className="h-4 w-4" />
            {site.ctaPrimary.label}
          </Button>

          <button
            onClick={() => setOpen((v) => !v)}
            aria-label={open ? "Fechar menu" : "Abrir menu"}
            aria-expanded={open}
            className="grid h-11 w-11 place-items-center rounded-full border border-white/10 text-cloud transition-colors duration-200 hover:border-white/25 md:hidden"
          >
            {open ? <X className="h-[18px] w-[18px]" /> : <Menu className="h-[18px] w-[18px]" />}
          </button>
        </div>
      </nav>

      {/* painel mobile */}
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.28, ease: EASE }}
            className="mx-auto mt-2 w-full max-w-[1180px] overflow-hidden rounded-xl border border-white/[0.08] bg-ink/95 backdrop-blur-xl md:hidden"
          >
            <ul className="flex flex-col p-2">
              {navItems.map((item) => (
                <li key={item.href}>
                  <a
                    href={item.href}
                    onClick={goTo(item.href)}
                    className="block rounded-lg px-4 py-3.5 text-lg text-cloud transition-colors duration-200 hover:bg-white/[0.04]"
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
            <div className="p-4 pt-2">
              <Button
                href={site.ctaPrimary.href}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => setOpen(false)}
                size="lg"
                className="w-full"
              >
                <WhatsAppIcon className="h-[18px] w-[18px]" />
                {site.ctaPrimary.label}
              </Button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
