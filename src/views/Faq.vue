<template>
  <div class="faq-page">
    <main class="faq-content">
      <router-link :to="{ name: `home-${locale}` }" class="faq-back">← {{ t('faq.back') }}</router-link>

      <h1>{{ t('faq.title') }}</h1>
      <p class="faq-intro">{{ t('faq.intro') }}</p>

      <section v-for="i in questionIndexes" :key="i" class="faq-item">
        <h2>{{ t(`faq.items[${i}].q`) }}</h2>
        <p>{{ t(`faq.items[${i}].a`) }}</p>
      </section>

      <p class="faq-note">{{ t('threats.note') }}</p>

      <div class="faq-actions">
        <router-link :to="{ name: `home-${locale}`, hash: '#cases' }" class="cases-faq-link">
          📌 {{ t('faq.casesLink') }} →
        </router-link>
      </div>

      <div class="faq-sources">
        <h3>{{ t('faq.sources') }}</h3>
        <ul>
          <li><a :href="EU_SOURCES.council" target="_blank" rel="noopener">{{ t('timeline.sourceCouncil') }}</a></li>
          <li><a :href="EU_SOURCES.parliament" target="_blank" rel="noopener">{{ t('timeline.sourceParliament') }}</a></li>
          <li><a :href="EU_SOURCES.proposal" target="_blank" rel="noopener">{{ t('threats.sourceProposal') }}</a></li>
          <template v-for="(item, i) in CASES" :key="item.mapId">
            <li v-for="source in item.sources" :key="source.url">
              <a :href="source.url" target="_blank" rel="noopener">{{ t(`cases.items[${i}].country`) }}: {{ source.label }}</a>
            </li>
          </template>
        </ul>
      </div>
    </main>
    <Footer />
  </div>
</template>

<script setup>
import { useI18n } from 'vue-i18n'
import Footer from '../components/Footer.vue'
import { CASES, EU_SOURCES } from '../data/site'

const { t, locale } = useI18n()

// One index per entry in `faq.items` of the locale files.
const questionIndexes = [0, 1, 2, 3, 4, 5, 6, 7, 8]
</script>
