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
    body: 'The page you asked for does not exist, or has moved.',
    home: 'Back to the homepage',
    work: 'See our work',
  },

  // Design 5 home page (components/home/*). Case study names live on the
  // case studies themselves (lib/content.js `name`, translated in the overlays).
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
        web: { label: 'Web platforms and SaaS', line: 'SaaS such as THODZ Builder, storefronts, showrooms and dashboards.', alt: 'The THODZ Builder dashboard with a client’s websites, drafts and published' },
        desktop: { label: 'Desktop software', line: 'Business apps for Windows, and tools in Rust.', alt: 'Live availability in the car rental desktop app' },
        mobile: { label: 'Mobile apps', line: 'Flutter, one codebase for iOS and Android, as in SahaFood.', alt: 'Two screens of the SahaFood Flutter app: nearby restaurants and a restaurant menu' },
        cloud: { label: 'Cloud and DevOps', line: 'Docker and CI/CD, deployed to AWS, Cloudflare, a VPS or your own servers.', alt: 'Diagram: a push runs CI/CD, builds a Docker image and deploys to AWS, Cloudflare or a VPS, with monitoring, replication and backups' },
        security: { label: 'Security', line: 'Audits and hardening, from the team that built the SMART-HUNTER scanner.', alt: 'SMART-HUNTER: recon, ML-guided vulnerability prediction and automated scanning in one terminal workflow' },
        ai: { label: 'AI and automation', line: 'ID card detection, AI patient triage, and posts published to eight platforms from one calendar.', alt: 'Our publishing calendar on social.thodz.com, with posts scheduled to channels grouped by format' },
        media: { label: 'Design, video and voice', line: 'Interfaces, ad edits, Arabic and English voice-over.', alt: 'The Destruk-Auto demo site: free wreck removal in Île-de-France, with a call button' },
      },
    },
    work: {
      title: 'Selected work',
      all: 'All case studies',
      read: 'Read the {name} case study',
      more: 'More projects',
      items: {
        'thodz-drop': { line: 'Our Windows tray app that converts files mid-drag: drag, tap Alt, drop on a format.', sector: 'Utilities', platform: 'Desktop', alts: ['The drop.thodz.com home page with a file window to try the wheel'] },
        'djalil-location': { line: 'The owner’s dashboard for a car rental agency: fleet, bookings and availability, offline.', sector: 'Rental', platform: 'Desktop', alts: ['The Djalil Location dashboard: fleet counters, upcoming bookings and today’s pick-ups'] },
        'ability-beyond-disability': { line: 'A bilingual Arabic and English site for the talents of people with disabilities in Algeria.', sector: 'Social impact', platform: 'Web', alts: ['The Ability Beyond Disability home page'] },
        'little-hafiz': { line: 'A Flutter app that helps children and adults memorise the Quran, verse by verse.', sector: 'EdTech', platform: 'Mobile', alts: ['The memorisation path in Little Hafiz', 'The Little Hafiz home screen'] },
        sahafood: { line: 'One Flutter app for customers, chefs and drivers, on a NestJS and PostgreSQL API.', sector: 'Foodtech', platform: 'Mobile', alts: ['Restaurants on the SahaFood home screen', 'A restaurant menu in SahaFood'] },
        tradevirtual: { line: 'Crypto trading practice with simulated funds, live prices and a leaderboard.', sector: 'Fintech', platform: 'Web', alts: ['Placing a trade order in TradeVirtual'] },
      },
      moreItems: {
        'smart-hunter': { sector: 'Cybersecurity', platform: 'AI/ML' },
        'thodz-builder': { sector: 'SaaS', platform: 'Web' },
        'sadjia-ceram': { sector: 'Retail', platform: 'Web' },
        'logistics-dashboard': { sector: 'Logistics', platform: 'Desktop' },
        'destrukauto': { sector: 'Automotive', platform: 'Web' },
        'social-publishing': { sector: 'Marketing', platform: 'Automation' },
        'thodz-social': { name: 'THODZ Social', sector: 'Social', platform: 'Web' },
        'dentidz-dental-booking': { sector: 'Healthcare', platform: 'SaaS' },
        'education-centre-management': { sector: 'Education', platform: 'Web' },
        'surgeon-digital-clinic': { sector: 'Healthcare', platform: 'Web' },
        'id-verification-pipeline': { sector: 'Computer vision', platform: 'AI/ML' },
        'chronic-disease-monitoring': { sector: 'Healthtech', platform: 'Web' },
        'onyxia-jewelry': { sector: 'Retail', platform: 'Web' },
        sotex: { sector: 'Retail', platform: 'Web' },
        gensior: { sector: 'Healthcare', platform: 'Web' },
        focuslock: { sector: 'Productivity', platform: 'Desktop' },
      },
    },
    openSource: {
      title: 'Open source on pub.dev',
      lead: 'Flutter and Dart packages from our verified publisher, thodz.com.',
      all: 'All packages on pub.dev',
      tabsLabel: 'Package groups',
      // {date}: month and year of PUB_POINTS_SNAPSHOT (lib/content.js).
      points: 'pub points, {date}',
      groups: { ui: 'Flutter UI', tools: 'Developer tools', reliability: 'Reliability' },
    },
    statement: {
      label: 'Our terms',
      text: 'You own the hosting, the domains and the accounts. We reply within an hour in working hours, and the first month of support is free.',
    },
    engage: { title: 'Four ways to work with us', from: 'Projects from', price: '${n}' },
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

  // Strings the service pages add to the existing `services` block.
  servicesPage: {
    book: 'Book a discovery call',
  },

  // Design 5 About and Pricing pages.
  aboutPage: {
    metaTitle: 'About: an engineering studio in Algiers',
    metaDescription:
      'THODZ SOLUTIONS is a full-stack engineering studio in Algiers, working remotely with clients worldwide. Meet the people on your project.',
    ogDescription: 'A full-stack engineering studio in Algiers, and the people behind it.',
    title: 'Engineers in Algiers, working worldwide',
    lead: 'THODZ SOLUTIONS is a full-stack engineering studio in Algiers, founded in 2022. We are a team of 7 to 10 and work remotely with clients worldwide.',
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

  contact: {
    metaTitle: 'Contact: book a free discovery call',
    metaDescription:
      'Email, call or message THODZ SOLUTIONS on WhatsApp to book a free discovery call. We reply within an hour in working hours, and always within 24 hours.',
    ogDescription: 'Book a free discovery call. We reply within an hour in working hours.',
  },

  // Design 5 contact page. `subject` is the subject line of every "book a
  // discovery call" email link on the site (lib/config.js discoveryHref).
  contactPage: {
    subject: 'Discovery call',
    title: 'Book a discovery call',
    lead: 'Tell us what you need built, and we will set up a discovery call.',
    emailLabel: 'Email',
    emailAction: 'Email us',
    callLabel: 'Phone',
    whatsappLabel: 'WhatsApp',
    locationLabel: 'Where',
    location: 'Algiers, Algeria (UTC+1), working remotely.',
    replyLabel: 'Reply time',
    reply: 'Within an hour in working hours, and always within 24 hours.',
    free: 'The first call is free.',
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
    updated: 'Updated',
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
      'This site is operated by THODZ SOLUTIONS, an engineering studio based in Algeria. This page describes what personal information the site handles, why, and what you can do about it. The short version: we see what you send us when you email, call, or message us, we use it to reply to you, and nothing else.',
    sections: [
      {
        h: 'What we collect',
        items: [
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
          'The site is hosted on Cloudflare, which processes data on our behalf to provide that function and for no other purpose.',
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
