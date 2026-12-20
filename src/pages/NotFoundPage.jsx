import { Link } from 'react-router-dom';
import { Home } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';

export default function NotFoundPage() {
  const { t, localePath } = useLanguage();

  return (
    <section className="py-24 px-4 text-center bg-slate-50">
      <div className="max-w-md mx-auto">
        <div className="text-6xl font-extrabold text-accent-500">404</div>
        <h1 className="mt-4 text-2xl font-extrabold text-navy-900">
          {t.notFound.title}
        </h1>
        <p className="mt-2 text-sm text-slate-600">{t.notFound.description}</p>
        <Link
          to={localePath('/')}
          className="mt-7 inline-flex items-center gap-2 rounded-xl bg-navy-900 hover:bg-navy-800 text-white px-6 py-3 text-sm font-bold transition-colors"
        >
          <Home className="h-4 w-4" />
          <span>{t.notFound.backHome}</span>
        </Link>
      </div>
    </section>
  );
}
