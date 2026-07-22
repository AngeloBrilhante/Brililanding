"use client";

import { createContext, useContext, useEffect, useRef, useState } from "react";
import Lenis from "lenis";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

/**
 * Smooth scroll global com Lenis + ponte para o GSAP ScrollTrigger.
 *
 * Decisões:
 * - Lenis controla o scroll; a cada frame chamamos ScrollTrigger.update() para
 *   que as animações de scroll (parallax/pin) fiquem perfeitamente sincronizadas.
 * - Se o usuário pede `prefers-reduced-motion`, NÃO inicializamos o Lenis
 *   (mantém o scroll nativo do navegador, sem "peso").
 * - Expomos a instância via contexto para a navbar rolar até âncoras suavemente.
 */
const LenisContext = createContext<Lenis | null>(null);

export const useLenis = () => useContext(LenisContext);

export default function LenisProvider({
  children,
}: {
  children: React.ReactNode;
}) {
  const [lenis, setLenis] = useState<Lenis | null>(null);
  const rafRef = useRef<number | null>(null);

  useEffect(() => {
    if (typeof window === "undefined") return;

    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    gsap.registerPlugin(ScrollTrigger);

    if (prefersReduced) {
      // Sem smooth scroll — apenas garante que o ScrollTrigger funcione no scroll nativo.
      ScrollTrigger.refresh();
      return;
    }

    const instance = new Lenis({
      duration: 1.15,
      easing: (t: number) => 1 - Math.pow(1 - t, 3), // ease-out cubic
      smoothWheel: true,
      touchMultiplier: 1.6,
    });

    setLenis(instance);

    // Mantém o ScrollTrigger em sincronia com a posição do Lenis.
    instance.on("scroll", ScrollTrigger.update);

    const raf = (time: number) => {
      instance.raf(time);
      rafRef.current = requestAnimationFrame(raf);
    };
    rafRef.current = requestAnimationFrame(raf);

    ScrollTrigger.refresh();

    return () => {
      if (rafRef.current) cancelAnimationFrame(rafRef.current);
      instance.destroy();
      setLenis(null);
    };
  }, []);

  return (
    <LenisContext.Provider value={lenis}>{children}</LenisContext.Provider>
  );
}
