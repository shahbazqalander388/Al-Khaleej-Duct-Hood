import { Link } from 'react-router-dom';
import { Phone, MessageCircle, Mail, MapPin, ExternalLink } from 'lucide-react';
import BrandLogo from './BrandLogo';
import { AREAS, BUSINESS, SERVICES } from '../data/siteConfig';
import { useLanguage } from '../context/LanguageContext';

export default function Footer() {
  const { lang, t, localePath } = useLanguage();
  const homeHref = localePath('/');
  const keyAreas = AREAS.slice(0, 8);

  return (
    <footer className="bg-navy-950 text-slate-300 border-t border-white/10 pb-20 lg:pb-0">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
          {/* Brand Column */}
          <div>
            <BrandLogo light />
            <p className="mt-4 text-sm text-slate-400 leading-relaxed">
              {t.footer.summary}
            </p>
            <div className="mt-5 flex items-center gap-2.5">
              <a
                href={BUSINESS.telLink}
                className="inline-flex items-center gap-1.5 rounded-lg bg-accent-500 hover:bg-accent-600 text-white px-3.5 py-2 text-xs font-bold transition-colors"
              >
                <Phone className="h-3.5 w-3.5" />
                <span dir="ltr">{BUSINESS.phoneDisplay}</span>
              </a>
              <a
                href={BUSINESS.whatsappLink[lang]}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 rounded-lg bg-whatsapp-500 hover:bg-whatsapp-600 text-white px-3.5 py-2 text-xs font-bold transition-colors"
              >
                <MessageCircle className="h-3.5 w-3.5" />
                <span>{t.nav.whatsapp}</span>
              </a>
            </div>
          </div>

          {/* Quick Links & Key Areas */}
          <div>
            <h3 className="text-sm font-bold uppercase tracking-wider text-white mb-4">
              {t.footer.quickLinks}
            </h3>
            <ul className="space-y-2.5 text-sm">
              <li>
                <Link to={homeHref} className="hover:text-accent-400 transition-colors">
                  {t.nav.home}
                </Link>
              </li>
              <li>
                <Link to={`${homeHref}#about`} className="hover:text-accent-400 transition-colors">
                  {t.nav.about}
                </Link>
              </li>
              <li>
                <Link to={`${homeHref}#services`} className="hover:text-accent-400 transition-colors">
                  {t.nav.services}
                </Link>
              </li>
              <li>
                <Link to={`${homeHref}#areas`} className="hover:text-accent-400 transition-colors">
                  {t.nav.areas}
                </Link>
              </li>
              <li>
                <Link to={`${homeHref}#gallery`} className="hover:text-accent-400 transition-colors">
                  {t.nav.gallery}
                </Link>
              </li>
              <li>
                <Link to={`${homeHref}#contact`} className="hover:text-accent-400 transition-colors">
                  {t.nav.contact}
                </Link>
              </li>
            </ul>
          </div>

          {/* Services */}
          <div>
            <h3 className="text-sm font-bold uppercase tracking-wider text-white mb-4">
              {t.footer.servicesTitle}
            </h3>
            <ul className="space-y-2.5 text-sm">
              {SERVICES.map((service) => (
                <li key={service.id}>
                  <Link
                    to={localePath(`/services/${service.slug}`)}
                    className="hover:text-accent-400 transition-colors leading-snug block"
                  >
                    {service.shortTitle[lang]}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact & Key Areas */}
          <div>
            <h3 className="text-sm font-bold uppercase tracking-wider text-white mb-4">
              {t.footer.contactTitle}
            </h3>
            <ul className="space-y-3 text-sm">
              <li>
                <a
                  href={BUSINESS.telLink}
                  className="inline-flex items-center gap-2.5 hover:text-accent-400 transition-colors"
                >
                  <Phone className="h-4 w-4 text-accent-400 shrink-0" />
                  <span dir="ltr" className="font-semibold text-white">
                    {BUSINESS.phoneDisplay}
                  </span>
                </a>
              </li>
              <li>
                <a
                  href={BUSINESS.emailLink}
                  className="inline-flex items-center gap-2.5 hover:text-accent-400 transition-colors break-all"
                >
                  <Mail className="h-4 w-4 text-accent-400 shrink-0" />
                  <span>{BUSINESS.email}</span>
                </a>
              </li>
              <li>
                <a
                  href={BUSINESS.googleMapsLink}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-start gap-2.5 hover:text-accent-400 transition-colors"
                >
                  <MapPin className="h-4 w-4 text-accent-400 shrink-0 mt-0.5" />
                  <span>
                    {BUSINESS.locationLabel[lang]}
                    <span className="inline-flex items-center gap-1 text-accent-400 text-xs font-semibold ms-1">
                      ({t.footer.viewMap} <ExternalLink className="h-3 w-3" />)
                    </span>
                  </span>
                </a>
              </li>
            </ul>

            <h4 className="text-xs font-bold uppercase tracking-wider text-slate-400 mt-6 mb-2.5">
              {t.footer.keyAreasTitle}
            </h4>
            <div className="flex flex-wrap gap-1.5">
              {keyAreas.map((area) => (
                <Link
                  key={area.id}
                  to={localePath(`/areas/${area.slug}`)}
                  className="text-xs px-2 py-1 rounded-md bg-white/5 hover:bg-accent-500 hover:text-white transition-colors"
                >
                  {area.name[lang]}
                </Link>
              ))}
            </div>
          </div>
        </div>

        <div className="mt-12 pt-6 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-slate-400">
          <p>{t.footer.rights}</p>
          <p dir="ltr" className="text-slate-500">
            {BUSINESS.geo.latitude}, {BUSINESS.geo.longitude} • Buraydah, Al-Qassim
          </p>
        </div>
      </div>
    </footer>
  );
}
