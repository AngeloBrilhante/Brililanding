"use client";

import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useReducedMotion } from "framer-motion";

/**
 * Parallax via GSAP ScrollTrigger.
 * Move o elemento no eixo Y conforme a seção passa pela viewport (scrub),
 * criando profundidade nos mockups. `distance` = deslocamento total em px.
 * Aplicar em um wrapper "externo"; deixe a animação de float (CSS) num filho,
 * para os dois transforms não colidirem.
 */
export function useGsapParallax<T extends HTMLElement = HTMLDivElement>(
  distance = 80
) {
  const ref = useRef<T>(null);
  const reduce = useReducedMotion();

  useEffect(() => {
    if (reduce) return;
    const el = ref.current;
    if (!el) return;

    // No mobile o viewport é curto: reduz o deslocamento para o mockup não "saltar".
    const isMobile = window.matchMedia("(max-width: 640px)").matches;
    const dist = isMobile ? distance * 0.4 : distance;

    gsap.registerPlugin(ScrollTrigger);
    const ctx = gsap.context(() => {
      gsap.fromTo(
        el,
        { y: -dist },
        {
          y: dist,
          ease: "none",
          scrollTrigger: {
            trigger: el,
            start: "top bottom",
            end: "bottom top",
            scrub: 0.6,
          },
        }
      );
    });

    return () => ctx.revert();
  }, [distance, reduce]);

  return ref;
}
