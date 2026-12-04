import { Navigate, Route, Routes } from 'react-router-dom';
import { ThemeProvider } from './theme/ThemeContext';
import { I18nProvider, useI18n } from './i18n/I18nContext';
import { LOCALES } from './i18n';
import type { LocaleCode } from './i18n/types';
import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { Footer } from './components/Footer';

function PageContent() {
  const { t } = useI18n();

  return (
    <div className="vcpd-stage">
      <img
        src="/images/hero-bg.jpg"
        alt=""
        aria-hidden="true"
        className="vcpd-stage-bg"
        loading="eager"
        decoding="async"
      />
      <div className="vcpd-stage-scrim" aria-hidden="true" />

      <div className="vcpd-stage-foreground">
        <a className="skip-link" href="#main-content">
          {t.a11y.skipToContent}
        </a>
        <Navbar />
        <main id="main-content" className="vcpd-main">
          <HeroSection />
        </main>
        <Footer />
      </div>
    </div>
  );
}

function LocalizedPage({ locale }: { locale: LocaleCode }) {
  return (
    <I18nProvider locale={locale}>
      <PageContent />
    </I18nProvider>
  );
}

export default function App() {
  return (
    <ThemeProvider>
      <Routes>
        {LOCALES.map((item) => (
          <Route
            key={item.code}
            path={item.path}
            element={<LocalizedPage locale={item.code} />}
          />
        ))}
        <Route path="/en" element={<Navigate to="/" replace />} />
        <Route path="/zh" element={<Navigate to="/cn" replace />} />
        <Route path="/zh-cn" element={<Navigate to="/cn" replace />} />
        <Route path="/ja" element={<Navigate to="/jp" replace />} />
        <Route path="/ko" element={<Navigate to="/kr" replace />} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </ThemeProvider>
  );
}
