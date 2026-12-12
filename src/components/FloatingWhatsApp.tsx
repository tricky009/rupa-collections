import { createWhatsAppUrl } from '../data/boutiqueData';
import { WhatsAppIcon } from './WhatsAppIcon';

export function FloatingWhatsApp() {
  return (
    <a
      href={createWhatsAppUrl()}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat with Rupa Collections on WhatsApp"
      className="fixed bottom-5 right-5 z-40 inline-flex items-center gap-2.5 rounded-full border border-champagne/40 bg-cocoa px-4 py-3 text-sm font-semibold text-ivory shadow-xl transition hover:-translate-y-0.5 hover:bg-cocoa-muted focus:ring-2 focus:ring-champagne focus:outline-none sm:bottom-6 sm:right-6 sm:px-5"
    >
      <WhatsAppIcon className="h-5 w-5 text-champagne-light" />
      <span className="hidden sm:inline">Enquire on WhatsApp</span>
    </a>
  );
}
