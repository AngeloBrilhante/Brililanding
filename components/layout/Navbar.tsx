"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Menu, X, ArrowRight } from "lucide-react";
import BrandLogo from "./BrandLogo";
import Button from "@/components/ui/Button";
import { navItems, site } from "@/lib/config/site";
import { useLenis } from "@/components/providers/LenisProvider";
import { EASE } from "@/lib/motion";

/**
 * Navbar sticky. Ao rolar:
 * - Ganha fundo com blur/backdrop e borda (estado "scrolled").
 * - Reduz a altura suavemente (padding menor).
 * Navegação por âncora usa o Lenis (scroll suave) com offset da navbar.
 */
export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const lenis = useLenis();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Trava o scroll do body quando o menu mobile está aberto.
  useEffect(() => {
    document.body.style.overflow = menuOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [menuOpen]);

  const handleAnchor = (
    e: React.MouseEvent<HTMLAnchorElement>,
    href: string
  ) => {
    if (!href.startsWith("#")) return;
    e.preventDefault();
    setMenuOpen(false);
    const target = document.querySelector(href);
    if (!target) return;
    if (lenis) {
      lenis.scrollTo(target as HTMLElement, { offset: -90 });
    } else {
      target.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <header className="sticky top-0 z-40 w-full">
      <motion.div
        animate={{
          backgroundColor: scrolled
            ? "rgba(10,10,15,0.72)"
            : "rgba(10,10,15,0)",
          borderColor: scrolled
            ? "rgba(255,255,255,0.08)"
            : "rgba(255,255,255,0)",
        }}
        transition={{ duration: 0.4, ease: EASE }}
        className={`border-b ${
          scrolled ? "backdrop-blur-xl backdrop-saturate-150" : ""
        }`}
      >
        <div className="container-brili">
          <motion.nav
            animate={{ paddingTop: scrolled ? 10 : 18, paddingBottom: scrolled ? 10 : 18 }}
            transition={{ duration: 0.4, ease: EASE }}
            className="flex items-center justify-between"
          >
            <BrandLogo />

            {/* Menu desktop */}
            <div className="hidden items-center gap-1 lg:flex">
              {navItems.map((item) => (
                <a
                  key={item.href}
                  href={item.href}
                  onClick={(e) => handleAnchor(e, item.href)}
                  className="rounded-full px-4 py-2 text-sm text-cloud-muted transition-colors hover:bg-white/5 hover:text-cloud"
                >
                  {item.label}
                </a>
              ))}
            </div>

            {/* Ações desktop */}
            <div className="hidden items-center gap-2 lg:flex">
              <Button href={site.ctaLogin.href} variant="ghost" size="sm" magnetic={false}>
                {site.ctaLogin.label}
              </Button>
              <Button
                href={site.ctaPrimary.href}
                variant="primary"
                size="sm"
                onClick={(e) =>
                  handleAnchor(
                    e as React.MouseEvent<HTMLAnchorElement>,
                    site.ctaPrimary.href
                  )
                }
              >
                {site.ctaPrimary.label}
                <ArrowRight className="h-4 w-4" />
              </Button>
            </div>

            {/* Toggle mobile */}
            <button
              onClick={() => setMenuOpen((v) => !v)}
              aria-label={menuOpen ? "Fechar menu" : "Abrir menu"}
              aria-expanded={menuOpen}
              className="grid h-10 w-10 place-items-center rounded-full border border-white/10 text-cloud lg:hidden"
            >
              {menuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </motion.nav>
        </div>
      </motion.div>

      {/* Painel mobile */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.35, ease: EASE }}
            className="container-brili lg:hidden"
          >
            <div className="mt-2 glass rounded-3xl p-4">
              <div className="flex flex-col">
                {navItems.map((item) => (
                  <a
                    key={item.href}
                    href={item.href}
                    onClick={(e) => handleAnchor(e, item.href)}
                    className="rounded-2xl px-4 py-3 text-base text-cloud-muted transition-colors hover:bg-white/5 hover:text-cloud"
                  >
                    {item.label}
                  </a>
                ))}
              </div>
              <div className="mt-3 flex flex-col gap-2">
                <Button href={site.ctaLogin.href} variant="outline" size="md" magnetic={false}>
                  {site.ctaLogin.label}
                </Button>
                <Button
                  href={site.ctaPrimary.href}
                  variant="primary"
                  size="md"
                  magnetic={false}
                  onClick={(e) =>
                    handleAnchor(
                      e as React.MouseEvent<HTMLAnchorElement>,
                      site.ctaPrimary.href
                    )
                  }
                >
                  {site.ctaPrimary.label}
                  <ArrowRight className="h-4 w-4" />
                </Button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
