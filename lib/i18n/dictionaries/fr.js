// French UI strings. Mirrors en.js key for key.

const fr = {
  meta: {
    title: 'THODZ | Studio d’ingénierie full-stack en Algérie',
    template: '%s | THODZ',
    description: 'Studio d’ingénierie full-stack à Alger : web, mobile, desktop, DevOps et IA, conçus et opérés par une seule équipe. À distance, en FR, EN et AR.',
    ogDescription: 'Un seul partenaire technique. Tous les systèmes dont vous avez besoin.',
    orgDescription:
      'Studio d’ingénierie full-stack : web, mobile, desktop, DevOps, sécurité, IA/ML, automatisation, UI/UX et conseil technique.',
  },

  nav: {
    problems: 'Ce que nous résolvons',
    services: 'Services',
    blog: 'Écrits',
    work: 'Réalisations',
    howItRuns: 'Comment ça se passe',
    pricing: 'Tarifs',
    faq: 'FAQ',
    about: 'À propos',
    bookCall: 'Réserver un appel',
    startProject: 'Lancer un projet',
    openMenu: 'Ouvrir le menu',
    closeMenu: 'Fermer le menu',
    theme: {
      system: 'Thème : selon votre navigateur',
      light: 'Thème : clair',
      dark: 'Thème : sombre',
    },
    languageAuto: 'Automatique',
    languageAutoHint: 'Selon le navigateur',
    languageLabel: 'Langue',
    skip: 'Aller au contenu',
    mainLabel: 'Navigation principale',
    home: 'THODZ SOLUTIONS, accueil',
    letsTalk: 'Parlons-en',
    switchToLight: 'Passer au thème clair',
    switchToDark: 'Passer au thème sombre',
  },

  footer: {
    blurb:
      'Un studio d’ingénierie full-stack. Des systèmes web, mobiles, desktop et d’infrastructure, construits et opérés par une seule équipe responsable.',
    locale: 'Alger, Algérie (UTC+1) · travail à distance',
    company: 'Entreprise',
    contact: 'Contact',
    elsewhere: 'Ailleurs',
    rights: 'Tous droits réservés.',
    privacy: 'Confidentialité',
    terms: 'Conditions',
    brandLine:
      'Un studio d’ingénierie full-stack : web, mobile, desktop et infrastructure, conçus et opérés par une seule équipe responsable.',
    place: 'Alger, Algérie (UTC+1), travail à distance.',
    site: 'Site',
    follow: 'Suivre THODZ',
  },

  engagementCard: {
    scoped: 'Chiffré par projet',
    placeholderFlag: 'exemple',
    bestFor: 'Idéal pour',
    billing: 'Facturation',
    includes: 'Inclus',
  },

  notFound: {
    title: 'Page introuvable',
    body: 'La page demandée n’existe pas, ou a été déplacée.',
    home: 'Retour à l’accueil',
    work: 'Voir nos réalisations',
  },

  homePage: {
    metaTitle: 'Entreprise de développement logiciel sur mesure | THODZ',
    metaDescription:
      'Développement logiciel sur mesure depuis l’Algérie : web, mobile, desktop et cloud pour des clients du monde entier. Dès 200 $. Réservez un appel gratuit.',
    hero: {
      title: 'Développement logiciel sur mesure pour votre activité',
      lead: 'Web, mobile, desktop et cloud, par une entreprise de développement logiciel basée en Algérie.',
      book: 'Réserver un appel découverte',
      see: 'Voir les réalisations',
      markLabel: 'Le logo THODZ : trois barres sur une tuile carrée. Pointez une barre, elle s’élève.',
      facts: [
        { label: 'Création', value: '2022' },
        { label: 'Équipe', value: '7 à 10' },
        { label: 'Fuseau horaire', value: 'UTC+1' },
      ],
    },
    expertise: {
      title: 'Ce que nous développons',
      learnMore: 'En savoir plus : {label}',
      items: {
        web: { label: 'Plateformes web et SaaS', line: 'Des SaaS comme THODZ Builder, des boutiques en ligne, des showrooms et des tableaux de bord.', alt: 'Le tableau de bord THODZ Builder avec les sites d’un client, brouillons et publiés' },
        desktop: { label: 'Logiciels de bureau', line: 'Applications métier pour Windows, et outils en Rust.', alt: 'Disponibilités en direct dans l’application de location de voitures' },
        mobile: { label: 'Applications mobiles', line: 'Flutter : un seul code pour iOS et Android, comme pour SahaFood.', alt: 'Deux écrans de l’application Flutter SahaFood : les restaurants proches et la carte d’un restaurant' },
        cloud: { label: 'Cloud et DevOps', line: 'Docker et CI/CD, déployés sur AWS, Cloudflare, un VPS ou vos propres serveurs.', alt: 'Schéma : un push lance la CI/CD, construit une image Docker et déploie sur AWS, Cloudflare ou un VPS, avec supervision, réplication et sauvegardes' },
        security: { label: 'Sécurité', line: 'Audits et durcissement, par l’équipe qui a construit le scanner SMART-HUNTER.', alt: 'SMART-HUNTER : reconnaissance, prédiction des vulnérabilités par machine learning et scan automatisé dans un seul terminal' },
        ai: { label: 'IA et automatisation', line: 'Détection de cartes d’identité, triage des patients par IA, et des posts publiés sur huit plateformes depuis un seul calendrier.', alt: 'Notre calendrier de publication sur social.thodz.com, avec des posts programmés sur des canaux regroupés par format' },
        media: { label: 'Design, vidéo et voix', line: 'Interfaces, montages publicitaires, voix off en arabe et en anglais.', alt: 'Le site démo Destruk-Auto : enlèvement d’épave gratuit en Île-de-France, avec un bouton d’appel' },
      },
    },
    work: {
      title: 'Projets sélectionnés',
      all: 'Toutes les études de cas',
      read: 'Lire l’étude de cas {name}',
      more: 'Autres projets',
      items: {
        'thodz-drop': { line: 'Notre application Windows qui convertit les fichiers pendant le glisser : glisser, Alt, déposer sur un format.', sector: 'Utilitaires', platform: 'Desktop', alts: ['La page d’accueil de drop.thodz.com avec une fenêtre de fichiers pour essayer la roue'] },
        'djalil-location': { line: 'Le tableau de bord d’une agence de location de voitures : flotte, réservations et disponibilités, hors ligne.', sector: 'Location', platform: 'Desktop', alts: ['Le tableau de bord Djalil Location : compteurs de flotte, réservations à venir et départs du jour'] },
        'ability-beyond-disability': { line: 'Un site bilingue arabe et anglais pour les talents des personnes handicapées en Algérie.', sector: 'Impact social', platform: 'Web', alts: ['La page d’accueil d’Ability Beyond Disability'] },
        'little-hafiz': { line: 'Une application Flutter qui aide enfants et adultes à mémoriser le Coran, verset par verset.', sector: 'EdTech', platform: 'Mobile', alts: ['Le parcours de mémorisation de Little Hafiz', 'L’écran d’accueil de Little Hafiz'] },
        sahafood: { line: 'Une seule application Flutter pour clients, chefs et livreurs, sur une API NestJS et PostgreSQL.', sector: 'Foodtech', platform: 'Mobile', alts: ['Les restaurants sur l’écran d’accueil de SahaFood', 'La carte d’un restaurant dans SahaFood'] },
        tradevirtual: { line: 'S’entraîner au trading crypto avec des fonds simulés, des cours en direct et un classement.', sector: 'Fintech', platform: 'Web', alts: ['Passer un ordre dans TradeVirtual'] },
      },
      moreItems: {
        'smart-hunter': { sector: 'Cybersécurité', platform: 'IA/ML' },
        'thodz-builder': { sector: 'SaaS', platform: 'Web' },
        'sadjia-ceram': { sector: 'Commerce', platform: 'Web' },
        'logistics-dashboard': { sector: 'Logistique', platform: 'Desktop' },
        'destrukauto': { sector: 'Automobile', platform: 'Web' },
        'social-publishing': { sector: 'Marketing', platform: 'Automatisation' },
        'thodz-social': { name: 'THODZ Social', sector: 'Réseau social', platform: 'Web' },
        'dentidz-dental-booking': { sector: 'Santé', platform: 'SaaS' },
        'education-centre-management': { sector: 'Éducation', platform: 'Web' },
        'surgeon-digital-clinic': { sector: 'Santé', platform: 'Web' },
        'id-verification-pipeline': { sector: 'Vision par ordinateur', platform: 'IA/ML' },
        'chronic-disease-monitoring': { sector: 'E-santé', platform: 'Web' },
        'onyxia-jewelry': { sector: 'Commerce', platform: 'Web' },
        sotex: { sector: 'Commerce', platform: 'Web' },
        gensior: { sector: 'Santé', platform: 'Web' },
        focuslock: { sector: 'Productivité', platform: 'Desktop' },
      },
    },
    openSource: {
      title: 'Open source sur pub.dev',
      lead: 'Des packages Flutter et Dart publiés par notre éditeur vérifié, thodz.com.',
      all: 'Tous les packages sur pub.dev',
      tabsLabel: 'Groupes de packages',
      points: 'pub points, {date}',
      groups: { ui: 'Interface Flutter', tools: 'Outils de développement', reliability: 'Fiabilité' },
    },
    statement: {
      label: 'Nos conditions',
      text: 'L’hébergement, les domaines et les comptes sont à vous. Nous répondons dans l’heure en heures ouvrées, et le premier mois de support est offert.',
    },
    engage: { title: 'Quatre façons de travailler avec nous', from: 'Projets à partir de', price: '{n} $' },
    team: {
      title: 'Les personnes sur votre projet',
      label: 'Équipe',
      prev: 'Personne précédente',
      next: 'Personne suivante',
      photoToCome: 'Photo à venir',
      linkedin: '{name} sur LinkedIn',
      count: '{n} sur {total} : {name}',
    },
    faq: { title: 'Questions fréquentes' },
    contact: {
      title: 'Dites-nous ce que vous voulez faire développer',
      book: 'Réserver un appel découverte',
    },
  },

  servicesPage: {
    book: 'Réserver un appel découverte',
  },

  aboutPage: {
    metaTitle: 'À propos : studio de développement logiciel à Alger',
    metaDescription:
      'THODZ SOLUTIONS, studio de développement logiciel sur mesure fondé à Alger en 2022 : 7 à 10 personnes qui travaillent à distance. Rencontrez l’équipe.',
    ogDescription: 'Un studio d’ingénierie full-stack à Alger, et les personnes qui le font tourner.',
    title: 'Des ingénieurs à Alger, pour des clients du monde entier',
    lead: 'THODZ SOLUTIONS est un studio d’ingénierie full-stack à Alger, fondé en 2022. Notre équipe de 7 à 10 personnes travaille à distance avec des clients du monde entier.',
    valuesTitle: 'Notre façon de travailler',
    processTitle: 'Le déroulé d’un projet',
    contactTitle: 'Dites-nous ce que vous voulez faire développer',
  },

  pricingPage: {
    metaTitle: 'Tarifs de développement d’application : dès 200 $',
    metaDescription:
      'Prix du développement d’application et de logiciel : projets dès 200 $, quatre modes de collaboration, support, paiement et propriété. Demandez un devis.',
    ogDescription: 'Projets dès 200 $, quatre façons de travailler avec nous, et les conditions qui vont avec.',
    title: 'Des projets à partir de 200 $',
    lead: 'Chaque projet commence par un appel découverte gratuit, puis un périmètre, une équipe et un devis écrits. Choisissez le mode de collaboration qui vous convient.',
    terms: {
      title: 'Ce qui est inclus',
      items: [
        { label: 'Support', text: 'Le premier mois de support est offert. Les mois suivants, le support bénéficie de 50 % de remise.' },
        { label: 'Réponses', text: 'Nous répondons dans l’heure en heures ouvrées, et toujours sous 24 heures.' },
        { label: 'Paiement', text: 'Payez par Visa, Mastercard, PayPal, virement bancaire ou par d’autres moyens.' },
        { label: 'Propriété', text: 'L’hébergement, les domaines et les comptes vous appartiennent toujours. La propriété du code source dépend du mode de collaboration.' },
        { label: 'Confidentialité', text: 'Nous signons un accord de confidentialité (NDA) sur demande.' },
      ],
    },
    faqTitle: 'Questions sur les tarifs',
    contactTitle: 'Dites-nous ce que vous voulez faire développer',
  },

  contactPage: {
    subject: 'Appel découverte',
    title: 'Réserver un appel découverte',
    lead: 'Dites-nous ce que vous voulez faire développer, et nous organisons un appel découverte.',
    emailLabel: 'E-mail',
    emailAction: 'Nous écrire',
    callLabel: 'Téléphone',
    whatsappLabel: 'WhatsApp',
    locationLabel: 'Où',
    location: 'Alger, Algérie (UTC+1), travail à distance.',
    replyLabel: 'Délai de réponse',
    reply: 'Dans l’heure en heures ouvrées, et toujours sous 24 heures.',
    free: 'Le premier appel est gratuit.',
  },

  contact: {
    metaTitle: 'Contact : appel découverte gratuit',
    metaDescription:
      'Contactez THODZ, développement logiciel sur mesure, par e-mail, téléphone ou WhatsApp. Réponse dans l’heure en heures ouvrées. Réservez un appel gratuit.',
    ogDescription: 'Un appel avec un ingénieur, pas un commercial. Réponse dans l’heure en heures ouvrées.',
  },

  work: {
    metaTitle: 'Réalisations : projets web, mobile et logiciels',
    metaDescription:
      'Nos réalisations : sites web, applications mobiles et logiciels livrés pour le commerce, la santé, la fintech, la logistique et l’éducation. Découvrez-les.',
    ogDescription: 'Une sélection de missions, avec des captures de ce qui a réellement été livré.',
    headEyebrow: 'Réalisations',
    headTitle: 'Ce que nous avons livré.',
    headSub: 'Un registre continu de nos missions. De nouvelles entrées arrivent à mesure que les projets se terminent.',
    gridHeading: 'Toutes les études de cas',
  },

  services: {
    metaTitle: 'Services de développement logiciel sur mesure',
    metaDescription:
      'Neuf services : web, mobile, desktop, DevOps, cybersécurité, IA, automatisation, UI/UX et conseil, par une seule et même équipe responsable. Découvrez-les.',
    ogDescription: 'Neuf disciplines, une équipe qui répond du résultat.',
    headEyebrow: 'Ce que nous faisons',
    headTitle: 'Neuf disciplines. Une équipe qui répond du résultat.',
    headSub:
      'Chacune a sa page, pas une simple puce, parce que chacune est un type de problème différent. Commencez par celle qui ressemble au vôtre.',
    readMore: 'Ce que cela implique',

    // --- page de détail
    breadcrumbHome: 'Accueil',
    breadcrumbServices: 'Services',
    back: 'Tous les services',
    stackLabel: 'STACK HABITUELLE',
    problem: 'Le problème',
    approach: 'Comment nous le construisons',
    delivery: 'Ce que vous recevez',
    outcomes: 'En pratique',
    proof: 'Démontré sur',
    readCase: 'Lire l’étude de cas',
    startProject: 'Démarrer un projet',
    talkLabel: 'Vous avez ce besoin ?',
    talkTitle: 'Dites-nous ce qui bloque.',
  },

  blog: {
    metaTitle: 'Notes d’ingénierie',
    metaDescription:
      'Comptes rendus de systèmes réellement livrés : les décisions, les contraintes et les parties plus difficiles qu’elles n’en avaient l’air. Lisez nos notes.',
    ogDescription: 'Des comptes rendus de systèmes réellement livrés.',
    headEyebrow: 'Écrits',
    headTitle: 'Notes de chantier.',
    headSub:
      'Pas du commentaire sectoriel. Des problèmes précis issus de projets réels, et ce que la solution a coûté.',
    originallyPublished: 'Publié à l’origine sur',
    readingTime: '{n} min de lecture',
    back: 'Tous les articles',
    updated: 'Mis à jour le',
    breadcrumbHome: 'Accueil',
    breadcrumbBlog: 'Écrits',
    draft: 'Brouillon',
  },

  caseStudy: {
    breadcrumbHome: 'Accueil',
    breadcrumbWork: 'Réalisations',
    back: 'Retour aux réalisations',
    clientPrefix: 'Client / ',
    headlineResult: 'RÉSULTAT CLÉ',
    challenge: 'Le défi',
    approach: 'L’approche',
    result: 'Le résultat',
    whatShipped: 'Ce qui a été livré',
    stackTitle: 'Construit avec',
    insideBuild: 'Dans les coulisses',
    nextCase: 'Étude de cas suivante',
    nextArrow: '→',
    startProject: 'Lancer un projet',
  },

  privacy: {
    metaTitle: 'Politique de confidentialité',
    metaDescription:
      'Ce que THODZ SOLUTIONS voit quand vous nous écrivez, appelez ou contactez sur WhatsApp, pourquoi, combien de temps, et comment l’effacer. Consultez-la.',
    ogDescription: 'Ce que nous collectons, pourquoi, et comment le faire supprimer.',
    title: 'Politique de confidentialité',
    updated: 'Dernière mise à jour : août 2026',
    intro:
      'Ce site est exploité par THODZ SOLUTIONS, un studio d’ingénierie basé en Algérie. Cette page décrit quelles informations personnelles le site traite, pourquoi, et ce que vous pouvez en faire. En résumé : nous voyons ce que vous nous envoyez quand vous nous écrivez, appelez ou contactez, nous l’utilisons pour vous répondre, et rien d’autre.',
    sections: [
      {
        h: 'Ce que nous collectons',
        items: [
          {
            lead: 'Canaux directs.',
            text: 'Si vous nous écrivez, appelez ou contactez sur WhatsApp, nous voyons ce que ces services nous montrent : votre adresse ou numéro et votre message.',
          },
          {
            lead: 'Préférence de thème.',
            text: 'Le sélecteur clair/sombre enregistre votre choix dans votre propre navigateur (localStorage). Il ne quitte jamais votre appareil.',
          },
        ],
      },
      {
        h: 'Ce que nous ne faisons pas',
        items: [
          { text: 'Aucun traqueur publicitaire, aucune vente ni partage de vos données avec des tiers.' },
          { text: 'Aucune liste marketing : nous contacter ne vous abonne à rien.' },
          { text: 'Aucun profilage : votre message est lu par un ingénieur, pas noté par un outil.' },
        ],
      },
      {
        h: 'Durée de conservation',
        ps: [
          'Les demandes de projet sont conservées tant que la conversation, ou la mission qui en découle, reste active. Si une demande n’aboutit pas, nous n’avons aucune raison de la garder.',
        ],
      },
      {
        h: 'Vos choix',
        ps: [
          'Écrivez à {email} pour savoir ce que nous détenons sur vous, le faire corriger ou le faire supprimer. Nous répondons sous un jour ouvré, la même promesse que pour les demandes de projet.',
        ],
      },
      {
        h: 'Prestataires',
        ps: [
          'Le site est hébergé sur Cloudflare, qui traite les données pour notre compte, pour cette fonction et rien d’autre.',
        ],
      },
      {
        h: 'Modifications',
        ps: [
          'Si cette politique change, la date en haut de page change avec elle. Les changements substantiels seront signalés ici, pas glissés en silence.',
        ],
      },
    ],
  },

  terms: {
    metaTitle: 'Conditions d’utilisation',
    metaDescription:
      'Les conditions d’utilisation de thodz.com et le socle des contrats THODZ SOLUTIONS : propriété du travail, périmètre écrit, confidentialité. Lisez-les.',
    ogDescription: 'Les conditions du site, et le socle dont part chaque contrat de mission.',
    title: 'Conditions d’utilisation',
    updated: 'Dernière mise à jour : août 2026',
    intro:
      'Ces conditions couvrent votre utilisation de ce site web. Les missions clients sont régies par un contrat écrit signé par projet ; les engagements de base ci-dessous décrivent ce sur quoi ces contrats reposent, pour que vous connaissiez la forme de l’accord avant même d’en voir un.',
    sections: [
      {
        h: 'Utilisation du site',
        items: [
          { text: 'Le contenu présenté ici décrit nos services et nos réalisations passées.' },
          {
            text: 'Les études de cas décrivent des missions réelles. Quand un client ne peut pas être nommé, le travail est décrit sans l’identifier.',
          },
          {
            text: 'N’abusez pas du site : pas de scraping à des cadences abusives, de sondage ni de tentatives de perturbation.',
          },
        ],
      },
      {
        h: 'Socle contractuel',
        ps: ['Chaque contrat de projet que nous signons part de ces positions :'],
        items: [
          {
            lead: 'Le travail vous appartient.',
            text: 'Au paiement intégral, le code, les designs et la documentation produits pour votre projet vous sont transférés.',
          },
          {
            lead: 'Le périmètre et le prix sont écrits avant de commencer.',
            text: 'Les changements sont validés comme des changements, pas découverts sur une facture.',
          },
          {
            lead: 'La confidentialité est la norme.',
            text: 'Nous signons tout NDA raisonnable, et nous traitons les détails de projet non publiés comme confidentiels, NDA signé ou non.',
          },
          {
            lead: 'Après le lancement.',
            text: 'La livraison comprend la documentation, un runbook, et une garantie de correction de bugs telle que définie au contrat.',
          },
        ],
      },
      {
        h: 'Absence de garantie sur le contenu du site',
        ps: [
          'Le site est fourni tel quel. Nous le maintenons exact, mais ce n’est ni un conseil ni un contrat : rien ici ne crée de mission tant qu’un périmètre n’est pas signé par les deux parties.',
        ],
      },
      {
        h: 'Responsabilité',
        ps: [
          'Dans la mesure permise par la loi, nous ne sommes pas responsables des dommages résultant de l’utilisation de ce site. La responsabilité dans le cadre d’une mission client est définie dans le contrat de cette mission.',
        ],
      },
      {
        h: 'Contact',
        ps: ['Des questions sur ces conditions : {email}.'],
      },
    ],
  },
};

export default fr;
