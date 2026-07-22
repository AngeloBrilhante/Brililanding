"use client";

import { motion, useReducedMotion, type Variants } from "framer-motion";
import { EASE, inViewport } from "@/lib/motion";

type Direction = "up" | "down" | "left" | "right" | "none";

const OFFSET: Record<Direction, { x?: number; y?: number }> = {
  up: { y: 28 },
  down: { y: -28 },
  left: { x: 40 },
  right: { x: -40 },
  none: {},
};

/**
 * Wrapper de "reveal on scroll" (fade + slide) usado em toda a página.
 * - Dispara uma vez quando entra na viewport (whileInView).
 * - Respeita prefers-reduced-motion: com movimento reduzido, apenas aparece
 *   instantaneamente (sem deslocamento), preservando acessibilidade.
 */
export default function Reveal({
  children,
  direction = "up",
  delay = 0,
  duration = 0.8,
  className,
  as = "div",
}: {
  children: React.ReactNode;
  direction?: Direction;
  delay?: number;
  duration?: number;
  className?: string;
  as?: "div" | "section" | "span" | "li" | "article";
}) {
  const reduce = useReducedMotion();
  const MotionTag = motion[as] as typeof motion.div;

  const variants: Variants = {
    hidden: reduce ? { opacity: 0 } : { opacity: 0, ...OFFSET[direction] },
    visible: {
      opacity: 1,
      x: 0,
      y: 0,
      transition: { duration, ease: EASE, delay },
    },
  };

  return (
    <MotionTag
      className={className}
      variants={variants}
      initial="hidden"
      whileInView="visible"
      viewport={inViewport}
    >
      {children}
    </MotionTag>
  );
}
