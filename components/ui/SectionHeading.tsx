"use client";

import { motion } from "framer-motion";
import { fadeUp, staggerContainer, inViewport } from "@/lib/motion";

/**
 * Cabeçalho de seção reutilizável: eyebrow + título (com acento serif via HTML)
 * + subtítulo opcional. Entra com stagger suave ao aparecer na viewport.
 * `title` aceita ReactNode para permitir a palavra em <span className="accent-serif">.
 */
export default function SectionHeading({
  eyebrow,
  title,
  subtitle,
  align = "center",
  className = "",
}: {
  eyebrow?: string;
  title: React.ReactNode;
  subtitle?: React.ReactNode;
  align?: "center" | "left";
  className?: string;
}) {
  const alignment =
    align === "center" ? "items-center text-center" : "items-start text-left";

  return (
    <motion.div
      variants={staggerContainer(0.12)}
      initial="hidden"
      whileInView="visible"
      viewport={inViewport}
      className={`flex flex-col ${alignment} ${className}`}
    >
      {eyebrow && (
        <motion.span variants={fadeUp} className="eyebrow mb-4">
          <span className="h-1.5 w-1.5 rounded-full bg-brand-400 shadow-glow" />
          {eyebrow}
        </motion.span>
      )}
      <motion.h2
        variants={fadeUp}
        className={`max-w-3xl text-balance text-4xl font-semibold leading-[1.05] sm:text-5xl lg:text-[3.4rem] ${
          align === "center" ? "mx-auto" : ""
        }`}
      >
        {title}
      </motion.h2>
      {subtitle && (
        <motion.p
          variants={fadeUp}
          className={`mt-5 max-w-2xl text-base leading-relaxed text-cloud-muted sm:text-lg ${
            align === "center" ? "mx-auto" : ""
          }`}
        >
          {subtitle}
        </motion.p>
      )}
    </motion.div>
  );
}
