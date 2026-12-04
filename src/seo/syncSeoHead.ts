import {
  GITHUB_URL,
  LOCALES,
  OG_IMAGE_HEIGHT,
  OG_IMAGE_URL,
  OG_IMAGE_WIDTH,
  SITE_URL,
} from '../i18n';
import type { LocaleMeta, TranslationDictionary } from '../i18n/types';

function upsertMeta(
  attr: 'name' | 'property',
  key: string,
  content: string
): void {
  let tag = document.head.querySelector<HTMLMetaElement>(
    `meta[${attr}="${key}"]`
  );
  if (!tag) {
    tag = document.createElement('meta');
    tag.setAttribute(attr, key);
    document.head.appendChild(tag);
  }
  tag.content = content;
}

function upsertLink(
  rel: string,
  href: string,
  extra?: Record<string, string>
): void {
  const extraSelector = extra
    ? Object.entries(extra)
        .map(([k, v]) => `[${k}="${v}"]`)
        .join('')
    : '';
  let link = document.head.querySelector<HTMLLinkElement>(
    `link[rel="${rel}"]${extraSelector}`
  );
  if (!link) {
    link = document.createElement('link');
    link.rel = rel;
    if (extra) {
      for (const [k, v] of Object.entries(extra)) {
        link.setAttribute(k, v);
      }
    }
    document.head.appendChild(link);
  }
  link.href = href;
}

export function syncSeoHead(
  meta: LocaleMeta,
  t: TranslationDictionary
): void {
  const root = document.documentElement;
  root.lang = meta.code;
  root.dir = meta.dir;

  const canonicalUrl = `${SITE_URL}${meta.path}`;
  document.title = t.meta.title;

  upsertMeta('name', 'description', t.meta.description);
  upsertMeta('name', 'keywords', meta.keywords);
  upsertMeta('name', 'robots', 'index, follow');

  upsertLink('canonical', canonicalUrl);

  for (const item of LOCALES) {
    upsertLink('alternate', `${SITE_URL}${item.path}`, {
      hreflang: item.hreflang,
    });
  }
  upsertLink('alternate', `${SITE_URL}/`, { hreflang: 'x-default' });

  upsertMeta('property', 'og:type', 'website');
  upsertMeta('property', 'og:site_name', 'VCPD');
  upsertMeta('property', 'og:title', t.meta.title);
  upsertMeta('property', 'og:description', t.meta.description);
  upsertMeta('property', 'og:url', canonicalUrl);
  upsertMeta('property', 'og:locale', meta.ogLocale);
  upsertMeta('property', 'og:image', OG_IMAGE_URL);
  upsertMeta('property', 'og:image:width', String(OG_IMAGE_WIDTH));
  upsertMeta('property', 'og:image:height', String(OG_IMAGE_HEIGHT));

  upsertMeta('name', 'twitter:card', 'summary_large_image');
  upsertMeta('name', 'twitter:title', t.meta.title);
  upsertMeta('name', 'twitter:description', t.meta.description);
  upsertMeta('name', 'twitter:image', OG_IMAGE_URL);

  const schema = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'WebSite',
        '@id': `${SITE_URL}/#website`,
        url: canonicalUrl,
        name: 'VCPD — Vice City Police Department',
        description: t.meta.description,
        inLanguage: meta.code,
      },
      {
        '@type': 'SoftwareApplication',
        '@id': `${SITE_URL}/#mod`,
        name: 'VCPD (Vice City Police Department)',
        applicationCategory: 'GameApplication',
        operatingSystem: 'PC, Console',
        description: t.meta.description,
        url: canonicalUrl,
        image: OG_IMAGE_URL,
        inLanguage: LOCALES.map((item) => item.code),
        sameAs: [GITHUB_URL],
      },
    ],
  };

  let script = document.getElementById(
    'vcpd-jsonld'
  ) as HTMLScriptElement | null;
  if (!script) {
    script = document.createElement('script');
    script.id = 'vcpd-jsonld';
    script.type = 'application/ld+json';
    document.head.appendChild(script);
  }
  script.textContent = JSON.stringify(schema);
}
