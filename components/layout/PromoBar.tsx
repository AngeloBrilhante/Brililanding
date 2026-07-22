"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { X, Sparkles } from "lucide-react";
import { promo } from "@/lib/config/site";
import { EASE } from "@/lib/motion";

/**
 * Barra de promo fina no topo (estilo Squarespace), fechável.
 * Ao fechar, colapsa a altura suavemente e some.
 */
export default function PromoBar() {
  const [open, setOpen] = useState(true);

  return (
    <AnimatePresence initial={false}>
      {open && (
        <motion.div
          initial={{ height: 0, opacity: 0 }}
          animate={{ height: "auto", opacity: 1 }}
          exit={{ height: 0, opacity: 0 }}
          transition={{ duration: 0.5, ease: EASE }}
          className="relative z-50 overflow-hidden bg-brand-gradient bg-[length:200%_200%] animate-gradient-pan text-white"
        >
          <div className="container-brili flex items-center justify-center gap-x-3 gap-y-1 py-2.5 pr-8 text-center text-xs sm:pr-0 sm:text-sm">
            <Sparkles className="hidden h-4 w-4 shrink-0 sm:block" aria-hidden />
            <a href={promo.href} className="inline-flex flex-wrap items-center justify-center gap-x-2">
              <span className="font-medium">{promo.text}</span>
              <span className="opacity-90">
                {promo.couponLabel}{" "}
                <span className="rounded-md bg-white/20 px-2 py-0.5 font-mono font-semibold tracking-wide">
                  {promo.coupon}
                </span>
              </span>
            </a>
          </div>
          <button
            onClick={() => setOpen(false)}
            aria-label="Fechar aviso"
            className="absolute right-3 top-1/2 -translate-y-1/2 rounded-full p-1.5 text-white/80 transition-colors hover:bg-white/15 hover:text-white"
          >
            <X className="h-4 w-4" />
          </button>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
