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

  home: {
    // --- hero
    heroEyebrow: 'Full-stack engineering studio in Algeria',
    intro:
      'THODZ SOLUTIONS is a full-stack engineering studio based in Algiers, Algeria. We work as a nearshore team for companies in Europe, the Gulf and the United States, overlapping the full European business day from UTC+1. One team designs, builds and runs the system, and stays reachable after it ships.',
    introServicesLabel: 'Services',
    heroTitle: 'Every layer of your software. One team that owns it.',
    heroSub:
      'We design, build and run the web, mobile, desktop and infrastructure systems your business depends on, and we stay reachable after launch.',
    heroCtaPrimary: 'Book a 30-min call',
    heroCtaSecondary: 'See shipped work',
    heroAssuranceReply: 'Reply within 1 business day',
    heroAssurancePrice: 'Fixed price before we start',

    // --- 01 problems
    problemLabel: 'Start from the problem',
    problemTitle: 'Tell us what’s in the way. We’ll show you what we’d build.',
    problemSub:
      'You don’t need to know which technology you need. Pick the sentence that sounds like your week.',
    pickerLabel: 'Common problems',
    whatWedBuild: 'What we’d build',
    firstStep: 'First step',
    weveShipped: 'We’ve shipped this',
    disciplinesNote: 'Disciplines on this job, highlighted from our nine',

    // --- 02 shipped
    shippedLabel: 'Shipped',
    shippedTitle: 'Real systems, used every day.',
    before: 'Before',
    after: 'After',
    previous: 'Previous project',
    next: 'Next project',
    readCase: 'Read the case study',
    viewAllProjects: 'View all projects',
    browseLabel: "All projects",
    browseTitle: "Browse everything we have shipped.",
    browseSub: "Filter by platform or search by name, industry or technology.",
    browseAll: "All",
    browseFilterLabel: "Filter projects by platform",
    browseSearch: "Search projects",
    browseCount: "{n} projects",
    browseEmpty: "No project matches that search.",
    browseRepo: "View on GitHub",
    browseMore: "Show more",
    browseLess: "Show less",
    // Projects in the browser without a case study page.
    extraProjects: {
      'thodz-social': { title: "THODZ Social: social network", tag: "Social · Web", summary: "A social network in plain PHP: a feed with photos and PDFs, follows, likes, comments and private chat with images and voice notes.", stack: ["PHP", "MySQL / PostgreSQL", "JavaScript", "Docker"] },
    },

    // --- proof (hidden until a real, approved quote exists)
    proofEyebrow: 'What clients say',

    // --- open source
    openSourceLabel: 'Open source',
    openSourceTitle: 'Tools we built for the world, working inside your app.',
    openSourceSub:
      'We don’t just build apps. We build the tools other developers rely on. We share them freely with developers around the world on pub.dev, the official home of Flutter tools. When you work with us, you get that same level of engineering from day one.',
    openSourcePrev: 'Previous packages',
    openSourceNext: 'Next packages',
    openSourceCarousel: 'Open-source packages',
    openSourceCta: 'View on pub.dev',
    openSourceClosing: 'This is the level of detail we bring to every project, including yours.',

    // --- 03 timeline
    timelineLabel: 'How it runs',
    timelineTitle: 'What you get at every step. No surprises.',
    timelineSub:
      'You talk directly to the engineer building your project, and you see real progress all the way through, not just at the end.',

    // --- 04 pricing
    pricingLabel: 'Pricing',
    pricingTitle: 'You see the number before we write a line of code.',
    pricingSub:
      'Three ways to work together. Answer two questions and we’ll point to the one that fits.',
    qKnown: 'Do you know exactly what you need built?',
    qLive: 'Is the system already live?',
    yes: 'Yes',
    no: 'No',
    notYet: 'Not yet',
    fitsYourAnswers: 'Fits your answers',
    cardCta: 'Start here',
    pricingCta: 'All models, billing & contract terms',

    // --- 05 faq
    faqLabel: 'Before you sign',
    faqTitle: 'Questions clients ask us first.',
    faqSub: 'Something else? Ask on',

    // --- 06 start
    startLabel: 'Start',
    startTitle: 'Tell us what’s slow, broken or missing.',
    preferToTalk: 'Prefer to talk?',
    channelBookSub: 'Pick a slot that suits you',
    channelEmail: 'Email',
    startNote:
      'Algeria · UTC+1 · working remotely with clients in French, English and Arabic.',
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
