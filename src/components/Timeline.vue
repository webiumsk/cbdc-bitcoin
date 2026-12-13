<template>
  <div id="timeline" class="section timeline">
    <h2>⏰ {{ t('timeline.title') }}</h2>
    <div class="timeline-container">
      <div class="timeline-line"></div>

      <div
        v-for="(state, i) in states"
        :key="i"
        :class="['timeline-item', `is-${state}`]"
      >
        <div class="timeline-content">
          <span v-if="state === 'now'" class="timeline-now-badge">📍 {{ t('timeline.now') }}</span>
          <div class="timeline-date">{{ t(`timeline.items[${i}].date`) }}</div>
          <h3>{{ t(`timeline.items[${i}].title`) }}</h3>
          <p>{{ t(`timeline.items[${i}].description`) }}</p>
        </div>
        <div class="timeline-dot"></div>
      </div>
    </div>

    <p class="timeline-meta">
      {{ t('timeline.asOf') }} · {{ t('timeline.sources') }}:
      <a href="https://www.consilium.europa.eu/en/policies/digital-euro/timeline/" target="_blank" rel="noopener">{{ t('timeline.sourceCouncil') }}</a>,
      <a href="https://www.europarl.europa.eu/legislative-train/theme-an-economy-that-works-for-people/file-digital-euro" target="_blank" rel="noopener">{{ t('timeline.sourceParliament') }}</a>
    </p>
  </div>
</template>

<script setup>
import { useI18n } from 'vue-i18n'

const { t } = useI18n()

// One state per entry in `timeline.items` of the locale files (same order).
// done = already happened, now = latest milestone, next = announced, threat = where it leads.
// When a new milestone happens, move `now` forward here and update `timeline.asOf` in the locales.
const states = ['done', 'done', 'done', 'done', 'now', 'next', 'next', 'threat']
</script>
