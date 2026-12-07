import type { Localized } from "@/lib/i18n/translations";

export const profile = {
  name: "Josué HOUNHOUI",
  email: "hounhouijosue1@gmail.com",
  phone: "+229 01 52 53 62 86",
  photo: "/hero2.jpg",
  github: "https://github.com/Josue-ui582",
  linkedin: "https://www.linkedin.com/in/josu%C3%A9-j%C3%A9sugnon/",
  stats: { years: "3+", projects: "10+", companies: "2" },
};

/* ------------------------------------------------------------------ */
/* Experience                                                          */
/* ------------------------------------------------------------------ */

export interface Experience {
  role: Localized;
  company: string;
  period: Localized;
  /** Contract type, e.g. fixed-term. */
  contract?: Localized;
  current?: boolean;
  summary: Localized;
  highlights: Localized[];
  stack: string[];
}

export const experiences: Experience[] = [
  {
    role: { fr: "Développeur & Support technique", en: "Developer & Technical Support" },
    company: "Sikili",
    contract: { fr: "CDD · 6 mois", en: "Fixed-term · 6 months" },
    period: { fr: "Nov. 2026 — Aujourd'hui", en: "Nov. 2026 — Present" },
    current: true,
    summary: {
      fr: "Sikili vend des smartphones reconditionnés en Buy Now Pay Later (BNPL) : le client repart avec son téléphone le jour même et le paie par échéances, selon un contrat simple ou un contrat employé. J'interviens sur le site web de l'entreprise et sur la plateforme BNPL.",
      en: "Sikili sells refurbished smartphones with Buy Now Pay Later (BNPL): customers leave with their phone the same day and pay in installments, under a standard or an employee contract. I work on the company website and the BNPL platform.",
    },
    highlights: [
      {
        fr: "Développement de nouvelles fonctionnalités sur le site web Sikili et la plateforme BNPL (frontend Next.js, backend Python).",
        en: "Building new features for the Sikili website and the BNPL platform (Next.js frontend, Python backend).",
      },
      {
        fr: "Correction de bugs et maintenance des deux plateformes en production.",
        en: "Fixing bugs and maintaining both platforms in production.",
      },
      {
        fr: "Support technique : traitement des demandes des clients et résolution de leurs problèmes sur les plateformes.",
        en: "Technical support: handling customer requests and resolving their issues on the platforms.",
      },
    ],
    stack: ["Next.js", "TypeScript", "Python"],
  },
  {
    role: { fr: "Développeur Web Frontend & Full-Stack", en: "Frontend & Full-Stack Web Developer" },
    company: "La Zone",
    period: { fr: "Mars 2026 — Aujourd'hui", en: "March 2026 — Present" },
    current: true,
    summary: {
      fr: "Studio de développement réalisant des plateformes web pour des clients en France et en Afrique.",
      en: "Development studio building web platforms for clients in France and Africa.",
    },
    highlights: [
      {
        fr: "Conception d'interfaces web réactives et fortement typées avec React.js, Next.js et TypeScript.",
        en: "Building responsive, strongly-typed web interfaces with React.js, Next.js and TypeScript.",
      },
      {
        fr: "Intégration d'une architecture Headless CMS avec Strapi pour rendre les équipes produit autonomes.",
        en: "Integrating a Headless CMS architecture with Strapi to make product teams autonomous.",
      },
      {
        fr: "Pilotage des recettes (UAT), documentation d'architecture et optimisation des performances frontend.",
        en: "Running user acceptance testing (UAT), writing architecture docs and optimizing frontend performance.",
      },
    ],
    stack: ["React.js", "Next.js", "TypeScript", "Strapi", "Tailwind CSS", "Notion"],
  },
  {
    role: { fr: "Développeur Web Frontend React", en: "Frontend React Developer" },
    company: "Natex Service",
    period: { fr: "Sept. 2025 — Déc. 2025", en: "Sept. 2025 — Dec. 2025" },
    summary: {
      fr: "Développement et maintenance évolutive de Maketou, plateforme SaaS de vente de produits digitaux.",
      en: "Development and maintenance of Maketou, a SaaS platform for selling digital products.",
    },
    highlights: [
      {
        fr: "Intégration pixel-perfect de maquettes Figma complexes en composants React réutilisables.",
        en: "Pixel-perfect implementation of complex Figma designs as reusable React components.",
      },
      {
        fr: "Consommation d'APIs REST et GraphQL, avec un accent sur les temps de chargement et la navigation.",
        en: "Consuming REST and GraphQL APIs, with a focus on load times and navigation.",
      },
    ],
    stack: ["React.js", "TypeScript", "GraphQL", "REST", "Figma"],
  },
];

