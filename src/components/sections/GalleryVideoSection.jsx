import { useState, useEffect } from 'react';
import { X, ChevronLeft, ChevronRight, ZoomIn, PlayCircle } from 'lucide-react';
import { MEDIA } from '../../data/siteConfig';
import { useLanguage } from '../../context/LanguageContext';

export default function GalleryVideoSection() {
  const { lang, isRtl, t } = useLanguage();
  const [lightboxIdx, setLightboxIdx] = useState(null);

  useEffect(() => {
    if (lightboxIdx === null) return;
    const onKey = (e) => {
      if (e.key === 'Escape') setLightboxIdx(null);
      if (e.key === 'ArrowRight') {
        setLightboxIdx((prev) => (prev + 1) % MEDIA.images.length);
      }
      if (e.key === 'ArrowLeft') {
        setLightboxIdx(
          (prev) => (prev - 1 + MEDIA.images.length) % MEDIA.images.length
        );
      }
    };
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKey);
    };
  }, [lightboxIdx]);

  return (
    <section id="gallery" className="py-16 sm:py-20 lg:py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-12">
          <span className="inline-block text-xs font-extrabold uppercase tracking-widest text-accent-600 mb-3">
            {t.gallery.eyebrow}
          </span>
          <h2 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-navy-900 leading-tight text-balance">
            {t.gallery.title}
          </h2>
          <p className="mt-4 text-base text-slate-600 leading-relaxed">
            {t.gallery.subtitle}
          </p>
        </div>

        {/* 6 Cloudinary Images Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {MEDIA.images.map((img, idx) => (
            <button
              key={img.id}
              type="button"
              onClick={() => setLightboxIdx(idx)}
              className="group relative rounded-2xl overflow-hidden shadow-card hover:shadow-card-hover border border-slate-200/80 aspect-[4/3] bg-navy-900 text-start focus:outline-none focus:ring-2 focus:ring-accent-500"
            >
              <img
                src={img.url}
                alt={img.alt[lang]}
                className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                loading="lazy"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-navy-950/80 via-navy-950/15 to-transparent opacity-85 group-hover:opacity-100 transition-opacity" />
              <div className="absolute top-3 end-3 inline-flex h-9 w-9 items-center justify-center rounded-full bg-white/90 text-navy-900 opacity-0 group-hover:opacity-100 transition-opacity shadow-md">
                <ZoomIn className="h-4 w-4" />
              </div>
              <div className="absolute bottom-4 start-4 end-4">
                <span className="inline-block rounded-md bg-accent-500 text-white text-[11px] font-bold px-2 py-0.5 mb-1.5">
                  {img.category[lang]}
                </span>
                <div className="text-sm font-bold text-white leading-snug">
                  {img.caption[lang]}
                </div>
              </div>
            </button>
          ))}
        </div>

        {/* Featured Project Video Showcase */}
        <div className="mt-12 rounded-3xl bg-navy-950 border border-navy-800 overflow-hidden shadow-card-hover">
          <div className="grid grid-cols-1 lg:grid-cols-12 items-center">
            <div className="lg:col-span-5 p-7 sm:p-10">
              <div className="inline-flex items-center gap-2 rounded-full bg-accent-500/20 border border-accent-400/30 px-3.5 py-1 text-xs font-bold text-accent-300 mb-4">
                <PlayCircle className="h-4 w-4" />
                <span>{t.gallery.videoBadge}</span>
              </div>
              <h3 className="text-2xl sm:text-3xl font-extrabold text-white leading-tight">
                {MEDIA.video.title[lang]}
              </h3>
              <p className="mt-3.5 text-sm sm:text-base text-slate-300 leading-relaxed">
                {MEDIA.video.description[lang]}
              </p>
            </div>
            <div className="lg:col-span-7 bg-black">
              <video
                src={MEDIA.video.url}
                poster={MEDIA.video.poster}
                controls
                playsInline
                preload="metadata"
                className="w-full max-h-[460px] object-cover bg-black"
              >
                {MEDIA.video.title[lang]}
              </video>
            </div>
          </div>
        </div>
      </div>

      {/* Lightbox Modal */}
      {lightboxIdx !== null && (
        <div
          className="fixed inset-0 z-50 bg-navy-950/95 backdrop-blur-sm flex items-center justify-center p-4"
          onClick={() => setLightboxIdx(null)}
          role="dialog"
          aria-modal="true"
        >
          <button
            type="button"
            onClick={() => setLightboxIdx(null)}
            aria-label={t.gallery.closeLightbox}
            className="absolute top-4 end-4 h-11 w-11 inline-flex items-center justify-center rounded-full bg-white/15 hover:bg-accent-500 text-white transition-colors"
          >
            <X className="h-5 w-5" />
          </button>

          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              setLightboxIdx(
                (prev) => (prev - 1 + MEDIA.images.length) % MEDIA.images.length
              );
            }}
            aria-label={t.gallery.prevImage}
            className="absolute start-3 sm:start-6 top-1/2 -translate-y-1/2 h-11 w-11 inline-flex items-center justify-center rounded-full bg-white/15 hover:bg-accent-500 text-white transition-colors"
          >
            <ChevronLeft className={`h-5 w-5 ${isRtl ? 'rotate-180' : ''}`} />
          </button>

          <div
            className="max-w-4xl w-full flex flex-col items-center"
            onClick={(e) => e.stopPropagation()}
          >
            <img
              src={MEDIA.images[lightboxIdx].url}
              alt={MEDIA.images[lightboxIdx].alt[lang]}
              className="max-h-[78vh] w-auto rounded-2xl object-contain shadow-2xl"
            />
            <p className="mt-4 text-sm sm:text-base font-bold text-white text-center">
              {MEDIA.images[lightboxIdx].caption[lang]}
            </p>
          </div>

          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              setLightboxIdx((prev) => (prev + 1) % MEDIA.images.length);
            }}
            aria-label={t.gallery.nextImage}
            className="absolute end-3 sm:end-6 top-1/2 -translate-y-1/2 h-11 w-11 inline-flex items-center justify-center rounded-full bg-white/15 hover:bg-accent-500 text-white transition-colors"
          >
            <ChevronRight className={`h-5 w-5 ${isRtl ? 'rotate-180' : ''}`} />
          </button>
        </div>
      )}
    </section>
  );
}
