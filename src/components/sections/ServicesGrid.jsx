import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { SERVICES } from '../../data/siteConfig';
import { useLanguage } from '../../context/LanguageContext';
import DynamicIcon from '../DynamicIcon';

export default function ServicesGrid() {
  const { lang, isRtl, t, localePath } = useLanguage();

  return (
    <section id="services" className="py-16 sm:py-20 lg:py-24 bg-slate-50 border-y border-slate-200/70">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-12 lg:mb-14">
          <span className="inline-block text-xs font-extrabold uppercase tracking-widest text-accent-600 mb-3">
            {t.servicesSection.eyebrow}
          </span>
          <h2 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-navy-900 leading-tight text-balance">
            {t.servicesSection.title}
          </h2>
          <p className="mt-4 text-base text-slate-600 leading-relaxed">
            {t.servicesSection.subtitle}
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-7">
          {SERVICES.map((service) => (
            <article
              key={service.id}
              className="group bg-white rounded-2xl overflow-hidden shadow-card hover:shadow-card-hover border border-slate-200/80 transition-all duration-300 flex flex-col"
            >
              <Link
                to={localePath(`/services/${service.slug}`)}
                className="relative block h-52 overflow-hidden bg-navy-900"
              >
                <img
                  src={service.image}
                  alt={service.imageAlt[lang]}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                  loading="lazy"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-navy-950/65 via-transparent to-transparent" />
                <div className="absolute bottom-3 start-3 inline-flex h-11 w-11 items-center justify-center rounded-xl bg-accent-500 text-white shadow-lg">
                  <DynamicIcon name={service.icon} className="h-5 w-5" />
                </div>
              </Link>

              <div className="p-6 flex flex-col flex-1">
                <h3 className="text-lg font-extrabold text-navy-900 group-hover:text-accent-600 transition-colors leading-snug">
                  <Link to={localePath(`/services/${service.slug}`)}>
                    {service.title[lang]}
                  </Link>
                </h3>
                <p className="mt-3 text-sm text-slate-600 leading-relaxed flex-1">
                  {service.description[lang]}
                </p>

                <div className="mt-5 pt-4 border-t border-slate-100 flex items-center justify-between">
                  <Link
                    to={localePath(`/services/${service.slug}`)}
                    className="inline-flex items-center gap-1.5 text-sm font-bold text-navy-900 hover:text-accent-600 transition-colors"
                  >
                    <span>{t.servicesSection.viewDetails}</span>
                    <ArrowRight
                      className={`h-4 w-4 text-accent-500 transition-transform group-hover:translate-x-0.5 ${
                        isRtl ? 'rotate-180 group-hover:-translate-x-0.5' : ''
                      }`}
                    />
                  </Link>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
