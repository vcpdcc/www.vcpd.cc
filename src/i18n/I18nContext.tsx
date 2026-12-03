import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from 'react';
import {
  DICTIONARIES,
  LOCALE_STORAGE_KEY,
  LOCALES,
  detectInitialLocale,
} from './index';
import type { LocaleCode, LocaleMeta, TranslationDictionary } from './types';

interface I18nContextValue {
  locale: LocaleCode;
  dir: 'ltr' | 'rtl';
  t: TranslationDictionary;
  setLocale: (locale: LocaleCode) => void;
  locales: readonly LocaleMeta[];
}

const I18nContext = createContext<I18nContextValue | null>(null);

function syncDocumentMetadata(
  locale: LocaleCode,
  dir: 'ltr' | 'rtl',
  t: TranslationDictionary
): void {
  const root = document.documentElement;
  root.lang = locale;
  root.dir = dir;
  document.title = t.meta.title;

  const descriptionMeta = document.querySelector<HTMLMetaElement>(
    'meta[name="description"]'
  );
  if (descriptionMeta) {
    descriptionMeta.content = t.meta.description;
  }
}

export function I18nProvider({ children }: { children: ReactNode }) {
  const [locale, setLocaleState] = useState<LocaleCode>(detectInitialLocale);

  const meta = useMemo(
    () => LOCALES.find((item) => item.code === locale) ?? LOCALES[0],
    [locale]
  );

  const t = DICTIONARIES[locale];

  useEffect(() => {
    syncDocumentMetadata(locale, meta.dir, t);
  }, [locale, meta.dir, t]);

  const setLocale = useCallback((nextLocale: LocaleCode) => {
    setLocaleState(nextLocale);
    try {
      window.localStorage.setItem(LOCALE_STORAGE_KEY, nextLocale);
    } catch {
      // Ignore storage errors in restricted browsing contexts.
    }
  }, []);

  const value = useMemo<I18nContextValue>(
    () => ({
      locale,
      dir: meta.dir,
      t,
      setLocale,
      locales: LOCALES,
    }),
    [locale, meta.dir, t, setLocale]
  );

  return <I18nContext.Provider value={value}>{children}</I18nContext.Provider>;
}

export function useI18n(): I18nContextValue {
  const context = useContext(I18nContext);
  if (!context) {
    throw new Error('useI18n must be used within an I18nProvider');
  }
  return context;
}
