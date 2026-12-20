import { useState, useEffect, useRef } from 'react';
import { Link, useLocation } from 'react-router-dom';
import {
  ChevronDown,
  Menu,
  X,
  Phone,
  MessageCircle,
  MapPin,
  Mail,
} from 'lucide-react';
import BrandLogo from './BrandLogo';
import { AREAS, BUSINESS, SERVICES } from '../data/siteConfig';
import { useLanguage } from '../context/LanguageContext';

export default function Navbar() {
  const { lang, t, localePath } = useLanguage();
  const location = useLocation();
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [openDropdown, setOpenDropdown] = useState(null);
  const [mobileAccordion, setMobileAccordion] = useState(null);
  const navRef = useRef(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    setMobileOpen(false);
    setOpenDropdown(null);
  }, [location.pathname, location.hash]);

  useEffect(() => {
    const handleClickOutside = (e) => {
      if (navRef.current && !navRef.current.contains(e.target)) {
        setOpenDropdown(null);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const homeHref = localePath('/');
  const whatsappUrl = BUSINESS.whatsappLink[lang];

  return (
    <header
      ref={navRef}
      className={`sticky top-0 z-40 w-full transition-all duration-200 ${
        scrolled
          ? 'bg-white/95 backdrop-blur-md shadow-md border-b border-slate-200/80'
          : 'bg-white border-b border-slate-200/70'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-18 py-2.5 flex items-center justify-between gap-4">
        <BrandLogo />

        {/* Desktop Nav */}
        <nav className="hidden lg:flex items-center gap-1 xl:gap-2">
          <Link
            to={homeHref}
            className="px-3 py-2 text-sm font-semibold text-navy-900 hover:text-accent-600 transition-colors rounded-lg hover:bg-slate-50"
          >
            {t.nav.home}
          </Link>

          <Link
            to={`${homeHref}#about`}
            className="px-3 py-2 text-sm font-semibold text-navy-900 hover:text-accent-600 transition-colors rounded-lg hover:bg-slate-50"
          >
            {t.nav.about}
          </Link>

          {/* Services Dropdown */}
          <div
            className="relative"
            onMouseEnter={() => setOpenDropdown('services')}
            onMouseLeave={() => setOpenDropdown(null)}
          >
            <button
              type="button"
              onClick={() =>
                setOpenDropdown(openDropdown === 'services' ? null : 'services')
              }
              className="inline-flex items-center gap-1 px-3 py-2 text-sm font-semibold text-navy-900 hover:text-accent-600 transition-colors rounded-lg hover:bg-slate-50"
              aria-expanded={openDropdown === 'services'}
            >
              <span>{t.nav.services}</span>
              <ChevronDown
                className={`h-4 w-4 transition-transform ${
                  openDropdown === 'services' ? 'rotate-180' : ''
                }`}
              />
            </button>
            {openDropdown === 'services' && (
              <div className="absolute top-full start-0 pt-2 w-80 z-50">
                <div className="bg-white rounded-2xl shadow-card-hover border border-slate-200 p-2">
                  {SERVICES.map((service) => (
                    <Link
                      key={service.id}
                      to={localePath(`/services/${service.slug}`)}
                      className="block px-3.5 py-2.5 rounded-xl hover:bg-navy-50 transition-colors group"
                    >
                      <div className="text-sm font-bold text-navy-900 group-hover:text-accent-600 transition-colors">
                        {service.shortTitle[lang]}
                      </div>
                      <div className="text-xs text-slate-500 line-clamp-1 mt-0.5">
                        {service.description[lang]}
                      </div>
                    </Link>
                  ))}
                  <div className="mt-1 pt-1 border-t border-slate-100">
                    <Link
                      to={`${homeHref}#services`}
                      className="block px-3.5 py-2 text-xs font-bold text-accent-600 hover:bg-accent-500/5 rounded-lg"
                    >
                      {t.nav.viewAllServices} →
                    </Link>
                  </div>
                </div>
              </div>
            )}
          </div>

          {/* Service Areas Dropdown */}
          <div
            className="relative"
            onMouseEnter={() => setOpenDropdown('areas')}
            onMouseLeave={() => setOpenDropdown(null)}
          >
            <button
              type="button"
              onClick={() =>
                setOpenDropdown(openDropdown === 'areas' ? null : 'areas')
              }
              className="inline-flex items-center gap-1 px-3 py-2 text-sm font-semibold text-navy-900 hover:text-accent-600 transition-colors rounded-lg hover:bg-slate-50"
              aria-expanded={openDropdown === 'areas'}
            >
              <span>{t.nav.areas}</span>
              <ChevronDown
                className={`h-4 w-4 transition-transform ${
                  openDropdown === 'areas' ? 'rotate-180' : ''
                }`}
              />
            </button>
            {openDropdown === 'areas' && (
              <div className="absolute top-full start-0 pt-2 w-[420px] z-50">
                <div className="bg-white rounded-2xl shadow-card-hover border border-slate-200 p-3">
                  <div className="grid grid-cols-3 gap-1">
                    {AREAS.map((area) => (
                      <Link
                        key={area.id}
                        to={localePath(`/areas/${area.slug}`)}
                        className="flex items-center gap-1.5 px-2.5 py-2 rounded-lg text-xs font-semibold text-navy-800 hover:bg-navy-50 hover:text-accent-600 transition-colors"
                      >
                        <MapPin className="h-3 w-3 text-accent-500 shrink-0" />
                        <span className="truncate">{area.name[lang]}</span>
                      </Link>
                    ))}
                  </div>
                  <div className="mt-2 pt-2 border-t border-slate-100">
                    <Link
                      to={`${homeHref}#areas`}
                      className="block px-2.5 py-1.5 text-xs font-bold text-accent-600 hover:bg-accent-500/5 rounded-lg"
                    >
                      {t.nav.viewAllAreas} →
                    </Link>
                  </div>
                </div>
              </div>
            )}
          </div>

          <Link
            to={`${homeHref}#gallery`}
            className="px-3 py-2 text-sm font-semibold text-navy-900 hover:text-accent-600 transition-colors rounded-lg hover:bg-slate-50"
          >
            {t.nav.gallery}
          </Link>

          <Link
            to={`${homeHref}#contact`}
            className="px-3 py-2 text-sm font-semibold text-navy-900 hover:text-accent-600 transition-colors rounded-lg hover:bg-slate-50"
          >
            {t.nav.contact}
          </Link>
        </nav>

        {/* Desktop CTAs */}
        <div className="hidden lg:flex items-center gap-2.5 shrink-0">
          <a
            href={BUSINESS.telLink}
            className="inline-flex items-center gap-1.5 rounded-xl bg-navy-900 hover:bg-navy-800 text-white px-4 py-2.5 text-sm font-bold transition-colors shadow-sm"
          >
            <Phone className="h-4 w-4 text-accent-400" />
            <span>{t.nav.callNow}</span>
          </a>
          <a
            href={whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 rounded-xl bg-whatsapp-500 hover:bg-whatsapp-600 text-white px-4 py-2.5 text-sm font-bold transition-colors shadow-sm"
          >
            <MessageCircle className="h-4 w-4" />
            <span>{t.nav.whatsapp}</span>
          </a>
        </div>

        {/* Mobile Actions */}
        <div className="flex lg:hidden items-center gap-2">
          <a
            href={BUSINESS.telLink}
            aria-label={t.nav.callNow}
            className="inline-flex items-center justify-center h-10 w-10 rounded-xl bg-navy-900 text-white"
          >
            <Phone className="h-4 w-4 text-accent-400" />
          </a>
          <button
            type="button"
            onClick={() => setMobileOpen(!mobileOpen)}
            aria-label="Toggle menu"
            className="inline-flex items-center justify-center h-10 w-10 rounded-xl border border-slate-200 text-navy-900 hover:bg-slate-50"
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div className="lg:hidden border-t border-slate-200 bg-white max-h-[82vh] overflow-y-auto shadow-xl">
          <div className="px-4 py-4 space-y-1">
            <Link
              to={homeHref}
              className="block px-3 py-2.5 rounded-xl text-sm font-bold text-navy-900 hover:bg-slate-50"
            >
              {t.nav.home}
            </Link>
            <Link
              to={`${homeHref}#about`}
              className="block px-3 py-2.5 rounded-xl text-sm font-bold text-navy-900 hover:bg-slate-50"
            >
              {t.nav.about}
            </Link>

            {/* Mobile Services Accordion */}
            <div>
              <button
                type="button"
                onClick={() =>
                  setMobileAccordion(
                    mobileAccordion === 'services' ? null : 'services'
                  )
                }
                className="w-full flex items-center justify-between px-3 py-2.5 rounded-xl text-sm font-bold text-navy-900 hover:bg-slate-50"
              >
                <span>{t.nav.services}</span>
                <ChevronDown
                  className={`h-4 w-4 transition-transform ${
                    mobileAccordion === 'services' ? 'rotate-180' : ''
                  }`}
                />
              </button>
              {mobileAccordion === 'services' && (
                <div className="ps-3 pe-1 py-1 space-y-1">
                  {SERVICES.map((service) => (
                    <Link
                      key={service.id}
                      to={localePath(`/services/${service.slug}`)}
                      className="block px-3 py-2 rounded-lg text-sm font-medium text-slate-700 hover:bg-navy-50 hover:text-accent-600"
                    >
                      {service.shortTitle[lang]}
                    </Link>
                  ))}
                </div>
              )}
            </div>

            {/* Mobile Areas Accordion */}
            <div>
              <button
                type="button"
                onClick={() =>
                  setMobileAccordion(mobileAccordion === 'areas' ? null : 'areas')
                }
                className="w-full flex items-center justify-between px-3 py-2.5 rounded-xl text-sm font-bold text-navy-900 hover:bg-slate-50"
              >
                <span>{t.nav.areas}</span>
                <ChevronDown
                  className={`h-4 w-4 transition-transform ${
                    mobileAccordion === 'areas' ? 'rotate-180' : ''
                  }`}
                />
              </button>
              {mobileAccordion === 'areas' && (
                <div className="px-2 py-2 grid grid-cols-2 gap-1.5">
                  {AREAS.map((area) => (
                    <Link
                      key={area.id}
                      to={localePath(`/areas/${area.slug}`)}
                      className="flex items-center gap-1.5 px-2.5 py-2 rounded-lg bg-slate-50 text-xs font-semibold text-navy-800 hover:bg-navy-100"
                    >
                      <MapPin className="h-3 w-3 text-accent-500 shrink-0" />
                      <span className="truncate">{area.name[lang]}</span>
                    </Link>
                  ))}
                </div>
              )}
            </div>

            <Link
              to={`${homeHref}#gallery`}
              className="block px-3 py-2.5 rounded-xl text-sm font-bold text-navy-900 hover:bg-slate-50"
            >
              {t.nav.gallery}
            </Link>
            <Link
              to={`${homeHref}#contact`}
              className="block px-3 py-2.5 rounded-xl text-sm font-bold text-navy-900 hover:bg-slate-50"
            >
              {t.nav.contact}
            </Link>

            <div className="pt-3 mt-3 border-t border-slate-100 grid grid-cols-2 gap-2.5">
              <a
                href={BUSINESS.telLink}
                className="inline-flex items-center justify-center gap-2 rounded-xl bg-navy-900 text-white py-3 text-sm font-bold"
              >
                <Phone className="h-4 w-4 text-accent-400" />
                <span>{t.nav.callNow}</span>
              </a>
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 rounded-xl bg-whatsapp-500 text-white py-3 text-sm font-bold"
              >
                <MessageCircle className="h-4 w-4" />
                <span>{t.nav.whatsapp}</span>
              </a>
            </div>

            <div className="pt-3 flex flex-col gap-1.5 text-xs text-slate-500 px-1">
              <a href={BUSINESS.emailLink} className="inline-flex items-center gap-1.5 hover:text-navy-900">
                <Mail className="h-3.5 w-3.5 text-accent-500" />
                <span>{BUSINESS.email}</span>
              </a>
              <a
                href={BUSINESS.googleMapsLink}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 hover:text-navy-900"
              >
                <MapPin className="h-3.5 w-3.5 text-accent-500" />
                <span>{BUSINESS.locationLabel[lang]}</span>
              </a>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
