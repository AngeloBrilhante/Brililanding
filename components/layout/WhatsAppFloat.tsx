"use client";

import { useState } from "react";
import WhatsAppIcon from "@/components/ui/WhatsAppIcon";
import LeadCaptureModal from "@/components/layout/LeadCaptureModal";

/**
 * Botão flutuante de WhatsApp — sempre visível, canto inferior direito.
 * Ícone sozinho no mobile; no desktop o rótulo se expande no hover.
 * Verde do WhatsApp de propósito (reconhecível na hora); a marca roxa fica
 * nos CTAs internos.
 *
 * Clique abre modal de captura de lead antes de ir pro WhatsApp.
 */
export default function WhatsAppFloat() {
  const [modalOpen, setModalOpen] = useState(false);

  return (
    <>
      <button
        onClick={() => setModalOpen(true)}
        aria-label="Falar no WhatsApp"
        className="group fixed bottom-5 right-5 z-40 inline-flex items-center gap-2.5 rounded-full bg-[#25D366] px-4 py-3.5 font-medium text-white shadow-lg shadow-black/40 transition-transform duration-200 hover:-translate-y-0.5 hover:bg-[#1EB855] sm:bottom-6 sm:right-6 print:hidden"
      >
        <WhatsAppIcon className="h-6 w-6" />
        <span className="hidden max-w-0 overflow-hidden whitespace-nowrap text-[15px] transition-all duration-300 group-hover:max-w-[160px] sm:inline">
          Fale conosco
        </span>
      </button>
      <LeadCaptureModal isOpen={modalOpen} onClose={() => setModalOpen(false)} />
    </>
  );
}
