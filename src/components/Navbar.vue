<template>
  <header class="sticky top-0 z-50 border-b border-slate-200/70 bg-white/80 backdrop-blur dark:border-slate-800 dark:bg-slate-950/80">
    <nav class="mx-auto flex max-w-6xl items-center justify-between px-6 py-4">
      <a href="#hero" :aria-label="t('nav.home')" class="font-mono text-base font-bold tracking-tight text-slate-900 dark:text-white">
        <span class="text-sky-600 dark:text-sky-400">~/</span>wender-galan
      </a>

      <div class="hidden items-center gap-7 lg:flex">
        <a
          v-for="link in navLinks"
          :key="link.id"
          :href="`#${link.id}`"
          class="text-sm font-medium text-slate-600 transition hover:text-sky-600 dark:text-slate-300 dark:hover:text-sky-400"
        >
          {{ t(link.labelKey) }}
        </a>
      </div>

      <div class="hidden items-center gap-3 lg:flex">
        <button
          type="button"
          :aria-label="t('nav.toggleLanguage')"
          class="rounded-lg border border-slate-300 px-3 py-1.5 font-mono text-xs font-semibold uppercase tracking-wide text-slate-700 transition hover:border-sky-500 hover:text-sky-600 dark:border-slate-700 dark:text-slate-200 dark:hover:text-sky-400"
          @click="toggleLanguage"
        >
          {{ language.toUpperCase() }} / {{ language === 'en' ? 'PT' : 'EN' }}
        </button>
        <button
          type="button"
          :aria-label="t('nav.toggleTheme')"
          :aria-pressed="isDark"
          class="flex items-center gap-2 rounded-lg border border-slate-300 px-3 py-1.5 font-mono text-xs font-semibold text-slate-700 transition hover:border-sky-500 hover:text-sky-600 dark:border-slate-700 dark:text-slate-200 dark:hover:text-sky-400"
          @click="toggleTheme"
        >
          <i :class="isDark ? 'fa-solid fa-moon' : 'fa-solid fa-sun'" aria-hidden="true"></i>
          <span>{{ isDark ? 'Dark' : 'Light' }}</span>
        </button>
      </div>

      <button
        type="button"
        :aria-label="t('nav.toggleMenu')"
        :aria-expanded="isMenuOpen"
        class="flex items-center justify-center rounded-lg border border-slate-300 p-2 text-slate-700 dark:border-slate-700 dark:text-slate-200 lg:hidden"
        @click="isMenuOpen = !isMenuOpen"
      >
        <i :class="isMenuOpen ? 'fa-solid fa-xmark' : 'fa-solid fa-bars'" aria-hidden="true"></i>
      </button>
    </nav>

    <div v-if="isMenuOpen" class="border-t border-slate-200/70 bg-white/95 px-6 py-4 dark:border-slate-800 dark:bg-slate-950/95 lg:hidden">
      <div class="flex flex-col gap-4">
        <a
          v-for="link in navLinks"
          :key="link.id"
          :href="`#${link.id}`"
          class="text-sm font-medium text-slate-700 transition hover:text-sky-600 dark:text-slate-200 dark:hover:text-sky-400"
          @click="closeMenu"
        >
          {{ t(link.labelKey) }}
        </a>
        <div class="flex items-center gap-3 pt-2">
          <button
            type="button"
            :aria-label="t('nav.toggleLanguage')"
            class="rounded-lg border border-slate-300 px-3 py-1.5 font-mono text-xs font-semibold uppercase tracking-wide text-slate-700 transition hover:border-sky-500 hover:text-sky-600 dark:border-slate-700 dark:text-slate-200 dark:hover:text-sky-400"
            @click="toggleLanguage"
          >
            {{ language.toUpperCase() }} / {{ language === 'en' ? 'PT' : 'EN' }}
          </button>
          <button
            type="button"
            :aria-label="t('nav.toggleTheme')"
            :aria-pressed="isDark"
            class="flex items-center gap-2 rounded-lg border border-slate-300 px-3 py-1.5 font-mono text-xs font-semibold text-slate-700 transition hover:border-sky-500 hover:text-sky-600 dark:border-slate-700 dark:text-slate-200 dark:hover:text-sky-400"
            @click="toggleTheme"
          >
            <i :class="isDark ? 'fa-solid fa-moon' : 'fa-solid fa-sun'" aria-hidden="true"></i>
            <span>{{ isDark ? 'Dark' : 'Light' }}</span>
          </button>
        </div>
      </div>
    </div>
  </header>
</template>

<script setup lang="ts">
import { ref } from 'vue';
import { useI18n } from 'vue-i18n';
import { useLanguage } from '../composables/useLanguage';
import { useTheme } from '../composables/useTheme';

const { t } = useI18n();
const { language, toggleLanguage } = useLanguage();
const { isDark, toggleTheme } = useTheme();
const isMenuOpen = ref(false);

const navLinks = [
  { id: 'skills', labelKey: 'nav.skills' },
  { id: 'projects', labelKey: 'nav.projects' },
  { id: 'experience', labelKey: 'nav.experience' },
  { id: 'about', labelKey: 'nav.about' },
  { id: 'contact', labelKey: 'nav.contact' }
];

const closeMenu = () => {
  isMenuOpen.value = false;
};
</script>
