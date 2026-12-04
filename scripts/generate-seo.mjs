import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const rootDir = path.resolve(__dirname, '..');
const distDir = path.join(rootDir, 'dist');
const manifestPath = path.join(rootDir, 'src', 'i18n', 'seo-manifest.json');

function escapeHtml(value) {
  return String(value)
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;')
    .replaceAll("'", '&#39;');
}

function escapeXml(value) {
  return String(value)
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;')
    .replaceAll("'", '&apos;');
}

function buildHeadBlock(manifest, item) {
  const canonicalUrl = `${manifest.siteUrl}${item.path}`;
  const alternates = manifest.locales
    .map(
      (loc) =>
        `    <link rel="alternate" hreflang="${escapeHtml(loc.hreflang)}" href="${escapeHtml(manifest.siteUrl + loc.path)}" />`
    )
    .join('\n');

  const jsonLd = JSON.stringify({
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'WebSite',
        '@id': `${manifest.siteUrl}/#website`,
        url: canonicalUrl,
        name: 'VCPD — Vice City Police Department',
        description: item.description,
        inLanguage: item.code,
      },
      {
        '@type': 'SoftwareApplication',
        '@id': `${manifest.siteUrl}/#mod`,
        name: 'VCPD (Vice City Police Department)',
        applicationCategory: 'GameApplication',
        operatingSystem: 'PC, Console',
        description: item.description,
        url: canonicalUrl,
        image: manifest.ogImage,
        inLanguage: manifest.locales.map((loc) => loc.code),
        sameAs: [manifest.githubUrl],
      },
    ],
  }).replaceAll('</script', '<\\/script');

  return `<!-- SEO_HEAD_START -->
    <title>${escapeHtml(item.title)}</title>
    <meta name="description" content="${escapeHtml(item.description)}" />
    <meta name="keywords" content="${escapeHtml(item.keywords)}" />
    <meta name="robots" content="index, follow" />
    <link rel="canonical" href="${escapeHtml(canonicalUrl)}" />
${alternates}
    <link rel="alternate" hreflang="x-default" href="${escapeHtml(manifest.siteUrl + '/')}" />
    <meta property="og:type" content="website" />
    <meta property="og:site_name" content="VCPD" />
    <meta property="og:title" content="${escapeHtml(item.title)}" />
    <meta property="og:description" content="${escapeHtml(item.description)}" />
    <meta property="og:url" content="${escapeHtml(canonicalUrl)}" />
    <meta property="og:locale" content="${escapeHtml(item.ogLocale)}" />
    <meta property="og:image" content="${escapeHtml(manifest.ogImage)}" />
    <meta property="og:image:width" content="${manifest.ogImageWidth}" />
    <meta property="og:image:height" content="${manifest.ogImageHeight}" />
    <meta name="twitter:card" content="summary_large_image" />
    <meta name="twitter:title" content="${escapeHtml(item.title)}" />
    <meta name="twitter:description" content="${escapeHtml(item.description)}" />
    <meta name="twitter:image" content="${escapeHtml(manifest.ogImage)}" />
    <script id="vcpd-jsonld" type="application/ld+json">${jsonLd}</script>
    <!-- SEO_HEAD_END -->`;
}

function buildNoscriptBlock(manifest, item) {
  const navLinks = manifest.locales
    .map(
      (loc) =>
        `          <a href="${escapeHtml(loc.path)}" hreflang="${escapeHtml(loc.hreflang)}">${escapeHtml(loc.nativeName)}</a>`
    )
    .join('\n');

  return `<!-- NOSCRIPT_SEO_START -->
    <noscript>
      <main>
        <p>${escapeHtml(item.statusBadge)}</p>
        <h1>VCPD — Vice City Police Department</h1>
        <p>${escapeHtml(item.heroDescription)}</p>
        <nav aria-label="Languages">
${navLinks}
        </nav>
        <footer>
          <a href="${escapeHtml(manifest.githubUrl)}">GitHub</a>
          <a href="${escapeHtml(manifest.siteUrl)}">www.vcpd.cc</a>
        </footer>
      </main>
    </noscript>
    <!-- NOSCRIPT_SEO_END -->`;
}

function buildSitemapXml(manifest) {
  const alternateTags = [
    ...manifest.locales.map(
      (loc) =>
        `    <xhtml:link rel="alternate" hreflang="${escapeXml(loc.hreflang)}" href="${escapeXml(manifest.siteUrl + loc.path)}" />`
    ),
    `    <xhtml:link rel="alternate" hreflang="x-default" href="${escapeXml(manifest.siteUrl + '/')}" />`,
  ].join('\n');

  const urlBlocks = manifest.locales
    .map((item) => {
      const priority = item.slug === '' ? '1.0' : '0.9';
      return `  <url>
    <loc>${escapeXml(manifest.siteUrl + item.path)}</loc>
    <changefreq>weekly</changefreq>
    <priority>${priority}</priority>
${alternateTags}
  </url>`;
    })
    .join('\n');

  return `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9"
        xmlns:xhtml="http://www.w3.org/1999/xhtml">
${urlBlocks}
</urlset>
`;
}

const manifest = JSON.parse(fs.readFileSync(manifestPath, 'utf-8'));
const baseHtml = fs.readFileSync(path.join(distDir, 'index.html'), 'utf-8');

for (const item of manifest.locales) {
  let html = baseHtml.replace(
    /<html[^>]*>/i,
    `<html lang="${escapeHtml(item.code)}" dir="${escapeHtml(item.dir)}">`
  );

  html = html.replace(
    /<!-- SEO_HEAD_START -->[\s\S]*?<!-- SEO_HEAD_END -->/,
    buildHeadBlock(manifest, item)
  );

  html = html.replace(
    /<!-- NOSCRIPT_SEO_START -->[\s\S]*?<!-- NOSCRIPT_SEO_END -->/,
    buildNoscriptBlock(manifest, item)
  );

  const targetDir = item.slug ? path.join(distDir, item.slug) : distDir;
  fs.mkdirSync(targetDir, { recursive: true });
  fs.writeFileSync(path.join(targetDir, 'index.html'), html, 'utf-8');
}

const rootHtml = fs.readFileSync(path.join(distDir, 'index.html'), 'utf-8');
fs.writeFileSync(path.join(distDir, '404.html'), rootHtml, 'utf-8');
fs.writeFileSync(path.join(distDir, 'sitemap.xml'), buildSitemapXml(manifest), 'utf-8');

console.log(
  `Generated static SEO HTML for ${manifest.locales.length} routes + sitemap.xml + 404.html`
);
