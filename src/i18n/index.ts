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
import seoManifest from './seo-manifest.json';
import type { LocaleCode, LocaleMeta, TranslationDictionary } from './types';

export const SITE_URL = seoManifest.siteUrl;
export const GITHUB_URL = seoManifest.githubUrl;
export const OG_IMAGE_URL = seoManifest.ogImage;
export const OG_IMAGE_WIDTH = seoManifest.ogImageWidth;
export const OG_IMAGE_HEIGHT = seoManifest.ogImageHeight;
export const DEFAULT_LOCALE: LocaleCode = 'en';

export const LOCALES: readonly LocaleMeta[] = seoManifest.locales.map((item) => ({
  code: item.code as LocaleCode,
  slug: item.slug,
  path: item.path,
  hreflang: item.hreflang,
  ogLocale: item.ogLocale,
  nativeName: item.nativeName,
  englishName: item.englishName,
  dir: item.dir as 'ltr' | 'rtl',
  title: item.title,
  description: item.description,
  keywords: item.keywords,
}));

export const DICTIONARIES: Record<LocaleCode, TranslationDictionary> = {
  en,
  'zh-CN': zhCN,
  ja,
  ko,
  es,
  fr,
  de,
  pt,
  ru,
  ar,
};

export function getLocaleMeta(code: LocaleCode): LocaleMeta {
  return LOCALES.find((item) => item.code === code) ?? LOCALES[0];
}

export function getPathForLocale(code: LocaleCode): string {
  return getLocaleMeta(code).path;
}
