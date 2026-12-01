# Henry Ludeña — Cybersecurity & Software Engineering Portfolio

Personal portfolio built with a modular, component-driven architecture to showcase offensive security research, CTF writeups, certifications, and software engineering projects.

🌐 **Live Demo:** [Portfolio](https://professional-web-page-gilt.vercel.app/)

---

## Tech Stack

- **Framework:** [Astro](https://astro.build/) (Static-first rendering with native View Transitions via `<ClientRouter />` for SPA-like navigation)
- **Interactive Islands:** [React](https://react.dev/) (Client-side filtering, search, and natural typing animation)
- **Styling:** [Tailwind CSS v4](https://tailwindcss.com/) (Custom cyber-dark theme tokens and glassmorphism utilities)
- **Internationalization (i18n):** Native Astro dynamic routing (`/en` & `/es`) with typed dictionary helpers
- **Deployment:** [Vercel](https://vercel.com/) (Automated CI/CD on push to `main`)

---

## Features

- **Bilingual Support (EN / ES):** Seamless language switching preserving the current route (`/en/...` ↔ `/es/...`).
- **SPA-Like Transitions:** Smooth page transitions without sacrificing static performance or SEO.
- **Interactive Writeups Archive:** Real-time filtering by platform (*HackTheBox*, *TryHackMe*, *CTF*, ...), difficulty level, search query, and clickable tags.
- **Filterable Project Showcase:** Dynamic technology filter pills generated automatically from project metadata.
- **Data-Driven Content:** Centralized TypeScript data files (`src/data/`) allow adding new writeups, projects, or certifications without touching UI components.
- **Responsive Cyber-Terminal UI:** Custom dark palette, subtle CRT scanlines, mobile drawer navigation, and custom `404` page.

---

## Project Structure

```text
portfolio/
├── public/
│   ├── images/              # Profile assets and previews
│   └── documents/           # Downloadable resumes (EN/ES)
├── src/
│   ├── components/
│   │   ├── astro/           # Zero-JS static components (Navbar, LanguageSwitcher)
│   │   └── react/           # Interactive islands (TypingHero, WriteupFilter, ProjectShowcase)
│   ├── data/
│   │   ├── profile.ts       # Bio, core focus, achievements, and certifications
│   │   ├── projects.ts      # Bilingual project entries
│   │   └── writeups.ts      # CTF & lab writeups metadata
│   ├── i18n/
│   │   ├── ui.ts            # UI translation strings
│   │   └── utils.ts         # Locale detection and translation helpers
│   ├── layouts/
│   │   └── MainLayout.astro # Base HTML shell, fonts, SEO, and <ClientRouter/>
│   ├── pages/
│   │   ├── index.astro      # Root redirect to default locale (/en/)
│   │   ├── 404.astro        # Custom terminal-themed 404 page
│   │   └── [lang]/
│   │       ├── index.astro      # Home hero section
│   │       ├── about.astro      # Bio, achievements & certifications
│   │       ├── writeups.astro   # Filterable writeups page
│   │       └── projects.astro   # Filterable projects page
│   └── styles/
│       └── global.css       # Tailwind v4 @theme tokens and glassmorphism classes
├── astro.config.mjs         # Astro, React, Tailwind & i18n configuration
└── package.json