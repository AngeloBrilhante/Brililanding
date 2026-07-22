"use client";

import { motion } from "framer-motion";
import { Star, ArrowRight } from "lucide-react";
import Aurora from "@/components/ui/Aurora";
import Button from "@/components/ui/Button";
import { BrowserFrame, DashboardMock, PhoneMock } from "@/components/mockups";
import { useGsapParallax } from "@/lib/hooks/useGsapParallax";
import { fadeUp, staggerContainer, EASE } from "@/lib/motion";

/**
 * HERO — o coração da página.
 * Composição:
 *  - Aurora animada + halo radial ao fundo.
 *  - Título com palavra de acento em serif itálica ("crescer").
 *  - CTAs de agência: "Ver modelos do meu ramo" (leva à galeria) e "Pedir orçamento".
 *  - Mockups flutuando em ângulos, com parallax (GSAP) e float loop (CSS).
 * A entrada dos elementos é orquestrada com stagger no mount (não no scroll,
 * pois é a primeira dobra).
 */
export default function Hero() {
  // Parallax nos mockups (profundidades diferentes = sensação de camadas).
  const dashParallax = useGsapParallax(70);
  const phoneParallax = useGsapParallax(120);

  return (
    <section id="topo" className="relative overflow-hidden pb-24 pt-14 sm:pb-32 sm:pt-20">
      <Aurora />

      <div className="container-brili relative">
        {/* Bloco de texto + input */}
        <motion.div
          variants={staggerContainer(0.12, 0.05)}
          initial="hidden"
          animate="visible"
          className="mx-auto max-w-3xl text-center"
        >
          <motion.div
            variants={fadeUp}
            className="mx-auto mb-6 inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.04] px-4 py-1.5 text-sm text-cloud-muted"
          >
            <span className="flex -space-x-0.5 text-brand-300">
              {Array.from({ length: 5 }).map((_, i) => (
                <Star key={i} className="h-3.5 w-3.5 fill-current" />
              ))}
            </span>
            +120 negócios já no ar com a Brili
          </motion.div>

          <motion.h1
            variants={fadeUp}
            className="text-balance text-[2.4rem] font-semibold leading-[1.05] sm:text-6xl sm:leading-[1.02] lg:text-7xl"
          >
            Um site que faz seu negócio{" "}
            <span className="accent-serif">crescer</span>.
          </motion.h1>

          <motion.p
            variants={fadeUp}
            className="mx-auto mt-6 max-w-xl text-lg leading-relaxed text-cloud-muted"
          >
            A Brili cria sites profissionais sob medida para o seu negócio —
            design premium, carregamento rápido e feitos para transformar
            visitantes em clientes.
          </motion.p>

          <motion.div
            variants={fadeUp}
            className="mt-9 flex flex-col items-center justify-center gap-3 sm:flex-row"
          >
            <Button href="#templates" variant="primary" size="lg">
              Ver modelos do meu ramo
              <ArrowRight className="h-4 w-4" />
            </Button>
            <Button href="#orcamento" variant="outline" size="lg" magnetic={false}>
              Pedir orçamento
            </Button>
          </motion.div>
        </motion.div>

        {/* Palco dos mockups flutuantes */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, ease: EASE, delay: 0.5 }}
          className="relative mx-auto mt-10 max-w-4xl sm:mt-20"
        >
          {/* brilho sob o palco */}
          <div className="absolute inset-x-10 bottom-4 h-32 rounded-[50%] bg-brand-600/30 blur-[50px] sm:bottom-6 sm:h-40 sm:blur-[90px]" />

          {/*
            MOBILE: um único celular, reto e centralizado — leitura limpa e
            "cara de app". Fica no fluxo normal (sem altura fixa = sem scroll morto).
          */}
          <div className="relative flex justify-center sm:hidden">
            <div className="w-[228px] animate-float">
              <PhoneMock />
            </div>
          </div>

          {/*
            SM+: composição rica com dashboard + celular sobrepostos e parallax.
            Precisa de altura fixa por causa do posicionamento absoluto.
          */}
          <div className="relative hidden h-[440px] sm:block">
            {/* Dashboard principal (leve rotação) */}
            <div
              ref={dashParallax}
              className="absolute left-1/2 top-4 w-[72%] max-w-[620px] -translate-x-1/2"
            >
              <div className="animate-float [transform:perspective(1600px)_rotateX(6deg)]">
                <BrowserFrame url="minhaempresa.brili.com.br" className="shadow-card-hover">
                  <DashboardMock />
                </BrowserFrame>
              </div>
            </div>

            {/* Telefone flutuante (canto direito, ângulo) */}
            <div
              ref={phoneParallax}
              className="absolute bottom-0 right-6 w-[168px]"
            >
              <div className="animate-float-slow [transform:rotate(6deg)]">
                <PhoneMock />
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
