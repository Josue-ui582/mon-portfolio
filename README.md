# Portfolio — Josué HOUNHOUI

Portfolio de Josué HOUNHOUI, développeur Full-Stack et intégrateur IA (en formation Machine Learning Engineering).

## Fonctionnalités

- One-page avec sections : Accueil, À propos, Compétences, Expérience, Projets, Formation, Contact
- Bilingue français / anglais (bouton FR/EN, langue mémorisée, détection de la langue du navigateur)
- Thème clair / sombre
- Page `/projets` avec filtre projets pro / perso
- Formulaire de contact via Formspree
- Export statique (`next build` → dossier `out/`)

## Stack

Next.js 13 (App Router), TypeScript, Tailwind CSS, Framer Motion.

## Modifier le contenu

- Textes de l'interface (FR/EN) : `lib/i18n/translations.ts`
- Profil, expériences, compétences, projets, formation : `lib/content.ts`

Chaque texte de contenu est un objet `{ fr, en }`.

## Lancer en local

```bash
npm install
npm run dev
```
