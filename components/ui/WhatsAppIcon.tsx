/**
 * Ícone do WhatsApp (glifo oficial simplificado). Herda a cor via
 * `currentColor` — controle tamanho/cor pela className.
 */
export default function WhatsAppIcon({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 32 32" className={className} fill="currentColor" aria-hidden="true">
      <path d="M16 0a15.9 15.9 0 0 0-13.6 24.3L0 32l7.9-2.4A16 16 0 1 0 16 0Zm0 29.2a13.2 13.2 0 0 1-6.7-1.8l-.5-.3-5 1.5 1.5-4.8-.3-.5A13.2 13.2 0 1 1 16 29.2Zm7.3-9.9c-.4-.2-2.4-1.2-2.7-1.3-.4-.1-.6-.2-.9.2-.3.4-1 1.3-1.2 1.5-.2.3-.4.3-.8.1a10.8 10.8 0 0 1-5.4-4.7c-.4-.7.4-.6 1.1-2.1.1-.3 0-.5 0-.7l-1.3-3c-.3-.7-.6-.6-.9-.7h-.7c-.3 0-.7.1-1 .5-.4.4-1.4 1.3-1.4 3.2s1.4 3.7 1.6 4c.2.3 2.8 4.3 6.9 6 2.5 1.1 3.5 1.2 4.8 1 .8-.1 2.4-1 2.7-1.9.3-1 .3-1.8.2-2-.1-.2-.4-.3-.8-.5Z" />
    </svg>
  );
}
