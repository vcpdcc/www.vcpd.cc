import { Link } from 'react-router-dom';
import { useI18n } from '../i18n/I18nContext';
import { LanguageSelector } from './LanguageSelector';
import { ThemeToggle } from './ThemeToggle';
import { VcpdEmblem } from './VcpdEmblem';
import './chrome.css';

export function Navbar() {
  const { localeMeta } = useI18n();

  return (
    <header className="vcpd-navbar">
      <div className="container vcpd-navbar-inner">
        <Link to={localeMeta.path} className="vcpd-brand">
          <VcpdEmblem size={28} />
          <span className="vcpd-brand-wordmark">VCPD</span>
        </Link>

        <div className="vcpd-nav-controls">
          <LanguageSelector />
          <ThemeToggle />
        </div>
      </div>
    </header>
  );
}
