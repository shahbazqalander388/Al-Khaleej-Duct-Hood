import { CheckCircle2, ArrowRight, Phone } from 'lucide-react';
import { ABOUT_CHECKLIST, BUSINESS, MEDIA } from '../../data/siteConfig';
import { useLanguage } from '../../context/LanguageContext';

export default function AboutSection() {
  const { lang, isRtl, t } = useLanguage();

  return (
    <section id="about" className="py-16 sm:py-20 lg:py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
          {/* Image Collage */}
          <div className="lg:col-span-5 relative">
            <div className="relative rounded-3xl overflow-hidden shadow-card-hover border border-slate-100">
              <img
                src={MEDIA.images[0].url}
                alt={MEDIA.images[0].alt[lang]}
                className="w-full h-[380px] sm:h-[440px] object-cover"
                loading="lazy"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-navy-950/60 via-transparent to-transparent" />
              <div className="absolute bottom-5 start-5 end-5 bg-white/95 backdrop-blur-md rounded-2xl p-4 shadow-lg border border-slate-100 flex items-center justify-between gap-3">
                <div>
                  <div className="text-sm font-extrabold text-navy-900">
                    {t.about.experienceLabel}
                  </div>
                  <div className="text-xs text-slate-600 mt-0.5">
                    {t.about.experienceSub}
                  </div>
                </div>
                <a
                  href={BUSINESS.telLink}
                  className="inline-flex items-center justify-center h-10 w-10 rounded-xl bg-accent-500 hover:bg-accent-600 text-white shrink-0 transition-colors"
                  aria-label={BUSINESS.phoneDisplay}
                >
                  <Phone className="h-4 w-4" />
                </a>
              </div>
            </div>
            <div className="hidden sm:block -z-10 absolute -bottom-5 -end-5 h-44 w-44 rounded-3xl bg-accent-500/10" />
          </div>

          {/* Copy Column */}
          <div className="lg:col-span-7">
            <span className="inline-block text-xs font-extrabold uppercase tracking-widest text-accent-600 mb-3">
              {t.about.eyebrow}
            </span>
            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-navy-900 leading-tight text-balance">
              {t.about.title}
            </h2>
            <p className="mt-5 text-base text-slate-600 leading-relaxed">
              {t.about.body1}
            </p>
            <p className="mt-3.5 text-base text-slate-600 leading-relaxed">
              {t.about.body2}
            </p>

            {/* 6 Checkmark Highlights */}
            <div className="mt-7 grid grid-cols-1 sm:grid-cols-2 gap-3.5">
              {ABOUT_CHECKLIST.map((item) => (
                <div
                  key={item.en}
                  className="flex items-center gap-2.5 rounded-xl bg-slate-50 border border-slate-200/70 px-3.5 py-2.5"
                >
                  <CheckCircle2 className="h-5 w-5 text-accent-500 shrink-0" />
                  <span className="text-sm font-bold text-navy-900">
                    {item[lang]}
                  </span>
                </div>
              ))}
            </div>

            <div className="mt-8 flex flex-wrap items-center gap-4">
              <a
                href="#services"
                className="inline-flex items-center gap-2 rounded-xl bg-navy-900 hover:bg-navy-800 text-white px-6 py-3 text-sm font-bold transition-colors shadow-sm"
              >
                <span>{t.about.learnMore}</span>
                <ArrowRight className={`h-4 w-4 ${isRtl ? 'rotate-180' : ''}`} />
              </a>
              <a
                href={BUSINESS.telLink}
                className="inline-flex items-center gap-2 text-sm font-extrabold text-accent-600 hover:text-accent-700"
                dir="ltr"
              >
                <Phone className="h-4 w-4" />
                <span>{BUSINESS.phoneDisplay}</span>
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
