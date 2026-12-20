import { Link } from 'react-router-dom';
import { MapPin, ArrowRight } from 'lucide-react';
import { AREAS } from '../../data/siteConfig';
import { useLanguage } from '../../context/LanguageContext';

export default function AreasGrid() {
  const { lang, isRtl, t, localePath } = useLanguage();

  return (
    <section id="areas" className="py-16 sm:py-20 lg:py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-12">
          <span className="inline-block text-xs font-extrabold uppercase tracking-widest text-accent-600 mb-3">
            {t.areasSection.eyebrow}
          </span>
          <h2 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-navy-900 leading-tight text-balance">
            {t.areasSection.title}
          </h2>
          <p className="mt-4 text-base text-slate-600 leading-relaxed">
            {t.areasSection.subtitle}
          </p>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3.5 sm:gap-4">
          {AREAS.map((area) => (
            <Link
              key={area.id}
              to={localePath(`/areas/${area.slug}`)}
              className="group relative rounded-2xl bg-slate-50 hover:bg-navy-900 border border-slate-200/80 hover:border-navy-900 p-4 sm:p-5 transition-all duration-200 shadow-sm hover:shadow-card-hover flex flex-col justify-between"
            >
              <div>
                <div className="inline-flex h-9 w-9 items-center justify-center rounded-xl bg-accent-500/15 group-hover:bg-accent-500 text-accent-600 group-hover:text-white transition-colors mb-3">
                  <MapPin className="h-4 w-4" />
                </div>
                <h3 className="text-sm sm:text-base font-extrabold text-navy-900 group-hover:text-white transition-colors">
                  {area.name[lang]}
                </h3>
                <p className="text-xs text-slate-500 group-hover:text-slate-300 mt-1 transition-colors">
                  {area.region[lang]}
                </p>
              </div>
              <div className="mt-3 pt-2.5 border-t border-slate-200/70 group-hover:border-white/15 inline-flex items-center gap-1 text-[11px] font-bold text-accent-600 group-hover:text-accent-400">
                <span className="truncate">{t.areasSection.exploreArea}</span>
                <ArrowRight className={`h-3 w-3 shrink-0 ${isRtl ? 'rotate-180' : ''}`} />
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
