import { ThemeProvider } from './theme/ThemeContext';
import { I18nProvider, useI18n } from './i18n/I18nContext';
import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { Footer } from './components/Footer';

function AppShell() {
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

export default function App() {
  return (
    <ThemeProvider>
      <I18nProvider>
        <AppShell />
      </I18nProvider>
    </ThemeProvider>
  );
}
