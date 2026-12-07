import { MessageCircle } from 'lucide-react';
import { getWhatsAppUrl } from '../config/siteConfig';

export function WhatsAppFloat() {
  return (
    <a
      href={getWhatsAppUrl()}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Agendar consulta pelo WhatsApp"
      className="fixed bottom-5 right-5 z-40 inline-flex items-center gap-2.5 bg-forest hover:bg-forest-dark text-organic px-4 py-3 rounded-full shadow-lg border border-white/15 transition-transform hover:scale-[1.03]"
    >
      <MessageCircle className="w-5 h-5 text-botanical-soft" />
      <span className="hidden sm:inline text-xs font-medium tracking-wide">Agendar Consulta</span>
    </a>
  );
}
