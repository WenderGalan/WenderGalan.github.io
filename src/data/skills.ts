import { tech, type Technology } from './technologies';

export type SkillItem = Technology;

export const skills: Record<string, SkillItem[]> = {
  backend: [tech.java, tech.springBoot, tech.springFramework, tech.kafka, tech.rabbitmq],
  frontend: [tech.vue, tech.typescript, tech.javascript, tech.html5, tech.css3, tech.bootstrap],
  databases: [tech.postgresql, tech.mongodb, tech.mysql, tech.firebase],
  devops: [tech.azure, tech.aws, tech.cicd, tech.jenkins, tech.docker, tech.kubernetes],
  tools: [tech.intellij, tech.vscode, tech.scrum, tech.kanban, tech.git]
};
