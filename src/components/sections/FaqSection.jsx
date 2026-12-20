import { useState } from 'react';
import { ChevronDown } from 'lucide-react';
import { FAQS } from '../../data/siteConfig';
import { useLanguage } from '../../context/LanguageContext';

export default function FaqSection() {
  const { lang, t } = useLanguage();
  const [openIndex, setOpenIndex] = useState(0);

  return (
    <section id="faq" className="py-16 sm:py-20 lg:py-24 bg-slate-50 border-y border-slate-200/70">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <span className="inline-block text-xs font-extrabold uppercase tracking-widest text-accent-600 mb-3">
            {t.faq.eyebrow}
          </span>
          <h2 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-navy-900 leading-tight text-balance">
            {t.faq.title}
          </h2>
          <p className="mt-4 text-base text-slate-600 leading-relaxed">
            {t.faq.subtitle}
          </p>
        </div>

        <div className="space-y-3.5">
          {FAQS.map((item, idx) => {
            const isOpen = openIndex === idx;
            return (
              <div
                key={item.question.en}
                className="rounded-2xl bg-white border border-slate-200/80 shadow-sm overflow-hidden transition-shadow hover:shadow-card"
              >
                <button
                  type="button"
                  onClick={() => setOpenIndex(isOpen ? -1 : idx)}
                  aria-expanded={isOpen}
                  className="w-full px-5 sm:px-6 py-4 sm:py-5 flex items-center justify-between gap-4 text-start"
                >
                  <span className="text-sm sm:text-base font-extrabold text-navy-900">
                    {item.question[lang]}
                  </span>
                  <ChevronDown
                    className={`h-5 w-5 text-accent-500 shrink-0 transition-transform duration-200 ${
                      isOpen ? 'rotate-180' : ''
                    }`}
                  />
                </button>
                {isOpen && (
                  <div className="px-5 sm:px-6 pb-5 pt-0 text-sm sm:text-[15px] text-slate-600 leading-relaxed border-t border-slate-100">
                    <p className="pt-3.5">{item.answer[lang]}</p>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
