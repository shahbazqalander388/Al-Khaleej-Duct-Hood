import { Link, useParams } from 'react-router-dom';
import {
  MapPin,
  CheckCircle2,
  Phone,
  MessageCircle,
  ArrowLeft,
  ArrowRight,
} from 'lucide-react';
import SeoHead from '../components/SeoHead';
import DynamicIcon from '../components/DynamicIcon';
import CtaBanner from '../components/sections/CtaBanner';
import NotFoundPage from './NotFoundPage';
import { AREAS, BUSINESS, SERVICES } from '../data/siteConfig';
import { useLanguage } from '../context/LanguageContext';

export default function AreaPage() {
  const { slug } = useParams();
  const { lang, isRtl, t, localePath } = useLanguage();

  const area = AREAS.find((a) => a.slug === slug);
  if (!area) return <NotFoundPage />;

  const otherAreas = AREAS.filter((a) => a.slug !== slug);
  const title =
    lang === 'ar'
      ? `هود مطابخ ودكت تكييف في ${area.name.ar} | ${BUSINESS.brandName.ar}`
      : `Kitchen Hoods & HVAC Ducting in ${area.name.en} | ${BUSINESS.brandName.en}`;

  const description = area.description[lang];

  return (
    <>
      <SeoHead title={title} description={description} />

      {/* Local SEO Hero */}
      <section className="relative bg-navy-950 text-white py-14 sm:py-20 overflow-hidden">
        <div className="absolute inset-0 bg-grid-pattern opacity-60" aria-hidden="true" />
        <div className="absolute -bottom-20 -end-20 h-72 w-72 rounded-full bg-accent-500/20 blur-3xl pointer-events-none" />

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <nav className="flex items-center gap-2 text-xs sm:text-sm text-slate-300 mb-6">
            <Link to={localePath('/')} className="hover:text-accent-400">
              {t.breadcrumbs.home}
            </Link>
            <span>/</span>
            <Link to={`${localePath('/')}#areas`} className="hover:text-accent-400">
              {t.breadcrumbs.areas}
            </Link>
            <span>/</span>
            <span className="text-accent-400 font-semibold">{area.name[lang]}</span>
          </nav>

          <div className="max-w-3xl">
            <div className="inline-flex items-center gap-2 rounded-full bg-accent-500/20 border border-accent-400/35 px-4 py-1.5 text-xs font-bold text-accent-300 mb-4">
              <MapPin className="h-3.5 w-3.5" />
              <span>{area.region[lang]}</span>
            </div>
            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold leading-tight text-balance">
              {lang === 'ar'
                ? `تصنيع وتركيب هود المطابخ ودكت التكييف في ${area.name.ar}`
                : `Kitchen Exhaust Hoods & HVAC Ducting in ${area.name.en}`}
            </h1>
            <p className="mt-4 text-base sm:text-lg text-slate-200 leading-relaxed">
              {area.description[lang]}
            </p>
            <div className="mt-7 flex flex-wrap gap-3.5">
              <a
                href={BUSINESS.telLink}
                className="inline-flex items-center gap-2 rounded-xl bg-accent-500 hover:bg-accent-600 text-white px-6 py-3.5 text-sm font-bold shadow-lg transition-colors"
              >
                <Phone className="h-4 w-4" />
                <span dir="ltr">{BUSINESS.phoneDisplay}</span>
              </a>
              <a
                href={BUSINESS.whatsappLink[lang]}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-xl bg-whatsapp-500 hover:bg-whatsapp-600 text-white px-6 py-3.5 text-sm font-bold shadow-lg transition-colors"
              >
                <MessageCircle className="h-4 w-4" />
                <span>{t.nav.whatsapp}</span>
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* District Highlights & Available Services */}
      <section className="py-14 sm:py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
            <div className="lg:col-span-8">
              <h2 className="text-2xl font-extrabold text-navy-900 mb-5">
                {t.areaDetail.highlightsTitle}
              </h2>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-12">
                {area.highlights[lang].map((point) => (
                  <div
                    key={point}
                    className="rounded-2xl bg-slate-50 border border-slate-200/80 p-5"
                  >
                    <CheckCircle2 className="h-5 w-5 text-accent-500 mb-2.5" />
                    <p className="text-sm font-bold text-navy-900 leading-relaxed">
                      {point}
                    </p>
                  </div>
                ))}
              </div>

              <h2 className="text-2xl font-extrabold text-navy-900 mb-6">
                {t.areaDetail.servicesInArea} {area.name[lang]}
              </h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                {SERVICES.map((service) => (
                  <Link
                    key={service.id}
                    to={localePath(`/services/${service.slug}`)}
                    className="group rounded-2xl bg-white border border-slate-200 hover:border-accent-500/40 shadow-sm hover:shadow-card p-5 transition-all flex flex-col justify-between"
                  >
                    <div>
                      <div className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-navy-900 text-accent-400 mb-3.5">
                        <DynamicIcon name={service.icon} className="h-5 w-5" />
                      </div>
                      <h3 className="text-base font-extrabold text-navy-900 group-hover:text-accent-600 transition-colors">
                        {service.title[lang]}
                      </h3>
                      <p className="mt-2 text-xs sm:text-sm text-slate-600 leading-relaxed">
                        {service.description[lang]}
                      </p>
                    </div>
                    <div className="mt-4 inline-flex items-center gap-1.5 text-xs font-bold text-accent-600">
                      <span>{t.servicesSection.viewDetails}</span>
                      <ArrowRight className={`h-3.5 w-3.5 ${isRtl ? 'rotate-180' : ''}`} />
                    </div>
                  </Link>
                ))}
              </div>
            </div>

            {/* Sidebar */}
            <aside className="lg:col-span-4 space-y-6">
              <div className="rounded-3xl bg-navy-900 text-white p-7 shadow-card-hover sticky top-28">
                <h3 className="text-xl font-extrabold">
                  {t.areaDetail.readyTitle} {area.name[lang]}
                </h3>
                <p className="mt-3 text-sm text-slate-300 leading-relaxed">
                  {t.areaDetail.readyText}
                </p>
                <div className="mt-6 space-y-3">
                  <a
                    href={BUSINESS.telLink}
                    className="w-full inline-flex items-center justify-center gap-2 rounded-xl bg-accent-500 hover:bg-accent-600 text-white py-3.5 text-sm font-bold transition-colors"
                  >
                    <Phone className="h-4 w-4" />
                    <span dir="ltr">{BUSINESS.phoneDisplay}</span>
                  </a>
                  <a
                    href={BUSINESS.whatsappLink[lang]}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-full inline-flex items-center justify-center gap-2 rounded-xl bg-whatsapp-500 hover:bg-whatsapp-600 text-white py-3.5 text-sm font-bold transition-colors"
                  >
                    <MessageCircle className="h-4 w-4" />
                    <span>{t.nav.whatsapp}</span>
                  </a>
                </div>
                <div className="mt-6 pt-5 border-t border-white/10">
                  <Link
                    to={`${localePath('/')}#areas`}
                    className="inline-flex items-center gap-2 text-xs font-bold text-slate-300 hover:text-accent-400"
                  >
                    <ArrowLeft className={`h-3.5 w-3.5 ${isRtl ? 'rotate-180' : ''}`} />
                    <span>{t.areaDetail.backToAreas}</span>
                  </Link>
                </div>
              </div>
            </aside>
          </div>
        </div>
      </section>

      {/* Other Areas */}
      <section className="py-14 bg-slate-50 border-t border-slate-200/70">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-2xl font-extrabold text-navy-900 mb-6">
            {t.areaDetail.nearbyAreas}
          </h2>
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 lg:grid-cols-7 gap-2.5">
            {otherAreas.map((other) => (
              <Link
                key={other.id}
                to={localePath(`/areas/${other.slug}`)}
                className="flex items-center gap-1.5 rounded-xl bg-white hover:bg-navy-900 hover:text-white border border-slate-200 px-3 py-2.5 text-xs font-bold text-navy-800 transition-colors"
              >
                <MapPin className="h-3.5 w-3.5 text-accent-500 shrink-0" />
                <span className="truncate">{other.name[lang]}</span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <CtaBanner />
    </>
  );
}
