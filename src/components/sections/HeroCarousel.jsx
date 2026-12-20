import { useState, useEffect } from 'react';
import {
  Phone,
  MessageCircle,
  ChevronLeft,
  ChevronRight,
  ShieldCheck,
} from 'lucide-react';
import { BUSINESS, HERO_SLIDES } from '../../data/siteConfig';
import { useLanguage } from '../../context/LanguageContext';

export default function HeroCarousel() {
  const { lang, isRtl, t } = useLanguage();
  const [active, setActive] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setActive((prev) => (prev + 1) % HERO_SLIDES.length);
    }, 6000);
    return () => clearInterval(timer);
  }, []);

  const goPrev = () =>
    setActive((prev) => (prev - 1 + HERO_SLIDES.length) % HERO_SLIDES.length);
  const goNext = () => setActive((prev) => (prev + 1) % HERO_SLIDES.length);

  return (
    <section
      className="relative h-[560px] sm:h-[620px] lg:h-[680px] w-full overflow-hidden bg-navy-950"
      aria-label={BUSINESS.brandName[lang]}
    >
      {/* Background Slides */}
      {HERO_SLIDES.map((slide, idx) => (
        <div
          key={slide.image}
          className={`absolute inset-0 transition-opacity duration-700 ${
            idx === active ? 'opacity-100 z-0' : 'opacity-0 pointer-events-none'
          }`}
          aria-hidden={idx !== active}
        >
          <img
            src={slide.image}
            alt={slide.alt[lang]}
            className={`w-full h-full object-cover object-center ${
              idx === active ? 'hero-zoom' : ''
            }`}
            loading={idx === 0 ? 'eager' : 'lazy'}
          />
          <div className="absolute inset-0 bg-gradient-to-r from-navy-950/92 via-navy-900/75 to-navy-950/45 rtl:bg-gradient-to-l" />
          <div className="absolute inset-0 bg-gradient-to-t from-navy-950/80 via-transparent to-navy-950/30" />
        </div>
      ))}

      {/* Content */}
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-full flex flex-col justify-center">
        <div className="max-w-2xl">
          <div className="inline-flex items-center gap-2 rounded-full bg-accent-500/20 border border-accent-400/40 backdrop-blur-sm px-4 py-1.5 text-xs sm:text-sm font-bold text-accent-300 mb-5">
            <span className="h-2 w-2 rounded-full bg-accent-400 animate-pulse" />
            <span>{HERO_SLIDES[active].eyebrow[lang]}</span>
          </div>

          <h1 className="text-3xl sm:text-4xl lg:text-5xl xl:text-[54px] font-extrabold text-white leading-[1.15] tracking-tight text-balance">
            {HERO_SLIDES[active].title[lang]}
          </h1>

          <p className="mt-5 text-base sm:text-lg text-slate-200 leading-relaxed max-w-xl">
            {HERO_SLIDES[active].subtitle[lang]}
          </p>

          {/* Dual CTAs */}
          <div className="mt-8 flex flex-wrap items-center gap-3.5">
            <a
              href={BUSINESS.telLink}
              className="inline-flex items-center justify-center gap-2.5 rounded-xl bg-accent-500 hover:bg-accent-600 text-white px-6 py-3.5 text-sm sm:text-base font-bold shadow-lg shadow-accent-500/25 transition-all hover:-translate-y-0.5"
            >
              <Phone className="h-5 w-5" />
              <span dir="ltr">{t.hero.callCta}</span>
            </a>
            <a
              href={BUSINESS.whatsappLink[lang]}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2.5 rounded-xl bg-whatsapp-500 hover:bg-whatsapp-600 text-white px-6 py-3.5 text-sm sm:text-base font-bold shadow-lg shadow-whatsapp-500/25 transition-all hover:-translate-y-0.5"
            >
              <MessageCircle className="h-5 w-5" />
              <span>{t.hero.whatsappCta}</span>
            </a>
          </div>

          {/* Trust Badges */}
          <div className="mt-8 flex flex-wrap items-center gap-3 sm:gap-5">
            {t.hero.trustBadges.map((badge) => (
              <div
                key={badge}
                className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-semibold text-slate-200"
              >
                <ShieldCheck className="h-4 w-4 text-accent-400 shrink-0" />
                <span>{badge}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Prev / Next Arrows */}
      <button
        type="button"
        onClick={isRtl ? goNext : goPrev}
        aria-label={t.hero.prevSlide}
        className="hidden sm:inline-flex absolute start-4 lg:start-6 top-1/2 -translate-y-1/2 z-20 h-11 w-11 items-center justify-center rounded-full bg-white/15 hover:bg-accent-500 text-white backdrop-blur-md border border-white/20 transition-colors"
      >
        <ChevronLeft className={`h-5 w-5 ${isRtl ? 'rotate-180' : ''}`} />
      </button>
      <button
        type="button"
        onClick={isRtl ? goPrev : goNext}
        aria-label={t.hero.nextSlide}
        className="hidden sm:inline-flex absolute end-4 lg:end-6 top-1/2 -translate-y-1/2 z-20 h-11 w-11 items-center justify-center rounded-full bg-white/15 hover:bg-accent-500 text-white backdrop-blur-md border border-white/20 transition-colors"
      >
        <ChevronRight className={`h-5 w-5 ${isRtl ? 'rotate-180' : ''}`} />
      </button>

      {/* Slide Dots */}
      <div className="absolute bottom-6 inset-x-0 z-20 flex items-center justify-center gap-2">
        {HERO_SLIDES.map((_, idx) => (
          <button
            key={idx}
            type="button"
            onClick={() => setActive(idx)}
            aria-label={`Slide ${idx + 1}`}
            className={`h-2 rounded-full transition-all ${
              idx === active
                ? 'w-8 bg-accent-500'
                : 'w-2.5 bg-white/45 hover:bg-white/75'
            }`}
          />
        ))}
      </div>
    </section>
  );
}
