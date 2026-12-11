// Shared site structure: languages, pages and the sources cited on the site.
// Keep in sync with scripts/localize-html.mjs and sitemap-generator.js.

export const BASE_URL = 'https://cbdc.icu'
export const DEFAULT_LANG = 'en'
export const LANGUAGES = [
  { code: 'en', flag: '🇬🇧', ogLocale: 'en_US' },
  { code: 'sk', flag: '🇸🇰', ogLocale: 'sk_SK' },
  { code: 'es', flag: '🇪🇸', ogLocale: 'es_ES' },
  { code: 'de', flag: '🇩🇪', ogLocale: 'de_DE' }
]

// page key -> path suffix after the language prefix
export const PAGES = { home: '', faq: '/faq' }

export const pathFor = (lang, page = 'home') => {
  const prefix = lang === DEFAULT_LANG ? '' : `/${lang}`
  return `${prefix}${PAGES[page]}` || '/'
}

export const urlFor = (lang, page = 'home') => {
  const path = pathFor(lang, page)
  return path === '/' ? BASE_URL : `${BASE_URL}${path}`
}

// One entry per item in `cases.items` of the locale files (same order).
// `mapId` is the country id in public/cbdc-data.json, `threat` the index in `threats.items`.
export const CASES = [
  { mapId: 'china', flag: '🇨🇳', threat: 1, sourceLabel: 'South China Morning Post', sourceUrl: 'https://www.scmp.com/economy/china-economy/article/3104832/chinas-shenzhen-giving-away-millions-sovereign-digital-yuan' },
  { mapId: 'nigeria', flag: '🇳🇬', threat: 3, sourceLabel: 'Decrypt', sourceUrl: 'https://decrypt.co/116616/nigeria-limits-cash-withdrawals-45-day-cbdc-digital-banking-push' },
  { mapId: 'brazil', flag: '🇧🇷', threat: 2, sourceLabel: 'Cointelegraph', sourceUrl: 'https://cointelegraph.com/news/brazil-cbdc-pilot-source-code-can-freeze-funds' },
  { mapId: 'canada', flag: '🇨🇦', threat: 2, sourceLabel: 'CTV News', sourceUrl: 'https://www.ctvnews.ca/politics/article/appeal-court-finds-federal-use-of-emergencies-act-during-freedom-convoy-protests-unreasonable/' },
  { mapId: 'eu', flag: '🇪🇺', threat: 3, sourceLabel: 'EUR-Lex, Regulation (EU) 2024/1624', sourceUrl: 'https://eur-lex.europa.eu/eli/reg/2024/1624/oj' }
]

export const QUOTE_SOURCE_URL = 'https://www.fxstreet.com/analysis/bank-of-international-settlements-chief-talks-absolute-control-202107122101'

// Official EU sources used across the site
export const EU_SOURCES = {
  council: 'https://www.consilium.europa.eu/en/policies/digital-euro/timeline/',
  parliament: 'https://www.europarl.europa.eu/legislative-train/theme-an-economy-that-works-for-people/file-digital-euro',
  proposal: 'https://eur-lex.europa.eu/legal-content/EN/TXT/?uri=CELEX:52023PC0369'
}
