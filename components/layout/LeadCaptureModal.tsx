"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { X } from "lucide-react";
import { site } from "@/lib/config/site";

interface LeadCaptureModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export default function LeadCaptureModal({ isOpen, onClose }: LeadCaptureModalProps) {
  const [form, setForm] = useState({ nome: "", email: "", telefone: "", website: "" });
  const [enviando, setEnviando] = useState(false);
  const [mensagem, setMensagem] = useState("");

  const maskPhone = (v: string) => {
    const d = v.replace(/\D/g, "").slice(0, 11);
    if (d.length <= 2) return d;
    if (d.length <= 6) return `(${d.slice(0, 2)}) ${d.slice(2)}`;
    const corte = d.length > 10 ? 7 : 6;
    return `(${d.slice(0, 2)}) ${d.slice(2, corte)}-${d.slice(corte)}`;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (form.nome.trim().length < 2 || form.telefone.replace(/\D/g, "").length < 10) {
      setMensagem("Preencha nome e WhatsApp para continuar.");
      return;
    }

    setEnviando(true);
    setMensagem("");

    try {
      const fd = new FormData();
      fd.append("key", "5YVjEEbE2cfpn8fi8ji1r80_hIg3FCzR");
      fd.append("full_name", form.nome);
      form.email && fd.append("email", form.email);
      fd.append("phone", form.telefone.replace(/\D/g, ""));
      fd.append("message", "Contato via landing page Brili");
      fd.append("website", form.website);

      console.log("📤 Enviando lead ao CRM:", { full_name: form.nome, phone: form.telefone.replace(/\D/g, "") });

      const res = await fetch("https://basecrm.up.railway.app/api/leads/capture/", {
        method: "POST",
        body: fd,
      });

      const data = await res.json();
      console.log("📨 Resposta CRM:", { status: res.status, data });

      if (!res.ok) throw new Error(`CRM error: ${JSON.stringify(data)}`);

      console.log("✅ Lead capturado! Abrindo WhatsApp...");
      setMensagem("✓ Lead capturado! Abrindo WhatsApp...");

      // Abrir WhatsApp
      setTimeout(() => {
        const waMsg = `Olá! Vim pelo site da Brili e gostaria de saber mais sobre os serviços.\n\n*Nome:* ${form.nome}\n*WhatsApp:* ${form.telefone}`;
        window.open(`https://wa.me/${site.whatsapp}?text=${encodeURIComponent(waMsg)}`, "_blank", "noopener");

        // Fechar modal
        setForm({ nome: "", email: "", telefone: "", website: "" });
        setMensagem("");
        onClose();
      }, 1000);
    } catch (e) {
      console.error("❌ Erro ao capturar lead:", e);
      setMensagem("Não foi possível capturar o lead, mas pode continuar pelo WhatsApp.");
    } finally {
      setEnviando(false);
    }
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-[100] flex items-end sm:items-center justify-center bg-black/40 p-4">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        exit={{ opacity: 0, y: 20 }}
        className="w-full max-w-md rounded-2xl bg-white p-6 shadow-2xl"
      >
        <div className="mb-5 flex items-start justify-between">
          <div>
            <h3 className="text-2xl font-semibold text-slate-900">Vamos conversar?</h3>
            <p className="mt-1 text-[14px] text-slate-600">
              Deixe seus dados e a gente retorna em poucas horas.
            </p>
          </div>
          <button
            onClick={onClose}
            disabled={enviando}
            className="text-slate-400 hover:text-slate-600 disabled:opacity-50"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="space-y-3">
          <div>
            <label htmlFor="l-nome" className="mb-1 block text-[11px] font-semibold uppercase tracking-wide text-slate-700">
              Nome
            </label>
            <input
              id="l-nome"
              value={form.nome}
              onChange={(e) => setForm({ ...form, nome: e.target.value })}
              disabled={enviando}
              className="w-full rounded-lg border border-slate-300 px-3 py-2.5 text-[14px] outline-none transition-colors focus:border-blue-600 focus:ring-1 focus:ring-blue-600 disabled:bg-slate-100"
            />
          </div>

          <div>
            <label htmlFor="l-email" className="mb-1 block text-[11px] font-semibold uppercase tracking-wide text-slate-700">
              E-mail (opcional)
            </label>
            <input
              id="l-email"
              type="email"
              value={form.email}
              onChange={(e) => setForm({ ...form, email: e.target.value })}
              disabled={enviando}
              className="w-full rounded-lg border border-slate-300 px-3 py-2.5 text-[14px] outline-none transition-colors focus:border-blue-600 focus:ring-1 focus:ring-blue-600 disabled:bg-slate-100"
            />
          </div>

          <div>
            <label htmlFor="l-tel" className="mb-1 block text-[11px] font-semibold uppercase tracking-wide text-slate-700">
              WhatsApp
            </label>
            <input
              id="l-tel"
              inputMode="tel"
              placeholder="(85) 90000-0000"
              value={form.telefone}
              onChange={(e) => setForm({ ...form, telefone: maskPhone(e.target.value) })}
              disabled={enviando}
              className="w-full rounded-lg border border-slate-300 px-3 py-2.5 text-[14px] outline-none transition-colors focus:border-blue-600 focus:ring-1 focus:ring-blue-600 disabled:bg-slate-100"
            />
          </div>

          <input
            type="text"
            name="website"
            value={form.website}
            onChange={(e) => setForm({ ...form, website: e.target.value })}
            tabIndex={-1}
            autoComplete="off"
            aria-hidden="true"
            className="hidden"
            style={{ position: "absolute", left: "-9999px" }}
          />

          <div className="flex gap-3 pt-2">
            <button
              type="button"
              onClick={onClose}
              disabled={enviando}
              className="flex-1 rounded-lg border border-slate-300 px-4 py-2.5 text-[13px] font-semibold text-slate-700 transition-colors hover:bg-slate-50 disabled:opacity-50"
            >
              Cancelar
            </button>
            <button
              type="submit"
              disabled={enviando}
              className="flex-1 rounded-lg bg-brand-600 px-4 py-2.5 text-[13px] font-semibold text-white transition-colors hover:bg-brand-700 disabled:opacity-60"
            >
              {enviando ? "Enviando..." : "Continuar"}
            </button>
          </div>

          {mensagem && (
            <p
              className={`text-center text-[13px] font-semibold ${
                mensagem.startsWith("✓") ? "text-green-600" : "text-red-600"
              }`}
            >
              {mensagem}
            </p>
          )}
        </form>
      </motion.div>
    </div>
  );
}
