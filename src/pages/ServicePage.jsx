import { Link, useParams } from 'react-router-dom';
import {
  CheckCircle2,
  Phone,
  MessageCircle,
  ArrowLeft,
  ArrowRight,
  MapPin,
} from 'lucide-react';
import SeoHead from '../components/SeoHead';
import DynamicIcon from '../components/DynamicIcon';
import CtaBanner from '../components/sections/CtaBanner';
import NotFoundPage from './NotFoundPage';
import { AREAS, BUSINESS, SERVICES } from '../data/siteConfig';
import { useLanguage } from '../context/LanguageContext';

export default function ServicePage() {
  const { slug } = useParams();
  const { lang, isRtl, t, localePath } = useLanguage();

  const service = SERVICES.find((s) => s.slug === slug);
  if (!service) return <NotFoundPage />;

  const otherServices = SERVICES.filter((s) => s.slug !== slug);
  const title =
    lang === 'ar'
      ? `${service.title.ar} | ${BUSINESS.brandName.ar} - بريدة والقصيم`
      : `${service.title.en} | ${BUSINESS.brandName.en} - Buraydah & Al-Qassim`;

  const description = service.description[lang];

  return (
    <>
      <SeoHead title={title} description={description} />

      {/* Page Hero */}
      <section className="relative bg-navy-950 text-white py-14 sm:py-20 overflow-hidden">
        <img
          src={service.image}
          alt={service.imageAlt[lang]}
          className="absolute inset-0 w-full h-full object-cover opacity-30"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-navy-950 via-navy-950/80 to-navy-950/70" />

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Breadcrumbs */}
          <nav className="flex items-center gap-2 text-xs sm:text-sm text-slate-300 mb-6">
            <Link to={localePath('/')} className="hover:text-accent-400">
              {t.breadcrumbs.home}
            </Link>
            <span>/</span>
            <Link to={`${localePath('/')}#services`} className="hover:text-accent-400">
              {t.breadcrumbs.services}
            </Link>
            <span>/</span>
            <span className="text-accent-400 font-semibold truncate">
              {service.shortTitle[lang]}
            </span>
          </nav>

          <div className="max-w-3xl">
            <div className="inline-flex h-12 w-12 items-center justify-center rounded-xl bg-accent-500 text-white shadow-lg mb-5">
              <DynamicIcon name={service.icon} className="h-6 w-6" />
            </div>
            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold leading-tight text-balance">
              {service.title[lang]}
            </h1>
            <p className="mt-4 text-base sm:text-lg text-slate-200 leading-relaxed">
              {service.description[lang]}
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

      {/* Main Content */}
      <section className="py-14 sm:py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12">
            {/* Details */}
            <div className="lg:col-span-8">
              <div className="rounded-3xl overflow-hidden shadow-card border border-slate-200 mb-8">
                <img
                  src={service.image}
                  alt={service.imageAlt[lang]}
                  className="w-full h-[300px] sm:h-[420px] object-cover"
                />
              </div>

              <h2 className="text-2xl font-extrabold text-navy-900 mb-5">
                {t.serviceDetail.includedTitle}
              </h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5 mb-10">
                {service.features[lang].map((feat) => (
                  <div
                    key={feat}
                    className="flex items-start gap-3 rounded-2xl bg-slate-50 border border-slate-200/80 p-4"
                  >
                    <CheckCircle2 className="h-5 w-5 text-accent-500 shrink-0 mt-0.5" />
                    <span className="text-sm font-semibold text-navy-900 leading-relaxed">
                      {feat}
                    </span>
                  </div>
                ))}
              </div>

              <h3 className="text-xl font-extrabold text-navy-900 mb-4">
                {t.serviceDetail.idealForTitle}
              </h3>
              <div className="flex flex-wrap gap-2.5 mb-10">
                {service.idealFor[lang].map((item) => (
                  <span
                    key={item}
                    className="rounded-full bg-navy-900 text-white px-4 py-2 text-xs sm:text-sm font-bold"
                  >
                    {item}
                  </span>
                ))}
              </div>

              {/* Coverage Tags */}
              <div className="rounded-2xl bg-slate-50 border border-slate-200 p-6">
                <p className="text-sm font-bold text-navy-900 mb-3 flex items-center gap-2">
                  <MapPin className="h-4 w-4 text-accent-500" />
                  <span>{t.serviceDetail.areasNote}</span>
                </p>
                <div className="flex flex-wrap gap-2">
                  {AREAS.map((area) => (
                    <Link
                      key={area.id}
                      to={localePath(`/areas/${area.slug}`)}
                      className="rounded-lg bg-white hover:bg-accent-500 hover:text-white border border-slate-200 px-3 py-1.5 text-xs font-semibold text-navy-800 transition-colors"
                    >
                      {area.name[lang]}
                    </Link>
                  ))}
                </div>
              </div>
            </div>

            {/* Sidebar */}
            <aside className="lg:col-span-4 space-y-6">
              <div className="rounded-3xl bg-navy-900 text-white p-7 shadow-card-hover sticky top-28">
                <h3 className="text-xl font-extrabold">
                  {t.serviceDetail.readyTitle}
                </h3>
                <p className="mt-3 text-sm text-slate-300 leading-relaxed">
                  {t.serviceDetail.readyText}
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
                    to={`${localePath('/')}#services`}
                    className="inline-flex items-center gap-2 text-xs font-bold text-slate-300 hover:text-accent-400"
                  >
                    <ArrowLeft className={`h-3.5 w-3.5 ${isRtl ? 'rotate-180' : ''}`} />
                    <span>{t.serviceDetail.backToServices}</span>
                  </Link>
                </div>
              </div>
            </aside>
          </div>
        </div>
      </section>

      {/* Other Services */}
      <section className="py-14 bg-slate-50 border-t border-slate-200/70">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-2xl font-extrabold text-navy-900 mb-7">
            {t.serviceDetail.otherServices}
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {otherServices.map((other) => (
              <Link
                key={other.id}
                to={localePath(`/services/${other.slug}`)}
                className="group bg-white rounded-2xl p-5 shadow-sm hover:shadow-card border border-slate-200 transition-all flex items-start justify-between gap-4"
              >
                <div>
                  <h3 className="text-sm sm:text-base font-extrabold text-navy-900 group-hover:text-accent-600 transition-colors">
                    {other.shortTitle[lang]}
                  </h3>
                  <p className="mt-1.5 text-xs text-slate-600 line-clamp-2">
                    {other.description[lang]}
                  </p>
                </div>
                <ArrowRight
                  className={`h-4 w-4 text-accent-500 shrink-0 mt-1 ${
                    isRtl ? 'rotate-180' : ''
                  }`}
                />
              </Link>
            ))}
          </div>
        </div>
      </section>

      <CtaBanner />
    </>
  );
}
