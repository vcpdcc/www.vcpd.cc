import { LanguageSelector } from './LanguageSelector';
import { ThemeToggle } from './ThemeToggle';
import { VcpdEmblem } from './VcpdEmblem';
import './chrome.css';

export function Navbar() {
  return (
    <header className="vcpd-navbar">
      <div className="container vcpd-navbar-inner">
        <a href="#top" className="vcpd-brand">
          <VcpdEmblem size={28} />
          <span className="vcpd-brand-wordmark">VCPD</span>
        </a>

        <div className="vcpd-nav-controls">
          <LanguageSelector />
          <ThemeToggle />
        </div>
      </div>
    </header>
  );
}
