<template>
  <div class="reveal">
    <p class="font-mono text-xs font-semibold uppercase tracking-[0.25em] text-sky-600 dark:text-sky-400">
      {{ eyebrow }}
    </p>
    <h2 class="mt-2 text-3xl font-bold tracking-tight text-slate-900 dark:text-white">{{ title }}</h2>
    <p v-if="subtitle" class="mt-3 max-w-2xl text-sm leading-relaxed text-slate-500 dark:text-slate-400">
      {{ subtitle }}
    </p>
  </div>
</template>

<script setup lang="ts">
defineProps<{
  eyebrow: string;
  title: string;
  subtitle?: string;
}>();
</script>
