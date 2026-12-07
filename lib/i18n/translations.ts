export type Locale = "fr" | "en";

export const locales: Locale[] = ["fr", "en"];

/** A string available in every supported locale. */
export type Localized = Record<Locale, string>;

const fr = {
  nav: {
    home: "Accueil",
    about: "À propos",
    skills: "Compétences",
    experience: "Expérience",
    projects: "Projets",
    education: "Formation",
    contact: "Contact",
    openMenu: "Ouvrir le menu",
    closeMenu: "Fermer le menu",
    toggleTheme: "Changer de thème",
    switchLanguage: "Switch to English",
  },
  hero: {
    available: "Disponible pour de nouvelles collaborations",
    greeting: "Bonjour, je suis",
    title: "Développeur Full-Stack & Intégrateur IA",
    description:
      "Je conçois des applications web modernes, de l'interface à l'API, et j'y intègre des modèles de Machine Learning pour les rendre plus intelligentes. Développeur chez Sikili et La Zone, j'apprends en parallèle le Machine Learning Engineering en ligne.",
    ctaProjects: "Voir mes projets",
    ctaContact: "Me contacter",
    stats: {
      years: "ans d'expérience en dev web",
      projects: "projets livrés",
      companies: "entreprises en poste",
    },
    badgeAi: "Machine Learning Engineering",
  },
  about: {
    eyebrow: "À propos",
    title: "Du code à l'intelligence artificielle",
    paragraphs: [
      "Mon parcours commence en 2021 à l'Université d'Abomey-Calavi, en Physique-Chimie. Après deux années qui ont forgé ma rigueur scientifique et mon goût pour la résolution de problèmes, j'ai choisi de quitter la filière en 2e année pour me reconvertir dans le développement web.",
      "J'ai appris à coder seul, en autodidacte, sans passer par une école d'informatique. Depuis plus de 3 ans, je pratique le développement web au quotidien : j'ai appris à maîtriser l'écosystème JavaScript moderne (React, Next.js, Node.js, NestJS) et à concevoir des applications performantes, typées et orientées produit, aujourd'hui en production chez Sikili et La Zone.",
      "En parallèle de mon travail de développeur, j'apprends le Machine Learning en ligne. Boursier Ishiro, je suis le cursus Machine Learning Engineer sur DataCamp : préparation des données, entraînement et évaluation de modèles, MLOps et mise en production. Mon objectif : livrer des produits capables d'exploiter la donnée et d'intégrer des modèles d'IA de bout en bout. À terme, je souhaite poursuivre des études supérieures à l'étranger, notamment via une bourse, pour obtenir une licence.",
    ],
    highlights: [
      { title: "Full-Stack", text: "Interfaces React/Next.js, APIs Node.js/NestJS, bases SQL & NoSQL." },
      { title: "IA & ML", text: "Modèles scikit-learn, pipelines de données, intégration d'API de LLM." },
      { title: "Produit & support", text: "Fintech BNPL, SaaS, plateformes métier : du développement au support client." },
    ],
  },
  skills: {
    eyebrow: "Compétences",
    title: "Ma boîte à outils",
    subtitle: "Un socle full-stack solide, enrichi par des compétences en Machine Learning en pleine progression.",
    learning: "En formation",
  },
  experience: {
    eyebrow: "Expérience",
    title: "Parcours professionnel",
    subtitle: "Mes expériences en entreprise, des plus récentes aux plus anciennes.",
    current: "En poste",
  },
  projects: {
    eyebrow: "Projets",
    title: "Réalisations sélectionnées",
    subtitle: "Projets professionnels et personnels qui illustrent mes compétences en développement et en conception produit.",
    pageTitle: "Tous mes projets",
    seeAll: "Voir tous les projets",
    filters: { all: "Tous", pro: "Professionnels", personal: "Personnels" },
    code: "Code",
    demo: "Démo",
    pro: "Pro",
    personal: "Perso",
    confidential: "Projet confidentiel",
  },
  education: {
    eyebrow: "Formation",
    title: "Formation & apprentissage",
    subtitle: "Autodidacte en développement web, j'apprends aujourd'hui le Machine Learning en ligne.",
    inProgress: "En cours",
  },
  contact: {
    eyebrow: "Contact",
    title: "Travaillons ensemble",
    subtitle:
      "Un projet web, une fonctionnalité IA à intégrer ou une opportunité à proposer ? Écrivez-moi, je réponds rapidement.",
    formTitle: "Envoyez-moi un message",
    infoTitle: "Coordonnées",
    email: "Email",
    phone: "Téléphone",
    location: "Localisation",
    locationValue: "Abomey-Calavi, Bénin",
    availabilityTitle: "Disponibilité",
    availability: "Du lundi au vendredi — remote ou sur site",
    form: {
      name: "Nom et prénom",
      email: "Email",
      message: "Message",
      submit: "Envoyer",
      sending: "Envoi en cours...",
      successTitle: "Message envoyé !",
      successText: "Merci pour votre message. Je vous répondrai dans les plus brefs délais.",
    },
  },
  footer: {
    tagline: "Développeur Full-Stack & Intégrateur IA basé au Bénin.",
    navigation: "Navigation",
    contact: "Contact",
    social: "Réseaux",
    rights: "Tous droits réservés.",
  },
};

