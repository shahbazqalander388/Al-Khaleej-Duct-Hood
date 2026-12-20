import { BrowserRouter, Route, Routes } from 'react-router-dom';
import { LanguageProvider } from './context/LanguageContext';
import ScrollToTop from './components/ScrollToTop';
import TopBar from './components/TopBar';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import FloatingMobileCta from './components/FloatingMobileCta';
import HomePage from './pages/HomePage';
import ServicePage from './pages/ServicePage';
import AreaPage from './pages/AreaPage';
import NotFoundPage from './pages/NotFoundPage';

function AppLayout() {
  return (
    <div className="min-h-screen flex flex-col bg-white text-slate-900">
      <ScrollToTop />
      <TopBar />
      <Navbar />
      <main className="flex-1">
        <Routes>
          {/* English Routes */}
          <Route path="/" element={<HomePage />} />
          <Route path="/services/:slug" element={<ServicePage />} />
          <Route path="/areas/:slug" element={<AreaPage />} />

          {/* Arabic Routes */}
          <Route path="/ar" element={<HomePage />} />
          <Route path="/ar/services/:slug" element={<ServicePage />} />
          <Route path="/ar/areas/:slug" element={<AreaPage />} />

          {/* Fallback */}
          <Route path="*" element={<NotFoundPage />} />
        </Routes>
      </main>
      <Footer />
      <FloatingMobileCta />
    </div>
  );
}

export default function App() {
  return (
    <BrowserRouter>
      <LanguageProvider>
        <AppLayout />
      </LanguageProvider>
    </BrowserRouter>
  );
}
