(() => {
  const TRANSLATIONS = {
    en: {
      page_title: 'Marcel Tawamba — Co-Founder & Principal Fintech Engineer',
      skip_to_content: 'Skip to content',
      nav_work: 'Work',
      nav_projects: 'Projects',
      nav_experience: 'Experience',
      nav_stack: 'Stack',
      nav_contact: 'Contact',

      hero_eyebrow: 'Co-Founder & Principal Engineer · Artery & Nuage',
      hero_title_line1: 'Architecting financial infrastructure',
      hero_title_line2: 'that moves money across borders.',
      hero_lead:
        '10+ years designing multi-tenant fintech platforms, high-volume payment rails, double-entry ledgers, secure auth systems (Stytch B2B, TOTP 2FA), and React applications on GCP and AWS. Co-Founder & Principal Engineer at Artery and Nuage Money — previously Senior Software Engineer at Apex Fintech Solutions, Prosper Marketplace, and Goldman Sachs.',
      hero_cta_primary: 'Explore Flagship Work',
      metric_exp_label: 'Experience',
      metric_exp_value: '10+ Years',
      metric_path_label: 'Path',
      metric_lang_label: 'Languages',
      portrait_role: 'Principal Engineer · Fintech & Rails',

      work_kicker: '01 · Flagship Platforms',
      work_title: 'Production payment infrastructure I build & lead.',
      work_sub:
        'From double-entry settlement ledgers and bank reconciliation to multi-currency consumer wallets and developer sandboxes.',
      badge_featured: 'Flagship',
      artery_meta: 'Co-Founder & Lead Engineer · B2B Payment Rails',
      artery_desc:
        'Payment infrastructure connecting global platforms to local cash, card, and bank-app rails — settled to USD/USDC via a single integration. Engineered end-to-end: append-only double-entry ledger, automated SFTP/bank reconciliation, Stytch B2B auth with TOTP 2FA step-up, HMAC-signed webhooks, scoped API keys, self-serve partner sandbox, published MCP server (@artery-money/mcp), and staff operations console.',
      nuage_meta: 'Co-Founder & Head of Engineering · Global Money Account',
      nuage_desc:
        'Global money account to send, receive, and hold dollars across 100+ countries — combining USD/EUR accounts, USDC rails, local currency on/off-ramps, and a multi-currency React wallet backed by custom APIs.',
      jano_meta: 'Principal Engineer · Cross-Border Remittance',
      jano_desc:
        'Cross-border remittance platform and operations console built for reliable multi-currency settlements, KYC/compliance workflows, and real-time partner integrations.',
      badge_bip: 'Build in Public',
      cryptotrust_meta: 'Creator & Principal Architect · Zero-Custody Estate Workflow',
      cryptotrust_desc:
        'White-labeled B2B2C workflow portal bridging legal estate trusts with non-custodial 2-of-3 Safe multi-sig vaults. Built with Go (chi, pgx/v5, sqlc, go-ethereum, fpdf, stripe-go/v81) and React/TypeScript: active zero-custody HTTP secret-scanner middleware blocking BIP-39 mnemonics and private keys before Postgres, browser-side Web Crypto AES-256-GCM hint encryption, server-verified EIP-191 signer proofs & annual check-ins, SHA-256 Exhibit A / Sovereign Recovery Kit PDFs, and tamper-evident CSV/JSON audit exports.',

      projects_kicker: '02 · Open Source & Experiments',
      projects_title: 'Selected Engineering Projects',
      projects_sub:
        'Explorations across smart contracts, agentic AI workflows, gRPC services, mobile apps, and full-stack tooling.',
      filter_all: 'All',
      filter_ai: 'AI & ML',
      filter_web3: 'Web3 & Systems',
      filter_apps: 'Apps',
      proj_artery_mcp_desc:
        "Public Model Context Protocol server (@artery-money/mcp) connecting AI coding assistants to Artery's B2B payments API & sandbox simulations, with hard registration-time exclusions on withdrawals and wallet revocation.",
      proj_cryptotrust_desc:
        'Zero-custody B2B2C crypto estate-planning portal in Go and React featuring active BIP-39/private-key HTTP rejection middleware, browser AES-256-GCM encrypted location hints, EIP-191 verified 2-of-3 Safe vaults, annual check-ins, and SHA-256 Exhibit A / Recovery Kit PDFs.',
      proj_bounties_desc:
        'Full-stack dApp demonstrating the end-to-end smart contract lifecycle: creating bounties, funding escrow, submitting and approving collateral, and releasing rewards.',
      proj_langgraph_desc:
        'Collection of stateful LangGraph agent workflows and multi-step orchestration patterns built across real-world AI use cases.',
      proj_challenge_desc:
        'Full-stack React and Python FastAPI app generating difficulty-calibrated coding challenges and reference solutions via the OpenAI API.',
      proj_hf_desc:
        'Pipeline fine-tuning a pre-trained Hugging Face transformer model for text classification on custom labeled datasets.',
      proj_silk_desc:
        'TypeScript web application exploring strongly typed gRPC service contracts and high-efficiency RPC communication.',
      proj_reading_desc:
        'Android mobile application built with React Native and Appwrite featuring user authentication, profiles, and book library management.',
      proj_blog_desc:
        'Personal Django publishing app sharing reflections and stories from the journey of fatherhood.',

      exp_kicker: '03 · Career Timeline',
      exp_title: 'Experience',
      exp_sub:
        'A decade building regulated financial systems, cloud data pipelines, and cross-border payment products.',
      exp_apex_date: 'Mar 2026 – Nov 2026',
      exp_apex_role: 'Senior Software Engineer',
      exp_apex_b1:
        'Led multi-tenancy enablement on the wealth platform, architecting isolated tenant environments, access boundaries, and configurable workflows.',
      exp_apex_b2:
        'Engineered core accounts onboarding services, identity management, and authentication routing across distributed wealth management applications.',
      exp_apex_b3:
        'Implemented and optimized live market data ingestion and streaming pipelines to deliver real-time financial data at low latency.',
      exp_nuage_date: 'May 2025 – Present',
      exp_nuage_role: 'Co-Founder & Principal Engineer',
      exp_nuage_b1:
        'Architected Artery (B2B payment rails) end-to-end with NestJS, TypeScript, Prisma, PostgreSQL, and React/Vite: append-only double-entry ledger, UTC FX & settlement engine, automated SFTP/bank reconciliation, Worklist workflows, and CSV/XLSX/PDF statements.',
      exp_nuage_b2:
        'Engineered auth & security layers: Stytch B2B passwordless Magic Links with org-scoped RBAC, TOTP 2FA step-up enforcement for sensitive ops, HMAC-SHA256 webhooks with retries, scoped SHA-256 API keys with rate-limiting, and Laravel Sanctum/Passport.',
      exp_nuage_b3:
        "Integrated custody & fiat/stablecoin on/off-ramps (Blockradar, Circle, Fireblocks, VALR, EasyPay, Flutterwave, Startbutton, Korapay, Yellowcard, Fincra, Toupesu) plus Nuage's Local Rails API and EN/FR i18next wallet flows.",
      exp_nuage_b4:
        'Built event-driven ingestion via Redis Scheduler & Queue, containerized CI/CD deploys (Docker & GitHub Actions), and led App Store/Play Store releases.',
      exp_nuage_b5:
        'Published @artery-money/mcp on npm — a local stdio Model Context Protocol (MCP) server exposing 17 scoped read, PIN lifecycle, and sandbox simulation tools for AI coding assistants while hard-excluding withdrawal execution and wallet revocation.',
      exp_ct_date: 'Dec 2026 – Present',
      exp_ct_role: 'Creator & Principal Architect',
      exp_ct_b1:
        'Designed a zero-custody Go (chi, pgx/v5, sqlc, go-ethereum) & React B2B2C estate-planning portal with global secret-scanner middleware blocking BIP-39 phrases/private keys, tenant-isolated 11-table PostgreSQL schema, append-only audit triggers, and client-side Web Crypto AES-256-GCM hint encryption.',
      exp_ct_b2:
        'Shipped Grantor-Majority 2-of-3 Safe v1.4.1 wizard with server-verified EIP-191 signer proofs, annual check-in challenges & overdue sweep, pure-Go SHA-256 PDF legal exhibits (Exhibit A, Letter of Instruction, Sovereign Recovery Kit), tamper-evident CSV/JSON exports, feature-flagged stripe-go/v81 billing, and distroless Cloud Run packaging.',
      exp_prosper_date: 'Jul 2019 – May 2025',
      exp_prosper_role: 'Senior Fullstack Software Engineer',
      exp_prosper_b1:
        'Architected and scaled core backend microservices using Java (Spring Boot) and Python (FastAPI, Django) supporting millions of users and transactions.',
      exp_prosper_b2:
        'Engineered high-volume GCP Dataflow (Apache Beam) pipelines validating TransUnion and Experian credit bureau data for automated credit decisioning.',
      exp_prosper_b3:
        'Led migration of legacy microservices to modern Spring Boot and Kotlin frameworks, improving stability, performance, and developer velocity.',
      exp_prosper_b4:
        'Designed a scalable GraphQL API with Apollo Federation for the HELOC product and mentored engineers on reliability and code quality.',
      exp_gs_date: 'Jan 2016 – Jul 2019',
      exp_gs_role: 'Software Engineer (Risk / Reporting Tech)',
      exp_gs_b1:
        'Liquidity Risk Platform: automated data compilation and institutional risk reporting pipelines, improving accuracy and efficiency.',
      exp_gs_b2:
        'Compliance Disclosure Platform: built a responsive Web Disclosure Funnel handling sensitive financial and regulatory reporting workflows.',
      exp_boeing_date: 'Jun – Sep 2015',
      exp_boeing_role: 'EO&T Application Development Intern',
      exp_boeing_b1:
        'Executed SQL data queries and comprehensive data cleansing across enterprise databases.',
      exp_boeing_b2:
        'Built Python and shell scripting microservices for storage management and automated system reporting.',
      exp_google_date: 'Jun – Sep 2014',
      exp_google_role: 'Software Engineering Practicum Intern',
      exp_google_b1: 'Designed and developed Ad Exchange UI components with Angular Dart.',

      stack_kicker: '04 · Capabilities & Background',
      stack_title: 'Craft, Education & Languages',
      stack_heading: 'Core Domains & Stack',
      stack_languages: 'Languages',
      stack_backend: 'Backend, Rails & Auth',
      stack_frontend: 'Frontend & Mobile',
      stack_cloud: 'Cloud, Data & Pipelines',
      stack_ai: 'AI, Agents & Web3',
      edu_heading: 'Education',
      edu_degree: 'B.S. in Computer Engineering (Cum Laude)',
      edu_honors: 'CABE Award Recipient 2016',
      edu_gpa: 'GPA 3.6 · Major GPA 3.8',
      lang_heading: 'Languages',
      lang_en: 'English',
      lang_en_level: 'Bilingual',
      lang_fr: 'French',
      lang_fr_level: 'Fluent',
      lang_es: 'Spanish',
      lang_es_level: 'Intermediate',
      lang_toggle_cta: 'Lire cette page en français →',

      cta_kicker: "Let's Connect",
      cta_title: 'Building payment rails, fintech products, or resilient distributed systems?',
      cta_sub:
        'Always glad to swap notes on ledger design, cross-border reconciliation, and engineering leadership.',
      cta_linkedin: 'Connect on LinkedIn',
      cta_github: 'Follow on GitHub',
      cta_youtube: 'Watch on YouTube',
      footer_note: 'Crafted with precision.',
      footer_archive: 'ML Lab',
    },
    fr: {
      page_title: 'Marcel Tawamba — Co-Fondateur & Principal Engineer Fintech',
      skip_to_content: 'Aller au contenu',
      nav_work: 'Plateformes',
      nav_projects: 'Projets',
      nav_experience: 'Parcours',
      nav_stack: 'Stack',
      nav_contact: 'Contact',

      hero_eyebrow: 'Co-Fondateur & Principal Engineer · Artery & Nuage',
      hero_title_line1: 'Concevoir les infrastructures financières',
      hero_title_line2: 'qui font circuler l’argent sans frontières.',
      hero_lead:
        'Plus de 10 ans d’expérience dans la conception de plateformes fintech multi-tenant, rails de paiement à fort volume, grands livres en partie double, authentification sécurisée (Stytch B2B, TOTP 2FA) et applications React sur GCP et AWS. Co-Fondateur & Principal Engineer chez Artery et Nuage Money — ex Senior Software Engineer chez Apex Fintech Solutions, Prosper Marketplace et Goldman Sachs.',
      hero_cta_primary: 'Découvrir mes réalisations',
      metric_exp_label: 'Expérience',
      metric_exp_value: '10+ Ans',
      metric_path_label: 'Parcours',
      metric_lang_label: 'Langues',
      portrait_role: 'Principal Engineer · Fintech & Rails',

      work_kicker: '01 · Plateformes Phares',
      work_title: 'Infrastructures de paiement en production que je conçois et dirige.',
      work_sub:
        'Des grands livres de règlement en partie double et réconciliation bancaire aux portefeuilles multi-devises et sandboxes développeurs.',
      badge_featured: 'Phare',
      artery_meta: 'Co-Fondateur & Lead Engineer · Rails de paiement B2B',
      artery_desc:
        'Infrastructure de paiement reliant les plateformes mondiales aux rails locaux cash, carte et banque mobile — réglée en USD/USDC via une seule intégration. Conçue de bout en bout : grand livre append-only en partie double, réconciliation SFTP/bancaire automatisée, authentification Stytch B2B avec 2FA TOTP, webhooks HMAC signés, clés API scopées, sandbox partenaire, serveur MCP publié (@artery-money/mcp) et console opérations.',
      nuage_meta: 'Co-Fondateur & Head of Engineering · Compte mondial',
      nuage_desc:
        'Compte financier mondial pour envoyer, recevoir et détenir des dollars dans plus de 100 pays — associant comptes USD/EUR, rails USDC, passerelles en monnaie locale et portefeuille React multi-devises.',
      jano_meta: 'Principal Engineer · Transferts internationaux',
      jano_desc:
        'Plateforme de transfert transfrontalier et console opérationnelle conçues pour des règlements multi-devises fiables, des flux KYC/conformité et des intégrations partenaires en temps réel.',
      badge_bip: 'Build in Public',
      cryptotrust_meta: 'Créateur & Principal Architect · Workflows successoraux zéro-custody',
      cryptotrust_desc:
        'Portail B2B2C en marque blanche reliant les trusts successoraux juridiques aux coffres multi-sig Safe 2-of-3 non-custodiaux. Conçu avec Go (chi, pgx/v5, sqlc, go-ethereum, fpdf, stripe-go/v81) et React/TypeScript : middleware HTTP secret-scanner bloquant phrases BIP-39 et clés privées avant Postgres, chiffrement navigateur Web Crypto AES-256-GCM, preuves EIP-191 & check-ins annuels vérifiés côté serveur, PDF Exhibit A / Sovereign Recovery Kit hachés en SHA-256 et exports d’audit CSV/JSON.',

      projects_kicker: '02 · Open Source & Expérimentations',
      projects_title: 'Projets d’ingénierie sélectionnés',
      projects_sub:
        'Explorations autour des smart contracts, workflows d’agents IA, services gRPC, applications mobiles et outils full-stack.',
      filter_all: 'Tous',
      filter_ai: 'IA & ML',
      filter_web3: 'Web3 & Systèmes',
      filter_apps: 'Apps',
      proj_artery_mcp_desc:
        "Serveur Model Context Protocol public (@artery-money/mcp) reliant les assistants IA à l’API B2B Artery et aux simulations sandbox, avec exclusion stricte des retraits et de la révocation de wallets dès l’enregistrement.",
      proj_cryptotrust_desc:
        'Portail B2B2C de planification successorale crypto zéro-custody en Go et React avec middleware bloquant BIP-39/clés privées, indices chiffrés AES-256-GCM côté navigateur, coffres Safe 2-of-3 vérifiés par EIP-191, check-ins annuels et PDF Exhibit A / Recovery Kit hachés SHA-256.',
      proj_bounties_desc:
        'Application décentralisée full-stack illustrant tout le cycle de vie d’un smart contract : création, financement en séquestre, dépôt/validation de livrables et libération des récompenses.',
      proj_langgraph_desc:
        'Collection de workflows d’agents LangGraph à états et de schémas d’orchestration multi-étapes conçus pour des cas d’usage IA concrets.',
      proj_challenge_desc:
        'Application full-stack React et Python FastAPI générant des défis de code calibrés par niveau et leurs solutions via l’API OpenAI.',
      proj_hf_desc:
        'Pipeline de fine-tuning d’un modèle transformeur Hugging Face pré-entraîné pour la classification de texte sur des jeux de données personnalisés.',
      proj_silk_desc:
        'Application web TypeScript explorant les contrats de service gRPC fortement typés et la communication RPC haute performance.',
      proj_reading_desc:
        'Application mobile Android en React Native et Appwrite intégrant l’authentification, les profils utilisateurs et la gestion de bibliothèque.',
      proj_blog_desc:
        'Blog personnel développé avec Django partageant récits et réflexions sur l’expérience de la paternité.',

      exp_kicker: '03 · Parcours Professionnel',
      exp_title: 'Expérience',
      exp_sub:
        'Une décennie à bâtir des systèmes financiers régulés, des pipelines cloud et des produits de paiement internationaux.',
      exp_apex_date: 'Mar 2026 – Nov 2026',
      exp_apex_role: 'Senior Software Engineer',
      exp_apex_b1:
        'Pilotage de l’activation multi-tenant sur la plateforme de gestion de patrimoine : environnements isolés, frontières d’accès et workflows configurables.',
      exp_apex_b2:
        'Conception des services d’onboarding de comptes, gestion d’identité et routage d’authentification au sein d’applications distribuées.',
      exp_apex_b3:
        'Mise en place et optimisation des pipelines d’ingestion et de streaming de données de marché en temps réel à faible latence.',
      exp_nuage_date: 'Mai 2025 – Présent',
      exp_nuage_role: 'Co-Fondateur & Principal Engineer',
      exp_nuage_b1:
        'Architecture complète d’Artery (rails B2B) avec NestJS, TypeScript, Prisma, PostgreSQL et React/Vite : grand livre append-only en partie double, moteur FX/règlement UTC, réconciliation SFTP/bancaire automatisée, Worklist et relevés CSV/XLSX/PDF.',
      exp_nuage_b2:
        'Conception des couches auth & sécurité : Magic Links Stytch B2B avec RBAC par organisation, 2FA TOTP step-up pour les actions sensibles, webhooks HMAC-SHA256 avec retries, clés API SHA-256 scopées avec rate-limiting et Laravel Sanctum/Passport.',
      exp_nuage_b3:
        'Intégration des APIs de custody et on/off-ramp fiat/stablecoins (Blockradar, Circle, Fireblocks, VALR, EasyPay, Flutterwave, Startbutton, Korapay, Yellowcard, Fincra, Toupesu), API Local Rails et portefeuille EN/FR i18next.',
      exp_nuage_b4:
        'Pipelines événementiels via Redis Scheduler & Queue, déploiements CI/CD conteneurisés (Docker & GitHub Actions) et pilotage des releases App Store / Play Store.',
      exp_nuage_b5:
        'Publication de @artery-money/mcp sur npm — serveur Model Context Protocol (MCP) local en stdio exposant 17 outils scopés (lecture, cycle de vie PIN et simulations sandbox) aux assistants IA tout en excluant strictement les retraits et la révocation de wallets.',
      exp_ct_date: 'Déc 2026 – Présent',
      exp_ct_role: 'Créateur & Principal Architect',
      exp_ct_b1:
        'Conception d’un portail B2B2C de planification successorale zéro-custody en Go (chi, pgx/v5, sqlc, go-ethereum) & React : middleware secret-scanner bloquant phrases BIP-39/clés privées, schéma PostgreSQL 11 tables isolé par tenant, trigger d’audit append-only et chiffrement client Web Crypto AES-256-GCM.',
      exp_ct_b2:
        'Livraison de l’assistant Safe v1.4.1 2-of-3 (Grantor-Majority) avec preuves EIP-191 vérifiées côté serveur, check-ins annuels et sweep d’échéances, moteur PDF Go SHA-256 (Exhibit A, Lettre d’instruction, Sovereign Recovery Kit), exports CSV/JSON, facturation stripe-go/v81 sous feature flag et image distroless Cloud Run.',
      exp_prosper_date: 'Juil 2019 – Mai 2025',
      exp_prosper_role: 'Senior Fullstack Software Engineer',
      exp_prosper_b1:
        'Architecture et montée en charge de microservices backend Java (Spring Boot) et Python (FastAPI, Django) servant des millions d’utilisateurs et transactions.',
      exp_prosper_b2:
        'Pipelines GCP Dataflow (Apache Beam) à fort volume validant les données des bureaux de crédit TransUnion et Experian pour la décision automatisée.',
      exp_prosper_b3:
        'Migration de microservices legacy vers Spring Boot et Kotlin modernes, améliorant stabilité, performances et vélocité d’équipe.',
      exp_prosper_b4:
        'Conception d’une API GraphQL évolutive avec Apollo Federation pour le produit HELOC et mentorat d’ingénieurs sur la fiabilité.',
      exp_gs_date: 'Jan 2016 – Juil 2019',
      exp_gs_role: 'Software Engineer (Risk / Reporting Tech)',
      exp_gs_b1:
        'Plateforme Liquidity Risk : automatisation de la compilation de données et du reporting de risque institutionnel.',
      exp_gs_b2:
        'Plateforme Compliance Disclosure : développement d’un tunnel web responsive pour les déclarations financières et réglementaires sensibles.',
      exp_boeing_date: 'Juin – Sep 2015',
      exp_boeing_role: 'Stagiaire Développement Applicatif EO&T',
      exp_boeing_b1:
        'Requêtes SQL et nettoyage approfondi de données sur des bases d’entreprise.',
      exp_boeing_b2:
        'Microservices Python et shell pour la gestion du stockage et le reporting automatisé.',
      exp_google_date: 'Juin – Sep 2014',
      exp_google_role: 'Stagiaire Practicum Génie Logiciel',
      exp_google_b1: 'Conception et développement de composants UI Ad Exchange avec Angular Dart.',

      stack_kicker: '04 · Compétences & Formation',
      stack_title: 'Savoir-faire, Formation & Langues',
      stack_heading: 'Domaines & Stack Principaux',
      stack_languages: 'Langages',
      stack_backend: 'Backend, Rails & Auth',
      stack_frontend: 'Frontend & Mobile',
      stack_cloud: 'Cloud, Données & Pipelines',
      stack_ai: 'IA, Agents & Web3',
      edu_heading: 'Formation',
      edu_degree: 'B.S. en Génie Informatique (Cum Laude)',
      edu_honors: 'Lauréat du prix CABE 2016',
      edu_gpa: 'GPA 3,6 · Major GPA 3,8',
      lang_heading: 'Langues',
      lang_en: 'Anglais',
      lang_en_level: 'Bilingue',
      lang_fr: 'Français',
      lang_fr_level: 'Courant',
      lang_es: 'Espagnol',
      lang_es_level: 'Intermédiaire',
      lang_toggle_cta: 'View this page in English →',

      cta_kicker: 'Échangeons',
      cta_title: 'Vous construisez des rails de paiement, des produits fintech ou des systèmes distribués ?',
      cta_sub:
        'Toujours ravi d’échanger autour des grands livres financiers, de la réconciliation transfrontalière et du leadership technique.',
      cta_linkedin: 'Me contacter sur LinkedIn',
      cta_github: 'Suivre sur GitHub',
      cta_youtube: 'Voir sur YouTube',
      footer_note: 'Conçu avec rigueur.',
      footer_archive: 'Labo ML',
    },
  };

  const root = document.documentElement;
  const themeToggle = document.getElementById('theme-toggle');
  const langButtons = document.querySelectorAll('.lang-btn');
  const inlineLangToggle = document.getElementById('inline-lang-toggle');
  const menuToggle = document.getElementById('menu-toggle');
  const mobileNav = document.getElementById('mobile-nav');
  const filterButtons = document.querySelectorAll('.filter-btn');
  const projectCards = document.querySelectorAll('.project-card');
  const yearEl = document.getElementById('current-year');

  if (yearEl) {
    yearEl.textContent = String(new Date().getFullYear());
  }

  /* Theme */
  function syncThemeMeta(theme) {
    const meta = document.querySelector('meta[name="theme-color"]');
    if (meta) {
      meta.setAttribute('content', theme === 'light' ? '#F8F6F1' : '#090A0D');
    }
    if (themeToggle) {
      themeToggle.setAttribute('aria-pressed', theme === 'light' ? 'true' : 'false');
      themeToggle.setAttribute(
        'aria-label',
        theme === 'light' ? 'Switch to dark theme' : 'Switch to light theme'
      );
    }
  }

  const initialTheme = root.getAttribute('data-theme') === 'light' ? 'light' : 'dark';
  syncThemeMeta(initialTheme);

  if (themeToggle) {
    themeToggle.addEventListener('click', () => {
      const next = root.getAttribute('data-theme') === 'light' ? 'dark' : 'light';
      root.setAttribute('data-theme', next);
      syncThemeMeta(next);
      try {
        localStorage.setItem('mt-theme', next);
      } catch (e) {}
    });
  }

  /* Language */
  let currentLang = 'en';
  try {
    const savedLang = localStorage.getItem('mt-lang');
    if (savedLang === 'fr' || savedLang === 'en') currentLang = savedLang;
  } catch (e) {}

  function applyLanguage(lang) {
    const dict = TRANSLATIONS[lang] || TRANSLATIONS.en;
    currentLang = lang;
    root.setAttribute('lang', lang);
    document.title = dict.page_title;

    document.querySelectorAll('[data-i18n]').forEach((el) => {
      const key = el.getAttribute('data-i18n');
      if (dict[key]) {
        el.textContent = dict[key];
      }
    });

    langButtons.forEach((btn) => {
      const active = btn.getAttribute('data-lang') === lang;
      btn.classList.toggle('is-active', active);
      btn.setAttribute('aria-pressed', active ? 'true' : 'false');
    });

    try {
      localStorage.setItem('mt-lang', lang);
    } catch (e) {}
  }

  applyLanguage(currentLang);

  langButtons.forEach((btn) => {
    btn.addEventListener('click', () => {
      applyLanguage(btn.getAttribute('data-lang'));
    });
  });

  if (inlineLangToggle) {
    inlineLangToggle.addEventListener('click', () => {
      applyLanguage(currentLang === 'en' ? 'fr' : 'en');
    });
  }

  /* Mobile Nav */
  function setMenuOpen(open) {
    if (!menuToggle || !mobileNav) return;
    menuToggle.setAttribute('aria-expanded', open ? 'true' : 'false');
    menuToggle.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
    mobileNav.hidden = !open;
  }

  if (menuToggle && mobileNav) {
    menuToggle.addEventListener('click', () => {
      setMenuOpen(mobileNav.hidden);
    });

    mobileNav.querySelectorAll('a').forEach((link) => {
      link.addEventListener('click', () => setMenuOpen(false));
    });

    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && !mobileNav.hidden) {
        setMenuOpen(false);
        menuToggle.focus();
      }
    });
  }

  /* Project Filters */
  filterButtons.forEach((btn) => {
    btn.addEventListener('click', () => {
      const filter = btn.getAttribute('data-filter');
      filterButtons.forEach((b) => {
        const active = b === btn;
        b.classList.toggle('is-active', active);
        b.setAttribute('aria-pressed', active ? 'true' : 'false');
      });

      projectCards.forEach((card) => {
        const match = filter === 'all' || card.getAttribute('data-category') === filter;
        card.classList.toggle('is-hidden', !match);
        if (match) card.classList.add('is-visible');
      });
    });
  });

  /* Reveal on Scroll */
  const revealEls = document.querySelectorAll('.reveal');
  const reducedMotion = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  if (reducedMotion || !('IntersectionObserver' in window)) {
    revealEls.forEach((el) => el.classList.add('is-visible'));
  } else {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.02, rootMargin: '0px 0px -12px 0px' }
    );
    revealEls.forEach((el) => observer.observe(el));

    // Safety sweep: ensure anything at/above the viewport fold is visible after load
    setTimeout(() => {
      const vh = window.innerHeight || document.documentElement.clientHeight || 900;
      revealEls.forEach((el) => {
        if (el.classList.contains('is-visible')) return;
        const rect = el.getBoundingClientRect();
        if (rect.top < vh + 80) {
          el.classList.add('is-visible');
          observer.unobserve(el);
        }
      });
    }, 1200);
  }

  /* Active Nav Highlight */
  const navLinks = document.querySelectorAll('.nav-links a');
  const sections = ['work', 'projects', 'experience', 'stack', 'contact']
    .map((id) => document.getElementById(id))
    .filter(Boolean);

  if ('IntersectionObserver' in window && sections.length) {
    const navObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          const id = entry.target.getAttribute('id');
          navLinks.forEach((link) => {
            link.classList.toggle('is-active', link.getAttribute('href') === `#${id}`);
          });
        });
      },
      { rootMargin: '-40% 0px -50% 0px', threshold: 0 }
    );
    sections.forEach((section) => navObserver.observe(section));
  }
})();
