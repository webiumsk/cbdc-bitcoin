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
// `sources`: the primary document first (central bank, court, law), press coverage after it.
export const CASES = [
  {
    mapId: 'china',
    flag: '🇨🇳',
    threat: 1,
    sources: [
      { label: 'Shenzhen Government Online', url: 'https://www.sz.gov.cn/en_szgov/news/latest/content/post_8166647.html' },
      // states the rules: valid 12–18 Oct 2020, not transferable, unused envelopes reclaimed by the system
      { label: 'China News Service (中文)', url: 'https://www.chinanews.com.cn/cj/2020/10-12/9310402.shtml' },
      { label: 'South China Morning Post', url: 'https://www.scmp.com/economy/china-economy/article/3104832/chinas-shenzhen-giving-away-millions-sovereign-digital-yuan' }
    ]
  },
  {
    mapId: 'nigeria',
    flag: '🇳🇬',
    threat: 3,
    sources: [
      // circular BSD/DIR/PUB/LAB/015/069 (the limits) and 015/073 (the raised limits)
      { label: 'Central Bank of Nigeria (6.12.2022)', url: 'https://www.cbn.gov.ng/Out/2022/CCD/RevisedCashWithdrawal.pdf' },
      { label: 'Central Bank of Nigeria (21.12.2022)', url: 'https://www.cbn.gov.ng/Out/2022/CCD/ReNairaRedesignPolicyRevisedWithdrawal.pdf' },
      { label: 'IMF Working Paper 23/104', url: 'https://www.imf.org/en/Publications/WP/Issues/2023/05/16/Nigerias-eNaira-One-Year-After-533487' }
    ]
  },
  {
    mapId: 'brazil',
    flag: '🇧🇷',
    threat: 2,
    sources: [
      // the central bank's own repository: increaseFrozenBalance, move, moveAndBurn in the contract interface
      { label: 'Banco Central do Brasil (GitHub)', url: 'https://github.com/bacen/pilotord-kit-onboarding/blob/main/abi/RealDigital.json' },
      { label: 'Cointelegraph', url: 'https://cointelegraph.com/news/brazil-cbdc-pilot-source-code-can-freeze-funds' }
    ]
  },
  {
    mapId: 'canada',
    flag: '🇨🇦',
    threat: 2,
    sources: [
      { label: 'Federal Court of Appeal (2026 FCA 6)', url: 'https://www.fca-caf.ca/en/pages/decisions/plain-language-decision-summaries/2026-fca-6' },
      { label: 'CTV News', url: 'https://www.ctvnews.ca/politics/article/appeal-court-finds-federal-use-of-emergencies-act-during-freedom-convoy-protests-unreasonable/' }
    ]
  },
  {
    mapId: 'eu',
    flag: '🇪🇺',
    threat: 3,
    sources: [
      { label: 'EUR-Lex, Regulation (EU) 2024/1624', url: 'https://eur-lex.europa.eu/eli/reg/2024/1624/oj' }
    ]
  }
]

// Agustín Carstens at the IMF seminar "Cross-Border Payments—A Vision for the Future", 19 October 2020.
// The first link is the IMF footage with a transcript of the quote, the second the event page.
export const QUOTE_SOURCES = [
  { label: 'IMF / UN Audiovisual Library', url: 'https://media.un.org/avlibrary/en/asset/d257/d2573852' },
  { label: 'IMF', url: 'https://meetings.imf.org/en/2020/annual/schedule/2020/10/19/imf-cross-border-payments-a-vision-for-the-future' }
]

// Official EU sources used across the site
export const EU_SOURCES = {
  council: 'https://www.consilium.europa.eu/en/policies/digital-euro/timeline/',
  parliament: 'https://www.europarl.europa.eu/legislative-train/theme-an-economy-that-works-for-people/file-digital-euro',
  proposal: 'https://eur-lex.europa.eu/legal-content/EN/TXT/?uri=CELEX:52023PC0369'
}
