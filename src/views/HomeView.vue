<template>
  <div>
    <HeroSection />
    <SkillsSection />
    <ProjectsSection />
    <ExperienceSection />
    <AboutSection />
    <ContactSection />
  </div>
</template>

<script setup lang="ts">
import AboutSection from '../sections/AboutSection.vue';
import ContactSection from '../sections/ContactSection.vue';
import ExperienceSection from '../sections/ExperienceSection.vue';
import HeroSection from '../sections/HeroSection.vue';
import ProjectsSection from '../sections/ProjectsSection.vue';
import SkillsSection from '../sections/SkillsSection.vue';
import { useScrollReveal } from '../composables/useScrollReveal';

useScrollReveal();
</script>
