<template>
  <section id="about" class="bg-white px-6 py-20 dark:bg-slate-950">
    <div class="mx-auto grid max-w-6xl gap-10 lg:grid-cols-[1.15fr_0.85fr]">
      <div>
        <SectionHeading :eyebrow="t('about.eyebrow')" :title="t('about.title')" />
        <div class="reveal mt-6 space-y-4 text-base leading-relaxed text-slate-600 dark:text-slate-300">
          <p>{{ t('about.paragraphOne') }}</p>
          <p>{{ t('about.paragraphTwo') }}</p>
        </div>
      </div>

      <dl class="reveal h-fit rounded-2xl border border-slate-200 bg-slate-50 p-6 dark:border-slate-800 dark:bg-slate-900">
        <div v-for="fact in facts" :key="fact.labelKey" class="border-b border-slate-200 py-3 first:pt-0 last:border-b-0 last:pb-0 dark:border-slate-800">
          <dt class="font-mono text-xs font-semibold uppercase tracking-[0.2em] text-slate-500 dark:text-slate-400">
            {{ t(fact.labelKey) }}
          </dt>
          <dd class="mt-1 text-sm font-semibold text-slate-800 dark:text-slate-100">{{ t(fact.valueKey) }}</dd>
        </div>
      </dl>
    </div>
  </section>
</template>

<script setup lang="ts">
import { useI18n } from 'vue-i18n';
import SectionHeading from '../components/SectionHeading.vue';

const { t } = useI18n();

const facts = [
  { labelKey: 'about.facts.locationLabel', valueKey: 'about.facts.locationValue' },
  { labelKey: 'about.facts.workLabel', valueKey: 'about.facts.workValue' },
  { labelKey: 'about.facts.languagesLabel', valueKey: 'about.facts.languagesValue' },
  { labelKey: 'about.facts.focusLabel', valueKey: 'about.facts.focusValue' }
];
</script>
