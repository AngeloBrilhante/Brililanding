"use client";

import { useRef } from "react";
import { motion, useSpring, useReducedMotion } from "framer-motion";

/**
 * Efeito "magnético": o elemento é levemente atraído para o cursor enquanto
 * o mouse passa por cima, voltando à origem com mola suave ao sair.
 * Usado em botões e cards principais. Desativado em reduced-motion / touch.
 */
export default function Magnetic({
  children,
  strength = 0.35,
  className,
}: {
  children: React.ReactNode;
  strength?: number;
  className?: string;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();

  const x = useSpring(0, { stiffness: 180, damping: 15, mass: 0.4 });
  const y = useSpring(0, { stiffness: 180, damping: 15, mass: 0.4 });

  const handleMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (reduce) return;
    const el = ref.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const relX = e.clientX - (rect.left + rect.width / 2);
    const relY = e.clientY - (rect.top + rect.height / 2);
    x.set(relX * strength);
    y.set(relY * strength);
  };

  const reset = () => {
    x.set(0);
    y.set(0);
  };

  return (
    <motion.div
      ref={ref}
      onMouseMove={handleMove}
      onMouseLeave={reset}
      style={{ x, y }}
      className={className}
    >
      {children}
    </motion.div>
  );
}
