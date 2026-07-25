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
 *
 * Visual neutro/claro (card de vidro branco) para conviver com qualquer
 * template — todos são de tema claro. A cor roxa da marca fica só no botão de
 * ação, que é o que precisa chamar atenção.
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
            className="relative w-[min(290px,calc(100vw-2rem))] overflow-hidden rounded-2xl border border-black/[0.06] bg-white/90 p-4 pr-9 shadow-xl backdrop-blur-xl"
          >
            {/* brilho da marca — bem sutil sobre o branco */}
            <div className="pointer-events-none absolute -right-6 -top-6 h-24 w-24 rounded-full bg-brand-400/20 blur-2xl" />

            <button
              onClick={() => setOpen(false)}
              aria-label="Minimizar"
              className="absolute right-2 top-2 rounded-full p-1 text-paper-ink/40 transition-colors hover:bg-black/5 hover:text-paper-ink"
            >
              <X className="h-4 w-4" />
            </button>

            <div className="relative flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-brand-600">
              <Sparkles className="h-3.5 w-3.5" />
              Modelo criado pela Brili
            </div>
            <p className="relative mt-2 text-sm leading-snug text-paper-ink">
              Gostou deste site? A gente cria um{" "}
              <span className="accent-serif text-brand-600">igualzinho</span> pro
              seu negócio.
            </p>

            <div className="relative mt-3 flex items-center gap-2">
              <Link
                href="/#orcamento"
                className="inline-flex flex-1 items-center justify-center gap-1.5 rounded-full bg-brand-gradient px-3 py-2 text-sm font-semibold text-white shadow-md transition-transform hover:-translate-y-0.5"
              >
                Quero o meu
                <ArrowRight className="h-3.5 w-3.5" />
              </Link>
              <Link
                href="/#templates"
                className="rounded-full border border-black/10 px-3 py-2 text-sm font-medium text-paper-soft transition-colors hover:text-paper-ink"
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
            className="inline-flex items-center gap-2 rounded-full border border-black/[0.06] bg-white/90 px-4 py-2.5 text-sm font-semibold text-paper-ink shadow-lg backdrop-blur-xl"
          >
            <Sparkles className="h-4 w-4 text-brand-600" />
            Feito pela Brili
          </motion.button>
        )}
      </AnimatePresence>
    </div>
  );
}
