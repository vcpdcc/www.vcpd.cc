import { Radio } from 'lucide-react';
import { useI18n } from '../i18n/I18nContext';
import './chrome.css';

export function HeroSection() {
  const { t } = useI18n();

  return (
    <section id="top" className="vcpd-hero" aria-labelledby="hero-heading">
      <div className="container vcpd-hero-center">
        <div className="vcpd-hero-status">
          <span className="vcpd-status-dot" aria-hidden="true" />
          <Radio size={15} strokeWidth={2} aria-hidden="true" />
          <span>{t.hero.statusBadge}</span>
        </div>

        <h1 id="hero-heading" className="vcpd-hero-title">
          {t.hero.title}
        </h1>

        <p className="vcpd-hero-department">{t.hero.subtitle}</p>

        <p className="vcpd-hero-description">{t.hero.description}</p>
      </div>
    </section>
  );
}
