"use client";

import { useEffect, useRef } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import Button from "@/components/ui/Button";
import WhatsAppIcon from "@/components/ui/WhatsAppIcon";
import { LaptopFrame, PhoneFrame } from "@/components/ui/DeviceFrame";
import { waHref } from "@/lib/config/site";
import { fadeUp, staggerContainer, EASE } from "@/lib/motion";

/**
 * HERO — composição editorial em duas colunas.
 *
 * Esquerda: badge → título muito grande → texto curto → dois CTAs →
 * indicadores de confiança. Direita: notebook com um site real da Brili e um
 * smartphone parcialmente sobreposto.
 *
 * Fundo: vídeo em loop (silenciado) cobrindo a primeira dobra, com um véu
 * escuro por cima para o texto continuar legível e um fade inferior que funde
 * o hero na seção preta seguinte. Sem áudio (muted, exigido para autoplay).
 * Respeita prefers-reduced-motion: pausa o vídeo no primeiro quadro.
 */

const TRUST = [
  { value: "12 dias", label: "prazo médio de entrega" },
  { value: "< 1,5s", label: "tempo de carregamento" },
  { value: "Direto", label: "atendimento com quem cria e programa" },
];

export default function Hero() {
  const reduce = useReducedMotion();
  const videoRef = useRef<HTMLVideoElement>(null);

  // Movimento reduzido: pausa no primeiro quadro (o autoplay no markup mantém
  // o SSR estável; aqui só desligamos após hidratar).
  useEffect(() => {
    const v = videoRef.current;
    if (v && reduce) {
      v.pause();
      v.currentTime = 0;
    }
  }, [reduce]);

  return (
    <section id="topo" className="relative overflow-hidden pb-24 pt-32 sm:pb-32 sm:pt-40 lg:pb-40 lg:pt-44">
      {/* ---------------- fundo em vídeo ---------------- */}
      <div aria-hidden className="pointer-events-none absolute inset-0 z-0 overflow-hidden">
        <video
          ref={videoRef}
          autoPlay
          muted
          loop
          playsInline
          preload="auto"
          className="h-full w-full object-cover"
        >
          <source src="/hero-bg.mp4" type="video/mp4" />
        </video>

        {/* véu base — leve, só para o preto da marca respirar sob o movimento */}
        <div className="absolute inset-0 bg-ink/25" />
        {/* mais escuro à esquerda, onde vive o título (menos denso que antes) */}
        <div className="absolute inset-0 bg-[linear-gradient(90deg,#08080A_0%,rgba(8,8,10,0.55)_42%,rgba(8,8,10,0.12)_100%)]" />
        {/* fade sob a navbar e para a próxima seção preta */}
        <div className="absolute inset-x-0 top-0 h-28 bg-gradient-to-b from-ink to-transparent" />
        <div className="absolute inset-x-0 bottom-0 h-44 bg-gradient-to-b from-transparent to-ink" />
      </div>

      <div className="container-brili relative z-10">
        <div className="grid items-center gap-16 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.05fr)] lg:gap-12">
          {/* ---------------- coluna de texto ---------------- */}
          <motion.div variants={staggerContainer(0.09)} initial="hidden" animate="visible">
            <motion.span
              variants={fadeUp}
              className="inline-flex items-center gap-2.5 rounded-full border border-white/[0.1] px-3.5 py-1.5 text-[13px] text-cloud-muted"
            >
              <span className="h-1.5 w-1.5 rounded-full bg-brand-500" />
              Estúdio de design e desenvolvimento
            </motion.span>

            <motion.h1
              variants={fadeUp}
              className="mt-8 text-[clamp(2.75rem,7.5vw,5.25rem)] font-semibold leading-[0.94] tracking-[-0.03em]"
            >
              Sites que
              <br />
              fazem o seu
              <br />
              negócio <span className="accent-serif">crescer</span>.
            </motion.h1>

            <motion.p
              variants={fadeUp}
              className="mt-8 max-w-md text-[17px] leading-relaxed text-cloud-muted"
            >
              Projetamos e construímos presenças digitais sob medida — do
              posicionamento à última linha de código.
            </motion.p>

            <motion.div variants={fadeUp} className="mt-10 flex flex-wrap items-center gap-3">
              <Button href={waHref} target="_blank" rel="noopener noreferrer" size="lg">
                <WhatsAppIcon className="h-[18px] w-[18px]" />
                Quero vender mais
              </Button>
              <Button href="#trabalhos" variant="outline" size="lg">
                Ver trabalhos
                <ArrowRight className="h-4 w-4" />
              </Button>
            </motion.div>

            {/* indicadores de confiança */}
            <motion.dl
              variants={fadeUp}
              className="mt-14 flex flex-wrap gap-x-10 gap-y-6 border-t border-white/[0.08] pt-8"
            >
              {TRUST.map((t) => (
                <div key={t.label}>
                  <dt className="font-display text-2xl font-medium tracking-tight text-cloud">
                    {t.value}
                  </dt>
                  <dd className="mt-1 text-[13px] text-cloud-faint">{t.label}</dd>
                </div>
              ))}
            </motion.dl>
          </motion.div>

          {/* ---------------- coluna dos mockups ---------------- */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, ease: EASE, delay: 0.25 }}
            className="relative"
          >
            {/* pb/pr abrem espaço para o celular sobreposto no canto */}
            <div className="relative pb-16 pr-6 sm:pb-20 sm:pr-10">
              <LaptopFrame
                src="/mockups/hero-desktop.jpg"
                alt="Site criado pela Brili para uma revenda de veículos"
                priority
              />

              <PhoneFrame
                src="/mockups/hero-mobile.jpg"
                alt="O mesmo site em versão mobile"
                priority
                className="absolute bottom-0 right-0 z-10 w-[30%] max-w-[168px]"
              />
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
