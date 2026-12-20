import { STATS } from '../../data/siteConfig';
import { useLanguage } from '../../context/LanguageContext';

export default function StatsBar() {
  const { lang } = useLanguage();

  return (
    <section className="relative bg-navy-900 text-white py-12 sm:py-14 overflow-hidden">
      <div className="absolute inset-0 bg-grid-pattern opacity-70" aria-hidden="true" />
      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8">
          {STATS.map((stat) => (
            <div
              key={stat.label.en}
              className="text-center rounded-2xl bg-white/5 border border-white/10 px-4 py-6 backdrop-blur-sm"
            >
              <div className="text-3xl sm:text-4xl font-extrabold text-accent-400 tracking-tight">
                {lang === 'ar' && stat.valueAr ? stat.valueAr : stat.value}
              </div>
              <div className="mt-1.5 text-sm sm:text-base font-bold text-white">
                {stat.label[lang]}
              </div>
              <div className="mt-0.5 text-xs text-slate-300">
                {stat.sub[lang]}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
