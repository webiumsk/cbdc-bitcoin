<template>
  <div id="cases" class="section cases">
    <h2>📌 {{ t('cases.title') }}</h2>
    <p class="cases-subtitle">{{ t('cases.subtitle') }}</p>

    <figure class="cases-quote">
      <blockquote>“{{ t('cases.quote') }}”</blockquote>
      <figcaption>
        {{ t('cases.quoteAuthor') }}
        · <a :href="QUOTE_SOURCE_URL" target="_blank" rel="noopener">{{ t('cases.source') }}</a>
      </figcaption>
    </figure>

    <div class="case-cards">
      <article v-for="(item, i) in CASES" :key="item.mapId" class="case-card">
        <header class="case-head">
          <span class="case-flag" aria-hidden="true">{{ item.flag }}</span>
          <span class="case-where">{{ t(`cases.items[${i}].country`) }} · {{ t(`cases.items[${i}].when`) }}</span>
          <span class="case-tag">{{ t(`cases.items[${i}].tag`) }}</span>
        </header>
        <h3>{{ t(`cases.items[${i}].title`) }}</h3>
        <p>{{ t(`cases.items[${i}].text`) }}</p>
        <p class="case-threat">
          {{ t('cases.threatLabel') }} {{ t(`threats.items[${item.threat}].number`) }}:
          {{ t(`threats.items[${item.threat}].title`) }}
        </p>
        <footer class="case-foot">
          <a :href="item.sourceUrl" target="_blank" rel="noopener">{{ t('cases.source') }}: {{ item.sourceLabel }}</a>
          <button type="button" class="case-map-btn" @click="focusCountry(item.mapId)">
            🌍 {{ t('cases.showOnMap') }}
          </button>
        </footer>
      </article>
    </div>

    <div class="cases-faq">
      <p>{{ t('cases.faqTeaser') }}</p>
      <router-link :to="{ name: `faq-${locale}` }" class="cases-faq-link">
        {{ t('cases.faqLink') }} →
      </router-link>
    </div>
  </div>
</template>

<script setup>
import { useI18n } from 'vue-i18n'
import { CASES, QUOTE_SOURCE_URL } from '../data/site'
import { focusCountry } from '../mapFocus'

const { t, locale } = useI18n()
</script>
