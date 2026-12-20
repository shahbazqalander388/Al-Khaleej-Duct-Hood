import { WHY_CHOOSE_US } from '../../data/siteConfig';
import { useLanguage } from '../../context/LanguageContext';
import DynamicIcon from '../DynamicIcon';

export default function WhyChooseUs() {
  const { lang, t } = useLanguage();

  return (
    <section className="py-16 sm:py-20 lg:py-24 bg-slate-50 border-y border-slate-200/70 bg-dots-light">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-12">
          <span className="inline-block text-xs font-extrabold uppercase tracking-widest text-accent-600 mb-3">
            {t.whyUs.eyebrow}
          </span>
          <h2 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-navy-900 leading-tight text-balance">
            {t.whyUs.title}
          </h2>
          <p className="mt-4 text-base text-slate-600 leading-relaxed">
            {t.whyUs.subtitle}
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {WHY_CHOOSE_US.map((item) => (
            <div
              key={item.title.en}
              className="bg-white rounded-2xl p-6 shadow-card border border-slate-200/80 hover:border-accent-500/40 hover:shadow-card-hover transition-all"
            >
              <div className="inline-flex h-12 w-12 items-center justify-center rounded-xl bg-navy-900 text-accent-400 mb-4 shadow-sm">
                <DynamicIcon name={item.icon} className="h-6 w-6" />
              </div>
              <h3 className="text-lg font-extrabold text-navy-900">
                {item.title[lang]}
              </h3>
              <p className="mt-2.5 text-sm text-slate-600 leading-relaxed">
                {item.description[lang]}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
