<template>
  <div id="app">
    <LanguageSwitcher />
    <!-- TrackerFloatingButton / -->
    <BackToTop />
    <router-view />
  </div>
</template>

<script setup>
import { watch, computed } from 'vue'
import { useI18n } from 'vue-i18n'
import { useRoute } from 'vue-router'
import { useHead } from '@vueuse/head'
import LanguageSwitcher from './components/LanguageSwitcher.vue'
import BackToTop from './components/BackToTop.vue'
import { LANGUAGES, urlFor } from './data/site'
//import TrackerFloatingButton from './components/TrackerFloatingButton.vue'

const { t, locale } = useI18n()
const route = useRoute()

const siteData = computed(() => {
  const ogImage = 'https://cbdc.icu/cbdc-vs-btc.jpg'
  const page = route.meta.page || 'home'
  const url = urlFor(locale.value, page)
  const ogLocale = LANGUAGES.find((l) => l.code === locale.value)?.ogLocale || 'en_US'

  // The FAQ page has its own title and description; everything else uses the home page texts.
  const isFaq = page === 'faq'
  const title = isFaq ? t('faq.meta.title') : t('meta.title')
  const description = isFaq ? t('faq.meta.description') : t('meta.description')
  const ogTitle = isFaq ? t('faq.meta.title') : t('meta.ogTitle')
  const ogDescription = isFaq ? t('faq.meta.description') : t('meta.ogDescription')

  return {
    title,
    meta: [
      { name: 'description', content: description },
      { name: 'keywords', content: 'CBDC, Bitcoin, digital euro, ECB, financial freedom, decentralization, cryptocurrency, digitálne euro, finančná sloboda, kryptomeny, euro digital, digitaler euro' },
      
      // Open Graph
      { property: 'og:type', content: 'website' },
      { property: 'og:image', content: ogImage },
      { property: 'og:site_name', content: 'CBDC.icu' },
      { property: 'og:url', content: url },
      { property: 'og:title', content: ogTitle },
      { property: 'og:description', content: ogDescription },
      { property: 'og:locale', content: ogLocale },
      { property: 'og:image:secure_url', content: ogImage },
      { property: 'og:image:type', content: 'image/jpeg' },
      { property: 'og:image:width', content: '1200' },
      { property: 'og:image:height', content: '630' },
      { property: 'og:image:alt', content: t('meta.imageAlt') },
      
      // Twitter Card
      { name: 'twitter:card', content: 'summary_large_image' },
      { name: 'twitter:url', content: url },
      { name: 'twitter:title', content: ogTitle },
      { name: 'twitter:description', content: ogDescription },
      { name: 'twitter:image', content: ogImage },
      { name: 'twitter:image:alt', content: t('meta.imageAlt') },
    ],
    link: [
      { rel: 'canonical', href: url },
      ...LANGUAGES.map((l) => ({ rel: 'alternate', hreflang: l.code, href: urlFor(l.code, page) })),
      { rel: 'alternate', hreflang: 'x-default', href: urlFor('en', page) },
    ]
  }
})

useHead(siteData)

// Dynamically change html lang attribute
watch(locale, (newLocale) => {
  document.documentElement.setAttribute('lang', newLocale)
}, { immediate: true })
</script>

<style>
/* Styles will be in style.css */
</style>