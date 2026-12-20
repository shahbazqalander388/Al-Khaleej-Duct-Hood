import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import { AREAS, BUSINESS, FAQS, MEDIA, SITE_URL } from '../data/siteConfig';
import { useLanguage } from '../context/LanguageContext';

export default function SeoHead({ title, description, includeFaqSchema = false }) {
  const { lang } = useLanguage();
  const { pathname } = useLocation();

  useEffect(() => {
    document.title = title;

    let metaDesc = document.querySelector('meta[name="description"]');
    if (!metaDesc) {
      metaDesc = document.createElement('meta');
      metaDesc.setAttribute('name', 'description');
      document.head.appendChild(metaDesc);
    }
    metaDesc.setAttribute('content', description);

    const enPath = pathname.replace(/^\/ar(\/|$)/, '/') || '/';
    const arPath = enPath === '/' ? '/ar' : `/ar${enPath}`;
    const currentUrl = `${SITE_URL}${lang === 'ar' ? arPath : enPath}`;

    const setLink = (rel, href, hreflang) => {
      const selector = hreflang
        ? `link[rel="${rel}"][hreflang="${hreflang}"]`
        : `link[rel="${rel}"]`;
      let el = document.querySelector(selector);
      if (!el) {
        el = document.createElement('link');
        el.setAttribute('rel', rel);
        if (hreflang) el.setAttribute('hreflang', hreflang);
        document.head.appendChild(el);
      }
      el.setAttribute('href', href);
    };

    setLink('canonical', currentUrl);
    setLink('alternate', `${SITE_URL}${enPath}`, 'en');
    setLink('alternate', `${SITE_URL}${arPath}`, 'ar');
    setLink('alternate', `${SITE_URL}${enPath}`, 'x-default');

    // LocalBusiness / HVACBusiness JSON-LD
    const localBusinessSchema = {
      '@context': 'https://schema.org',
      '@type': ['HVACBusiness', 'LocalBusiness'],
      name: BUSINESS.brandName.en,
      alternateName: BUSINESS.brandName.ar,
      description: BUSINESS.tagline.en,
      url: SITE_URL,
      logo: BUSINESS.logoUrl,
      telephone: BUSINESS.phoneInternational,
      email: BUSINESS.email,
      image: MEDIA.images.map((img) => img.url),
      hasMap: BUSINESS.googleMapsLink,
      address: {
        '@type': 'PostalAddress',
        addressLocality: 'Buraydah',
        addressRegion: 'Al-Qassim',
        addressCountry: 'SA',
      },
      geo: {
        '@type': 'GeoCoordinates',
        latitude: BUSINESS.geo.latitude,
        longitude: BUSINESS.geo.longitude,
      },
      openingHoursSpecification: [
        {
          '@type': 'OpeningHoursSpecification',
          dayOfWeek: [
            'Saturday',
            'Sunday',
            'Monday',
            'Tuesday',
            'Wednesday',
            'Thursday',
          ],
          opens: '08:00',
          closes: '21:00',
        },
      ],
      areaServed: AREAS.map((area) => ({
        '@type': 'Place',
        name: `${area.name.en} (${area.name.ar}), Al-Qassim, Saudi Arabia`,
      })),
    };

    let lbScript = document.getElementById('schema-local-business');
    if (!lbScript) {
      lbScript = document.createElement('script');
      lbScript.id = 'schema-local-business';
      lbScript.type = 'application/ld+json';
      document.head.appendChild(lbScript);
    }
    lbScript.textContent = JSON.stringify(localBusinessSchema);

    // Optional FAQPage JSON-LD
    const existingFaq = document.getElementById('schema-faq');
    if (includeFaqSchema) {
      const faqSchema = {
        '@context': 'https://schema.org',
        '@type': 'FAQPage',
        mainEntity: FAQS.map((item) => ({
          '@type': 'Question',
          name: item.question[lang],
          acceptedAnswer: {
            '@type': 'Answer',
            text: item.answer[lang],
          },
        })),
      };
      const faqScript = existingFaq || document.createElement('script');
      faqScript.id = 'schema-faq';
      faqScript.type = 'application/ld+json';
      faqScript.textContent = JSON.stringify(faqSchema);
      if (!existingFaq) document.head.appendChild(faqScript);
    } else if (existingFaq) {
      existingFaq.remove();
    }
  }, [title, description, lang, pathname, includeFaqSchema]);

  return null;
}
