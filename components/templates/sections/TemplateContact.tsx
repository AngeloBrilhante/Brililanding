"use client";

import { motion } from "framer-motion";
import { Phone, MapPin, Clock, MessageCircle } from "lucide-react";
import type { TemplateConfig } from "@/lib/templates/types";
import { fadeUp, staggerContainer, inViewport } from "@/lib/motion";

/**
 * Contato / CTA final do template. Bloco com gradiente da cor primária,
 * CTA de WhatsApp e cartões com telefone, endereço e horário.
 */
export default function TemplateContact({
  config,
}: {
  config: TemplateConfig;
}) {
  const { contact } = config;
  const wa = contact.whatsapp;

  const info = [
    { icon: Phone, label: "Telefone", value: contact.phone },
    { icon: MapPin, label: "Endereço", value: contact.address },
    { icon: Clock, label: "Horário", value: contact.hours },
  ];

  return (
    <section id="contato" className="px-5 py-14 sm:px-8 sm:py-24" style={{ background: "var(--t-bg)" }}>
      <motion.div
        variants={staggerContainer(0.1)}
        initial="hidden"
        whileInView="visible"
        viewport={inViewport}
        className="relative mx-auto max-w-6xl overflow-hidden rounded-[2.5rem] px-6 py-16 text-center sm:px-12"
        style={{
          background: `linear-gradient(150deg, var(--t-primary), ${config.theme.accent})`,
        }}
      >
        <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_25%_15%,rgba(255,255,255,0.25),transparent_55%)]" />

        <motion.span
          variants={fadeUp}
          className="relative inline-block rounded-full bg-white/20 px-4 py-1.5 text-sm font-bold text-white"
        >
          {contact.eyebrow ?? "Fale com a gente"}
        </motion.span>
        <motion.h2
          variants={fadeUp}
          className="relative mx-auto mt-4 max-w-2xl text-3xl font-extrabold text-white sm:text-5xl"
        >
          {contact.title}
        </motion.h2>
        {contact.subtitle && (
          <motion.p
            variants={fadeUp}
            className="relative mx-auto mt-4 max-w-xl text-lg text-white/90"
          >
            {contact.subtitle}
          </motion.p>
        )}

        <motion.div variants={fadeUp} className="relative mt-8">
          <a
            href={wa ? `https://wa.me/${wa}` : `tel:${contact.phone}`}
            target={wa ? "_blank" : undefined}
            rel={wa ? "noopener noreferrer" : undefined}
            className="inline-flex items-center gap-2 rounded-full bg-white px-7 py-4 text-base font-extrabold shadow-xl transition-transform hover:-translate-y-0.5"
            style={{ color: "var(--t-primary)" }}
          >
            <MessageCircle className="h-5 w-5" />
            {contact.cta}
          </a>
        </motion.div>

        {/* Cartões de info */}
        <motion.div
          variants={fadeUp}
          className="relative mt-12 grid gap-4 sm:grid-cols-3"
        >
          {info.map((i) => {
            const Icon = i.icon;
            return (
              <div
                key={i.label}
                className="rounded-2xl bg-white/15 p-5 text-left backdrop-blur-sm"
              >
                <Icon className="mb-2 h-5 w-5 text-white" />
                <div className="text-xs font-semibold uppercase tracking-wide text-white/70">
                  {i.label}
                </div>
                <div className="mt-0.5 text-sm font-bold text-white">
                  {i.value}
                </div>
              </div>
            );
          })}
        </motion.div>
      </motion.div>
    </section>
  );
}
