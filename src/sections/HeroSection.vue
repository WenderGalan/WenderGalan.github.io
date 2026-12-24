<template>
  <section id="hero" class="bg-grid relative overflow-hidden bg-white px-6 pb-20 pt-16 dark:bg-slate-950 md:pt-24">
    <div class="mx-auto grid max-w-6xl items-center gap-12 lg:grid-cols-[1.15fr_0.85fr]">
      <div class="reveal min-w-0">
        <p class="font-mono text-sm font-semibold text-sky-600 dark:text-sky-400">{{ t('hero.eyebrow') }}</p>
        <h1 class="mt-3 text-5xl font-extrabold leading-[1.05] tracking-tight text-slate-900 dark:text-white md:text-6xl">
          {{ t('hero.name') }}
        </h1>
        <p class="mt-4 font-mono text-base font-semibold text-slate-700 dark:text-slate-200 md:text-lg">
          {{ t('hero.roleLine') }}
        </p>
        <p class="mt-5 max-w-xl text-base leading-relaxed text-slate-600 dark:text-slate-300">
          {{ t('hero.supporting') }}
        </p>

        <p class="mt-8 font-mono text-xs font-semibold uppercase tracking-[0.25em] text-slate-500 dark:text-slate-400">
          {{ t('hero.coreStackLabel') }}
        </p>
        <ul class="mt-3 flex flex-wrap gap-2" :aria-label="t('hero.coreStackLabel')">
          <li v-for="technology in coreStack" :key="technology.name">
            <TechChip :technology="technology" />
          </li>
        </ul>

        <div class="mt-9 flex flex-wrap items-center gap-3">
          <a
            href="#projects"
            class="rounded-lg bg-sky-600 px-6 py-3 text-sm font-semibold text-white shadow-sm transition hover:-translate-y-0.5 hover:bg-sky-500"
          >
            {{ t('hero.primaryCta') }}
          </a>
          <a
            :href="resumeUrl"
            target="_blank"
            rel="noopener noreferrer"
            class="rounded-lg border border-slate-300 px-6 py-3 text-sm font-semibold text-slate-700 transition hover:border-sky-500 hover:text-sky-600 dark:border-slate-700 dark:text-slate-200 dark:hover:text-sky-400"
          >
            {{ t('hero.resumeCta') }}
          </a>
          <a
            href="https://github.com/WenderGalan"
            target="_blank"
            rel="noopener noreferrer"
            class="rounded-lg border border-slate-300 px-6 py-3 text-sm font-semibold text-slate-700 transition hover:border-sky-500 hover:text-sky-600 dark:border-slate-700 dark:text-slate-200 dark:hover:text-sky-400"
          >
            <i class="fa-brands fa-github mr-2" aria-hidden="true"></i>{{ t('hero.githubCta') }}
          </a>
        </div>

        <div class="mt-8">
          <SocialLinks />
        </div>
      </div>

      <div class="reveal mx-auto w-full max-w-md min-w-0 lg:mx-0 lg:justify-self-end">
        <figure class="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-xl shadow-slate-900/5 dark:border-slate-800 dark:bg-slate-900">
          <div class="relative">
            <img
              src="/wender.jpeg"
              :alt="t('hero.photoAlt')"
              class="aspect-[4/3] w-full object-cover object-top"
            />
            <span
              class="absolute left-4 top-4 rounded-full bg-slate-950/80 px-3 py-1 font-mono text-xs font-semibold text-white backdrop-blur"
            >
              @WenderGalan
            </span>
          </div>
          <figcaption class="border-t border-slate-200 px-5 py-3 font-mono text-xs text-slate-500 dark:border-slate-800 dark:text-slate-400">
            {{ t('hero.available') }}
          </figcaption>
        </figure>

        <div
          class="mt-5 overflow-hidden rounded-2xl border border-slate-800 bg-slate-950 shadow-xl shadow-slate-900/10"
          role="img"
          :aria-label="t('hero.codeLabel')"
        >
          <div class="flex items-center gap-2 border-b border-slate-800 px-4 py-2.5" aria-hidden="true">
            <span class="h-2.5 w-2.5 rounded-full bg-rose-500"></span>
            <span class="h-2.5 w-2.5 rounded-full bg-amber-400"></span>
            <span class="h-2.5 w-2.5 rounded-full bg-emerald-500"></span>
            <span class="ml-2 font-mono text-xs text-slate-400">wender.ts</span>
          </div>
          <pre class="overflow-x-auto p-4 font-mono text-[13px] leading-relaxed text-slate-200" aria-hidden="true"><code><span class="text-fuchsia-400">const</span> <span class="text-sky-300">wender</span> = {
  role: <span class="text-emerald-300">"{{ t('hero.subtitle') }}"</span>,
  base: <span class="text-emerald-300">"Campo Grande, MS"</span>,
  stack: [<span class="text-emerald-300">"Java"</span>, <span class="text-emerald-300">"Spring"</span>, <span class="text-emerald-300">"Vue.js"</span>, <span class="text-emerald-300">"TypeScript"</span>],
  remote: <span class="text-amber-300">true</span>,
  since: <span class="text-amber-300">2017</span>
};</code></pre>
        </div>
      </div>
    </div>
  </section>
</template>

<script setup lang="ts">
import { computed } from 'vue';
import { useI18n } from 'vue-i18n';
import SocialLinks from '../components/SocialLinks.vue';
import TechChip from '../components/TechChip.vue';
import { coreStack } from '../data/technologies';

const { t } = useI18n();

const resumeUrl = computed(() => t('hero.resumeUrl'));
</script>
