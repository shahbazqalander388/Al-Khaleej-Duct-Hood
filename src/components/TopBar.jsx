import { Phone, Mail, MapPin, Globe } from 'lucide-react';
import { BUSINESS } from '../data/siteConfig';
import { useLanguage } from '../context/LanguageContext';

export default function TopBar() {
  const { lang, t, toggleLanguage } = useLanguage();

  return (
    <div className="bg-navy-950 text-slate-200 border-b border-white/10 text-xs sm:text-[13px]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-10 flex items-center justify-between gap-3">
        <div className="flex items-center gap-4 sm:gap-5 min-w-0 overflow-hidden">
          <a
            href={BUSINESS.telLink}
            className="inline-flex items-center gap-1.5 hover:text-accent-400 transition-colors shrink-0 font-semibold"
            dir="ltr"
          >
            <Phone className="h-3.5 w-3.5 text-accent-400" />
            <span>{BUSINESS.phoneDisplay}</span>
          </a>

          <a
            href={BUSINESS.emailLink}
            className="hidden md:inline-flex items-center gap-1.5 hover:text-accent-400 transition-colors truncate"
          >
            <Mail className="h-3.5 w-3.5 text-accent-400 shrink-0" />
            <span className="truncate">{BUSINESS.email}</span>
          </a>

          <a
            href={BUSINESS.googleMapsLink}
            target="_blank"
            rel="noopener noreferrer"
            className="hidden sm:inline-flex items-center gap-1.5 hover:text-accent-400 transition-colors shrink-0"
          >
            <MapPin className="h-3.5 w-3.5 text-accent-400 shrink-0" />
            <span>{BUSINESS.locationShort[lang]}</span>
          </a>
        </div>

        <button
          type="button"
          onClick={toggleLanguage}
          className="inline-flex items-center gap-1.5 rounded-full bg-white/10 hover:bg-accent-500 text-white px-3 py-1 font-semibold transition-colors shrink-0"
          aria-label="Switch language"
        >
          <Globe className="h-3.5 w-3.5" />
          <span>{t.nav.switchLang}</span>
        </button>
      </div>
    </div>
  );
}
