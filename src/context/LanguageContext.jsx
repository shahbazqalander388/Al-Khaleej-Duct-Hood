import { createContext, useContext, useEffect, useMemo } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { UI } from '../data/translations';

const LanguageContext = createContext(null);

export function LanguageProvider({ children }) {
  const location = useLocation();
  const navigate = useNavigate();

  const isArabic =
    location.pathname === '/ar' || location.pathname.startsWith('/ar/');
  const lang = isArabic ? 'ar' : 'en';
  const isRtl = isArabic;

  useEffect(() => {
    const html = document.documentElement;
    html.lang = lang;
    html.dir = isRtl ? 'rtl' : 'ltr';
  }, [lang, isRtl]);

  const localePath = (path = '/') => {
    const normalized = path.startsWith('/') ? path : `/${path}`;
    if (lang === 'ar') {
      return normalized === '/' ? '/ar' : `/ar${normalized}`;
    }
    return normalized;
  };

  const toggleLanguage = () => {
    const { pathname, hash, search } = location;
    let targetPath;
    if (lang === 'ar') {
      targetPath = pathname.replace(/^\/ar(\/|$)/, '/') || '/';
    } else {
      targetPath = pathname === '/' ? '/ar' : `/ar${pathname}`;
    }
    navigate(`${targetPath}${search}${hash}`);
  };

  const value = useMemo(
    () => ({
      lang,
      isRtl,
      t: UI[lang],
      localePath,
      toggleLanguage,
    }),
    [lang, isRtl, location.pathname, location.hash, location.search]
  );

  return (
    <LanguageContext.Provider value={value}>
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage() {
  const ctx = useContext(LanguageContext);
  if (!ctx) {
    throw new Error('useLanguage must be used within a LanguageProvider');
  }
  return ctx;
}
