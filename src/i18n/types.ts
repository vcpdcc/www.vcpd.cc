export type LocaleCode =
  | 'en'
  | 'zh-CN'
  | 'ja'
  | 'ko'
  | 'es'
  | 'fr'
  | 'de'
  | 'pt'
  | 'ru'
  | 'ar';

export interface LocaleMeta {
  code: LocaleCode;
  slug: string;
  path: string;
  hreflang: string;
  ogLocale: string;
  nativeName: string;
  englishName: string;
  dir: 'ltr' | 'rtl';
  title: string;
  description: string;
  keywords: string;
}

export interface TranslationDictionary {
  meta: {
    title: string;
    description: string;
  };
  a11y: {
    skipToContent: string;
    languageSelector: string;
    themeSwitcher: string;
    themeSystem: string;
    themeLight: string;
    themeDark: string;
    githubLink: string;
  };
  hero: {
    statusBadge: string;
    title: string;
    subtitle: string;
    description: string;
  };
  footer: {
    linksLabel: string;
    websiteLink: string;
    githubLink: string;
    disclaimer: string;
  };
}
