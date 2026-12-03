import { ArrowUpRight, Globe } from 'lucide-react';
import { useI18n } from '../i18n/I18nContext';
import './sections.css';

const GITHUB_URL = 'https://github.com/vcpdcc/www.vcpd.cc';
const WEBSITE_URL = 'https://www.vcpd.cc';

export function Footer() {
  const { t } = useI18n();

  return (
    <footer className="site-footer">
      <div className="container site-footer-inner">
        <nav className="site-footer-links" aria-label={t.footer.linksLabel}>
          <span className="site-footer-label">{t.footer.linksLabel}</span>
          <a
            href={GITHUB_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="site-footer-link site-footer-link--primary"
            aria-label={t.a11y.githubLink}
          >
            <span>{t.footer.githubLink}</span>
            <ArrowUpRight size={15} strokeWidth={2} aria-hidden="true" />
          </a>
          <a
            href={WEBSITE_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="site-footer-link"
          >
            <Globe size={15} strokeWidth={1.9} aria-hidden="true" />
            <span>{t.footer.websiteLink}</span>
            <ArrowUpRight size={14} strokeWidth={2} aria-hidden="true" />
          </a>
        </nav>

        <p className="site-footer-disclaimer">{t.footer.disclaimer}</p>
      </div>
    </footer>
  );
}
