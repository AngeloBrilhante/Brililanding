"use client";

import { motion } from "framer-motion";
import { fadeUp, staggerContainer, inViewport } from "@/lib/motion";

/**
 * Manifesto — a seção mais vazia da página, e é assim de propósito.
 * Um parágrafo grande, quase sem concorrência visual, para dar respiro entre
 * o hero e os trabalhos. Tipografia como único elemento.
 */
export default function Statement() {
  return (
    <section className="py-28 sm:py-40 lg:py-48">
      <div className="container-narrow">
        <motion.div
          variants={staggerContainer(0.12)}
          initial="hidden"
          whileInView="visible"
          viewport={inViewport}
        >
          <motion.span variants={fadeUp} className="eyebrow">
            <span className="index-num">(01)</span>
            Quem somos
          </motion.span>

          <motion.p
            variants={fadeUp}
            className="mt-10 max-w-4xl text-balance text-[clamp(1.75rem,4.2vw,3.1rem)] font-medium leading-[1.18] tracking-[-0.02em] text-cloud"
          >
            A maioria dos sites existe para estar no ar. Os nossos existem para{" "}
            <span className="text-brand-400">vender</span> — cada bloco tem uma
            razão de estar ali, e o que não tem, a gente tira.
          </motion.p>

          <motion.p
            variants={fadeUp}
            className="mt-10 max-w-xl text-[17px] leading-relaxed text-cloud-muted"
          >
            Somos um estúdio pequeno por escolha. Poucos projetos por vez,
            atendimento direto com quem desenha e programa, e nenhuma etapa
            terceirizada.
          </motion.p>
        </motion.div>
      </div>
    </section>
  );
}