/* ------------------------------------------------------------------ */
/* Skills                                                              */
/* ------------------------------------------------------------------ */

export type SkillIcon = "ai" | "frontend" | "backend" | "database" | "tools" | "practices";

export interface SkillGroup {
  icon: SkillIcon;
  title: Localized;
  items: string[];
  learning?: boolean;
}

export const skillGroups: SkillGroup[] = [
  {
    icon: "ai",
    title: { fr: "Machine Learning & IA", en: "Machine Learning & AI" },
    learning: true,
    items: [
      "Python",
      "NumPy · Pandas",
      "Scikit-learn",
      "Supervised / Unsupervised Learning",
      "Feature Engineering",
      "Model Evaluation",
      "MLOps · MLflow",
      "Docker",
      "FastAPI (model serving)",
      "LLM APIs & Prompt Engineering",
    ],
  },
  {
    icon: "frontend",
    title: { fr: "Frontend", en: "Frontend" },
    items: ["React.js", "Next.js (SSR/SSG)", "TypeScript", "JavaScript (ES6+)", "Tailwind CSS", "Chakra UI", "HTML5 / CSS3"],
  },
  {
    icon: "backend",
    title: { fr: "Backend", en: "Backend" },
    items: ["Node.js", "Express.js", "NestJS", "GraphQL (Apollo / Urql)", "REST APIs", "Prisma", "TypeORM"],
  },
  {
    icon: "database",
    title: { fr: "Données & CMS", en: "Data & CMS" },
    items: ["PostgreSQL", "MySQL", "MongoDB", "Strapi", "Payload CMS"],
  },
  {
    icon: "tools",
    title: { fr: "Outils", en: "Tools" },
    items: ["Git / GitHub", "Vercel", "Vite", "Postman", "Figma", "Notion", "Jupyter"],
  },
  {
    icon: "practices",
    title: { fr: "Pratiques", en: "Practices" },
    items: [
      "Core Web Vitals",
      "Component Architecture",
      "UAT & QA",
      "AI-Assisted Engineering",
      "Agile / Scrum",
    ],
  },
];

/* ------------------------------------------------------------------ */
/* Projects                                                            */
/* ------------------------------------------------------------------ */

export interface Project {
  title: string;
  description: Localized;
  technologies: string[];
  category: "pro" | "personal";
  imageUrl?: string;
  githubUrl?: string;
  liveUrl?: string;
  featured?: boolean;
}

