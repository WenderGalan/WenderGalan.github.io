export interface Technology {
  name: string;
  /** Real brand icon (devicon / simple-icons CDN). */
  iconUrl?: string;
  /** Font Awesome fallback, used when there is no brand icon or it fails to load. */
  faIcon: string;
  /** Brand icons that are (near-)black need inverting on dark backgrounds. */
  invertInDark?: boolean;
}

const devicon = (path: string) =>
  `https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/${path}`;
const simpleIcon = (slug: string) => `https://cdn.simpleicons.org/${slug}`;

export const tech = {
  java: { name: 'Java', iconUrl: devicon('java/java-original.svg'), faIcon: 'fa-brands fa-java' },
  springBoot: { name: 'Spring Boot', iconUrl: devicon('spring/spring-original.svg'), faIcon: 'fa-solid fa-leaf' },
  springFramework: { name: 'Spring Framework', iconUrl: devicon('spring/spring-original.svg'), faIcon: 'fa-solid fa-seedling' },
  springCloud: { name: 'Spring Cloud', iconUrl: devicon('spring/spring-original.svg'), faIcon: 'fa-solid fa-cloud' },
  kafka: { name: 'Kafka', iconUrl: devicon('apachekafka/apachekafka-original.svg'), faIcon: 'fa-solid fa-diagram-project', invertInDark: true },
  rabbitmq: { name: 'RabbitMQ', iconUrl: devicon('rabbitmq/rabbitmq-original.svg'), faIcon: 'fa-solid fa-message' },
  vue: { name: 'Vue.js', iconUrl: devicon('vuejs/vuejs-original.svg'), faIcon: 'fa-brands fa-vuejs' },
  vue3: { name: 'Vue 3', iconUrl: devicon('vuejs/vuejs-original.svg'), faIcon: 'fa-brands fa-vuejs' },
  typescript: { name: 'TypeScript', iconUrl: devicon('typescript/typescript-original.svg'), faIcon: 'fa-solid fa-code' },
  javascript: { name: 'JavaScript', iconUrl: devicon('javascript/javascript-original.svg'), faIcon: 'fa-brands fa-js' },
  html5: { name: 'HTML5', iconUrl: devicon('html5/html5-original.svg'), faIcon: 'fa-brands fa-html5' },
  css3: { name: 'CSS3', iconUrl: devicon('css3/css3-original.svg'), faIcon: 'fa-brands fa-css3-alt' },
  bootstrap: { name: 'Bootstrap', iconUrl: devicon('bootstrap/bootstrap-original.svg'), faIcon: 'fa-brands fa-bootstrap' },
  postgresql: { name: 'PostgreSQL', iconUrl: devicon('postgresql/postgresql-original.svg'), faIcon: 'fa-solid fa-database' },
  mongodb: { name: 'MongoDB', iconUrl: devicon('mongodb/mongodb-original.svg'), faIcon: 'fa-solid fa-leaf' },
  mysql: { name: 'MySQL', iconUrl: devicon('mysql/mysql-original.svg'), faIcon: 'fa-solid fa-database' },
  firebase: { name: 'Firebase Firestore', iconUrl: simpleIcon('firebase'), faIcon: 'fa-solid fa-fire' },
  azure: { name: 'Azure', iconUrl: devicon('azure/azure-original.svg'), faIcon: 'fa-brands fa-microsoft' },
  aws: { name: 'AWS', iconUrl: devicon('amazonwebservices/amazonwebservices-plain-wordmark.svg'), faIcon: 'fa-brands fa-aws', invertInDark: true },
  cicd: { name: 'CI/CD', faIcon: 'fa-solid fa-gears' },
  jenkins: { name: 'Jenkins', iconUrl: devicon('jenkins/jenkins-original.svg'), faIcon: 'fa-brands fa-jenkins' },
  docker: { name: 'Docker', iconUrl: devicon('docker/docker-original.svg'), faIcon: 'fa-brands fa-docker' },
  kubernetes: { name: 'Kubernetes', iconUrl: devicon('kubernetes/kubernetes-plain.svg'), faIcon: 'fa-brands fa-kubernetes' },
  intellij: { name: 'IntelliJ IDEA', iconUrl: devicon('intellij/intellij-original.svg'), faIcon: 'fa-solid fa-laptop-code' },
  vscode: { name: 'VS Code', iconUrl: devicon('vscode/vscode-original.svg'), faIcon: 'fa-solid fa-code' },
  scrum: { name: 'Scrum', faIcon: 'fa-solid fa-people-group' },
  kanban: { name: 'Kanban', faIcon: 'fa-solid fa-table-columns' },
  git: { name: 'Git', iconUrl: devicon('git/git-original.svg'), faIcon: 'fa-brands fa-git-alt' },
  vite: { name: 'Vite', iconUrl: devicon('vitejs/vitejs-original.svg'), faIcon: 'fa-solid fa-bolt' },
  tailwind: { name: 'Tailwind CSS', iconUrl: devicon('tailwindcss/tailwindcss-original.svg'), faIcon: 'fa-solid fa-wind' },
  fastify: { name: 'Fastify', iconUrl: devicon('fastify/fastify-plain.svg'), faIcon: 'fa-solid fa-server', invertInDark: true },
  whatsapp: { name: 'WhatsApp / WAHA', iconUrl: simpleIcon('whatsapp'), faIcon: 'fa-brands fa-whatsapp' },
  openrouter: { name: 'OpenRouter', iconUrl: simpleIcon('openrouter'), faIcon: 'fa-solid fa-robot', invertInDark: true }
} satisfies Record<string, Technology>;

/** Stack shown front and centre in the hero. */
export const coreStack: Technology[] = [
  tech.java,
  tech.springBoot,
  tech.vue,
  tech.typescript,
  tech.postgresql,
  tech.kafka,
  tech.docker,
  tech.kubernetes,
  tech.aws,
  tech.azure
];
