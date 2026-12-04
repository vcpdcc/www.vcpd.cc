import { Check, ChevronDown, Globe } from 'lucide-react';
import { useEffect, useId, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { useI18n } from '../i18n/I18nContext';
import './chrome.css';

export function LanguageSelector() {
  const { locale, localeMeta, t, locales } = useI18n();
  const [isOpen, setIsOpen] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);
  const triggerRef = useRef<HTMLButtonElement>(null);
  const listboxId = useId();

  useEffect(() => {
    if (!isOpen) return;

    const handlePointerDown = (event: PointerEvent) => {
      if (
        containerRef.current &&
        !containerRef.current.contains(event.target as Node)
      ) {
        setIsOpen(false);
      }
    };

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setIsOpen(false);
        triggerRef.current?.focus();
      }
    };

    document.addEventListener('pointerdown', handlePointerDown);
    document.addEventListener('keydown', handleKeyDown);

    return () => {
      document.removeEventListener('pointerdown', handlePointerDown);
      document.removeEventListener('keydown', handleKeyDown);
    };
  }, [isOpen]);

  return (
    <div className="vcpd-lang-selector" ref={containerRef}>
      <button
        ref={triggerRef}
        type="button"
        className="vcpd-lang-trigger"
        aria-haspopup="listbox"
        aria-expanded={isOpen}
        aria-controls={listboxId}
        aria-label={t.a11y.languageSelector}
        onClick={() => setIsOpen((prev) => !prev)}
      >
        <Globe size={16} strokeWidth={1.85} aria-hidden="true" />
        <span className="vcpd-lang-trigger-label">{localeMeta.nativeName}</span>
        <ChevronDown
          size={15}
          strokeWidth={1.85}
          aria-hidden="true"
          className={
            isOpen
              ? 'vcpd-lang-chevron vcpd-lang-chevron-open'
              : 'vcpd-lang-chevron'
          }
        />
      </button>

      {isOpen && (
        <div
          id={listboxId}
          role="listbox"
          aria-label={t.a11y.languageSelector}
          className="vcpd-lang-popover"
        >
          {locales.map((item) => {
            const isSelected = item.code === locale;
            return (
              <Link
                key={item.code}
                to={item.path}
                role="option"
                aria-selected={isSelected}
                aria-current={isSelected ? 'page' : undefined}
                className={
                  isSelected
                    ? 'vcpd-lang-option vcpd-lang-option-active'
                    : 'vcpd-lang-option'
                }
                lang={item.code}
                hrefLang={item.hreflang}
                onClick={() => {
                  setIsOpen(false);
                  triggerRef.current?.focus();
                }}
              >
                <span className="vcpd-lang-option-text">
                  <span className="vcpd-lang-native">{item.nativeName}</span>
                  <span className="vcpd-lang-english">{item.englishName}</span>
                </span>
                {isSelected && (
                  <Check
                    size={16}
                    strokeWidth={2.2}
                    aria-hidden="true"
                    className="vcpd-lang-check"
                  />
                )}
              </Link>
            );
          })}
        </div>
      )}
    </div>
  );
}
