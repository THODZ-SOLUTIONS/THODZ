// English UI strings — the reference dictionary. fr.js and ar.js mirror this
// structure key for key; if you add a key here, add it there too.

const en = {
  meta: {
    title: 'THODZ | Full-Stack Engineering Studio in Algeria',
    template: '%s | THODZ',
    description: 'Full-stack engineering studio in Algiers: web, mobile, desktop, DevOps and AI systems, built and run by one team. Remote, in English, French and Arabic.',
    ogDescription: 'One technical partner. Every system you need.',
    orgDescription:
      'Full-stack engineering studio delivering web, mobile, desktop, DevOps, security, AI/ML, automation, UI/UX, and technical consulting.',
  },

  nav: {
    problems: 'Problems we solve',
    services: 'Services',
    blog: 'Writing',
    work: 'Work',
    howItRuns: 'How it runs',
    pricing: 'Pricing',
    faq: 'FAQ',
    about: 'About',
    bookCall: 'Book a call',
    startProject: 'Start a project',
    openMenu: 'Open menu',
    closeMenu: 'Close menu',
    theme: {
      system: 'Theme: following your browser',
      light: 'Theme: light',
      dark: 'Theme: dark',
    },
    languageAuto: 'Automatic',
    languageAutoHint: 'Follow browser',
    languageLabel: 'Language',
    // Design 5 shell strings. French and Arabic are written in Task 13
    // (listed in PENDING_TASK13 in scripts/check-i18n.mjs).
    skip: 'Skip to content',
    mainLabel: 'Main',
    home: 'THODZ SOLUTIONS, home',
    letsTalk: 'Let’s talk',
    switchToLight: 'Switch to the white theme',
    switchToDark: 'Switch to the dark theme',
  },

  footer: {
    blurb:
      'A full-stack engineering studio. Web, mobile, desktop, and infrastructure systems, built and operated by one accountable team.',
    locale: 'Algiers, Algeria (UTC+1) · working remotely',
    company: 'Company',
    contact: 'Contact',
    elsewhere: 'Elsewhere',
    rights: 'All rights reserved.',
    privacy: 'Privacy',
    terms: 'Terms',
    // Design 5 shell strings, pending French and Arabic (Task 13).
    brandLine:
      'A full-stack engineering studio: web, mobile, desktop and infrastructure, built and run by one accountable team.',
    place: 'Algiers, Algeria (UTC+1), working remotely.',
    site: 'Site',
    follow: 'Follow THODZ',
  },

  engagementCard: {
    scoped: 'Scoped per project',
    placeholderFlag: 'placeholder',
    bestFor: 'Best for',
    billing: 'Billing',
    includes: 'Includes',
  },

  notFound: {
    title: 'Page not found',
    body: 'The page you asked for doesn’t exist, or has moved.',
    backHome: 'Back to the homepage',
  },

  // Design 5 home page (components/home/*). English only for now: French and
  // Arabic are written in Task 13 (`homePage` is listed in PENDING_TASK13 in
  // scripts/check-i18n.mjs), and until then those pages read this block.
  homePage: {
    metaTitle: 'Custom software development company | THODZ SOLUTIONS',
    metaDescription:
      'A software development company in Algeria building custom web, mobile, desktop and cloud software for clients worldwide. Book a free discovery call.',
    hero: {
      title: 'Custom software your business runs on',
      lead: 'Web, mobile, desktop and cloud, from a software development company in Algeria.',
      book: 'Book a discovery call',
      see: 'See the work',
      markLabel: 'The THODZ mark: three bars on a square tile. Point at a bar and it rises.',
      facts: [
        { label: 'Founded', value: '2022' },
        { label: 'People', value: '7 to 10' },
        { label: 'Time zone', value: 'UTC+1' },
      ],
    },
    expertise: {
      title: 'What we build',
      learnMore: 'More on {label}',
      items: {
        web: { label: 'Web platforms and SaaS', line: 'Storefronts, showrooms, SaaS and dashboards.', alt: 'The SADJIA CERAM showroom' },
        desktop: { label: 'Desktop software', line: 'Business apps for Windows, and tools in Rust.', alt: 'Live availability in the car rental desktop app' },
        mobile: { label: 'Mobile apps', line: 'Flutter, one codebase for iOS and Android.' },
        cloud: { label: 'Cloud and DevOps', line: 'Docker, Cloudflare and CI/CD, on a VPS, a cloud or your servers.' },
        security: { label: 'Security', line: 'Audits and hardening, from the team that built the SMART-HUNTER scanner.' },
        ai: { label: 'AI and automation', line: 'ID card detection, AI patient triage and process automation.' },
        media: { label: 'Design, video and voice', line: 'Interfaces, ad edits, Arabic and English voice-over.' },
      },
    },
    work: {
      title: 'Selected work',
      all: 'All case studies',
      read: 'Read the {name} case study',
      more: 'More projects',
      items: {
        'sadjia-ceram': { name: 'SADJIA CERAM', line: 'A tile showroom in Oran that prices a project as customers choose.', sector: 'Retail', platform: 'Web', alts: ['Chosen tiles with square metres and a running estimate'] },
        'logistics-dashboard': { name: 'Logistics dashboard', line: 'Trips, fleet costs and client balances, as a desktop app and on the web.', sector: 'Logistics', platform: 'Desktop', alts: ['The logistics overview: money received, paid out and on hand'] },
        'ability-beyond-disability': { name: 'Ability Beyond Disability', line: 'A bilingual Arabic and English site for the talents of people with disabilities in Algeria.', sector: 'Social impact', platform: 'Web', alts: ['The Ability Beyond Disability home page'] },
        'little-hafiz': { name: 'Little Hafiz', line: 'A Flutter app that helps children and adults memorise the Quran, verse by verse.', sector: 'EdTech', platform: 'Mobile', alts: ['The memorisation path in Little Hafiz', 'The Little Hafiz home screen'] },
        sahafood: { name: 'SahaFood', line: 'One Flutter app for customers, chefs and drivers, on a NestJS and PostgreSQL API.', sector: 'Foodtech', platform: 'Mobile', alts: ['Restaurants on the SahaFood home screen', 'A restaurant menu in SahaFood'] },
        tradevirtual: { name: 'TradeVirtual', line: 'Crypto trading practice with simulated funds, live prices and a leaderboard.', sector: 'Fintech', platform: 'Web', alts: ['Placing a trade order in TradeVirtual'] },
      },
      moreItems: {
        'smart-hunter': { name: 'SMART-HUNTER', sector: 'Cybersecurity', platform: 'AI/ML' },
        'thodz-builder': { name: 'THODZ Builder', sector: 'SaaS', platform: 'Web' },
        'djalil-location': { name: 'Djalil Location', sector: 'Rental', platform: 'Desktop' },
        'thodz-social': { name: 'THODZ Social', sector: 'Social', platform: 'Web' },
        'dentidz-dental-booking': { name: 'DentiDZ', sector: 'Healthcare', platform: 'SaaS' },
        'education-centre-management': { name: 'Education centre platform', sector: 'Education', platform: 'Web' },
        'surgeon-digital-clinic': { name: 'Surgeon’s digital clinic', sector: 'Healthcare', platform: 'Web' },
        'id-verification-pipeline': { name: 'ID card detection pipeline', sector: 'Computer vision', platform: 'AI/ML' },
        'chronic-disease-monitoring': { name: 'Chronic disease monitoring', sector: 'Healthtech', platform: 'Web' },
        'onyxia-jewelry': { name: 'Onyxia', sector: 'Retail', platform: 'Web' },
        sotex: { name: 'Sotex', sector: 'Retail', platform: 'Web' },
        gensior: { name: 'Gensior', sector: 'Healthcare', platform: 'Web' },
        focuslock: { name: 'Focus Lock', sector: 'Productivity', platform: 'Desktop' },
      },
    },
    openSource: {
      title: 'Open source on pub.dev',
      lead: 'Flutter and Dart packages from our verified publisher, thodz.com.',
      all: 'All packages on pub.dev',
      tabsLabel: 'Package groups',
      points: 'pub points',
      groups: { ui: 'Flutter UI', tools: 'Developer tools', reliability: 'Reliability' },
    },
    statement: {
      label: 'Our terms',
      text: 'You own the hosting, the domains and the accounts. We reply within an hour, and the first month after launch is on us.',
    },
    engage: { title: 'Four ways to work with us', from: 'Projects from' },
    team: {
      title: 'The people on your project',
      label: 'Team',
      prev: 'Previous person',
      next: 'Next person',
      photoToCome: 'Photo to come',
      linkedin: '{name} on LinkedIn',
      count: '{n} of {total}: {name}',
    },
    faq: { title: 'Common questions' },
    contact: {
      title: 'Tell us what you need built',
      book: 'Book a discovery call',
    },
  },

  // Strings the service pages add to the existing `services` block. English
  // only for now (`servicesPage` is in PENDING_TASK13); fr and ar read this.
  servicesPage: {
    book: 'Book a discovery call',
  },

  // Design 5 About and Pricing pages. English only for now (`aboutPage` and
  // `pricingPage` are in PENDING_TASK13); fr and ar read these blocks.
  aboutPage: {
    metaTitle: 'About: an engineering studio in Algiers',
    metaDescription:
      'THODZ SOLUTIONS is a full-stack engineering studio in Algiers, working remotely with clients worldwide. Meet the people on your project.',
    ogDescription: 'A full-stack engineering studio in Algiers, and the people behind it.',
    title: 'Engineers in Algiers, working worldwide',
    lead: 'THODZ SOLUTIONS is a full-stack engineering studio in Algiers. We work remotely with clients worldwide. Founded in 2022, a team of 7 to 10.',
    valuesTitle: 'How we work',
    processTitle: 'How a project runs',
    contactTitle: 'Tell us what you need built',
  },

  pricingPage: {
    metaTitle: 'Pricing: projects from $200',
    metaDescription:
      'Projects start from $200. Four ways to work with THODZ SOLUTIONS, how support is priced, how you pay, and what you own.',
    ogDescription: 'Projects from $200, four ways to work with us, and the terms behind them.',
    title: 'Projects from $200',
    lead: 'Every project starts with a free discovery call, then a written scope, team and quote. Pick the way of working that fits.',
    terms: {
      title: 'What comes with it',
      items: [
        { label: 'Support', text: 'The first month of support is free. In the months after, support is 50% off.' },
        { label: 'Replies', text: 'We reply within an hour in working hours, and always under 24 hours.' },
        { label: 'Payment', text: 'Pay by Visa, Mastercard, PayPal, bank transfer and others.' },
        { label: 'Ownership', text: 'You always own the hosting, domains and accounts. Who owns the source code depends on the engagement model.' },
        { label: 'Confidentiality', text: 'We sign an NDA on request.' },
      ],
    },
    faqTitle: 'Pricing questions',
    contactTitle: 'Tell us what you need built',
  },

  about: {
    metaTitle: 'About: engineering studio in Algiers',
    metaDescription:
      'A full-stack engineering studio in Algiers: one technical partner for teams that need it done right the first time. Meet the people behind it.',
    ogDescription: 'The people behind the engineering studio, and how we work.',
    headEyebrow: 'About us',
    heroTitle: 'THODZ SOLUTIONS builds the systems your roadmap needs, and stays on call after launch.',
    intro1:
      'We’re a full-stack engineering studio: one team covering web, mobile, desktop, DevOps, security, AI/ML, automation, UI/UX, and technical consulting, so you scope a system once, not nine vendor relationships.',
    intro2:
      'We work remotely with clients across timezones, and deliver in French, English, and Arabic when a project calls for it. Every engagement gets a documented architecture, a runbook, and an engineer who stays reachable after the system ships, not a handoff to a support queue.',
    teamEyebrow: 'Who you’ll work with',
    teamTitleSingle: 'The person who answers your email.',
    teamTitlePlural: 'The people who answer your email.',
    teamSub: 'No account managers between you and the engineers. You talk to the people writing the code.',
    coverEyebrow: 'What we cover',
    ctaTitle: 'Have a system to build?',
    ctaPrimary: 'Start a project',
    ctaSecondary: 'See how we bill',
  },

  contact: {
    metaTitle: 'Contact: start a software project',
    metaDescription:
      'Tell THODZ SOLUTIONS about the system you need. Reach us by form, WhatsApp, email, or a booked call. We reply within one business day.',
    ogDescription: 'One call with an engineer, not a salesperson. We reply within one business day.',
    eyebrow: 'Start a project',
    title: 'Tell us about the system you need.',
    bookingDetail: 'Pick a slot that suits you',
    whatsappLabel: 'WhatsApp',
    whatsappPrefill: "Hi THODZ, I'd like to talk about a project.",
    emailLabel: 'Email',
    callLabel: 'Call',
    divider: 'or send the details',
    nextEyebrow: 'What happens next',
    nextSteps: [
      { title: 'We read it', body: 'An engineer reads your message. Not a form-routing tool, and not a salesperson.' },
      { title: 'We reply in one business day', body: 'With first questions, an honest read on fit, and a proposed time to talk.' },
      { title: 'We scope it together', body: 'A call to pin down the problem, then a written scope and a number before anything is built.' },
    ],
  },

  form: {
    name: 'Name',
    email: 'Work email',
    company: 'Company',
    projectType: 'Project type',
    // Values are what the API receives and stay stable across locales; only
    // labels translate.
    typeOptions: [
      { value: 'Web', label: 'Web' },
      { value: 'Mobile', label: 'Mobile' },
      { value: 'Desktop', label: 'Desktop' },
      { value: 'DevOps', label: 'DevOps' },
      { value: 'Cybersecurity', label: 'Cybersecurity' },
      { value: 'AI/ML', label: 'AI/ML' },
      { value: 'Automation', label: 'Automation' },
      { value: 'UI/UX', label: 'UI/UX' },
      { value: 'Consulting', label: 'Consulting' },
    ],
    timeline: 'Timeline',
    timelineAsap: 'ASAP',
    timelineQuarter: '1–3 months',
    timelineFlexible: 'Flexible',
    details: 'Project details',
    detailsPlaceholder: "A sentence or two on what you're building",
    nda: 'This project is under NDA',
    error: 'Something went wrong sending your message. Email us directly at support@thodz.com instead.',
    sending: 'Sending…',
    send: 'Send',
    privacyPre: 'We use these details only to reply to you. See the ',
    privacyLink: 'privacy policy',
    privacyPost: '.',
    sentTitle: 'Message sent',
    sentBody: 'A THODZ engineer will reply within one business day.',
  },

  pricing: {
    metaTitle: 'Pricing: fixed-price software projects',
    metaDescription:
      'Fixed-price projects, monthly retainers, support plans and consulting: how engagements are structured, billed, and what the contract covers.',
    ogDescription: 'Four ways to work with us, and the contract terms behind them.',
    headEyebrow: 'Pricing & engagement',
    headTitle: 'Four ways to work with us.',
    headSub:
      'Every project is scoped and quoted before it starts, so you approve a number rather than watch one accumulate. These are the shapes those quotes take.',
    unsure:
      'Not sure which one fits? Describe the problem and we’ll tell you which of these it is, including when the answer is “none of them, you don’t need us for this.”',
    faqEyebrow: 'The details',
    faqTitle: 'The questions worth asking before you sign.',
    faqSub: 'Code ownership, billing, contracts, and what happens once the system is live.',
    ctaTitle: 'Get a number, not a brochure.',
    ctaBody:
      'Tell us what you’re building and we’ll come back within one business day with the engagement model that fits and what it would cost.',
    ctaButton: 'Start a project',
  },

  work: {
    metaTitle: 'Case studies: web, mobile and desktop',
    metaDescription:
      'Software we built and shipped: retail, healthtech, fintech, logistics, edtech and applied computer vision, with screenshots of what went live.',
    ogDescription: 'Selected engagements, with screenshots of what actually shipped.',
    headEyebrow: 'Selected work',
    headTitle: 'What we’ve shipped.',
    headSub: 'A running record of engagements. New entries land here as projects complete.',
    gridHeading: 'All case studies',
  },

  services: {
    metaTitle: 'Software engineering services',
    metaDescription:
      'Nine disciplines under one accountable team: web, mobile, desktop, DevOps, security, AI/ML, automation, UI/UX and technical consulting.',
    ogDescription: 'Nine disciplines, one team that owns the result.',
    headEyebrow: 'What we do',
    headTitle: 'Nine disciplines. One team that owns the result.',
    headSub:
      'Each of these is a page, not a bullet, because each is a different kind of problem. Start wherever yours sits.',
    readMore: 'What this involves',

    // --- detail page
    breadcrumbHome: 'Home',
    breadcrumbServices: 'Services',
    back: 'All services',
    stackLabel: 'TYPICAL STACK',
    problem: 'The problem',
    approach: 'How we build it',
    delivery: 'What you get',
    outcomes: 'In practice',
    proof: 'Proven on',
    readCase: 'Read the case study',
    startProject: 'Start a project',
    talkLabel: 'Have one of these?',
    talkTitle: 'Tell us what’s in the way.',
  },

  blog: {
    metaTitle: 'Engineering notes',
    metaDescription:
      'Write-ups from systems we actually shipped: the decisions, the constraints, and the parts that were harder than they looked.',
    ogDescription: 'Write-ups from systems we actually shipped.',
    headEyebrow: 'Writing',
    headTitle: 'Notes from the build.',
    headSub:
      'Not industry commentary. Specific problems from real projects, and what the solution cost.',
    originallyPublished: 'Originally published on',
    readingTime: '{n} min read',
    back: 'All posts',
    breadcrumbHome: 'Home',
    breadcrumbBlog: 'Writing',
    draft: 'Draft',
  },

  caseStudy: {
    breadcrumbHome: 'Home',
    breadcrumbWork: 'Work',
    back: 'Back to work',
    clientPrefix: 'Client / ',
    headlineResult: 'HEADLINE RESULT',
    challenge: 'The challenge',
    approach: 'The approach',
    result: 'The result',
    whatShipped: 'What shipped',
    stackTitle: 'Built with',
    insideBuild: 'Inside the build',
    nextCase: 'Next case study',
    nextArrow: '→',
    startProject: 'Start a project',
  },

  privacy: {
    metaTitle: 'Privacy policy',
    metaDescription: 'What THODZ SOLUTIONS collects when you contact us, why, and how to have it removed.',
    ogDescription: 'What we collect, why, and how to have it removed.',
    title: 'Privacy policy',
    updated: 'Last updated: August 2026',
    intro:
      'This site is operated by THODZ SOLUTIONS, an engineering studio based in Algeria. This page describes what personal information the site handles, why, and what you can do about it. The short version: we collect what you type into the contact form, we use it to reply to you, and nothing else.',
    sections: [
      {
        h: 'What we collect',
        items: [
          {
            lead: 'Contact form.',
            text: 'Name, work email, company, project type, timeline, and the project details you write. Sending the form transmits exactly those fields to us, by email, so an engineer can reply.',
          },
          {
            lead: 'Direct channels.',
            text: 'If you email, call, or message us on WhatsApp, we see what those services show us: your address or number and your message.',
          },
          {
            lead: 'Theme preference.',
            text: 'The light/dark toggle stores your choice in your own browser (localStorage). It never leaves your device.',
          },
        ],
      },
      {
        h: 'What we don’t do',
        items: [
          { text: 'No advertising trackers and no sale or sharing of your details with third parties.' },
          { text: 'No marketing lists: contacting us does not subscribe you to anything.' },
          { text: 'No profiling: your message is read by an engineer, not scored by a tool.' },
        ],
      },
      {
        h: 'How long we keep it',
        ps: [
          'Project inquiries are kept for as long as the conversation, or the engagement that follows it, stays live. If nothing comes of an inquiry, we have no reason to keep it.',
        ],
      },
      {
        h: 'Your choices',
        ps: [
          'Write to {email} to ask what we hold about you, have it corrected, or have it deleted. We reply within one business day, the same promise we make for project inquiries.',
        ],
      },
      {
        h: 'Service providers',
        ps: [
          'The site is hosted on Cloudflare, contact form submissions are stored in a database hosted by Supabase, and those submissions are also delivered to our inbox by an email delivery service. All three process data on our behalf to provide those functions and for no other purpose.',
        ],
      },
      {
        h: 'Changes',
        ps: [
          'If this policy changes, the date at the top changes with it. Substantive changes will be noted here, not slipped in silently.',
        ],
      },
    ],
  },

  terms: {
    metaTitle: 'Terms of service',
    metaDescription:
      'The terms that govern use of thodz.com and the baseline terms THODZ SOLUTIONS engagements are built on.',
    ogDescription: 'The terms behind the site, and the baseline every engagement contract starts from.',
    title: 'Terms of service',
    updated: 'Last updated: August 2026',
    intro:
      'These terms cover your use of this website. Client engagements are governed by a written contract signed per project; the baseline commitments below describe what those contracts are built on, so you know the shape of the deal before you ever see one.',
    sections: [
      {
        h: 'Using this site',
        items: [
          { text: 'The content here is provided to describe our services and past work.' },
          {
            text: 'Case studies describe real engagements. Where a client can’t be named, the work is described without identifying them.',
          },
          { text: 'Don’t misuse the site: no scraping at abusive rates, probing, or attempts to disrupt it.' },
        ],
      },
      {
        h: 'Engagement baseline',
        ps: ['Every project contract we sign starts from these positions:'],
        items: [
          {
            lead: 'You own the work.',
            text: 'On full payment, the code, designs, and documentation produced for your project transfer to you.',
          },
          {
            lead: 'Scope and price are written before work starts.',
            text: 'Changes are agreed as changes, not discovered on an invoice.',
          },
          {
            lead: 'Confidentiality is standard.',
            text: 'We’ll sign a reasonable NDA, and we treat unpublished project details as confidential whether one is signed or not.',
          },
          {
            lead: 'After launch.',
            text: 'Delivery includes documentation and a runbook, and fixed bug cover as defined in the contract.',
          },
        ],
      },
      {
        h: 'No warranty on site content',
        ps: [
          'The site is provided as-is. We keep it accurate, but it isn’t advice, and it isn’t a contract: nothing here creates an engagement until a scope is signed by both sides.',
        ],
      },
      {
        h: 'Liability',
        ps: [
          'To the extent permitted by law, we are not liable for damages arising from use of this website. Liability within a client engagement is defined in that engagement’s contract.',
        ],
      },
      {
        h: 'Contact',
        ps: ['Questions about these terms: {email}.'],
      },
    ],
  },
};

export default en;
