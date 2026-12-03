import { Check, ChevronDown, Globe } from 'lucide-react';
import { useEffect, useId, useRef, useState } from 'react';
import { useI18n } from '../i18n/I18nContext';
import './chrome.css';

export function LanguageSelector() {
  const { locale, t, setLocale, locales } = useI18n();
  const [isOpen, setIsOpen] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);
  const triggerRef = useRef<HTMLButtonElement>(null);
  const listboxId = useId();

  const activeLocale =
    locales.find((item) => item.code === locale) ?? locales[0];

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

  const handleSelect = (code: typeof locale) => {
    setLocale(code);
    setIsOpen(false);
    triggerRef.current?.focus();
  };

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
        <span className="vcpd-lang-trigger-label">
          {activeLocale?.nativeName ?? locale}
        </span>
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
              <button
                key={item.code}
                type="button"
                role="option"
                aria-selected={isSelected}
                className={
                  isSelected
                    ? 'vcpd-lang-option vcpd-lang-option-active'
                    : 'vcpd-lang-option'
                }
                onClick={() => handleSelect(item.code)}
                lang={item.code}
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
              </button>
            );
          })}
        </div>
      )}
    </div>
  );
}
