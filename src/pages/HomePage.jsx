import SeoHead from '../components/SeoHead';
import HeroCarousel from '../components/sections/HeroCarousel';
import AboutSection from '../components/sections/AboutSection';
import ServicesGrid from '../components/sections/ServicesGrid';
import StatsBar from '../components/sections/StatsBar';
import AreasGrid from '../components/sections/AreasGrid';
import WhyChooseUs from '../components/sections/WhyChooseUs';
import HowItWorks from '../components/sections/HowItWorks';
import GalleryVideoSection from '../components/sections/GalleryVideoSection';
import FaqSection from '../components/sections/FaqSection';
import ContactLocationSection from '../components/sections/ContactLocationSection';
import CtaBanner from '../components/sections/CtaBanner';
import { BUSINESS } from '../data/siteConfig';
import { useLanguage } from '../context/LanguageContext';

export default function HomePage() {
  const { lang } = useLanguage();

  const title =
    lang === 'ar'
      ? `${BUSINESS.brandName.ar} | تصنيع وتركيب هود المطابخ ودكت التكييف في بريدة والقصيم`
      : `${BUSINESS.brandName.en} | Commercial Kitchen Hoods & HVAC Ducting in Buraydah & Al-Qassim`;

  const description =
    lang === 'ar'
      ? `${BUSINESS.tagline.ar}. اتصل أو راسلنا عبر واتساب على ${BUSINESS.phoneDisplay} للحصول على عرض سعر مجاني ومعاينة ميدانية.`
      : `${BUSINESS.tagline.en}. Call or WhatsApp ${BUSINESS.phoneDisplay} for custom measurements and a free quote.`;

  return (
    <>
      <SeoHead title={title} description={description} includeFaqSchema />
      <HeroCarousel />
      <AboutSection />
      <ServicesGrid />
      <StatsBar />
      <AreasGrid />
      <WhyChooseUs />
      <HowItWorks />
      <GalleryVideoSection />
      <FaqSection />
      <ContactLocationSection />
      <CtaBanner />
    </>
  );
}
