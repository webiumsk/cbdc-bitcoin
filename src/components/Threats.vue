<template>
  <div class="section threats">
    <h2>⚠️ {{ t('threats.title') }}</h2>
    <div class="threat-cards">
      <div v-for="i in threatIndexes" :key="i" class="threat-card">
        <div class="number">{{ t(`threats.items[${i}].number`) }}</div>
        <h3>{{ t(`threats.items[${i}].title`) }}</h3>
        <p>{{ t(`threats.items[${i}].description`) }}</p>
        <dl class="threat-check">
          <dt class="promise">{{ t('threats.promiseLabel') }}</dt>
          <dd>{{ t(`threats.items[${i}].promise`) }}</dd>
          <dt class="reality">{{ t('threats.realityLabel') }}</dt>
          <dd>{{ t(`threats.items[${i}].reality`) }}</dd>
        </dl>
      </div>
    </div>

    <p class="threats-note">{{ t('threats.note') }}</p>
    <p class="threats-sources">
      {{ t('threats.sources') }}:
      <a href="https://www.consilium.europa.eu/en/policies/digital-euro/timeline/" target="_blank" rel="noopener">{{ t('timeline.sourceCouncil') }}</a>,
      <a href="https://www.europarl.europa.eu/legislative-train/theme-an-economy-that-works-for-people/file-digital-euro" target="_blank" rel="noopener">{{ t('timeline.sourceParliament') }}</a>,
      <a href="https://eur-lex.europa.eu/legal-content/EN/TXT/?uri=CELEX:52023PC0369" target="_blank" rel="noopener">{{ t('threats.sourceProposal') }}</a>
    </p>
    <p class="threats-faq">
      <router-link :to="{ name: `faq-${locale}` }">{{ t('threats.faqLink') }} →</router-link>
    </p>
  </div>
</template>

<script setup>
import { useI18n } from 'vue-i18n'

const { t, locale } = useI18n()

// One index per entry in `threats.items` of the locale files.
const threatIndexes = [0, 1, 2, 3]
</script>