export const projects: Project[] = [
  {
    title: "Sikili — Site web & plateforme BNPL",
    category: "pro",
    featured: true,
    description: {
      fr: "Site web de l'entreprise et plateforme Buy Now Pay Later de vente de smartphones reconditionnés : le client paie son téléphone par échéances, via un contrat simple ou un contrat employé. Développement de fonctionnalités, correction de bugs et support.",
      en: "Company website and Buy Now Pay Later platform for refurbished smartphones: customers pay for their phone in installments, under a standard or an employee contract. Feature development, bug fixing and support.",
    },
    technologies: ["Next.js", "TypeScript", "Python"],
    imageUrl: "/sikili.png",
    githubUrl: "https://github.com/Sikili-Tech/sikili-website",
    liveUrl: "https://sikili.io/",
  },
  {
    title: "Magnifique Décor",
    category: "pro",
    featured: true,
    description: {
      fr: "Plateforme vitrine haut de gamme avec Next.js Server Components et Payload CMS. Navigation mobile sur-mesure et animations CSS avancées pour une expérience immersive.",
      en: "High-end showcase platform built with Next.js Server Components and Payload CMS. Custom mobile navigation and advanced CSS animations for an immersive experience.",
    },
    technologies: ["Next.js", "TypeScript", "Tailwind CSS", "Payload CMS"],
    imageUrl: "/magnifique-decor.png",
    githubUrl: "https://github.com/Josue-ui582/magninfique-decor",
    liveUrl: "https://www.atelier-magnifique-decor.com/",
  },
  {
    title: "L'Héritage 105",
    category: "pro",
    featured: true,
    description: {
      fr: "Site d'un restaurant parisien : Next.js + Strapi pour une gestion autonome des cartes, menus et événements, avec un SEO optimisé et des temps de chargement minimaux.",
      en: "Website for a Parisian restaurant: Next.js + Strapi for autonomous management of menus and events, with optimized SEO and minimal load times.",
    },
    technologies: ["Next.js", "TypeScript", "Chakra UI", "Strapi"],
    imageUrl: "/heritage105.png",
    githubUrl: "https://github.com/LAZONEDEV/lheritage-105-website",
    liveUrl: "https://www.lheritage105.com/fr",
  },
  {
    title: "Athena",
    category: "pro",
    featured: true,
    description: {
      fr: "Plateforme de suivi de chantiers BTP. Interfaces performantes et typées, documentation d'architecture et scénarios de tests fonctionnels (UAT) centralisés sur Notion.",
      en: "Construction project tracking platform. Fast, type-safe interfaces, architecture documentation and functional test scenarios (UAT) centralized in Notion.",
    },
    technologies: ["Next.js", "TypeScript", "Tailwind CSS", "Notion"],
    imageUrl: "/athena.png",
    githubUrl: "https://github.com/LAZONEDEV/athena",
    liveUrl: "https://dev-athena.la-zone.io/fr/auth/login",
  },
  {
    title: "Zee Movie Quiz",
    category: "personal",
    featured: true,
    description: {
      fr: "Quiz cinéma interactif avec authentification sécurisée et moteur de jeu chronométré. Architecture full-stack GraphQL et validation des scores en base de données.",
      en: "Interactive movie quiz with secure authentication and a timed game engine. Full-stack GraphQL architecture with server-side score validation.",
    },
    technologies: ["Next.js", "GraphQL", "Apollo Server", "Urql", "Express", "TypeORM"],
    imageUrl: "/zee-movie-quiz-image.png",
    githubUrl: "https://github.com/Josue-ui582/ze-movie-quizz",
  },
  {
    title: "Chawarma Chatbot",
    category: "personal",
    featured: true,
    description: {
      fr: "Chatbot de prise de commande en temps réel pour un restaurant : interface conversationnelle réactive reliée à la logique métier.",
      en: "Real-time ordering chatbot for a restaurant: a responsive conversational interface connected to business logic.",
    },
    technologies: ["React.js", "Tailwind CSS", "JavaScript"],
    imageUrl: "/chatbot.png",
    githubUrl: "https://github.com/Josue-ui582/chawarma-restaurent-chatbot",
    liveUrl: "https://chawarma-restaurent-chatbot.vercel.app",
  },
  {
    title: "Music Explorer",
    category: "personal",
    description: {
      fr: "Moteur de recherche de discographies interrogeant l'API Deezer en temps réel, avec filtrage dynamique par artiste.",
      en: "Discography search engine querying the Deezer API in real time, with dynamic filtering by artist.",
    },
    technologies: ["Next.js", "TypeScript", "Tailwind CSS", "Deezer API"],
    imageUrl: "/music-explorer.png",
    githubUrl: "https://github.com/Josue-ui582/music-explorer",
    liveUrl: "https://music-explorer-six.vercel.app/",
  },
  {
    title: "YouTube Discovery",
    category: "personal",
    description: {
      fr: "Recherche vidéo sur l'API YouTube Data v3, avec debounce pour limiter les appels réseau et respecter les quotas.",
      en: "Video search on the YouTube Data v3 API, with debouncing to limit network calls and respect quotas.",
    },
    technologies: ["JavaScript", "HTML5", "CSS3", "YouTube Data API"],
    imageUrl: "/movie-search.png",
    githubUrl: "https://github.com/Josue-ui582/movie-search-app",
    liveUrl: "https://movie-search-app-rose-nu.vercel.app/",
  },
  {
    title: "Web Audio Player",
    category: "personal",
    description: {
      fr: "Lecteur de musique exploitant les APIs multimédias du navigateur : lecture dynamique, playlists et contrôle du flux audio.",
      en: "Music player built on browser media APIs: dynamic playback, playlists and audio stream control.",
    },
    technologies: ["JavaScript", "HTML5", "CSS3"],
    imageUrl: "/music-player.png",
    githubUrl: "https://github.com/Josue-ui582/music-player",
    liveUrl: "https://music-player-teal-tau.vercel.app/",
  },
];

