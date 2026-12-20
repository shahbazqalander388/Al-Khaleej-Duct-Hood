import { Phone, MessageCircle } from 'lucide-react';
import { BUSINESS } from '../data/siteConfig';
import { useLanguage } from '../context/LanguageContext';

export default function FloatingMobileCta() {
  const { lang, t } = useLanguage();

  return (
    <>
      {/* Sticky Bottom Bar on Mobile & Tablet */}
      <div className="fixed bottom-0 inset-x-0 z-40 lg:hidden bg-white/95 backdrop-blur-md border-t border-slate-200 px-3 py-2.5 shadow-[0_-4px_20px_rgba(11,25,46,0.12)]">
        <div className="grid grid-cols-2 gap-2.5 max-w-lg mx-auto">
          <a
            href={BUSINESS.telLink}
            className="inline-flex items-center justify-center gap-2 rounded-xl bg-navy-900 hover:bg-navy-800 active:scale-[0.98] text-white py-3 text-sm font-bold transition"
          >
            <Phone className="h-4 w-4 text-accent-400" />
            <span dir="ltr">{BUSINESS.phoneDisplay}</span>
          </a>
          <a
            href={BUSINESS.whatsappLink[lang]}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-2 rounded-xl bg-whatsapp-500 hover:bg-whatsapp-600 active:scale-[0.98] text-white py-3 text-sm font-bold transition whatsapp-pulse"
          >
            <MessageCircle className="h-4 w-4" />
            <span>{t.nav.whatsapp}</span>
          </a>
        </div>
      </div>

      {/* Floating WhatsApp Button on Desktop */}
      <a
        href={BUSINESS.whatsappLink[lang]}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={t.nav.whatsapp}
        className="hidden lg:inline-flex fixed bottom-6 end-6 z-40 items-center gap-2 rounded-full bg-whatsapp-500 hover:bg-whatsapp-600 text-white px-5 py-3.5 shadow-xl transition-transform hover:scale-105 whatsapp-pulse font-bold text-sm"
      >
        <MessageCircle className="h-5 w-5" />
        <span>{t.nav.whatsapp}</span>
      </a>
    </>
  );
}
