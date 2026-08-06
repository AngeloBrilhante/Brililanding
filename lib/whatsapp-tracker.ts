/**
 * Rastreador de cliques em WhatsApp
 * Captura número, hora e data quando visitante clica em qualquer link de WhatsApp
 */

export async function captureWhatsAppClick(phoneNumber: string) {
  try {
    const fd = new FormData();
    fd.append("key", "5YVjEEbE2cfpn8fi8ji1r80_hIg3FCzR");
    fd.append("full_name", `Visitante - ${new Date().toLocaleString("pt-BR")}`);
    fd.append("phone", phoneNumber.replace(/\D/g, ""));
    fd.append("message", `Clique em CTA de WhatsApp - ${new Date().toLocaleString("pt-BR")}`);
    fd.append("website", ""); // honeypot

    console.log("📱 Rastreando clique em WhatsApp:", {
      phone: phoneNumber,
      timestamp: new Date().toISOString(),
    });

    const res = await fetch("https://basecrm.up.railway.app/api/leads/capture/", {
      method: "POST",
      body: fd,
    });

    const data = await res.json();
    console.log("✅ Lead rastreado no CRM:", { status: res.status });
  } catch (e) {
    console.error("❌ Erro ao rastrear clique:", e);
    // Não bloqueia o fluxo se falhar
  }
}

/**
 * Inicializa o rastreador de cliques globais
 * Executa no cliente quando a página carrega
 */
export function initWhatsAppTracker() {
  if (typeof document === "undefined") return;

  document.addEventListener(
    "click",
    (e) => {
      const target = e.target as HTMLElement;
      const link = target.closest("a, button");

      if (!link) return;

      // Verificar se é um link/botão de WhatsApp
      const href = link.getAttribute("href") || "";
      const dataWhatsapp = link.getAttribute("data-whatsapp");

      if (href.includes("wa.me") || dataWhatsapp) {
        // Extrair número do link
        const match = href.match(/wa\.me\/(\d+)/);
        const phoneFromLink = match ? match[1] : null;
        const phoneFromData = dataWhatsapp;
        const phone = phoneFromLink || phoneFromData;

        if (phone) {
          // Não bloqueia o clique, apenas rastreia em background
          captureWhatsAppClick(phone);
        }
      }
    },
    true
  );
}
