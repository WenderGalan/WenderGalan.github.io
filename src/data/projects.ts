import { tech, type Technology } from './technologies';

export interface Project {
  /** i18n key under `projects.items` holding `name` and `description`. */
  i18nKey: string;
  image: string;
  /** Wide screenshots fill the card; logos are shown contained on a soft backdrop. */
  imageFit: 'cover' | 'contain';
  technologies: Technology[];
  githubUrl: string;
  featured?: boolean;
}

export const projects: Project[] = [
  {
    i18nKey: 'projects.items.atendia',
    // Real screenshot from the public repository (images/04-conversas.jpg).
    image: 'https://raw.githubusercontent.com/WenderGalan/atendia/main/images/04-conversas.jpg',
    imageFit: 'cover',
    technologies: [
      tech.vue3,
      tech.typescript,
      tech.vite,
      tech.fastify,
      tech.mongodb,
      tech.docker,
      tech.whatsapp,
      tech.openrouter
    ],
    githubUrl: 'https://github.com/WenderGalan/atendia',
    featured: true
  },
  {
    i18nKey: 'projects.items.orcapro',
    image: 'https://github.com/WenderGalan/orcapro/blob/main/src/assets/logo.png?raw=true',
    imageFit: 'contain',
    technologies: [tech.vue3, tech.vite, tech.tailwind],
    githubUrl: 'https://github.com/wendergalan/orcapro'
  },
  {
    i18nKey: 'projects.items.other',
    image: 'https://images.unsplash.com/photo-1515879218367-8466d910aaa4?auto=format&fit=crop&w=900&q=80',
    imageFit: 'cover',
    technologies: [tech.java, tech.springCloud, tech.mongodb, tech.postgresql, tech.kafka, tech.typescript],
    githubUrl: 'https://github.com/WenderGalan'
  }
];
