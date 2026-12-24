<template>
  <section id="skills" class="border-t border-slate-200/70 bg-slate-50 px-6 py-20 dark:border-slate-800 dark:bg-slate-900/60">
    <div class="mx-auto max-w-6xl">
      <SectionHeading :eyebrow="t('skills.eyebrow')" :title="t('skills.title')" :subtitle="t('skills.subtitle')" />

      <div class="mt-10 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
        <article
          v-for="item in skillCards"
          :key="item.key"
          class="reveal rounded-2xl border border-slate-200 bg-white p-6 shadow-sm transition hover:-translate-y-1 hover:border-sky-400/70 hover:shadow-md dark:border-slate-800 dark:bg-slate-950"
        >
          <h3 class="font-mono text-sm font-bold uppercase tracking-wider text-slate-800 dark:text-white">
            {{ t(item.labelKey) }}
          </h3>
          <ul class="mt-4 flex flex-wrap gap-2">
            <li v-for="skill in item.values" :key="skill.name">
              <TechChip :technology="skill" />
            </li>
          </ul>
        </article>
      </div>
    </div>
  </section>
</template>

<script setup lang="ts">
import { computed } from 'vue';
import { useI18n } from 'vue-i18n';
import SectionHeading from '../components/SectionHeading.vue';
import TechChip from '../components/TechChip.vue';
import { skills } from '../data/skills';
import type { Technology } from '../data/technologies';

const { t } = useI18n();

const languageChips = computed<Technology[]>(() => [
  { name: t('skills.languages.items.portuguese'), faIcon: 'fa-solid fa-language' },
  { name: t('skills.languages.items.english'), faIcon: 'fa-solid fa-language' }
]);

const skillCards = computed(() => [
  { key: 'backend', labelKey: 'skills.categories.backend', values: skills.backend },
  { key: 'frontend', labelKey: 'skills.categories.frontend', values: skills.frontend },
  { key: 'databases', labelKey: 'skills.categories.databases', values: skills.databases },
  { key: 'devops', labelKey: 'skills.categories.devops', values: skills.devops },
  { key: 'tools', labelKey: 'skills.categories.tools', values: skills.tools },
  { key: 'languages', labelKey: 'skills.languages.title', values: languageChips.value }
]);
</script>
