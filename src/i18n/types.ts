export type LocaleCode =
  | 'zh-CN'
  | 'en'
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
  nativeName: string;
  englishName: string;
  dir: 'ltr' | 'rtl';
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
