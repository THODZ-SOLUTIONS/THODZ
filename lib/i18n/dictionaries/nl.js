// Dutch UI strings. Mirrors en.js key for key. Addresses the reader with
// "je", the register Dutch-language B2B tech writing has settled on.

const nl = {
  meta: {
    title: 'THODZ | Full-stack engineeringstudio in Algerije',
    template: '%s | THODZ',
    description: 'Full-stack engineeringstudio in Algiers: web, mobiel, desktop, DevOps en AI, gebouwd en beheerd door één team. Remote, in het Engels, Frans en Arabisch.',
    ogDescription: 'Eén technische partner. Elk systeem dat je nodig hebt.',
    orgDescription:
      'Full-stack engineeringstudio voor web, mobiel, desktop, DevOps, security, AI/ML, automatisering, UI/UX en technisch advies.',
  },

  nav: {
    problems: 'Wat we oplossen',
    services: 'Diensten',
    blog: 'Teksten',
    work: 'Projecten',
    howItRuns: 'Hoe het loopt',
    pricing: 'Tarieven',
    faq: 'Vragen',
    about: 'Over ons',
    bookCall: 'Gesprek inplannen',
    startProject: 'Project starten',
    openMenu: 'Menu openen',
    closeMenu: 'Menu sluiten',
    theme: {
      system: 'Thema: volgt je browser',
      light: 'Thema: licht',
      dark: 'Thema: donker',
    },
    languageAuto: 'Automatisch',
    languageAutoHint: 'Browser volgen',
    languageLabel: 'Taal',
  },

  footer: {
    blurb:
      'Een full-stack engineeringstudio. Web-, mobiele, desktop- en infrastructuursystemen, gebouwd en beheerd door één team dat ervoor instaat.',
    locale: 'Algiers, Algerije (UTC+1) · remote werkend',
    company: 'Bedrijf',
    contact: 'Contact',
    elsewhere: 'Elders',
    rights: 'Alle rechten voorbehouden.',
    privacy: 'Privacy',
    terms: 'Voorwaarden',
  },

  engagementCard: {
    scoped: 'Per project begroot',
    placeholderFlag: 'voorbeeld',
    bestFor: 'Past bij',
    billing: 'Facturatie',
    includes: 'Inbegrepen',
  },

  notFound: {
    title: 'Pagina niet gevonden',
    body: 'De pagina die je zocht bestaat niet, of is verplaatst.',
    backHome: 'Terug naar de homepagina',
  },

  home: {
    // --- hero
    heroEyebrow: 'Full-stack engineeringstudio in Algerije',
    intro:
      'THODZ SOLUTIONS is een full-stack engineeringstudio gevestigd in Algiers, Algerije. We werken als nearshore team voor bedrijven in Europa, de Golf en de Verenigde Staten; UTC+1 dekt de hele Europese werkdag. Eén team ontwerpt, bouwt en beheert het systeem, en blijft bereikbaar na livegang.',
    introServicesLabel: 'Diensten',
    heroTitle: 'Elke laag van je software. Eén team dat ervoor instaat.',
    heroSub:
      'We ontwerpen, bouwen en draaien de web-, mobiele, desktop- en infrastructuursystemen waar je bedrijf op draait, en we blijven bereikbaar na de livegang.',
    heroCtaPrimary: 'Plan een gesprek van 30 min',
    heroCtaSecondary: 'Bekijk opgeleverd werk',
    heroAssuranceReply: 'Antwoord binnen één werkdag',
    heroAssurancePrice: 'Vaste prijs voordat we beginnen',

    // --- 01 problems
    problemLabel: 'Begin bij het probleem',
    problemTitle: 'Vertel ons wat in de weg zit. Wij laten zien wat we zouden bouwen.',
    problemSub:
      'Je hoeft niet te weten welke technologie je nodig hebt. Kies de zin die klinkt als jouw week.',
    pickerLabel: 'Veelvoorkomende problemen',
    whatWedBuild: 'Wat we zouden bouwen',
    firstStep: 'Eerste stap',
    weveShipped: 'Dit hebben we al opgeleverd',
    disciplinesNote: 'Disciplines in dit project, uitgelicht uit onze negen',

    // --- 02 shipped
    shippedLabel: 'Opgeleverd',
    shippedTitle: 'Echte systemen, elke dag in gebruik.',
    before: 'Voorheen',
    after: 'Nu',
    previous: 'Vorig project',
    next: 'Volgend project',
    readCase: 'Lees de casestudy',
    viewAllProjects: 'Bekijk alle projecten',
    browseLabel: "Alle projecten",
    browseTitle: "Blader door alles wat we hebben opgeleverd.",
    browseSub: "Filter op platform of zoek op naam, sector of technologie.",
    browseAll: "Alle",
    browseFilterLabel: "Projecten filteren op platform",
    browseSearch: "Projecten zoeken",
    browseCount: "{n} projecten",
    browseEmpty: "Geen project past bij die zoekopdracht.",
    browseRepo: "Bekijk op GitHub",
    browseMore: "Meer tonen",
    browseLess: "Minder tonen",
    // Projects in the browser without a case study page.
    extraProjects: {
      'thodz-social': { title: "THODZ Social: sociaal netwerk", tag: "Sociaal · Web", summary: "Een sociaal netwerk in pure PHP: een feed met foto’s en pdf’s, volgen, likes, reacties en privéchat met afbeeldingen en spraakberichten.", stack: ["PHP", "MySQL / PostgreSQL", "JavaScript", "Docker"] },
    },

    // --- proof (hidden until a real, approved quote exists)
    proofEyebrow: 'Wat klanten zeggen',

    // --- open source
    openSourceLabel: 'Open source',
    openSourceTitle: 'Tools die we voor de wereld bouwden, aan het werk in jouw app.',
    openSourceSub:
      'We bouwen niet alleen apps. We bouwen de tools waar andere developers op vertrouwen. Die delen we vrij met developers wereldwijd op pub.dev, de officiële thuisbasis van Flutter-tools. Werk je met ons, dan krijg je datzelfde niveau engineering vanaf dag één.',
    openSourcePrev: 'Vorige pakketten',
    openSourceNext: 'Volgende pakketten',
    openSourceCarousel: 'Open-sourcepakketten',
    openSourceCta: 'Bekijk op pub.dev',
    openSourceClosing:
      'Met die aandacht voor detail pakken we elk project aan, ook dat van jou.',

    // --- 03 timeline
    timelineLabel: 'Hoe het loopt',
    timelineTitle: 'Wat je bij elke stap krijgt. Geen verrassingen.',
    timelineSub:
      'Je praat rechtstreeks met de engineer die je project bouwt, en je ziet echte voortgang gedurende het hele traject, niet alleen aan het eind.',

    // --- 04 pricing
    pricingLabel: 'Tarieven',
    pricingTitle: 'Je ziet het bedrag voordat we één regel code schrijven.',
    pricingSub:
      'Drie manieren om samen te werken. Beantwoord twee vragen en we wijzen de passende aan.',
    qKnown: 'Weet je precies wat er gebouwd moet worden?',
    qLive: 'Draait het systeem al?',
    yes: 'Ja',
    no: 'Nee',
    notYet: 'Nog niet',
    fitsYourAnswers: 'Past bij je antwoorden',
    cardCta: 'Begin hier',
    pricingCta: 'Alle modellen, facturatie & voorwaarden',

    // --- 05 faq
    faqLabel: 'Voordat je tekent',
    faqTitle: 'Vragen die klanten ons als eerste stellen.',
    faqSub: 'Iets anders? Vraag het op',

    // --- 06 start
    startLabel: 'Start',
    startTitle: 'Vertel ons wat traag, kapot of afwezig is.',
    preferToTalk: 'Liever even bellen?',
    channelBookSub: 'Kies een moment dat jou uitkomt',
    channelEmail: 'E-mail',
    startNote:
      'Algerije · UTC+1 · remote werkend met klanten in het Frans, Engels en Arabisch.',
  },

  about: {
    metaTitle: 'Over THODZ: engineeringstudio in Algiers',
    metaDescription:
      'Full-stack engineeringstudio in Algiers: één technische partner voor teams die het in één keer goed willen hebben.',
    ogDescription: 'De mensen achter de engineeringstudio, en hoe we werken.',
    headEyebrow: 'Over ons',
    heroTitle:
      'THODZ SOLUTIONS bouwt de systemen die je roadmap nodig heeft, en blijft bereikbaar na de livegang.',
    intro1:
      'We zijn een full-stack engineeringstudio: één team voor web, mobiel, desktop, DevOps, security, AI/ML, automatisering, UI/UX en technisch advies. Zo begroot je één systeem in plaats van negen leveranciersrelaties.',
    intro2:
      'We werken remote met klanten over tijdzones heen, en leveren in het Frans, Engels en Arabisch wanneer een project daarom vraagt. Bij elk traject horen een gedocumenteerde architectuur, een draaiboek en een engineer die bereikbaar blijft nadat het systeem live is, geen overdracht aan een supportwachtrij.',
    teamEyebrow: 'Met wie je werkt',
    teamTitleSingle: 'De persoon die je e-mail beantwoordt.',
    teamTitlePlural: 'De mensen die je e-mails beantwoorden.',
    teamSub:
      'Geen accountmanagers tussen jou en de engineers. Je praat met de mensen die de code schrijven.',
    coverEyebrow: 'Wat we dekken',
    ctaTitle: 'Een systeem te bouwen?',
    ctaPrimary: 'Project starten',
    ctaSecondary: 'Zo factureren we',
  },

  contact: {
    metaTitle: 'Contact: start een project',
    metaDescription:
      'Vertel ons over het systeem dat je nodig hebt: formulier, WhatsApp, e-mail of een gesprek. Antwoord binnen één werkdag, van een engineer.',
    ogDescription:
      'Eén gesprek met een engineer, niet met een verkoper. We antwoorden binnen één werkdag.',
    eyebrow: 'Project starten',
    title: 'Vertel ons over het systeem dat je nodig hebt.',
    bookingDetail: 'Kies een moment dat jou uitkomt',
    whatsappLabel: 'WhatsApp',
    whatsappPrefill: 'Hoi THODZ, ik wil graag over een project praten.',
    emailLabel: 'E-mail',
    callLabel: 'Bellen',
    divider: 'of stuur de details',
    nextEyebrow: 'Wat er daarna gebeurt',
    nextSteps: [
      {
        title: 'We lezen het',
        body: 'Een engineer leest je bericht. Geen formulierrouter, en geen verkoper.',
      },
      {
        title: 'We antwoorden binnen één werkdag',
        body: 'Met eerste vragen, een eerlijk oordeel over de match, en een voorstel om te bellen.',
      },
      {
        title: 'We begroten het samen',
        body: 'Een gesprek om het probleem vast te pinnen, daarna een schriftelijke scope en een bedrag voordat er iets gebouwd wordt.',
      },
    ],
  },

  form: {
    name: 'Naam',
    email: 'Zakelijk e-mailadres',
    company: 'Bedrijf',
    projectType: 'Soort project',
    // Values are what the API receives and stay stable across locales; only
    // labels translate.
    typeOptions: [
      { value: 'Web', label: 'Web' },
      { value: 'Mobile', label: 'Mobiel' },
      { value: 'Desktop', label: 'Desktop' },
      { value: 'DevOps', label: 'DevOps' },
      { value: 'Cybersecurity', label: 'Cybersecurity' },
      { value: 'AI/ML', label: 'AI/ML' },
      { value: 'Automation', label: 'Automatisering' },
      { value: 'UI/UX', label: 'UI/UX' },
      { value: 'Consulting', label: 'Advies' },
    ],
    timeline: 'Tijdlijn',
    timelineAsap: 'Zo snel mogelijk',
    timelineQuarter: '1–3 maanden',
    timelineFlexible: 'Flexibel',
    details: 'Projectdetails',
    detailsPlaceholder: 'Een zin of twee over wat je bouwt',
    nda: 'Dit project valt onder een geheimhoudingsverklaring',
    error:
      'Er ging iets mis bij het versturen van je bericht. Mail ons in plaats daarvan rechtstreeks op support@thodz.com.',
    sending: 'Versturen…',
    send: 'Versturen',
    privacyPre: 'We gebruiken deze gegevens alleen om je te antwoorden. Zie het ',
    privacyLink: 'privacybeleid',
    privacyPost: '.',
    sentTitle: 'Bericht verstuurd',
    sentBody: 'Een engineer van THODZ antwoordt binnen één werkdag.',
  },

  pricing: {
    metaTitle: 'Tarieven: projecten met vaste prijs',
    metaDescription:
      'Projecten met vaste prijs, maandcontracten, supportplannen en advies: hoe trajecten zijn opgebouwd en gefactureerd, en wat het contract dekt.',
    ogDescription: 'Vier manieren om met ons te werken, en de voorwaarden erachter.',
    headEyebrow: 'Tarieven & samenwerking',
    headTitle: 'Vier manieren om met ons te werken.',
    headSub:
      'Elk project wordt begroot en geoffreerd voordat het begint, dus je keurt een bedrag goed in plaats van er een te zien oplopen. Dit zijn de vormen die zo’n offerte aanneemt.',
    unsure:
      'Niet zeker welke past? Beschrijf het probleem en we vertellen je welke van deze het is, ook als het antwoord is: „geen van alle, hier heb je ons niet voor nodig”.',
    faqEyebrow: 'De details',
    faqTitle: 'De vragen die het waard zijn om te stellen voordat je tekent.',
    faqSub: 'Eigendom van de code, facturatie, contracten, en wat er gebeurt zodra het systeem live is.',
    ctaTitle: 'Een bedrag, geen brochure.',
    ctaBody:
      'Vertel ons wat je bouwt en we komen binnen één werkdag terug met het passende model en wat het zou kosten.',
    ctaButton: 'Project starten',
  },

  work: {
    metaTitle: 'Projecten: web, mobiel en desktop',
    metaDescription:
      'Software die we bouwden en opleverden: retail, healthtech, fintech, logistiek, edtech en computer vision, met screenshots van wat live staat.',
    ogDescription: 'Geselecteerde opdrachten, met screenshots van wat er echt live ging.',
    headEyebrow: 'Geselecteerd werk',
    headTitle: 'Wat we hebben opgeleverd.',
    headSub:
      'Een lopend overzicht van opdrachten. Nieuwe vermeldingen komen erbij zodra projecten af zijn.',
    gridHeading: 'Alle cases',
  },

  services: {
    metaTitle: 'Software-engineeringdiensten',
    metaDescription:
      'Negen disciplines in één verantwoordelijk team: web, mobiel, desktop, DevOps, security, AI/ML, automatisering, UI/UX en technisch advies.',
    ogDescription: 'Negen disciplines, één team dat op het resultaat aanspreekbaar is.',
    headEyebrow: 'Wat we doen',
    headTitle: 'Negen disciplines. Eén team dat op het resultaat aanspreekbaar is.',
    headSub:
      'Elk krijgt een eigen pagina in plaats van een opsommingsteken, want elk is een ander soort probleem. Begin waar het jouwe zit.',
    readMore: 'Wat dit inhoudt',

    // --- detailpagina
    breadcrumbHome: 'Home',
    breadcrumbServices: 'Diensten',
    back: 'Alle diensten',
    stackLabel: 'GEBRUIKELIJKE STACK',
    problem: 'Het probleem',
    approach: 'Hoe we het bouwen',
    delivery: 'Wat je krijgt',
    outcomes: 'In de praktijk',
    proof: 'Bewezen op',
    readCase: 'Lees de case',
    startProject: 'Start een project',
    talkLabel: 'Heb je dit nodig?',
    talkTitle: 'Vertel ons wat in de weg zit.',
  },

  landing: {
    eyebrow: 'Samenwerken',
    breadcrumbHome: 'Home',
    atAGlance: 'In het kort',
    proof: 'Zo gebouwd',
    readCase: 'Lees de case',
    faq: 'Vragen die als eerste komen',
    startProject: 'Start een project',
    seeWork: 'Bekijk projecten',
    ctaLabel: 'Volgende stap',
    ctaTitle: 'Vertel ons wat er gebouwd moet worden.',
  },

  blog: {
    metaTitle: 'Engineering-notities',
    metaDescription:
      'Verslagen van systemen die we echt hebben opgeleverd: de keuzes, de randvoorwaarden en de stukken die lastiger waren dan ze leken.',
    ogDescription: 'Verslagen van systemen die we echt hebben opgeleverd.',
    headEyebrow: 'Teksten',
    headTitle: 'Notities van de bouw.',
    headSub:
      'Geen brancheverhalen. Concrete problemen uit echte projecten, en wat de oplossing kostte.',
    originallyPublished: 'Oorspronkelijk gepubliceerd op',
    readingTime: '{n} min leestijd',
    back: 'Alle berichten',
    breadcrumbHome: 'Home',
    breadcrumbBlog: 'Teksten',
    draft: 'Concept',
  },

  caseStudy: {
    breadcrumbHome: 'Home',
    breadcrumbWork: 'Projecten',
    back: 'Terug naar projecten',
    clientPrefix: 'Klant / ',
    headlineResult: 'BELANGRIJKSTE RESULTAAT',
    challenge: 'De uitdaging',
    approach: 'De aanpak',
    result: 'Het resultaat',
    whatShipped: 'Wat er is opgeleverd',
    insideBuild: 'Een kijkje binnenin',
    nextCase: 'Volgende casestudy',
    nextArrow: '→',
    startProject: 'Project starten',
  },

  privacy: {
    metaTitle: 'Privacybeleid',
    metaDescription:
      'Wat THODZ SOLUTIONS verzamelt wanneer je contact opneemt, waarom, en hoe je het laat verwijderen.',
    ogDescription: 'Wat we verzamelen, waarom, en hoe je het laat verwijderen.',
    title: 'Privacybeleid',
    updated: 'Laatst bijgewerkt: augustus 2026',
    intro:
      'Deze site wordt beheerd door THODZ SOLUTIONS, een engineeringstudio gevestigd in Algerije. Deze pagina beschrijft welke persoonsgegevens de site verwerkt, waarom, en wat je eraan kunt doen. De korte versie: we verzamelen wat je in het contactformulier typt, we gebruiken het om je te antwoorden, en verder niets.',
    sections: [
      {
        h: 'Wat we verzamelen',
        items: [
          {
            lead: 'Contactformulier.',
            text: 'Naam, zakelijk e-mailadres, bedrijf, soort project, tijdlijn en de projectdetails die je schrijft. Het versturen van het formulier stuurt precies die velden naar ons, per e-mail, zodat een engineer kan antwoorden.',
          },
          {
            lead: 'Directe kanalen.',
            text: 'Als je ons mailt, belt of een bericht stuurt op WhatsApp, zien we wat die diensten ons tonen: je adres of nummer en je bericht.',
          },
          {
            lead: 'Themavoorkeur.',
            text: 'De licht/donker-schakelaar bewaart je keuze in je eigen browser (localStorage). Die verlaat je apparaat nooit.',
          },
        ],
      },
      {
        h: 'Wat we niet doen',
        items: [
          {
            text: 'Geen advertentietrackers en geen verkoop of delen van je gegevens met derden.',
          },
          { text: 'Geen marketinglijsten: contact opnemen abonneert je nergens op.' },
          {
            text: 'Geen profilering: je bericht wordt gelezen door een engineer, niet gescoord door een tool.',
          },
        ],
      },
      {
        h: 'Hoe lang we het bewaren',
        ps: [
          'Projectaanvragen bewaren we zolang het gesprek, of de opdracht die eruit volgt, loopt. Komt er niets uit een aanvraag, dan hebben we geen reden om die te bewaren.',
        ],
      },
      {
        h: 'Jouw keuzes',
        ps: [
          'Schrijf naar {email} om te vragen wat we over je bewaren, het te laten corrigeren, of het te laten verwijderen. We antwoorden binnen één werkdag, dezelfde belofte als voor projectaanvragen.',
        ],
      },
      {
        h: 'Dienstverleners',
        ps: [
          'De site wordt gehost bij Cloudflare, inzendingen van het contactformulier worden bewaard in een database gehost door Supabase, en die inzendingen komen daarnaast in onze inbox via een e-mailbezorgdienst. Alle drie verwerken gegevens namens ons om die functies te leveren en voor geen enkel ander doel.',
        ],
      },
      {
        h: 'Wijzigingen',
        ps: [
          'Als dit beleid verandert, verandert de datum bovenaan mee. Inhoudelijke wijzigingen worden hier vermeld, niet stilletjes doorgevoerd.',
        ],
      },
    ],
  },

  terms: {
    metaTitle: 'Algemene voorwaarden',
    metaDescription:
      'De voorwaarden voor het gebruik van thodz.com en de basisvoorwaarden waarop trajecten van THODZ SOLUTIONS zijn gebouwd.',
    ogDescription:
      'De voorwaarden achter de site, en de basis waar elk projectcontract van uitgaat.',
    title: 'Algemene voorwaarden',
    updated: 'Laatst bijgewerkt: augustus 2026',
    intro:
      'Deze voorwaarden gelden voor je gebruik van deze website. Klanttrajecten vallen onder een schriftelijk contract dat per project wordt getekend; de basisafspraken hieronder beschrijven waar die contracten op gebouwd zijn, zodat je de vorm van de afspraak kent voordat je er ooit een ziet.',
    sections: [
      {
        h: 'Gebruik van deze site',
        items: [
          {
            text: 'De inhoud hier dient om onze diensten en eerder werk te beschrijven.',
          },
          {
            text: 'Casestudy’s beschrijven echte opdrachten. Waar een klant niet genoemd kan worden, wordt het werk beschreven zonder die te identificeren.',
          },
          {
            text: 'Misbruik de site niet: geen scraping in buitensporig tempo, geen aftasten, geen pogingen om haar te verstoren.',
          },
        ],
      },
      {
        h: 'Basis van elk traject',
        ps: ['Elk projectcontract dat we tekenen gaat uit van deze posities:'],
        items: [
          {
            lead: 'Het werk is van jou.',
            text: 'Bij volledige betaling gaan de code, ontwerpen en documentatie die voor je project zijn gemaakt over op jou.',
          },
          {
            lead: 'Scope en prijs staan op papier voordat het werk begint.',
            text: 'Wijzigingen worden als wijzigingen afgesproken, niet ontdekt op een factuur.',
          },
          {
            lead: 'Vertrouwelijkheid is standaard.',
            text: 'We tekenen een redelijke geheimhoudingsverklaring, en we behandelen niet-gepubliceerde projectdetails als vertrouwelijk, of er nu een getekend is of niet.',
          },
          {
            lead: 'Na de livegang.',
            text: 'Bij oplevering horen documentatie en een draaiboek, plus foutherstel zoals vastgelegd in het contract.',
          },
        ],
      },
      {
        h: 'Geen garantie op de inhoud van de site',
        ps: [
          'De site wordt geleverd zoals hij is. We houden hem accuraat, maar het is geen advies en geen contract: niets hier schept een traject voordat een scope door beide partijen is getekend.',
        ],
      },
      {
        h: 'Aansprakelijkheid',
        ps: [
          'Voor zover de wet dat toestaat zijn we niet aansprakelijk voor schade door gebruik van deze website. De aansprakelijkheid binnen een klanttraject is vastgelegd in het contract van dat traject.',
        ],
      },
      {
        h: 'Contact',
        ps: ['Vragen over deze voorwaarden: {email}.'],
      },
    ],
  },
};

export default nl;