/* ------------------------------------------------------------------ */
/* Education                                                           */
/* ------------------------------------------------------------------ */

export interface EducationItem {
  title: Localized;
  school: Localized;
  period: Localized;
  description: Localized;
  inProgress?: boolean;
  tags?: string[];
}

export const education: EducationItem[] = [
  {
    title: { fr: "Cursus Machine Learning Engineer (en ligne)", en: "Machine Learning Engineer Track (online)" },
    school: { fr: "DataCamp — Bourse Isheero", en: "DataCamp — Isheero scholarship" },
    period: { fr: "2026 — En cours", en: "2026 — Ongoing" },
    inProgress: true,
    description: {
      fr: "Boursier Isheero, je suis le parcours Machine Learning Engineer : Python pour la data, entraînement et évaluation de modèles, MLOps, suivi d'expériences et déploiement de modèles en production.",
      en: "As an Isheero scholar, I'm following the Machine Learning Engineer track: Python for data, model training and evaluation, MLOps, experiment tracking and deploying models to production.",
    },
    tags: ["Python", "Scikit-learn", "MLOps", "MLflow", "Docker"],
  },
  {
    title: { fr: "Formation Software Engineering & Full-Stack", en: "Software Engineering & Full-Stack Program" },
    school: { fr: "TechSeed Academy", en: "TechSeed Academy" },
    period: { fr: "Sept. 2024 — Janv. 2025", en: "Sept. 2024 — Jan. 2025" },
    description: {
      fr: "Immersion intensive : architecture logicielle, APIs RESTful sécurisées avec Node.js/Express, modélisation de bases relationnelles, authentification et découplage frontend/backend.",
      en: "Intensive program: software architecture, secure RESTful APIs with Node.js/Express, relational data modeling, authentication and frontend/backend decoupling.",
    },
    tags: ["Node.js", "Express", "SQL", "Auth"],
  },
  {
    title: { fr: "Développement web en autodidacte", en: "Self-taught web development" },
    school: { fr: "Autodidacte", en: "Self-taught" },
    period: { fr: "Depuis 2023", en: "Since 2023" },
    description: {
      fr: "Reconversion sans passer par une école d'informatique : j'ai appris à coder seul, au quotidien, en construisant de nombreux projets avec l'écosystème JavaScript moderne.",
      en: "Career change without going through a computer science school: I taught myself to code, every day, by building many projects with the modern JavaScript ecosystem.",
    },
  },
  {
    title: { fr: "Études en Physique-Chimie (jusqu'en 2e année)", en: "Physics & Chemistry studies (up to 2nd year)" },
    school: { fr: "Université d'Abomey-Calavi", en: "University of Abomey-Calavi" },
    period: { fr: "2021 — 2023", en: "2021 — 2023" },
    description: {
      fr: "Deux années de sciences fondamentales avant ma reconversion vers le développement web : rigueur, bases mathématiques et résolution de problèmes, utiles aujourd'hui pour le Machine Learning.",
      en: "Two years of fundamental science before switching to web development: rigor, mathematical foundations and problem solving, useful today for Machine Learning.",
    },
  },
];
