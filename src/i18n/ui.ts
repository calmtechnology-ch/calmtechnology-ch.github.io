export const LOCALES = ['fr', 'en'] as const;
export type Locale = (typeof LOCALES)[number];

export const DEFAULT_LOCALE: Locale = 'fr';

export const CATEGORY_KEYS = [
  'libraries',
  'tools',
  'applications',
  'experiments',
] as const;

export type ProjectCategory = (typeof CATEGORY_KEYS)[number];

export const STATUS_KEYS = [
  'active',
  'prototype',
  'experimental',
  'archived',
  'unknown',
] as const;

export type ProjectStatus = (typeof STATUS_KEYS)[number];

export const ui = {
  fr: {
    siteName: 'CalmTechnology',
    siteTagline: 'Systèmes embarqués, ESP32, IA et logiciels open source',
    skipToContent: 'Aller au contenu principal',
    nav: {
      home: 'Accueil',
      projects: 'Projets',
      libraries: 'Bibliothèques',
      tools: 'Outils',
      applications: 'Applications',
      experiments: 'Expérimentations',
      articles: 'Articles',
      about: 'À propos',
    },
    navAria: 'Navigation principale',
    menuOpen: 'Ouvrir le menu',
    menuClose: 'Fermer le menu',
    themeToggle: 'Changer le thème clair / sombre',
    langSwitchLabel: 'Switch to English',
    langSwitchShort: 'EN',
    home: {
      eyebrow: 'Ingénierie embarquée & open source',
      title: 'CalmTechnology',
      lead: 'Développement de systèmes embarqués, ESP32, Arduino, interfaces vocales, outils d’ingénierie et logiciels open source conçus pour durer.',
      ctaProjects: 'Explorer les projets',
      ctaArticles: 'Lire les articles',
      ctaGithub: 'GitHub',
      spotlightEyebrow: 'Projet phare — Bibliothèque open source',
      spotlightLibrariesCta: 'Voir les bibliothèques',
      sectionsTitle: 'Domaines du catalogue',
      sectionsSubtitle: 'Bibliothèques, outils de développement, applications embarquées et expérimentations techniques.',
      featuredProjects: 'Aperçu des projets',
      viewAllProjects: 'Voir tous les projets',
      latestArticles: 'Articles récents',
      viewAllArticles: 'Voir tous les articles',
      noArticles: 'Aucun article publié pour le moment.',
    },
    categories: {
      libraries: {
        title: 'Bibliothèques',
        short: 'Bibliothèques',
        description: 'Bibliothèques C++ et modules embarqués réutilisables pour ESP32-S3, audio numérique et interfaces vocales.',
      },
      tools: {
        title: 'Outils de développement',
        short: 'Outils',
        description: 'Cadres méthodologiques, skills techniques et utilitaires d’exploration de projets pour l’ingénierie assistée par IA.',
      },
      applications: {
        title: 'Applications',
        short: 'Applications',
        description: 'Applications embarquées autonomes sur M5Stack CoreS3 : prise de notes vocale, automatisation et interfaces connectées.',
      },
      experiments: {
        title: 'Expérimentations',
        short: 'Expérimentations',
        description: 'Prototypes, moteurs de règles locaux et bancs d’essai audio explorant de nouvelles approches sur microcontrôleurs.',
      },
    },
    projects: {
      title: 'Projets',
      description: 'Ensemble des projets publics CalmTechnology classés par catégorie, matériel cible et technologies.',
      countSingle: 'projet',
      countPlural: 'projets',
      allCategories: 'Toutes les catégories',
      filterByCategory: 'Filtrer par catégorie',
      hardware: 'Matériel',
      technologies: 'Technologies',
      version: 'Version',
      license: 'Licence',
      features: 'Fonctionnalités',
      compatibility: 'Compatibilité',
      validation: 'Validation',
      status: 'État',
      unknown: 'Non vérifié',
      unspecified: 'Non vérifiée',
      openApp: 'Ouvrir l’application',
      viewOnGithub: 'Voir sur GitHub',
      repoUnavailable: 'Dépôt public non disponible',
      emptyCategory: 'Aucun projet public dans cette catégorie pour le moment.',
      statusLabels: {
        active: 'Actif',
        prototype: 'Prototype',
        experimental: 'Expérimental',
        archived: 'Archivé',
        unknown: 'État non vérifié',
      },
    },
    articles: {
      title: 'Articles techniques',
      description: 'Notes d’architecture, guides embarqués, retours d’expérience ESP32 et articles autour de VoiceKit et de l’IA embarquée.',
      readMore: 'Lire l’article',
      backToArticles: 'Retour aux articles',
      publishedOn: 'Publié le',
      category: 'Catégorie',
      tags: 'Mots-clés',
      translationAvailable: 'Version anglaise disponible',
      readTranslation: 'Read in English',
      empty: 'Aucun article publié en français pour le moment. Les prochains articles techniques sont en cours de préparation.',
    },
    about: {
      title: 'À propos de CalmTechnology',
      description: 'Présentation de la démarche technique, des axes de recherche et des dépôts open source CalmTechnology.',
      missionTitle: 'Démarche',
      missionBody: [
        'CalmTechnology est un espace indépendant consacré au développement de systèmes embarqués, d’interfaces vocales, d’outils d’ingénierie logicielle et de logiciels open source.',
        'Les travaux présentés privilégient la sobriété technique, la maintenabilité à long terme, la transparence des architectures et la validation pragmatique sur matériel réel (notamment ESP32-S3 et M5Stack CoreS3).',
      ],
      focusTitle: 'Axes techniques',
      focusItems: [
        'Microcontrôleurs ESP32 / ESP32-S3, Arduino-ESP32 et PlatformIO',
        'Audio numérique embarqué, capture locale et interfaces vocales',
        'Interfaces graphiques embarquées avec LVGL 9 et M5Unified',
        'Méthodologies, outils d’audit et skills d’ingénierie assistée par IA',
        'Logiciels open source documentés et reproductibles',
      ],
      principlesTitle: 'Principes éditoriaux',
      principlesBody:
        'Ce site est généré statiquement avec Astro, sans serveur backend, sans base de données et sans suivi publicitaire. Les informations non vérifiées sur les projets (versions, états ou dépôts non publics) sont explicitement omises ou indiquées comme telles.',
      githubTitle: 'Code source & dépôts publics',
      githubBody: 'Les dépôts publics CalmTechnology sont hébergés sur GitHub.',
      githubCta: 'Accéder à github.com/calmtechnology-ch',
    },
    footer: {
      tagline: 'Systèmes embarqués, ESP32, IA et logiciels open source.',
      navigation: 'Navigation',
      resources: 'Ressources',
      githubOrg: 'GitHub — calmtechnology-ch',
      builtWith: 'Site statique généré avec Astro',
      version: 'Version 0.1.0.1 — Publication Readiness',
    },
    notFound: {
      title: 'Page introuvable',
      message: 'La page demandée n’existe pas ou a été déplacée.',
      backFr: 'Retour à l’accueil (FR)',
      backEn: 'Back to Home (EN)',
    },
  },
  en: {
    siteName: 'CalmTechnology',
    siteTagline: 'Embedded systems, ESP32, AI, and open-source software',
    skipToContent: 'Skip to main content',
    nav: {
      home: 'Home',
      projects: 'Projects',
      libraries: 'Libraries',
      tools: 'Tools',
      applications: 'Applications',
      experiments: 'Experiments',
      articles: 'Articles',
      about: 'About',
    },
    navAria: 'Primary navigation',
    menuOpen: 'Open navigation menu',
    menuClose: 'Close navigation menu',
    themeToggle: 'Toggle light / dark theme',
    langSwitchLabel: 'Passer en français',
    langSwitchShort: 'FR',
    home: {
      eyebrow: 'Embedded engineering & open source',
      title: 'CalmTechnology',
      lead: 'Embedded systems development, ESP32, Arduino, voice interfaces, engineering tools, and open-source software built for long-term maintainability.',
      ctaProjects: 'Explore projects',
      ctaArticles: 'Read articles',
      ctaGithub: 'GitHub',
      spotlightEyebrow: 'Featured project — Open-source library',
      spotlightLibrariesCta: 'Browse libraries',
      sectionsTitle: 'Catalog domains',
      sectionsSubtitle: 'Libraries, development tools, embedded applications, and technical experiments.',
      featuredProjects: 'Project overview',
      viewAllProjects: 'View all projects',
      latestArticles: 'Latest articles',
      viewAllArticles: 'View all articles',
      noArticles: 'No published articles yet.',
    },
    categories: {
      libraries: {
        title: 'Libraries',
        short: 'Libraries',
        description: 'Reusable C++ libraries and embedded modules for ESP32-S3, digital audio, and voice interfaces.',
      },
      tools: {
        title: 'Development Tools',
        short: 'Tools',
        description: 'Methodological frameworks, technical skills, and project exploration utilities for AI-assisted engineering.',
      },
      applications: {
        title: 'Applications',
        short: 'Applications',
        description: 'Standalone embedded applications for M5Stack CoreS3: voice note-taking, automation, and connected interfaces.',
      },
      experiments: {
        title: 'Experiments',
        short: 'Experiments',
        description: 'Prototypes, local rule engines, and audio test benches exploring new patterns on microcontrollers.',
      },
    },
    projects: {
      title: 'Projects',
      description: 'All public CalmTechnology projects organized by category, target hardware, and technologies.',
      countSingle: 'project',
      countPlural: 'projects',
      allCategories: 'All categories',
      filterByCategory: 'Filter by category',
      hardware: 'Hardware',
      technologies: 'Technologies',
      version: 'Version',
      license: 'License',
      features: 'Key features',
      compatibility: 'Compatibility',
      validation: 'Validation',
      status: 'Status',
      unknown: 'Unverified',
      unspecified: 'Unverified',
      openApp: 'Open application',
      viewOnGithub: 'View on GitHub',
      repoUnavailable: 'Public repository unavailable',
      emptyCategory: 'No public projects in this category yet.',
      statusLabels: {
        active: 'Active',
        prototype: 'Prototype',
        experimental: 'Experimental',
        archived: 'Archived',
        unknown: 'Unverified status',
      },
    },
    articles: {
      title: 'Technical Articles',
      description: 'Architecture notes, embedded guides, ESP32 field notes, and articles on VoiceKit and embedded AI.',
      readMore: 'Read article',
      backToArticles: 'Back to articles',
      publishedOn: 'Published on',
      category: 'Category',
      tags: 'Tags',
      translationAvailable: 'French version available',
      readTranslation: 'Lire en français',
      empty: 'No published English articles yet. Upcoming technical articles are currently in preparation.',
    },
    about: {
      title: 'About CalmTechnology',
      description: 'Overview of the CalmTechnology engineering approach, research areas, and open-source repositories.',
      missionTitle: 'Approach',
      missionBody: [
        'CalmTechnology is an independent technical space dedicated to embedded systems, voice interfaces, software engineering tools, and open-source software.',
        'Projects emphasize technical sobriety, long-term maintainability, transparent architecture, and pragmatic validation on real hardware (notably ESP32-S3 and M5Stack CoreS3).',
      ],
      focusTitle: 'Technical focus',
      focusItems: [
        'ESP32 / ESP32-S3 microcontrollers, Arduino-ESP32, and PlatformIO',
        'Embedded digital audio, local capture, and voice interfaces',
        'Embedded graphical interfaces with LVGL 9 and M5Unified',
        'Methodologies, audit workflows, and AI-assisted engineering skills',
        'Documented, reproducible open-source software',
      ],
      principlesTitle: 'Editorial principles',
      principlesBody:
        'This site is statically generated with Astro, with no backend server, no database, and no advertising trackers. Unverified project metadata (versions, statuses, or non-public repositories) is explicitly omitted or marked as unverified.',
      githubTitle: 'Source code & public repositories',
      githubBody: 'Public CalmTechnology repositories are hosted on GitHub.',
      githubCta: 'Visit github.com/calmtechnology-ch',
    },
    footer: {
      tagline: 'Embedded systems, ESP32, AI, and open-source software.',
      navigation: 'Navigation',
      resources: 'Resources',
      githubOrg: 'GitHub — calmtechnology-ch',
      builtWith: 'Static site built with Astro',
      version: 'Version 0.1.0.1 — Publication Readiness',
    },
    notFound: {
      title: 'Page not found',
      message: 'The requested page does not exist or has been moved.',
      backFr: 'Retour à l’accueil (FR)',
      backEn: 'Back to Home (EN)',
    },
  },
} as const;

export function getTranslations(locale: Locale) {
  return ui[locale];
}

export function getOtherLocale(locale: Locale): Locale {
  return locale === 'fr' ? 'en' : 'fr';
}

export function localizedPath(locale: Locale, subpath: string = ''): string {
  const clean = subpath.replace(/^\/+|\/+$/g, '');
  return clean ? `/${locale}/${clean}/` : `/${locale}/`;
}

export function switchLocalePath(pathname: string, targetLocale: Locale): string {
  const normalized = pathname.startsWith('/') ? pathname : `/${pathname}`;
  const replaced = normalized.replace(/^\/(fr|en)(\/|$)/, `/${targetLocale}$2`);
  if (replaced === normalized) {
    return localizedPath(targetLocale);
  }
  return replaced.endsWith('/') ? replaced : `${replaced}/`;
}

export function formatDate(date: Date, locale: Locale): string {
  return new Intl.DateTimeFormat(locale === 'fr' ? 'fr-CH' : 'en-US', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  }).format(date);
}
