import { Phone, MessageCircle } from 'lucide-react';
import { BUSINESS } from '../../data/siteConfig';
import { useLanguage } from '../../context/LanguageContext';

export default function CtaBanner() {
  const { lang, t } = useLanguage();

  return (
    <section className="relative bg-gradient-to-br from-navy-900 via-navy-800 to-navy-950 text-white py-16 sm:py-20 overflow-hidden">
      <div className="absolute inset-0 bg-grid-pattern opacity-60" aria-hidden="true" />
      <div className="absolute -top-24 -end-24 h-72 w-72 rounded-full bg-accent-500/20 blur-3xl pointer-events-none" />

      <div className="relative max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <span className="inline-block rounded-full bg-accent-500/20 border border-accent-400/35 px-4 py-1.5 text-xs font-extrabold uppercase tracking-wider text-accent-300 mb-5">
          {t.ctaBanner.eyebrow}
        </span>
        <h2 className="text-2xl sm:text-4xl lg:text-[42px] font-extrabold leading-tight text-balance">
          {t.ctaBanner.title}
        </h2>
        <p className="mt-4 text-base sm:text-lg text-slate-300 max-w-2xl mx-auto leading-relaxed">
          {t.ctaBanner.subtitle}
        </p>

        <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
          <a
            href={BUSINESS.telLink}
            className="inline-flex items-center justify-center gap-2.5 rounded-xl bg-accent-500 hover:bg-accent-600 text-white px-7 py-4 text-base font-bold shadow-lg shadow-accent-500/25 transition-all hover:-translate-y-0.5"
          >
            <Phone className="h-5 w-5" />
            <span dir="ltr">{t.ctaBanner.callBtn}</span>
          </a>
          <a
            href={BUSINESS.whatsappLink[lang]}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-2.5 rounded-xl bg-whatsapp-500 hover:bg-whatsapp-600 text-white px-7 py-4 text-base font-bold shadow-lg shadow-whatsapp-500/25 transition-all hover:-translate-y-0.5"
          >
            <MessageCircle className="h-5 w-5" />
            <span>{t.ctaBanner.whatsappBtn}</span>
          </a>
        </div>
      </div>
    </section>
  );
}
