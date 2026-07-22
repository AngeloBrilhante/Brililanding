"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { X, Sparkles, ArrowRight } from "lucide-react";
import Link from "next/link";
import { EASE } from "@/lib/motion";

/**
 * Selo flutuante da Brili — o "gancho de venda".
 * Aparece sobre o template-demo lembrando que o site é um modelo da Brili e
 * leva de volta ao contato. Fechável, mas volta a aparecer num mini-botão.
 * Sempre no tema escuro da Brili (contrasta com o tema claro do demo).
 */
export default function BriliBadge() {
  const [open, setOpen] = useState(true);

  return (
    <div className="fixed bottom-4 right-4 z-[60] print:hidden">
      <AnimatePresence mode="wait">
        {open ? (
          <motion.div
            key="card"
            initial={{ opacity: 0, y: 20, scale: 0.9 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.9 }}
            transition={{ duration: 0.4, ease: EASE }}
            className="relative w-[min(290px,calc(100vw-2rem))] overflow-hidden rounded-2xl border border-white/10 bg-[#0A0A0F]/95 p-4 pr-9 shadow-2xl backdrop-blur-xl"
          >
            {/* brilho da marca */}
            <div className="pointer-events-none absolute -right-6 -top-6 h-24 w-24 rounded-full bg-brand-600/40 blur-2xl" />

            <button
              onClick={() => setOpen(false)}
              aria-label="Minimizar"
              className="absolute right-2 top-2 rounded-full p-1 text-cloud-faint transition-colors hover:bg-white/10 hover:text-cloud"
            >
              <X className="h-4 w-4" />
            </button>

            <div className="relative flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-brand-300">
              <Sparkles className="h-3.5 w-3.5" />
              Modelo criado pela Brili
            </div>
            <p className="relative mt-2 text-sm leading-snug text-cloud">
              Gostou deste site? A gente cria um{" "}
              <span className="accent-serif text-brand-300">igualzinho</span> pro
              seu negócio.
            </p>

            <div className="relative mt-3 flex items-center gap-2">
              <Link
                href="/#orcamento"
                className="inline-flex flex-1 items-center justify-center gap-1.5 rounded-full bg-brand-gradient px-3 py-2 text-sm font-semibold text-white shadow-glow transition-transform hover:-translate-y-0.5"
              >
                Quero o meu
                <ArrowRight className="h-3.5 w-3.5" />
              </Link>
              <Link
                href="/#templates"
                className="rounded-full border border-white/10 px-3 py-2 text-sm font-medium text-cloud-muted transition-colors hover:text-cloud"
              >
                Voltar
              </Link>
            </div>
          </motion.div>
        ) : (
          <motion.button
            key="mini"
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.8 }}
            transition={{ duration: 0.3, ease: EASE }}
            onClick={() => setOpen(true)}
            className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-[#0A0A0F]/95 px-4 py-2.5 text-sm font-semibold text-cloud shadow-2xl backdrop-blur-xl"
          >
            <Sparkles className="h-4 w-4 text-brand-300" />
            Feito pela Brili
          </motion.button>
        )}
      </AnimatePresence>
    </div>
  );
}
