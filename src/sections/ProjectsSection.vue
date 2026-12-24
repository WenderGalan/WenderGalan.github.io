<template>
  <section id="projects" class="bg-white px-6 py-20 dark:bg-slate-950">
    <div class="mx-auto max-w-6xl">
      <SectionHeading :eyebrow="t('projects.eyebrow')" :title="t('projects.title')" :subtitle="t('projects.subtitle')" />

      <div class="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        <article
          v-for="project in projects"
          :key="project.i18nKey"
          class="reveal flex flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm transition hover:-translate-y-1 hover:border-sky-400/70 hover:shadow-lg dark:border-slate-800 dark:bg-slate-900"
          :class="{ 'md:col-span-2 lg:col-span-1 lg:ring-1 lg:ring-sky-500/40': project.featured }"
        >
          <div class="relative">
            <img
              :src="project.image"
              :alt="t(`${project.i18nKey}.imageAlt`)"
              loading="lazy"
              class="h-48 w-full"
              :class="project.imageFit === 'contain' ? 'bg-slate-50 object-contain p-6 dark:bg-slate-800/60' : 'object-cover object-top'"
            />
            <span
              v-if="project.featured"
              class="absolute left-4 top-4 rounded-full bg-sky-600 px-3 py-1 font-mono text-[11px] font-bold uppercase tracking-wider text-white"
            >
              {{ t('projects.featuredBadge') }}
            </span>
          </div>
          <div class="flex flex-1 flex-col p-6">
            <h3 class="text-xl font-bold text-slate-900 dark:text-white">{{ t(`${project.i18nKey}.name`) }}</h3>
            <p class="mt-2 flex-1 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
              {{ t(`${project.i18nKey}.description`) }}
            </p>
            <ul class="mt-4 flex flex-wrap gap-2">
              <li v-for="technology in project.technologies" :key="technology.name">
                <TechChip :technology="technology" />
              </li>
            </ul>
            <a
              :href="project.githubUrl"
              target="_blank"
              rel="noopener noreferrer"
              class="mt-6 inline-flex w-fit items-center gap-2 rounded-lg border border-slate-300 px-4 py-2 text-sm font-semibold text-slate-700 transition hover:border-sky-500 hover:text-sky-600 dark:border-slate-700 dark:text-slate-200 dark:hover:text-sky-400"
            >
              <i class="fa-brands fa-github" aria-hidden="true"></i>
              {{ t('projects.cta') }}
            </a>
          </div>
        </article>
      </div>
    </div>
  </section>
</template>

<script setup lang="ts">
import { useI18n } from 'vue-i18n';
import SectionHeading from '../components/SectionHeading.vue';
import TechChip from '../components/TechChip.vue';
import { projects } from '../data/projects';

const { t } = useI18n();
</script>
