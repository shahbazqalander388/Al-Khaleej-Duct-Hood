import { Link } from 'react-router-dom';
import { BUSINESS } from '../data/siteConfig';
import { useLanguage } from '../context/LanguageContext';

export default function BrandLogo({ light = false, size = 'md' }) {
  const { lang, localePath } = useLanguage();
  const isSmall = size === 'sm';

  return (
    <Link
      to={localePath('/')}
      className="inline-flex items-center gap-2.5 group shrink-0"
      aria-label={BUSINESS.brandName[lang]}
    >
      <div
        className={`relative flex items-center justify-center rounded-xl overflow-hidden shadow-sm transition-transform group-hover:scale-105 ${
          light ? 'bg-white p-0.5 ring-1 ring-white/20' : 'bg-white ring-1 ring-slate-200/80'
        } ${isSmall ? 'h-9 w-9' : 'h-11 w-11'}`}
      >
        <img
          src={BUSINESS.logoUrl}
          alt={BUSINESS.brandName[lang]}
          className="h-full w-full object-contain"
        />
      </div>
      <div className="flex flex-col leading-tight">
        <span
          className={`font-extrabold tracking-tight ${
            light ? 'text-white' : 'text-navy-900'
          } ${isSmall ? 'text-sm' : 'text-base sm:text-lg'}`}
        >
          {lang === 'ar' ? 'الخليج للدكت والهود' : 'Al-Khaleej'}
        </span>
        <span
          className={`font-semibold tracking-wider uppercase ${
            light ? 'text-accent-400' : 'text-accent-600'
          } ${isSmall ? 'text-[10px]' : 'text-[11px]'}`}
        >
          {lang === 'ar' ? 'بريدة والقصيم' : 'Duct & Hood'}
        </span>
      </div>
    </Link>
  );
}
