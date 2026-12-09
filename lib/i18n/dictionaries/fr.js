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
    backHome: 'Retour à l’accueil',
  },

  home: {
    // --- hero
    heroEyebrow: 'Studio d’ingénierie full-stack en Algérie',
    intro:
      'THODZ SOLUTIONS est un studio d’ingénierie full-stack basé à Alger, en Algérie. Nous intervenons en nearshore pour des entreprises en Europe, dans le Golfe et aux États-Unis, avec un fuseau UTC+1 qui couvre toute la journée de travail européenne. Une seule équipe conçoit, construit et opère le système, et reste joignable après la mise en production.',
    introServicesLabel: 'Nos services',
    heroTitle: 'Chaque couche de votre logiciel. Une équipe qui en répond.',
    heroSub:
      'Nous concevons, développons et exploitons les systèmes web, mobiles, desktop et d’infrastructure dont dépend votre activité, et nous restons joignables après la mise en ligne.',
    heroCtaPrimary: 'Réserver un appel de 30 min',
    heroCtaSecondary: 'Voir les projets livrés',
    heroAssuranceReply: 'Réponse sous 1 jour ouvré',
    heroAssurancePrice: 'Prix fixé avant de commencer',

    // --- 01 problems
    problemLabel: 'Partir du problème',
    problemTitle: 'Dites-nous ce qui bloque. Nous vous montrons ce que nous construirions.',
    problemSub:
      'Vous n’avez pas besoin de savoir quelle technologie choisir. Prenez la phrase qui ressemble à votre semaine.',
    pickerLabel: 'Problèmes fréquents',
    whatWedBuild: 'Ce que nous construirions',
    firstStep: 'Première étape',
    weveShipped: 'Nous l’avons déjà livré',
    disciplinesNote: 'Disciplines mobilisées, parmi nos neuf',

    // --- 02 shipped
    shippedLabel: 'Livré',
    shippedTitle: 'Des systèmes réels, utilisés chaque jour.',
    before: 'Avant',
    after: 'Après',
    previous: 'Projet précédent',
    next: 'Projet suivant',
    readCase: 'Lire l’étude de cas',
    viewAllProjects: 'Voir tous les projets',
    browseLabel: "Tous les projets",
    browseTitle: "Parcourez tout ce que nous avons livré.",
    browseSub: "Filtrez par plateforme ou cherchez par nom, secteur ou technologie.",
    browseAll: "Tous",
    browseFilterLabel: "Filtrer les projets par plateforme",
    browseSearch: "Rechercher un projet",
    browseCount: "{n} projets",
    browseEmpty: "Aucun projet ne correspond à cette recherche.",
    browseRepo: "Voir sur GitHub",
    browseMore: "Afficher plus",
    browseLess: "Afficher moins",
    // Projects in the browser without a case study page.
    extraProjects: {
      'thodz-social': { title: "THODZ Social : réseau social", tag: "Social · Web", summary: "Un réseau social en PHP pur : fil d’actualité avec photos et PDF, abonnements, likes, commentaires et messagerie privée avec images et messages vocaux.", stack: ["PHP", "MySQL / PostgreSQL", "JavaScript", "Docker"] },
    },

    // --- proof
    proofEyebrow: 'Ce que disent nos clients',

    // --- open source
    openSourceLabel: 'Open source',
    openSourceTitle: 'Des outils construits pour le monde, au cœur de votre application.',
    openSourceSub:
      'Nous ne faisons pas que des applications. Nous construisons les outils sur lesquels d’autres développeurs s’appuient, et nous les partageons librement avec les développeurs du monde entier sur pub.dev, la plateforme officielle des outils Flutter. En travaillant avec nous, vous bénéficiez de ce même niveau d’ingénierie dès le premier jour.',
    openSourcePrev: 'Paquets précédents',
    openSourceNext: 'Paquets suivants',
    openSourceCarousel: 'Paquets open source',
    openSourceCta: 'Voir sur pub.dev',
    openSourceClosing: 'C’est le niveau de détail que nous apportons à chaque projet, y compris le vôtre.',

    // --- 03 timeline
    timelineLabel: 'Comment ça se passe',
    timelineTitle: 'Ce que vous obtenez à chaque étape. Sans surprise.',
    timelineSub:
      'Vous parlez directement à l’ingénieur qui construit votre projet, et vous voyez de vrais progrès tout au long du parcours, pas seulement à la fin.',

    // --- 04 pricing
    pricingLabel: 'Tarifs',
    pricingTitle: 'Vous voyez le montant avant la première ligne de code.',
    pricingSub:
      'Trois façons de travailler ensemble. Répondez à deux questions et nous vous indiquons celle qui convient.',
    qKnown: 'Savez-vous exactement ce qu’il faut construire ?',
    qLive: 'Le système est-il déjà en production ?',
    yes: 'Oui',
    no: 'Non',
    notYet: 'Pas encore',
    fitsYourAnswers: 'Correspond à vos réponses',
    cardCta: 'Commencer ici',
    pricingCta: 'Tous les modèles, facturation et conditions',

    // --- 05 faq
    faqLabel: 'Avant de signer',
    faqTitle: 'Les questions que les clients posent en premier.',
    faqSub: 'Autre chose ? Demandez sur',

    // --- 06 start
    startLabel: 'Démarrer',
    startTitle: 'Dites-nous ce qui est lent, cassé ou manquant.',
    preferToTalk: 'Vous préférez en parler ?',
    channelBookSub: 'Choisissez un créneau qui vous convient',
    channelEmail: 'E-mail',
    startNote:
      'Algérie · UTC+1 · en remote avec des clients en français, anglais et arabe.',
  },

  about: {
    metaTitle: 'À propos : studio d’ingénierie à Alger',
    metaDescription:
      'Studio d’ingénierie full-stack à Alger : un partenaire technique unique pour les équipes qui veulent que ce soit bien fait du premier coup.',
    ogDescription: 'Les personnes derrière le studio d’ingénierie, et notre façon de travailler.',
    headEyebrow: 'À propos',
    heroTitle:
      'THODZ SOLUTIONS construit les systèmes dont votre feuille de route a besoin, et reste disponible après le lancement.',
    intro1:
      'Nous sommes un studio d’ingénierie full-stack : une seule équipe couvrant web, mobile, desktop, DevOps, sécurité, IA/ML, automatisation, UI/UX et conseil technique. Vous cadrez un système une fois, pas neuf relations fournisseurs.',
    intro2:
      'Nous travaillons à distance avec des clients sur plusieurs fuseaux horaires, et livrons en français, en anglais et en arabe quand le projet le demande. Chaque mission comprend une architecture documentée, un runbook et un ingénieur qui reste joignable après la mise en production, pas un transfert vers une file de support.',
    teamEyebrow: 'Avec qui vous travaillerez',
    teamTitleSingle: 'La personne qui répond à vos e-mails.',
    teamTitlePlural: 'Les personnes qui répondent à vos e-mails.',
    teamSub:
      'Aucun chargé de compte entre vous et les ingénieurs. Vous parlez aux personnes qui écrivent le code.',
    coverEyebrow: 'Ce que nous couvrons',
    ctaTitle: 'Un système à construire ?',
    ctaPrimary: 'Lancer un projet',
    ctaSecondary: 'Voir comment nous facturons',
  },

  contact: {
    metaTitle: 'Contact : démarrer un projet',
    metaDescription:
      'Parlez-nous du système dont vous avez besoin : formulaire, WhatsApp, e-mail ou appel. Réponse sous un jour ouvré, par un ingénieur.',
    ogDescription: 'Un appel avec un ingénieur, pas un commercial. Réponse sous un jour ouvré.',
    eyebrow: 'Lancer un projet',
    title: 'Parlez-nous du système dont vous avez besoin.',
    bookingDetail: 'Choisissez un créneau qui vous convient',
    whatsappLabel: 'WhatsApp',
    whatsappPrefill: 'Bonjour THODZ, j’aimerais discuter d’un projet.',
    emailLabel: 'E-mail',
    callLabel: 'Appeler',
    divider: 'ou envoyez les détails',
    nextEyebrow: 'La suite',
    nextSteps: [
      {
        title: 'Nous vous lisons',
        body: 'Un ingénieur lit votre message. Pas un outil de tri de formulaires, ni un commercial.',
      },
      {
        title: 'Nous répondons sous un jour ouvré',
        body: 'Avec de premières questions, un avis honnête sur la pertinence, et une proposition de créneau pour échanger.',
      },
      {
        title: 'Nous cadrons ensemble',
        body: 'Un appel pour cerner le problème, puis un périmètre écrit et un montant avant de rien construire.',
      },
    ],
  },

  form: {
    name: 'Nom',
    email: 'E-mail professionnel',
    company: 'Entreprise',
    projectType: 'Type de projet',
    typeOptions: [
      { value: 'Web', label: 'Web' },
      { value: 'Mobile', label: 'Mobile' },
      { value: 'Desktop', label: 'Desktop' },
      { value: 'DevOps', label: 'DevOps' },
      { value: 'Cybersecurity', label: 'Cybersécurité' },
      { value: 'AI/ML', label: 'IA/ML' },
      { value: 'Automation', label: 'Automatisation' },
      { value: 'UI/UX', label: 'UI/UX' },
      { value: 'Consulting', label: 'Conseil' },
    ],
    timeline: 'Échéance',
    timelineAsap: 'Au plus vite',
    timelineQuarter: '1 à 3 mois',
    timelineFlexible: 'Flexible',
    details: 'Détails du projet',
    detailsPlaceholder: 'Une phrase ou deux sur ce que vous construisez',
    nda: 'Ce projet est sous NDA',
    error: 'L’envoi de votre message a échoué. Écrivez-nous directement à support@thodz.com.',
    sending: 'Envoi…',
    send: 'Envoyer',
    privacyPre: 'Nous utilisons ces informations uniquement pour vous répondre. Voir la ',
    privacyLink: 'politique de confidentialité',
    privacyPost: '.',
    sentTitle: 'Message envoyé',
    sentBody: 'Un ingénieur THODZ vous répondra sous un jour ouvré.',
  },

  pricing: {
    metaTitle: 'Tarifs : projets à prix fixe',
    metaDescription:
      'Projets à prix fixe, forfaits mensuels, support et conseil : comment nos missions sont structurées, facturées, et ce que couvre le contrat.',
    ogDescription: 'Quatre façons de travailler avec nous, et les conditions contractuelles derrière.',
    headEyebrow: 'Tarifs & collaboration',
    headTitle: 'Quatre façons de travailler avec nous.',
    headSub:
      'Chaque projet est cadré et chiffré avant de commencer : vous validez un montant au lieu d’en regarder un s’accumuler. Voici les formes que prennent ces devis.',
    unsure:
      'Vous hésitez sur la formule ? Décrivez le problème et nous vous dirons laquelle c’est, y compris quand la réponse est « aucune : vous n’avez pas besoin de nous pour ça. »',
    faqEyebrow: 'Les détails',
    faqTitle: 'Les questions à poser avant de signer.',
    faqSub: 'Propriété du code, facturation, contrats, et ce qui se passe une fois le système en production.',
    ctaTitle: 'Obtenez un chiffre, pas une plaquette.',
    ctaBody:
      'Dites-nous ce que vous construisez et nous revenons sous un jour ouvré avec la formule qui convient et son coût.',
    ctaButton: 'Lancer un projet',
  },

  work: {
    metaTitle: 'Réalisations : web, mobile et desktop',
    metaDescription:
      'Logiciels conçus et livrés : retail, santé, fintech, logistique, edtech et vision par ordinateur, avec des captures de ce qui tourne.',
    ogDescription: 'Une sélection de missions, avec des captures de ce qui a réellement été livré.',
    headEyebrow: 'Réalisations',
    headTitle: 'Ce que nous avons livré.',
    headSub: 'Un registre continu de nos missions. De nouvelles entrées arrivent à mesure que les projets se terminent.',
    gridHeading: 'Toutes les études de cas',
  },

  services: {
    metaTitle: 'Services d’ingénierie logicielle',
    metaDescription:
      'Neuf disciplines dans une seule équipe responsable : web, mobile, desktop, DevOps, sécurité, IA/ML, automatisation, UI/UX et conseil technique.',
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

  landing: {
    eyebrow: 'Travailler avec nous',
    breadcrumbHome: 'Accueil',
    atAGlance: 'En bref',
    proof: 'Construit comme ça',
    readCase: 'Lire l’étude de cas',
    faq: 'Les questions qui viennent en premier',
    startProject: 'Démarrer un projet',
    seeWork: 'Voir les réalisations',
    ctaLabel: 'Prochaine étape',
    ctaTitle: 'Dites-nous ce que vous voulez construire.',
  },

  blog: {
    metaTitle: 'Notes d’ingénierie',
    metaDescription:
      'Des comptes rendus de systèmes réellement livrés : les décisions, les contraintes, et les parties plus difficiles qu’elles en avaient l’air.',
    ogDescription: 'Des comptes rendus de systèmes réellement livrés.',
    headEyebrow: 'Écrits',
    headTitle: 'Notes de chantier.',
    headSub:
      'Pas du commentaire sectoriel. Des problèmes précis issus de projets réels, et ce que la solution a coûté.',
    originallyPublished: 'Publié à l’origine sur',
    readingTime: '{n} min de lecture',
    back: 'Tous les articles',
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
    insideBuild: 'Dans les coulisses',
    nextCase: 'Étude de cas suivante',
    nextArrow: '→',
    startProject: 'Lancer un projet',
  },

  privacy: {
    metaTitle: 'Politique de confidentialité',
    metaDescription:
      'Ce que THODZ SOLUTIONS collecte quand vous nous contactez, pourquoi, et comment le faire supprimer.',
    ogDescription: 'Ce que nous collectons, pourquoi, et comment le faire supprimer.',
    title: 'Politique de confidentialité',
    updated: 'Dernière mise à jour : août 2026',
    intro:
      'Ce site est exploité par THODZ SOLUTIONS, un studio d’ingénierie basé en Algérie. Cette page décrit quelles informations personnelles le site traite, pourquoi, et ce que vous pouvez en faire. En résumé : nous collectons ce que vous saisissez dans le formulaire de contact, nous l’utilisons pour vous répondre, et rien d’autre.',
    sections: [
      {
        h: 'Ce que nous collectons',
        items: [
          {
            lead: 'Formulaire de contact.',
            text: 'Nom, e-mail professionnel, entreprise, type de projet, échéance et les détails que vous rédigez. L’envoi du formulaire nous transmet exactement ces champs, par e-mail, pour qu’un ingénieur puisse répondre.',
          },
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
          'Le site est hébergé sur Cloudflare, les soumissions du formulaire de contact sont conservées dans une base de données hébergée par Supabase, et ces soumissions sont également acheminées vers notre boîte mail par un service d’envoi d’e-mails. Tous trois traitent les données pour notre compte, pour ces fonctions et rien d’autre.',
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
      'Les conditions qui régissent l’utilisation de thodz.com et le socle contractuel sur lequel reposent les missions THODZ SOLUTIONS.',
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
