<template>
  <div id="cases" class="section cases">
    <h2>📌 {{ t('cases.title') }}</h2>
    <p class="cases-subtitle">{{ t('cases.subtitle') }}</p>

    <figure class="cases-quote">
      <blockquote>“{{ t('cases.quote') }}”</blockquote>
      <figcaption>
        {{ t('cases.quoteAuthor') }}
        · {{ t('cases.sources') }}:
        <template v-for="(source, k) in QUOTE_SOURCES" :key="source.url">
          <a :href="source.url" target="_blank" rel="noopener">{{ source.label }}</a><template v-if="k < QUOTE_SOURCES.length - 1">, </template>
        </template>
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
          <p class="case-sources">
            {{ t(item.sources.length > 1 ? 'cases.sources' : 'cases.source') }}:
            <template v-for="(source, k) in item.sources" :key="source.url">
              <a :href="source.url" target="_blank" rel="noopener">{{ source.label }}</a><template v-if="k < item.sources.length - 1">, </template>
            </template>
          </p>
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
import { CASES, QUOTE_SOURCES } from '../data/site'
import { focusCountry } from '../mapFocus'

const { t, locale } = useI18n()
</script>
