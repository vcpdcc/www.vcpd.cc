import ar from './locales/ar';
import de from './locales/de';
import en from './locales/en';
import es from './locales/es';
import fr from './locales/fr';
import ja from './locales/ja';
import ko from './locales/ko';
import pt from './locales/pt';
import ru from './locales/ru';
import zhCN from './locales/zh-CN';
import type { LocaleCode, LocaleMeta, TranslationDictionary } from './types';

export const LOCALE_STORAGE_KEY = 'vcpd-locale';

export const LOCALES: readonly LocaleMeta[] = [
  { code: 'zh-CN', nativeName: '简体中文', englishName: 'Simplified Chinese', dir: 'ltr' },
  { code: 'en', nativeName: 'English', englishName: 'English', dir: 'ltr' },
  { code: 'ja', nativeName: '日本語', englishName: 'Japanese', dir: 'ltr' },
  { code: 'ko', nativeName: '한국어', englishName: 'Korean', dir: 'ltr' },
  { code: 'es', nativeName: 'Español', englishName: 'Spanish', dir: 'ltr' },
  { code: 'fr', nativeName: 'Français', englishName: 'French', dir: 'ltr' },
  { code: 'de', nativeName: 'Deutsch', englishName: 'German', dir: 'ltr' },
  { code: 'pt', nativeName: 'Português', englishName: 'Portuguese', dir: 'ltr' },
  { code: 'ru', nativeName: 'Русский', englishName: 'Russian', dir: 'ltr' },
  { code: 'ar', nativeName: 'العربية', englishName: 'Arabic', dir: 'rtl' },
] as const;

export const DICTIONARIES: Record<LocaleCode, TranslationDictionary> = {
  'zh-CN': zhCN,
  en,
  ja,
  ko,
  es,
  fr,
  de,
  pt,
  ru,
  ar,
};

const VALID_LOCALE_CODES = new Set<string>(LOCALES.map((item) => item.code));

export function isValidLocaleCode(value: string | null): value is LocaleCode {
  return value !== null && VALID_LOCALE_CODES.has(value);
}

function matchBrowserLocale(rawTag: string): LocaleCode | null {
  const normalized = rawTag.trim().toLowerCase();
  if (!normalized) {
    return null;
  }

  if (normalized === 'zh-cn' || normalized.startsWith('zh')) {
    return 'zh-CN';
  }

  const exactMatch = LOCALES.find((item) => item.code.toLowerCase() === normalized);
  if (exactMatch) {
    return exactMatch.code;
  }

  const baseLang = normalized.split('-')[0];
  const prefixMatch = LOCALES.find((item) => item.code.toLowerCase() === baseLang);
  return prefixMatch ? prefixMatch.code : null;
}

export function detectInitialLocale(): LocaleCode {
  try {
    const stored = window.localStorage.getItem(LOCALE_STORAGE_KEY);
    if (isValidLocaleCode(stored)) {
      return stored;
    }
  } catch {
    // Ignore storage errors in restricted browsing contexts.
  }

  if (typeof navigator !== 'undefined') {
    const candidates =
      Array.isArray(navigator.languages) && navigator.languages.length > 0
        ? navigator.languages
        : navigator.language
          ? [navigator.language]
          : [];

    for (const candidate of candidates) {
      const matched = matchBrowserLocale(candidate);
      if (matched) {
        return matched;
      }
    }
  }

  return 'zh-CN';
}
