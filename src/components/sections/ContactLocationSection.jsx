import {
  Phone,
  MessageCircle,
  Mail,
  MapPin,
  Clock,
  ExternalLink,
} from 'lucide-react';
import { BUSINESS } from '../../data/siteConfig';
import { useLanguage } from '../../context/LanguageContext';

export default function ContactLocationSection() {
  const { lang, t } = useLanguage();

  return (
    <section id="contact" className="py-16 sm:py-20 lg:py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-12">
          <span className="inline-block text-xs font-extrabold uppercase tracking-widest text-accent-600 mb-3">
            {t.contactSection.eyebrow}
          </span>
          <h2 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-navy-900 leading-tight text-balance">
            {t.contactSection.title}
          </h2>
          <p className="mt-4 text-base text-slate-600 leading-relaxed">
            {t.contactSection.subtitle}
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          {/* Contact Details Card */}
          <div className="lg:col-span-5 bg-navy-900 text-white rounded-3xl p-7 sm:p-9 shadow-card-hover flex flex-col justify-between">
            <div className="space-y-6">
              <div className="flex items-start gap-4">
                <div className="h-11 w-11 rounded-xl bg-accent-500/20 border border-accent-400/30 flex items-center justify-center shrink-0">
                  <Phone className="h-5 w-5 text-accent-400" />
                </div>
                <div>
                  <div className="text-xs font-bold uppercase tracking-wider text-slate-400">
                    {t.contactSection.phoneLabel}
                  </div>
                  <a
                    href={BUSINESS.telLink}
                    dir="ltr"
                    className="mt-1 inline-block text-xl font-extrabold text-white hover:text-accent-400 transition-colors"
                  >
                    {BUSINESS.phoneDisplay}
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="h-11 w-11 rounded-xl bg-accent-500/20 border border-accent-400/30 flex items-center justify-center shrink-0">
                  <Mail className="h-5 w-5 text-accent-400" />
                </div>
                <div className="min-w-0">
                  <div className="text-xs font-bold uppercase tracking-wider text-slate-400">
                    {t.contactSection.emailLabel}
                  </div>
                  <a
                    href={BUSINESS.emailLink}
                    className="mt-1 block text-sm sm:text-base font-bold text-white hover:text-accent-400 transition-colors break-all"
                  >
                    {BUSINESS.email}
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="h-11 w-11 rounded-xl bg-accent-500/20 border border-accent-400/30 flex items-center justify-center shrink-0">
                  <MapPin className="h-5 w-5 text-accent-400" />
                </div>
                <div>
                  <div className="text-xs font-bold uppercase tracking-wider text-slate-400">
                    {t.contactSection.locationLabel}
                  </div>
                  <p className="mt-1 text-sm sm:text-base font-bold text-white">
                    {BUSINESS.locationLabel[lang]}
                  </p>
                  <p dir="ltr" className="text-xs text-slate-400 mt-0.5">
                    {t.contactSection.coordinatesLabel}: {BUSINESS.geo.latitude},{' '}
                    {BUSINESS.geo.longitude}
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="h-11 w-11 rounded-xl bg-accent-500/20 border border-accent-400/30 flex items-center justify-center shrink-0">
                  <Clock className="h-5 w-5 text-accent-400" />
                </div>
                <div>
                  <div className="text-xs font-bold uppercase tracking-wider text-slate-400">
                    {t.contactSection.hoursLabel}
                  </div>
                  <p className="mt-1 text-sm font-semibold text-slate-200">
                    {BUSINESS.workingHours[lang]}
                  </p>
                </div>
              </div>
            </div>

            <div className="mt-8 pt-6 border-t border-white/10 space-y-3">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <a
                  href={BUSINESS.telLink}
                  className="inline-flex items-center justify-center gap-2 rounded-xl bg-accent-500 hover:bg-accent-600 text-white py-3 px-4 text-sm font-bold transition-colors"
                >
                  <Phone className="h-4 w-4" />
                  <span dir="ltr">{t.contactSection.callNow}</span>
                </a>
                <a
                  href={BUSINESS.whatsappLink[lang]}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 rounded-xl bg-whatsapp-500 hover:bg-whatsapp-600 text-white py-3 px-4 text-sm font-bold transition-colors"
                >
                  <MessageCircle className="h-4 w-4" />
                  <span>{t.contactSection.whatsappNow}</span>
                </a>
              </div>
              <a
                href={BUSINESS.googleMapsLink}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full inline-flex items-center justify-center gap-2 rounded-xl bg-white/10 hover:bg-white/20 text-white py-3 px-4 text-sm font-bold transition-colors"
              >
                <MapPin className="h-4 w-4 text-accent-400" />
                <span>{t.contactSection.openMap}</span>
                <ExternalLink className="h-3.5 w-3.5" />
              </a>
            </div>
          </div>

          {/* Embedded Google Map */}
          <div className="lg:col-span-7 rounded-3xl overflow-hidden shadow-card border border-slate-200 min-h-[380px] bg-slate-100">
            <iframe
              title={`${BUSINESS.brandName[lang]} Location Map`}
              src={BUSINESS.googleMapsEmbedUrl}
              className="w-full h-full min-h-[380px] border-0"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              allowFullScreen
            />
          </div>
        </div>
      </div>
    </section>
  );
}
