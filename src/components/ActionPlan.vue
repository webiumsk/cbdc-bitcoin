<template>
  <div class="section action">
    <h2>📋 {{ t('action.title') }}</h2>
    <div class="steps">
      <div v-for="i in stepIndexes" :key="i" class="step">
        <div class="step-number">{{ t(`action.steps[${i}].number`) }}</div>
        <h3>{{ t(`action.steps[${i}].title`) }}</h3>
        <!-- Step texts come from our own locale files and may contain links -->
        <p v-html="t(`action.steps[${i}].description`)"></p>
      </div>
    </div>
  </div>
</template>

<script setup>
import { useI18n } from 'vue-i18n'

const { t } = useI18n()

// One index per entry in `action.steps` of the locale files.
const stepIndexes = [0, 1, 2, 3, 4, 5]
</script>
