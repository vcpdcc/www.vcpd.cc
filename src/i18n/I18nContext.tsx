import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  type ReactNode,
} from 'react';
import { useNavigate } from 'react-router-dom';
import {
  DICTIONARIES,
  LOCALES,
  getLocaleMeta,
  getPathForLocale,
} from './index';
import { syncSeoHead } from '../seo/syncSeoHead';
import type { LocaleCode, LocaleMeta, TranslationDictionary } from './types';

interface I18nContextValue {
  locale: LocaleCode;
  localeMeta: LocaleMeta;
  dir: 'ltr' | 'rtl';
  t: TranslationDictionary;
  setLocale: (locale: LocaleCode) => void;
  locales: readonly LocaleMeta[];
}

const I18nContext = createContext<I18nContextValue | null>(null);

export function I18nProvider({
  locale,
  children,
}: {
  locale: LocaleCode;
  children: ReactNode;
}) {
  const navigate = useNavigate();

  const localeMeta = useMemo(() => getLocaleMeta(locale), [locale]);
  const t = DICTIONARIES[locale];

  useEffect(() => {
    syncSeoHead(localeMeta, t);
  }, [localeMeta, t]);

  const setLocale = useCallback(
    (nextLocale: LocaleCode) => {
      navigate(getPathForLocale(nextLocale));
    },
    [navigate]
  );

  const value = useMemo<I18nContextValue>(
    () => ({
      locale,
      localeMeta,
      dir: localeMeta.dir,
      t,
      setLocale,
      locales: LOCALES,
    }),
    [locale, localeMeta, t, setLocale]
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
