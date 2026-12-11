/**
 * Runs after `vite build` (npm "postbuild").
 * Social networks and messengers do not run JavaScript, so they only see the static <head> of the HTML file.
 * This script writes the localized title/description/Open Graph tags into copies of the built index.html:
 *   home page: dist/index.html (English) and dist/index.<lang>.html
 *   FAQ page:  dist/faq.<lang>.html (all languages), including FAQPage structured data
 * public/.htaccess serves these files for /<lang>, /faq and /<lang>/faq.
 * In the browser the app (App.vue + @vueuse/head) keeps managing the same tags as before.
 */
import { existsSync, readFileSync, writeFileSync } from 'fs'
import { dirname, join, resolve } from 'path'
import { fileURLToPath } from 'url'

const __dirname = dirname(fileURLToPath(import.meta.url))
const root = join(__dirname, '..')
// Optional argument: another build output directory (default: dist)
const distDir = process.argv[2] ? resolve(process.argv[2]) : join(root, 'dist')

const baseUrl = 'https://cbdc.icu'
const ogImage = `${baseUrl}/cbdc-vs-btc.jpg`
const defaultLang = 'en'
// Must match LANGUAGES and PAGES in src/data/site.js
const languages = { en: 'en_US', sk: 'sk_SK', es: 'es_ES', de: 'de_DE' }
const pages = [
  {
    path: '',
    fileFor: (lang) => (lang === defaultLang ? 'index.html' : `index.${lang}.html`),
    metaFor: (messages) => messages.meta
  },
  {
    path: '/faq',
    fileFor: (lang) => `faq.${lang}.html`,
    metaFor: (messages) => ({
      title: messages.faq.meta.title,
      description: messages.faq.meta.description,
      ogTitle: messages.faq.meta.title,
      ogDescription: messages.faq.meta.description,
      imageAlt: messages.meta.imageAlt
    }),
    // schema.org FAQPage built from the same texts the page shows
    jsonLdFor: (messages) => ({
      '@context': 'https://schema.org',
      '@type': 'FAQPage',
      mainEntity: messages.faq.items.map((item) => ({
        '@type': 'Question',
        name: item.q,
        acceptedAnswer: { '@type': 'Answer', text: item.a }
      }))
    })
  }
]

const urlFor = (lang, page) => `${baseUrl}${lang === defaultLang ? '' : `/${lang}`}${page.path}`
const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;').replace(/>/g, '&gt;')

const indexPath = join(distDir, 'index.html')
if (!existsSync(indexPath)) {
  console.error(`localize-html: ${indexPath} not found (run vite build first)`)
  process.exit(1)
}

// Strip the tags we are about to write, so each file ends up with exactly one set.
const template = readFileSync(indexPath, 'utf-8')
  .replace(/^[ \t]*<meta (?:property|name)="(?:og|twitter):[^>]*>\s*\n/gm, '')
  .replace(/^[ \t]*<meta name="description"[^>]*>\s*\n/gm, '')
  .replace(/^[ \t]*<link rel="(?:canonical|alternate)"[^>]*>\s*\n/gm, '')
  .replace(/^[ \t]*<title>[^<]*<\/title>\s*\n/gm, '')

if (!template.includes('</head>') || !/<html lang="[^"]*">/.test(template)) {
  console.error('localize-html: unexpected index.html structure')
  process.exit(1)
}

for (const page of pages) {
  for (const [lang, ogLocale] of Object.entries(languages)) {
    const messages = JSON.parse(readFileSync(join(root, 'src/locales', `${lang}.json`), 'utf-8'))
    const meta = page.metaFor(messages)
    const url = urlFor(lang, page)
    const tags = [
      `<title>${esc(meta.title)}</title>`,
      `<meta name="description" content="${esc(meta.description)}">`,
      `<link rel="canonical" href="${url}">`,
      ...Object.keys(languages).map((l) => `<link rel="alternate" hreflang="${l}" href="${urlFor(l, page)}">`),
      `<link rel="alternate" hreflang="x-default" href="${urlFor(defaultLang, page)}">`,
      `<meta property="og:type" content="website">`,
      `<meta property="og:site_name" content="CBDC.icu">`,
      `<meta property="og:url" content="${url}">`,
      `<meta property="og:locale" content="${ogLocale}">`,
      `<meta property="og:title" content="${esc(meta.ogTitle)}">`,
      `<meta property="og:description" content="${esc(meta.ogDescription)}">`,
      `<meta property="og:image" content="${ogImage}">`,
      `<meta property="og:image:width" content="1200">`,
      `<meta property="og:image:height" content="630">`,
      `<meta property="og:image:alt" content="${esc(meta.imageAlt)}">`,
      `<meta name="twitter:card" content="summary_large_image">`,
      `<meta name="twitter:url" content="${url}">`,
      `<meta name="twitter:title" content="${esc(meta.ogTitle)}">`,
      `<meta name="twitter:description" content="${esc(meta.ogDescription)}">`,
      `<meta name="twitter:image" content="${ogImage}">`,
      `<meta name="twitter:image:alt" content="${esc(meta.imageAlt)}">`
    ]
    if (page.jsonLdFor) {
      // "<" is escaped so the JSON can never close the script tag
      const json = JSON.stringify(page.jsonLdFor(messages)).replace(/</g, '\\u003c')
      tags.push(`<script type="application/ld+json">${json}</script>`)
    }
    const html = template
      .replace(/<html lang="[^"]*">/, `<html lang="${lang}">`)
      .replace('</head>', () => `  ${tags.join('\n    ')}\n  </head>`)

    const outName = page.fileFor(lang)
    writeFileSync(join(distDir, outName), html)
    console.log(`localize-html: wrote ${outName}`)
  }
}