export type Dictionary = typeof fr;

const en: Dictionary = {
  nav: {
    home: "Home",
    about: "About",
    skills: "Skills",
    experience: "Experience",
    projects: "Projects",
    education: "Education",
    contact: "Contact",
    openMenu: "Open menu",
    closeMenu: "Close menu",
    toggleTheme: "Toggle theme",
    switchLanguage: "Passer en français",
  },
  hero: {
    available: "Open to new collaborations",
    greeting: "Hi, I'm",
    title: "Full-Stack Developer & AI Integrator",
    description:
      "I build modern web applications, from the interface to the API, and integrate Machine Learning models to make them smarter. Developer at Sikili and La Zone, currently learning Machine Learning Engineering online.",
    ctaProjects: "View my work",
    ctaContact: "Get in touch",
    stats: {
      years: "years in web development",
      projects: "projects shipped",
      companies: "current companies",
    },
    badgeAi: "Machine Learning Engineering",
  },
  about: {
    eyebrow: "About",
    title: "From code to artificial intelligence",
    paragraphs: [
      "My journey started in 2021 at the University of Abomey-Calavi, studying Physics and Chemistry. After two years that shaped my scientific rigor and my taste for problem solving, I chose to leave the program in my second year to move into web development.",
      "I taught myself to code, without going through a computer science school. For more than 3 years I've been doing web development every day: I learned to master the modern JavaScript ecosystem (React, Next.js, Node.js, NestJS) and to build fast, type-safe, product-oriented applications, now running in production at Sikili and La Zone.",
      "Alongside my developer work, I'm learning Machine Learning online. As an Ishiro scholar, I'm following DataCamp's Machine Learning Engineer track: data preparation, model training and evaluation, MLOps and deployment. My goal: ship products that leverage data and integrate AI models end to end. In the future, I'd like to pursue higher education abroad, ideally through a scholarship, to earn a bachelor's degree.",
    ],
    highlights: [
      { title: "Full-Stack", text: "React/Next.js interfaces, Node.js/NestJS APIs, SQL & NoSQL databases." },
      { title: "AI & ML", text: "scikit-learn models, data pipelines, LLM API integration." },
      { title: "Product & support", text: "BNPL fintech, SaaS, business platforms: from development to customer support." },
    ],
  },
  skills: {
    eyebrow: "Skills",
    title: "My toolbox",
    subtitle: "A solid full-stack foundation, enriched by fast-growing Machine Learning skills.",
    learning: "Learning",
  },
  experience: {
    eyebrow: "Experience",
    title: "Work experience",
    subtitle: "My professional experience, most recent first.",
    current: "Current",
  },
  projects: {
    eyebrow: "Projects",
    title: "Selected work",
    subtitle: "Professional and personal projects showcasing my development and product design skills.",
    pageTitle: "All my projects",
    seeAll: "See all projects",
    filters: { all: "All", pro: "Professional", personal: "Personal" },
    code: "Code",
    demo: "Live",
    pro: "Pro",
    personal: "Personal",
    confidential: "Confidential project",
  },
  education: {
    eyebrow: "Education",
    title: "Education & learning",
    subtitle: "Self-taught in web development, now learning Machine Learning online.",
    inProgress: "In progress",
  },
  contact: {
    eyebrow: "Contact",
    title: "Let's work together",
    subtitle:
      "A web project, an AI feature to integrate or an opportunity to share? Drop me a line, I reply quickly.",
    formTitle: "Send me a message",
    infoTitle: "Contact details",
    email: "Email",
    phone: "Phone",
    location: "Location",
    locationValue: "Abomey-Calavi, Benin",
    availabilityTitle: "Availability",
    availability: "Monday to Friday — remote or on-site",
    form: {
      name: "Full name",
      email: "Email",
      message: "Message",
      submit: "Send",
      sending: "Sending...",
      successTitle: "Message sent!",
      successText: "Thanks for reaching out. I'll get back to you as soon as possible.",
    },
  },
  footer: {
    tagline: "Full-Stack Developer & AI Integrator based in Benin.",
    navigation: "Navigation",
    contact: "Contact",
    social: "Social",
    rights: "All rights reserved.",
  },
};

export const dictionaries: Record<Locale, Dictionary> = { fr, en };
