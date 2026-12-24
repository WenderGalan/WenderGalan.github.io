<template>
  <section id="experience" class="border-t border-slate-200/70 bg-slate-50 px-6 py-20 dark:border-slate-800 dark:bg-slate-900/60">
    <div class="mx-auto max-w-6xl">
      <SectionHeading
        :eyebrow="t('experience.eyebrow')"
        :title="t('experience.title')"
        :subtitle="t('experience.subtitle')"
      />

      <ol class="relative ml-2 mt-12 space-y-8 border-l border-slate-300 pl-8 dark:border-slate-700 md:ml-4">
        <li v-for="item in experience" :key="item.roleKey" class="reveal relative">
          <span
            class="absolute -left-[38px] top-6 h-3 w-3 rounded-full border-2 border-white bg-sky-500 dark:border-slate-900"
            aria-hidden="true"
          ></span>
          <article class="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm dark:border-slate-800 dark:bg-slate-950">
            <div class="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
              <h3 class="text-lg font-bold text-slate-900 dark:text-white">{{ t(item.roleKey) }}</h3>
              <p class="font-mono text-xs font-semibold uppercase tracking-wider text-sky-600 dark:text-sky-400">
                {{ item.startDate }} — {{ item.endDate ?? t('experience.present') }}
              </p>
            </div>
            <p class="mt-1 text-sm font-medium text-slate-500 dark:text-slate-400">
              {{ t(item.companyKey) }} · {{ t(item.locationKey) }}
            </p>
            <p class="mt-3 max-w-3xl text-sm leading-relaxed text-slate-600 dark:text-slate-300">
              {{ t(item.descriptionKey) }}
            </p>
          </article>
        </li>
      </ol>
    </div>
  </section>
</template>

<script setup lang="ts">
import { useI18n } from 'vue-i18n';
import SectionHeading from '../components/SectionHeading.vue';
import { experience } from '../data/experience';

const { t } = useI18n();
</script>
