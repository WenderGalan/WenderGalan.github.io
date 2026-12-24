<template>
  <span
    class="inline-flex items-center gap-2 rounded-full border border-slate-200 bg-white/80 px-3 py-1.5 text-xs font-medium text-slate-700 shadow-sm dark:border-slate-700/80 dark:bg-slate-900 dark:text-slate-200"
  >
    <img
      v-if="technology.iconUrl && !iconFailed"
      :src="technology.iconUrl"
      :alt="`${technology.name} logo`"
      width="16"
      height="16"
      loading="lazy"
      class="h-4 w-auto max-w-8 shrink-0 object-contain"
      :class="{ 'dark:invert': technology.invertInDark }"
      @error="iconFailed = true"
    />
    <i v-else :class="['fa-fw', technology.faIcon]" aria-hidden="true"></i>
    {{ technology.name }}
  </span>
</template>

<script setup lang="ts">
import { ref } from 'vue';
import type { Technology } from '../data/technologies';

defineProps<{ technology: Technology }>();

const iconFailed = ref(false);
</script>
