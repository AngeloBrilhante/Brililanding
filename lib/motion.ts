import type { Variants, Transition } from "framer-motion";

/**
 * Curvas de easing e variantes compartilhadas.
 * Regra do projeto: NADA de linear. A curva padrão [0.22, 1, 0.36, 1]
 * é um "ease-out expo" suave — entra rápido e desacelera com elegância.
 */
export const EASE = [0.22, 1, 0.36, 1] as const;
export const EASE_IN_OUT = [0.65, 0, 0.35, 1] as const;

export const baseTransition: Transition = {
  duration: 0.8,
  ease: EASE,
};

/** Fade + slide-up padrão para textos e cards. */
export const fadeUp: Variants = {
  hidden: { opacity: 0, y: 28 },
  visible: {
    opacity: 1,
    y: 0,
    transition: baseTransition,
  },
};

export const fadeIn: Variants = {
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: { duration: 0.9, ease: EASE } },
};

export const scaleIn: Variants = {
  hidden: { opacity: 0, scale: 0.94 },
  visible: {
    opacity: 1,
    scale: 1,
    transition: { duration: 0.9, ease: EASE },
  },
};

/** Container que aplica stagger nos filhos (usar com fadeUp nos itens). */
export const staggerContainer = (stagger = 0.09, delay = 0): Variants => ({
  hidden: {},
  visible: {
    transition: {
      staggerChildren: stagger,
      delayChildren: delay,
    },
  },
});

/** Viewport padrão para whileInView — dispara uma vez, um pouco antes de entrar. */
export const inViewport = { once: true, amount: 0.3, margin: "0px 0px -10% 0px" };
