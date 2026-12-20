import { PROCESS_STEPS } from '../../data/siteConfig';
import { useLanguage } from '../../context/LanguageContext';
import DynamicIcon from '../DynamicIcon';

export default function HowItWorks() {
  const { lang, t } = useLanguage();

  return (
    <section className="py-16 sm:py-20 lg:py-24 bg-navy-900 text-white relative overflow-hidden">
      <div className="absolute inset-0 bg-grid-pattern opacity-60" aria-hidden="true" />
      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-12 lg:mb-14">
          <span className="inline-block text-xs font-extrabold uppercase tracking-widest text-accent-400 mb-3">
            {t.process.eyebrow}
          </span>
          <h2 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-white leading-tight text-balance">
            {t.process.title}
          </h2>
          <p className="mt-4 text-base text-slate-300 leading-relaxed">
            {t.process.subtitle}
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {PROCESS_STEPS.map((step) => (
            <div
              key={step.step}
              className="relative rounded-2xl bg-white/5 border border-white/10 backdrop-blur-sm p-6 hover:bg-white/10 transition-colors"
            >
              <div className="flex items-center justify-between mb-5">
                <div className="inline-flex h-12 w-12 items-center justify-center rounded-xl bg-accent-500 text-white shadow-lg">
                  <DynamicIcon name={step.icon} className="h-6 w-6" />
                </div>
                <span className="text-3xl font-extrabold text-white/20 tracking-tight">
                  {step.step}
                </span>
              </div>
              <h3 className="text-lg font-extrabold text-white">
                {step.title[lang]}
              </h3>
              <p className="mt-2.5 text-sm text-slate-300 leading-relaxed">
                {step.description[lang]}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
