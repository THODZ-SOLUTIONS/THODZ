export const VALUES = [
  { title: 'No account managers', description: 'You talk to the engineers writing the code.' },
  { title: 'Documented', description: 'Every engagement gets a documented architecture and a runbook.' },
  { title: 'Reachable after launch', description: 'An engineer stays reachable after the system ships, not a handoff to a support queue.' },
];

// ---------------------------------------------------------------------------
// Team
// ---------------------------------------------------------------------------
// Real people only, in the order design 5 shows them. `photo` is a path under
// /public/team, or null until that person's photo is supplied (the six missing
// photos arrive before launch). `line` is the one-sentence summary, or null.
export const TEAM = [
  {
    slug: 'hatem-telli',
    name: 'Hatem Telli',
    role: 'Founder & Tech Lead',
    line: 'Scopes and leads every THODZ engagement; MSc in cryptography and information security.',
    linkedin: 'https://www.linkedin.com/in/tellihatem/',
    photo: '/team/hatem-telli.webp',
  },
  {
    slug: 'hachem-djefafla',
    name: 'Hachem Djefafla',
    role: 'Co-founder & Mobile Lead Engineer',
    line: 'Leads mobile architecture and core features, and publishes our Flutter packages on pub.dev.',
    linkedin: 'https://www.linkedin.com/in/hachem-djefafla/',
    photo: null,
  },
  {
    slug: 'mehdi-der',
    name: 'Mehdi Der',
    role: 'Head of Business Operations & Blockchain Developer',
    line: 'Runs business operations since 2024 and builds privacy-first blockchain systems in Rust and Move.',
    linkedin: 'https://www.linkedin.com/in/mehdi-der-6a4002287/',
    photo: null,
  },
  {
    slug: 'sadek-nadji-guettaf',
    name: 'Sadek Nadji Guettaf',
    role: 'Backend Lead & DevOps',
    line: 'Leads backend and DevOps, and helped ship THODZ Drop.',
    linkedin: 'https://www.linkedin.com/in/guettaf-nadji/',
    photo: null,
  },
  {
    slug: 'abdeslem-merabti',
    name: 'Abdeslem Merabti',
    role: 'Security Operations Lead',
    line: null,
    linkedin: 'https://www.linkedin.com/in/abdeslem-merabti-61497a18a/',
    photo: null,
  },
  {
    slug: 'akram-belhadi',
    name: 'Akram Belhadi',
    role: 'Data Analyst & AI Specialist',
    line: 'Computer vision and data work at THODZ since 2022.',
    linkedin: 'https://www.linkedin.com/in/akrambelhadi/',
    photo: null,
  },
  {
    slug: 'seifeddine-ch',
    name: 'Seifeddine CH',
    role: 'Full Stack Developer',
    line: 'Built DentiDZ, the surgeon’s triage platform and the education centre platform.',
    linkedin: 'https://www.linkedin.com/in/seifeddine-ch-175466264/',
    photo: null,
  },
];

// ---------------------------------------------------------------------------
// Engagement models
// ---------------------------------------------------------------------------
// `startingAt` is the published floor in US dollars: projects start from $200.
// Only the fixed-scope entry carries it; the others stay scoped per project.
export const ENGAGEMENTS = [
  {
    name: 'Fixed scope',
    line: 'One written scope and one price, built in sprints with a demo after each.',
    startingAt: 200,
  },
  {
    name: 'Dedicated team',
    line: 'Engineers and designers who work only on your product.',
    startingAt: null,
  },
  {
    name: 'Team extension',
    line: 'Our engineers join your team and work in your tools.',
    startingAt: null,
  },
  {
    name: 'Monthly retainer',
    line: 'A set of hours each month for changes, fixes and support.',
    startingAt: null,
  },
];

// ---------------------------------------------------------------------------
// Open source
// ---------------------------------------------------------------------------
// The twelve packages on the THODZ pub.dev publisher (thodz.com), as shown on
// design 5. `points` is the pub points score on PUB_POINTS_SNAPSHOT, the date
// the page shows next to every score (update both together).
// `group` picks the tab: ui (Flutter UI), tools (Developer tools) or
// reliability (Reliability). The link is derived: https://pub.dev/packages/<name>.
export const PUB_POINTS_SNAPSHOT = '2026-12-17';

export const OPEN_SOURCE = [
  { name: 'ui_memory', group: 'ui', line: 'Remembers scroll, tabs and pages across restarts.', points: 160 },
  { name: 'expressive_press', group: 'ui', line: 'Material 3 Expressive press on any widget.', points: 160 },
  { name: 'api_overlay_toast', group: 'ui', line: 'Toasts built from REST and WebSocket payloads.', points: 160 },
  { name: 'form_draft', group: 'ui', line: 'Keeps form drafts when the app is killed.', points: 160 },
  { name: 'hijri_toolkit', group: 'ui', line: 'Hijri dates, in Arabic or English.', points: 160 },
  { name: 'layercraft', group: 'tools', line: 'Generates Clean Architecture and BLoC features.', points: 150 },
  { name: 'flutter_mobile_doctor', group: 'tools', line: 'Finds Android and iOS setup problems.', points: 160 },
  { name: 'archlens', group: 'tools', line: 'Picks the tests a branch affects.', points: 150 },
  { name: 'leak_radar_pro', group: 'tools', line: 'Catches memory leaks on the device.', points: 150 },
  { name: 'operation_recovery', group: 'reliability', line: 'Recovers operations with uncertain outcomes.', points: 160 },
  { name: 'invalidation_coordinator', group: 'reliability', line: 'Batches keyed invalidations safely.', points: 160 },
  { name: 'push_permission_flow', group: 'reliability', line: 'A testable notification permission flow.', points: 160 },
];

// ---------------------------------------------------------------------------
// Process (About)
// ---------------------------------------------------------------------------
// How a project runs, in order. Each step states only a publishable fact (see
// the plan's Global Constraints); do not add a claim that is not one of them.
export const TIMELINE = [
  { when: '01', title: 'A free discovery call.', text: 'We talk through what you need built.' },
  { when: '02', title: 'A written scope, team and quote.', text: 'You see what will be built, who will build it and what it costs.' },
  { when: '03', title: 'We build in sprints.', text: 'Work moves in sprints, with regular demos along the way.' },
  { when: '04', title: 'We launch.', text: 'The project goes live, and the hosting, domains and accounts stay yours.' },
  { when: '05', title: 'Ongoing support.', text: 'The first month of support is free. In the months after, support is 50% off.' },
];

// ---------------------------------------------------------------------------
// FAQ (home)
// ---------------------------------------------------------------------------
// Commitments, not marketing copy: each answer states a publishable fact (see
// the plan's Global Constraints). Do not add a claim that is not one of them.
export const FAQ = [
  { id: 'start', q: 'How does a project start?', a: 'A free discovery call, then a written scope, team and quote.' },
  { id: 'cost', q: 'What does it cost?', a: 'Projects start from $200. Pay by card, PayPal or bank transfer.' },
  { id: 'ownership', q: 'Who owns what you build?', a: 'Hosting, domains and accounts are yours; who owns the code depends on the engagement model. NDA on request.' },
  { id: 'reply', q: 'How fast do you reply?', a: 'Within an hour in working hours, always within a day.' },
  { id: 'after-launch', q: 'What happens after launch?', a: 'The first month of support is free, then it is half price.' },
];

// ---------------------------------------------------------------------------
// Case studies
// ---------------------------------------------------------------------------
// Real, shipped work. Keep this list honest: no placeholder metrics or
// invented client names. Add entries here as engagements are completed.
// `hidden: true` keeps an entry's data in place (and its detail page
// un-generated, so the URL 404s) without deleting it. Use this to pull a
// case study from the public site temporarily.
//
// `images` are real screenshots of the shipped product, stored under
// /public/work/<slug>/. The first image is used as the card thumbnail and the
// detail-page lead. `tall: true` marks a full-page capture, which is framed
// as a scroll rather than a viewport. An entry with no images falls back to
// the generated cover motif, so adding screenshots later is a data-only edit.
//
// `quote` is an optional approved client quote shown on the detail page. Real
// and attributable, or absent.
const ALL_CASE_STUDIES = [
  {
    slug: 'dentidz-dental-booking',
    name: 'DentiDZ',
    tag: 'Healthcare · SaaS',
    category: 'Web',
    title: 'DentiDZ: dental booking SaaS for Algerian clinics',
    metaDescription: 'A multi-tenant dental booking platform for Algeria: a Flutter patient app, an Arabic clinic dashboard and deposits that cut no-shows.',
    summary:
      'A multi-tenant dental appointment platform for Algeria: patients book from a Flutter app, clinics run their day from an Arabic dashboard, and a reservation deposit makes a booked slot worth keeping.',
    stack: ['FastAPI', 'PostgreSQL (Supabase)', 'Next.js', 'Flutter', 'RTL Arabic'],
    metric: '5 roles · 3 apps · 1 backend',
    before: 'Patients booked by phone, and a missed appointment cost the clinic the whole slot.',
    after: 'Patients book and pay a deposit in the app; the clinic sees every slot and payment in one dashboard.',
    challenge:
      'Dental clinics in Algeria lose hours every week to appointments nobody turns up for. Booking happens by phone, there is nothing at stake for the patient, and the clinic only learns the slot is empty when the chair is. A booking tool alone does not fix that, and a single-clinic tool does not scale: the platform had to host many independent clinics, keep each one’s patients and money strictly apart, and still let a patient search across all of them by wilaya, service and availability.',
    approach:
      'We built one FastAPI backend on PostgreSQL and put three clients on it: a Flutter app for patients, a Next.js dashboard for clinic staff, and a Super Admin console for the platform. Every request carries its clinic, and role-based access separates the clinic owner, dentist, secretary, patient and platform admin, so tenancy is enforced on the server rather than trusted to the interface. Slots are locked against double booking, and each appointment moves through an explicit lifecycle: pending payment, confirmed, completed, cancelled, no-show, refunded or expired. A payment abstraction takes the reservation deposit, with BaridiMob confirmed manually until card payments are connected. Clinics pay a subscription, and the platform enforces it. The whole interface is Arabic, right to left.',
    result:
      'The platform is demo-ready and prepared for deployment: backend tests pass, migrations and seed data run against Supabase, and production configuration is validated by a smoke test before anything goes live. The deposit flow, appointment lifecycle and clinic subscriptions have been through QA end to end. What remains is the part that needs outside contracts rather than code: live CIB and Edahabia payments, SMS and WhatsApp reminders, real maps, and the app store releases.',
    outcomes: [
      'Multi-tenant clinics, isolated on the server by clinic membership',
      'Five roles: Super Admin, clinic owner, dentist, secretary and patient',
      'Patient search by wilaya, dentist, service and availability',
      'Double-booking prevention and a seven-state appointment lifecycle',
      'Reservation deposits through a payment abstraction, BaridiMob confirmed manually',
      'SaaS plans and subscription enforcement per clinic',
      'JWT authentication with refresh-token rotation',
      'Arabic, right-to-left web dashboard and mobile app',
    ],
    images: [
      { src: '/work/dentidz-dental-booking/clinic-dashboard.webp', w: 1422, h: 904, alt: 'DentiDZ clinic dashboard in Arabic with today’s appointments, confirmed bookings, revenue and no-show rate', caption: 'The clinic dashboard: today’s bookings, revenue and no-show rate' },
      { src: '/work/dentidz-dental-booking/patient-app.webp', w: 1600, h: 1120, alt: 'Three screens of the DentiDZ Flutter patient app: search by wilaya and service, a list of nearby dentists, and slot selection', caption: 'The patient app: search, choose a dentist, pick a slot' },
      { src: '/work/dentidz-dental-booking/booking-and-deposit.webp', w: 1600, h: 1120, alt: 'DentiDZ dentist profile, deposit payment screen with CIB, Edahabia, BaridiMob and pay-at-clinic options, and the patient’s upcoming appointments', caption: 'Profile, deposit and the patient’s own appointments' },
      { src: '/work/dentidz-dental-booking/appointments.webp', w: 1422, h: 904, alt: 'DentiDZ appointment management list with payment status, accept and reject actions, and attendance for each booking', caption: 'Appointments: accept or reject, and record attendance' },
      { src: '/work/dentidz-dental-booking/super-admin.webp', w: 1422, h: 904, alt: 'DentiDZ Super Admin dashboard with platform revenue, clinics, bookings and subscription plans', caption: 'Super Admin: clinics, plans and platform revenue' },
    ],
  },
  {
    slug: 'education-centre-management',
    name: 'Education centre platform',
    tag: 'Education · Web',
    category: 'Web',
    title: 'An education centre platform: courses, teachers, site',
    metaTitle: 'Education centre management platform',
    metaDescription: 'A platform for tutoring and training centres: courses, teachers, announcements and a public site, all run from one Arabic admin.',
    summary:
      'A management platform for private tutoring and training centres: a public website that lists courses and news, an admin dashboard for courses, teachers and content, and a portal where teachers manage their own profile.',
    stack: ['React', 'TypeScript', 'Vite', 'Tailwind CSS', 'shadcn/ui', 'Supabase'],
    metric: 'Public site + admin + teacher portal',
    before: 'Courses, teachers and notices lived in spreadsheets, WhatsApp groups and paper.',
    after: 'One admin publishes courses and news, and the public site updates with them.',
    challenge:
      'A tutoring or training centre runs on information that changes every week: which courses open, what they cost, which teacher takes them, how many places are left, and which notice students must not miss. Most centres keep that across spreadsheets, WhatsApp groups and a Facebook page that is never quite current, so parents phone to ask what the website should already say. The centre needed a public site that is always accurate because it is fed by the same data the staff work in, and an admin simple enough that nobody has to ask a developer to publish a course.',
    approach:
      'We built a React and TypeScript application on Vite, with Tailwind and shadcn/ui for the interface and Supabase for the database and file storage. The public side lists courses with price, schedule, room, teacher and status, publishes announcements with four priority levels and a target audience, and carries a blog for the centre’s own articles. The admin dashboard adds, edits and retires courses, teachers, announcements and posts, and summarises enrolment, revenue and occupancy at a glance. Teachers get their own portal to keep their profile current and post to their students. The interface is Arabic first, with English and a dark theme, and every table sits behind Supabase row-level security.',
    result:
      'The centre publishes from one place, and the website reflects it the moment it is saved: a new course, a changed price or an urgent notice reaches parents without anyone editing a page. Teachers maintain their own profiles instead of sending updates to the office. The screenshots here are from a build loaded with demonstration data, so the figures shown are illustrative rather than a client’s results.',
    outcomes: [
      'Public course catalogue with price, schedule, room, teacher and places left',
      'Announcements with four priority levels and a target audience',
      'A blog with views, likes and reading time per article',
      'Admin dashboard for courses, teachers, announcements and posts',
      'Enrolment, revenue and occupancy summarised on the dashboard',
      'Teacher portal for profiles and announcements',
      'Arabic and English, right to left, with light and dark themes',
    ],
    images: [
      { src: '/work/education-centre-management/admin-dashboard.webp', w: 1600, h: 1000, alt: 'Arabic admin dashboard of the education centre platform showing revenue, enrolled students, occupancy rate and recent activity', caption: 'The admin dashboard, shown with demonstration data' },
      { src: '/work/education-centre-management/course-catalogue.webp', w: 1600, h: 1000, alt: 'Public course catalogue with search, filters and course cards showing price, schedule, room and teacher', caption: 'The public catalogue: price, schedule and teacher on every course' },
      { src: '/work/education-centre-management/mobile-site.webp', w: 1600, h: 1120, alt: 'Three mobile screens of the centre’s website: the course list, announcements with an urgent notice, and the blog', caption: 'On a phone: courses, announcements and the blog' },
      { src: '/work/education-centre-management/course-management.webp', w: 1600, h: 1000, alt: 'Course management screen with enrolment against capacity and price for each course', caption: 'Course management: enrolment against capacity, per course' },
      { src: '/work/education-centre-management/announcements-admin.webp', w: 1600, h: 1000, alt: 'Announcement management screen with priority, audience, views, comments and likes for each notice', caption: 'Announcements: priority, audience and engagement' },
    ],
  },
  {
    slug: 'surgeon-digital-clinic',
    name: 'Surgeon’s digital clinic',
    tag: 'Healthcare · Web',
    category: 'Web',
    title: 'A surgeon’s digital clinic, with AI patient triage',
    metaTitle: 'A surgeon’s digital clinic with AI triage',
    metaDescription: 'A surgeon’s website that books patients, answers them with an AI triage assistant and encrypts their data, run from a private dashboard.',
    summary:
      'A website and patient platform for a gastrointestinal surgeon in Algeria: credentials and surgical education up front, an AI assistant that triages questions, online booking, and a private dashboard for the practice.',
    client: 'A gastrointestinal surgeon, Algeria',
    stack: ['Next.js 14', 'TypeScript', 'Tailwind CSS', 'Framer Motion', 'Supabase', 'Google Gemini'],
    metric: 'Website, AI triage and dashboard in one',
    before: 'Patients found the surgeon by word of mouth and asked every question by phone.',
    after: 'They read, ask the assistant, and book online; the surgeon works from one dashboard.',
    challenge:
      'Patients now choose a surgeon online, often before they ever call, and they arrive with questions the receptionist cannot answer and the surgeon has no time to. A brochure site does not change that. The practice needed a site that earns trust in the first screen, answers the routine questions safely, recognises the ones that are not routine, and turns a visitor into a booked appointment. Because the data is medical, it also had to treat names, phone numbers and messages as things that must be unreadable to anyone but the surgeon.',
    approach:
      'We built it on Next.js 14 with TypeScript and Tailwind, with Framer Motion for a deliberate, premium feel in navy and gold. The public side presents credentials, hospitals and specialities, a surgical video library, an interactive anatomy guide, before-and-after results and pre- and post-operative guides. An assistant built on Google Gemini talks to patients, answers general questions and flags anything that sounds urgent towards emergency care rather than a booking. Appointments, messages, reviews and videos live in Supabase behind row-level security; patient names, phones and messages are encrypted with AES-256-GCM before they are stored, forms are sanitised, and repeat submissions are rate-limited. The site installs as an app on Android and iPhone.',
    result:
      'The surgeon runs the practice’s online side from one private dashboard: appointments to confirm or cancel and export to Excel, patient messages, reviews to approve, and the videos and cases shown on the site. Patients get answers at any hour and book without a phone call. The public pages in these screenshots are the live site; the dashboard is shown with demonstration data, because the real one holds patient records.',
    outcomes: [
      'Premium, Arabic-first website with credentials, hospitals and specialities',
      'AI assistant that triages questions and directs urgent cases to emergency care',
      'Online booking with slot availability checked on the server',
      'Surgical video library, interactive anatomy and pre- and post-op guides',
      'Patient data encrypted with AES-256-GCM before storage',
      'Input sanitisation and rate limiting on every public form',
      'Installable as an app on Android and iPhone',
      'Private dashboard for appointments, messages, reviews and content',
    ],
    images: [
      { src: '/work/surgeon-digital-clinic/home.webp', w: 1600, h: 1000, alt: 'Surgeon website home page in navy and gold with the monogram, speciality, years of experience and booking buttons', caption: 'The live home page: credentials and booking in the first screen' },
      { src: '/work/surgeon-digital-clinic/mobile-site.webp', w: 1600, h: 1120, alt: 'Three mobile screens of the surgeon’s site: the home page, the surgical video library and the contact page', caption: 'On a phone: home, video library and contact' },
      { src: '/work/surgeon-digital-clinic/appointments-dashboard.webp', w: 1600, h: 1000, alt: 'The surgeon’s private dashboard with pending, confirmed and today’s appointments, Excel export and confirm or cancel actions', caption: 'The private dashboard, shown with demonstration data' },
      { src: '/work/surgeon-digital-clinic/patient-guide.webp', w: 1600, h: 1000, alt: 'Pre-operative guide covering fasting, medication and required tests, with a PDF download and a link to the medical chat', caption: 'Patient guide: what to do before the operation' },
      { src: '/work/surgeon-digital-clinic/messages-inbox.webp', w: 1600, h: 1000, alt: 'Dashboard inbox listing patient messages with subject and date', caption: 'Patient messages, in one inbox' },
    ],
  },
  {
    slug: 'sadjia-ceram',
    name: 'SADJIA CERAM',
    tag: 'Retail · Web',
    category: 'Web',
    title: 'SADJIA CERAM: digital showroom',
    metaDescription: 'A digital tile catalogue and real-time price estimator for a retailer in Oran, replacing phone-quoted pricing with self-serve browsing.',
    client: 'SADJIA CERAM, Es Senia, Oran',
    summary: 'A digital product catalog and real-time price estimator for a ceramic tile retailer in Oran, replacing phone-quoted pricing with self-serve browsing and quoting.',
    stack: ['HTML/CSS/JS', 'Admin dashboard', 'DZD pricing engine'],
    metric: 'Catalog + estimator + admin, one build',
    before: 'Customers phoned the shop to get a price for every tile and every project.',
    after: 'They browse the catalog and get a real-time DZD estimate for their room, on their own.',
    challenge: 'SADJIA CERAM sells premium floor and wall tiles from a showroom in Es Senia, Oran. Every enquiry ran through the same bottleneck: a customer saw a tile somewhere, called the showroom, described it, and waited while someone worked out what a room of it would cost. Nothing about the catalogue or the pricing existed anywhere a customer could reach on their own, so the showroom team spent their day quoting by phone instead of selling, and customers arrived with no idea of budget.',
    approach: 'We built the showroom as a product customers can use before they call. The catalogue is filterable by collection, tile dimension, and type, so a customer narrows to the four tiles worth considering rather than scrolling a spreadsheet. Each product page carries the real dimensions and the real per-square-metre price. The estimator sits on top: enter a surface area, add several tiles to a project, and it returns a formatted total in Algerian dinar, computed with the same pricing rules the showroom uses by hand. Behind it, an admin dashboard lets the showroom team add products, upload imagery, and change dimensions and prices without touching code or waiting on us. WhatsApp, Instagram, and the showroom’s Google Maps location are wired into every page, because in this market the enquiry finishes on WhatsApp whether or not you plan for it.',
    result: 'The showroom now runs a live catalogue and quoting tool customers use before ever picking up the phone, and a management dashboard the team operates day to day. Pricing changes take one person a minute instead of a call to a developer, which matters in a category where the price per square metre moves with the exchange rate.',
    outcomes: [
      'Self-serve catalogue with filtering by dimension, type, and collection',
      'Real-time project estimator priced per m², formatted in DZD',
      'Admin dashboard for products, imagery, dimensions, and pricing',
      'WhatsApp, social, and Maps routes to the physical showroom on every page',
      'Responsive across mobile, tablet, and desktop',
    ],
    images: [
      { src: '/work/sadjia-ceram/home.webp', w: 1301, h: 3835, tall: true, alt: 'SADJIA CERAM home page: hero, collections, and featured products with per-square-metre pricing', caption: 'Home: collections and featured products, priced per m²' },
      { src: '/work/sadjia-ceram/filter.webp', w: 1301, h: 1971, tall: true, alt: 'Product catalogue filtered by tile dimension and type', caption: 'Catalogue filtering by dimension and type' },
      { src: '/work/sadjia-ceram/details.webp', w: 1301, h: 1834, tall: true, alt: 'Product detail page for a single tile with dimensions and pricing', caption: 'Product detail with dimensions and pricing' },
      { src: '/work/sadjia-ceram/dashboard.webp', w: 1899, h: 913, alt: 'Admin dashboard for managing products, dimensions, and prices', caption: 'Admin dashboard the showroom team runs day to day' },
    ],
  },
  {
    slug: 'logistics-dashboard',
    name: 'Logistics dashboard',
    tag: 'Logistics · Desktop',
    category: 'Desktop',
    title: 'Logistics & distribution management dashboard',
    summary: 'A desktop and web dashboard for tracking transportation and distribution operations, packaged as a native app alongside a Supabase-backed web deployment.',
    stack: ['Electron', 'Vite + TypeScript', 'Supabase'],
    metric: 'Desktop + web from one codebase',
    before: 'Transport and distribution tracked across separate tools and spreadsheets.',
    after: 'One native app, plus a web version from the same codebase, tracks it all.',
    challenge:
      'A transportation and distribution operation needed one system to track fleet, deliveries, and the financial side of the business, deployable both as an installed desktop tool and a hosted web app. The financial side is the part that usually escapes: trips are dispatched in one place, driver advances are settled in another, supplier invoices arrive on paper, and what a client actually owes is reconstructed at month end from several spreadsheets that disagree. Nobody can answer the only question that matters — how much cash is in the business right now, and who is holding the rest of it. The fleet is visible; the money is not.',
    approach:
      'We built the dashboard once in Vite and TypeScript and shipped it two ways: an Electron desktop build for local, offline-tolerant use, and a Supabase-backed web deployment, from the same codebase and the same data layer. The money is modelled as a reconciliation rather than a report: cash in the account is derived as collections from clients, minus payments to drivers, minus payments to suppliers, minus operating expenses, and the figure is shown as that equation rather than as a total, so a number that looks wrong can be traced to the side that moved. Around it sit per-client ledgers carrying invoiced, collected, outstanding and prepaid balances; driver account settlement; supplier accounts; and other fleet expenses, each filterable to a date range. The interface is Arabic throughout, laid out right to left.',
    result:
      'A single dashboard covering distribution operations and the financials underneath them, packaged for both desktop installs and web access, where the cash position is a derived figure a manager can audit rather than a number someone typed. Advances and debts live on the client record instead of in a separate book, so the question "what does this client owe us" has one answer and it is the same answer on both builds. Month end stops being a reconstruction.',
    outcomes: [
      'One TypeScript codebase, two delivery targets',
      'Electron build for installed, local-first use',
      'Supabase-backed web deployment sharing the same data layer',
      'Cash position derived as an equation, traceable to the entry that moved it',
      'Per-client ledgers with invoiced, collected, outstanding and prepaid balances',
      'Driver settlement and supplier accounts in the same period filter',
      'Arabic interface, right to left throughout',
    ],
    images: [
      { src: '/work/logistics-dashboard/dashboard.webp', w: 1435, h: 937, alt: 'Unified financial dashboard showing cash flow, customer balances, and driver settlements', caption: 'The unified dashboard: cash flow, customer accounts, driver settlements' },
    ],
  },
  {
    slug: 'ability-beyond-disability',
    name: 'Ability Beyond Disability',
    tag: 'Social impact · Web',
    category: 'Web',
    title: 'Ability Beyond Disability',
    client: 'رغم إعاقتي أبدع: national talent showcase, Algeria',
    summary: 'A bilingual (Arabic/English) landing page showcasing the talents and achievements of people with disabilities across Algeria.',
    stack: ['HTML/CSS', 'Bilingual (AR/EN)'],
    metric: 'Nationwide talent showcase',
    before: 'Talented people with disabilities across Algeria had no shared showcase.',
    after: 'A bilingual Arabic / English page presenting their talents and achievements nationwide.',
    challenge:
      'People with disabilities across Algeria needed a public platform to showcase their creative and professional work: one that reads as a polished showcase, not a charity page. That distinction is the whole brief, and it is mostly made in design decisions rather than in words. A charity page leads with need, uses soft colours and stock photography, and puts a donate button where the work should be. A showcase leads with the work, names the person and their specialisation the way a portfolio site would, and treats the reader as someone who might hire them. The second is harder because it requires the material to carry itself.',
    approach:
      'We designed a visually engaging, accessible static site: a talent gallery with specialisation and location for each person, national statistics on registered talents and provinces represented, an events section for workshops and exhibitions, and a newsletter signup. The gallery is the page — each card carries a name, a specialisation, a province and tags, which is the information a visitor needs to take someone seriously rather than sympathetically. The national counters sit beneath the hero as context rather than as the pitch. It is built to load fast with no backend dependency, and written in both Arabic and English so it reads natively to its audience rather than as a translation of one into the other.',
    result:
      'A live, accessible showcase site highlighting talent from across Algeria’s provinces. With no backend, there is nothing to keep running and nothing that can be down on the day an exhibition drives traffic to it, which matters for a platform whose busiest moments are the ones it cannot schedule. The site is also cheap enough to host indefinitely, which for a community project is not a detail: the ones that disappear usually do so because somebody stopped paying for a server, not because the work ran out.',
    outcomes: [
      'Talent gallery with specialisation, location, and tags per person',
      'National statistics: registered talents, provinces, artworks, events',
      'Events section for workshops, exhibitions, and competitions',
      'Written natively in Arabic and English, not translated from one',
      'Static build: nothing to operate, nothing to be down on a busy day',
      'Bilingual Arabic/English, no backend dependency',
    ],
    images: [
      { src: '/work/ability-beyond-disability/home.webp', w: 1600, h: 1120, alt: 'Ability Beyond Disability home page: hero, talent of the week, and national statistics', caption: 'Home: talent of the week, and the national counters beneath it' },
      { src: '/work/ability-beyond-disability/talents.webp', w: 1600, h: 1120, alt: 'Talent gallery cards showing each person’s specialisation, province, and tags', caption: 'The gallery: specialisation, province, and tags per person' },
      { src: '/work/ability-beyond-disability/events.webp', w: 1600, h: 1120, alt: 'Events section listing workshops, exhibitions, and competitions', caption: 'Events: workshops, exhibitions, and competitions' },
    ],
  },
  {
    slug: 'little-hafiz',
    name: 'Little Hafiz',
    tag: 'EdTech · Mobile',
    category: 'Mobile',
    title: 'Little Hafiz: Quran memorization app',
    summary: 'A Flutter Quran memorization app for kids and adults, with verse-by-verse listening, progress tracking, and an installable offline-capable web build.',
    stack: ['Flutter', 'PWA / offline-capable', 'Cross-platform'],
    metric: 'Web, iOS & Android from one codebase',
    before: 'Memorization practice depended on a teacher or a printed copy being nearby.',
    after: 'Verse-by-verse listening and progress tracking on any phone, even offline.',
    challenge:
      'Quran memorization apps are common, but few are built for kids specifically, with progress parents can actually follow. A child’s app has constraints an adult’s does not: the home screen has to be destinations rather than a menu, the targets have to suit a six-year-old’s hand, and nothing can punish a wrong tap. The parent needs a way in that the child cannot wander into. And audio is not a feature here, it is the product — memorisation works by listening and repeating, so a verse that stops to buffer does not degrade the session, it ends it, and the places these apps are used are not reliably online. A child does not retry a failed load; they put the phone down.',
    approach:
      'One Flutter codebase spans the lot: verse-by-verse listening, several memorisation methods, progress tracking, and builds for iOS, Android and the web from the same source. The home screen is four destinations rather than a menu — memorise a surah, listen and repeat, games, and parent mode behind a lock — in Arabic, laid out right to left, with targets sized for a child rather than scaled down from a desktop layout. Audio is cached so the listen-and-repeat loop keeps running without a connection, because the loop is the method. Progress is recorded per surah, which is what a parent can act on; time spent in the app is not.',
    result:
      'A cross-platform memorization app installable straight from the browser, no app-store gatekeeping required. That matters more than it sounds for reach: a parent can be using it a minute after following a shared link, with no store account to create, no review queue between a fix and the child who needs it, and no large download on a connection that may be metered. The same source still produces the iOS and Android builds for families who would rather install from a store.',
    outcomes: [
      'Verse-by-verse listening with surah browsing',
      'Multiple memorization methods and progress tracking',
      'Four destinations on the home screen, not a menu',
      'Audio cached so listen-and-repeat keeps working offline',
      'Parent mode behind a lock, with progress recorded per surah',
      'Arabic interface, right to left, sized for a child’s hand',
      'Installable, offline-capable PWA plus iOS and Android builds',
    ],
    images: [
      { src: '/work/little-hafiz/home.webp', w: 1355, h: 911, alt: 'Little Hafiz home screen with memorize, listen and repeat, games, and parent mode', caption: 'Home: memorise, listen and repeat, games, and parent mode' },
      { src: '/work/little-hafiz/phone.webp', w: 1290, h: 2796, tall: true, alt: 'Parent mode screen on a phone, gated behind a lock', caption: 'Parent mode on the phone build' },
    ],
  },
  {
    slug: 'sahafood',
    name: 'SahaFood',
    category: 'Mobile',
    tag: "Foodtech · Mobile",
    title: "SahaFood: food delivery platform",
    summary: "A food delivery platform with one Flutter app for customers, restaurant chefs and delivery drivers, backed by a NestJS, PostgreSQL and Redis API.",
    metric: "Customers, chefs and drivers in one app",
    before: "Orders came in by phone or through marketplaces that take a cut of every sale.",
    after: "Customers order in the app, chefs run the kitchen queue and drivers deliver, on one platform.",
    challenge: "Food delivery in the target market runs through phone orders and third-party apps that take a commission on every sale and own the customer relationship. SahaFood needed its own channel: an app customers would actually use, and the tools restaurants and drivers need behind it, without three separate products to maintain.",
    approach: "One Flutter app serves all three roles; staff accounts pick their role after signing in. Customers sign up with an Algerian phone number and OTP, browse nearby restaurants on OpenStreetMap, order, pay by card or cash on delivery and track the order to their door. Behind it, a NestJS API on PostgreSQL and Redis runs the order lifecycle from pending to delivered, with role checks at every step, an audit log of every status change and notifications for the customer.",
    result: "The customer app works end to end against the live API: browsing, cart, checkout, vouchers, ratings, favourites, notifications and order tracking. The chef and delivery apps are built and being connected to the same API.",
    outcomes: [
      "One Flutter app for customers, chefs and delivery drivers",
      "Phone sign-up with OTP, JWT access and refresh tokens",
      "Order lifecycle with role checks and an audit log of every status change",
      "Nearby restaurants on OpenStreetMap, card or cash on delivery",
      "NestJS, Prisma, PostgreSQL and Redis API with Swagger documentation",
    ],
    stack: ['Flutter', 'NestJS', 'PostgreSQL', 'Redis'],
    images: [],
  },
  {
    slug: 'id-verification-pipeline',
    name: 'ID card detection pipeline',
    tag: 'Computer vision · AI/ML',
    category: 'AI/ML',
    title: 'ID card detection & segmentation pipeline',
    summary: 'A computer-vision pipeline that detects, segments, and perspective-corrects Algerian ID cards from a phone camera frame, producing an OCR-ready crop.',
    stack: ['YOLOv8', 'ONNX / TFLite', 'Python + Flutter'],
    metric: 'Camera frame to OCR-ready crop, on-device',
    challenge:
      'Reading an ID card reliably from a phone photo means handling rotation, partial framing, and inconsistent lighting before OCR ever runs. The photo taken at a counter is never the photo a dataset was built from: the card lies at an angle on a desk, a corner falls outside the frame, a window throws glare across the laminate, and the hand holding the phone moves while the shutter fires. Hand that straight to an OCR engine and it does not fail — it returns plausible nonsense, characters that look like a name and a number and are neither. That is worse than returning nothing, because nothing is obviously a failure and plausible nonsense gets written to a database.',
    approach:
      'We trained a YOLOv8 segmentation model on the MIDV-500 dataset to find and mask the card, paired with a lightweight oriented-bounding-box detector for live framing on a moving camera. Detection runs first and carries a confidence score, so a frame the model is unsure about is rejected rather than passed down the pipeline — the cheapest place to stop a bad read is before it starts. Segmentation then yields the card’s mask and, from it, the four corners. Those corners are the whole point of the second stage: they let the third apply a perspective warp that maps the card onto a rectangle, so a document photographed at an angle comes out flat and rectangular rather than trapezoidal. The output is a fixed 1024 × 646 crop, deskewed and checked for glare before it leaves the pipeline. Both models export to ONNX and TFLite, so inference runs on the phone.',
    result:
      'A camera-to-crop pipeline — detect, segment, warp — that hands an OCR engine a flat, consistently sized image instead of a photograph, which is the difference between OCR that works and OCR that mostly works. Running on-device matters for two separate reasons: there is no per-call bill from a cloud vision API as volume grows, and an identity document never leaves the phone it was photographed on, which is a much shorter answer to give a regulator than a data-processing agreement.',
    outcomes: [
      'YOLOv8 segmentation trained on the MIDV-500 dataset',
      'Oriented-bounding-box detector for live mobile framing',
      'Confidence-gated: an uncertain frame is rejected, not passed to OCR',
      'Four-corner extraction feeding a perspective warp, so angled cards come out flat',
      'Fixed 1024 × 646 output, deskewed and glare-checked',
      'ONNX and TFLite exports: inference on the device, documents never uploaded',
    ],
    images: [
      { src: '/work/id-verification-pipeline/pipeline.webp', w: 1600, h: 1000, alt: 'Three-step pipeline on a specimen card: the card detected in a phone camera frame, segmented with its four corners found, then warped into a flat, OCR-ready crop', caption: 'Detect, segment, warp: camera frame to OCR-ready crop' },
    ],
  },
  {
    slug: 'tradevirtual',
    name: 'TradeVirtual',
    tag: 'Fintech · Web',
    category: 'Web',
    title: 'TradeVirtual: crypto paper-trading platform',
    summary: 'A gamified platform for practicing cryptocurrency trading with simulated funds: live prices, XP and leaderboards, no real money at risk.',
    stack: ['Next.js', 'TypeScript', 'Prisma'],
    metric: '6 tracked assets · live pricing',
    challenge: 'New traders want to learn how crypto trading actually feels without risking real money, and most paper-trading tools feel like spreadsheets, not products.',
    approach: 'We built a full trading simulator on Next.js and Prisma: live prices pulled from Binance every five seconds across BTC, ETH, BNB, SOL, ADA, and DOGE, a real buy/sell flow with complete trade history, and a gamification layer (XP per trade, levels, a global leaderboard, and an XP-to-balance exchange) to keep it engaging. Sign-in runs through Telegram authentication rather than another password to forget.',
    result: 'A live simulated-trading platform with real-time pricing and a competitive leaderboard, not just a static demo.',
    outcomes: [
      'Live prices across six assets, refreshed every five seconds from Binance',
      'Full buy/sell flow with portfolio and complete trade history',
      'XP, levels, global leaderboard, and XP-to-balance exchange',
      'Telegram authentication instead of another password',
    ],
    images: [],
  },
  {
    slug: 'smart-hunter',
    name: 'SMART-HUNTER',
    metaDescription: "ML-guided web vulnerability scanner for authorised pentests: maps the app, predicts weak points, confirms SQLi, XSS, CSRF and more.",
    category: 'Cybersecurity',
    tag: "Cybersecurity · AI/ML",
    title: "SMART-HUNTER: ML-guided web vulnerability scanner",
    summary: "An automated web vulnerability scanner for authorised penetration testing: it maps the application, predicts the likely weaknesses with a trained model, then confirms them with targeted scanners.",
    metric: "Recon to risk-scored report in one run",
    before: "An assessment meant running a dozen tools by hand and stitching their output together.",
    after: "One run maps the target, predicts where it is weak, confirms the findings and scores the risk.",
    challenge: "A web assessment usually means running a crawler, a fuzzer, sqlmap, an XSS scanner and a handful of scripts one after another, then reconciling their output by hand. Most of that time goes to payloads sent where they could never work. We wanted a tool that looks at the application first and spends its effort where the evidence points.",
    approach: "SMART-HUNTER crawls pages, forms and parameters, detects the framework and any WAF, and extracts 36 features from what it sees. A gradient-boosted model trained on our own scan datasets predicts which vulnerability classes are most likely, and the scanners run with that guidance: SQL injection (error, UNION, boolean, time-based and out-of-band), XSS, command injection, CSRF with proof-of-concept pages, IDOR, XXE, SSRF and path traversal. A second prediction after testing combines the live features with the confirmed results. Industry tools such as sqlmap, nmap, ffuf and Commix plug in where they add depth.",
    result: "A single terminal workflow that goes from a URL to confirmed findings and a risk-scored report, with each scanner also available on its own. Every run adds to the datasets the model learns from. It is built for authorised testing only.",
    outcomes: [
      "Recon: crawling, parameter discovery, framework and WAF detection",
      "Two-phase ML prediction from 36 live features, before and after testing",
      "Scanners for SQLi, XSS, command injection, CSRF, IDOR, XXE, SSRF and path traversal",
      "Confirmed findings and a risk-scored assessment report per run",
      "Integrates sqlmap, nmap, ffuf, Commix and Metasploit",
    ],
    stack: ['Python', 'scikit-learn', 'httpx', 'sqlmap · nmap · ffuf'],
    images: [],
  },
  {
    slug: 'thodz-builder',
    name: 'THODZ Builder',
    tag: 'SaaS · Web',
    category: 'Web',
    title: 'THODZ Builder: no-code portfolio builder',
    client: 'THODZ SOLUTIONS (in-house product)',
    summary: 'A drag-and-drop website builder that lets anyone assemble a professional portfolio site from customizable templates, no code required.',
    stack: ['Next.js', 'Prisma + Postgres', 'Supabase'],
    metric: '5 templates · drag-and-drop editor',
    before: 'A professional portfolio site meant hiring a developer.',
    after: 'Pick a template, drag blocks into place, publish, no code required.',
    challenge:
      'Freelancers who need a portfolio site rarely want to hand-code one, and often can’t. The tools aimed at them split into two disappointing halves: builders so generic that every result looks identical, and builders so locked down that the first thing you want to change is the thing you can’t. We wanted the middle: real templates that are genuinely editable, without dropping anyone into a code editor. The hard part is not the dragging. It is that "editable" and "switchable" pull against each other — the more a template lets you change, the more of your work is bound to that template, and the less able you are to try another one without starting over.',
    approach:
      'We built the editor around direct manipulation. Sections reorder by dragging (@dnd-kit), and any element edits in place: click the text and type, click the image and swap it, open the style panel and change colours, fonts, and spacing. Five templates ship with real points of view rather than colour variations of one layout: Modern Minimal, Creative Bold, Developer Tech, Designer Elegant, and Business Professional, and switching between them keeps your content intact. That last property is what the data model is for: content lives apart from the presentation that renders it, so a template is a way of displaying what you wrote rather than the place it is stored. Everything auto-saves. Accounts, persistence, and asset storage run on Supabase with Prisma over Postgres, so a half-finished site is still there tomorrow.',
    result:
      'A working no-code builder covering template selection, drag-and-drop editing, style customisation, and sign-up through account management end to end. End to end is the claim worth checking in a builder, because the demo is always the editor and the part that decides whether anyone finishes a site is everything around it: signing up, coming back a week later to a draft that is exactly where you left it, and changing your mind about the template without losing an evening’s writing.',
    outcomes: [
      'Drag-and-drop section reordering built on @dnd-kit',
      'Five distinct templates, switchable without losing content',
      'Content stored apart from presentation, which is what makes switching safe',
      'In-place editing of text, images, colours, fonts, and spacing',
      'Add, remove, reorder, and hide sections',
      'Auto-save with Supabase accounts on Prisma + Postgres',
    ],
    images: [
      { src: '/work/thodz-builder/editor.webp', w: 1920, h: 913, alt: 'THODZ Builder editor showing the Developer Tech template with the style panel open', caption: 'Editor: the Developer Tech template with the style panel open' },
      { src: '/work/thodz-builder/templates.webp', w: 1969, h: 915, alt: 'Template selection screen showing the five available templates', caption: 'Template selection: five distinct starting points' },
      { src: '/work/thodz-builder/signup.webp', w: 1920, h: 915, alt: 'Sign-up screen for the builder account system', caption: 'Sign-up and account creation' },
    ],
  },
  {
    slug: 'chronic-disease-monitoring',
    name: 'Chronic disease monitoring',
    tag: 'Healthtech · Web',
    category: 'Web',
    title: 'Chronic disease monitoring platform',
    summary: 'A role-based web app where patients log health measurements and receive AI-drafted, doctor-reviewed treatment guidance.',
    stack: ['Firebase Auth', 'Firebase Realtime Database', 'JavaScript'],
    metric: 'Patient + doctor roles · doctor-approved output',
    before: 'Patients\' measurements and follow-up guidance lived in scattered notes.',
    after: 'Patients log measurements; AI drafts guidance that a doctor reviews before it is sent.',
    challenge:
      'Patients managing a chronic condition need a simple way to log measurements and get guidance back. An AI model can draft that guidance in seconds, which is exactly the problem: unreviewed medical suggestions delivered straight to a patient are a liability, not a feature. The system had to be useful enough that patients keep logging, and safe enough that nothing reaches them without a clinician having read it. The second requirement is the one that decides the architecture, because it cannot be met by a rule. A policy that says a doctor should approve before release is a policy somebody skips on a busy evening; the guarantee only holds if skipping it is not something the system can express.',
    approach: 'We built the clinical review step into the data model rather than bolting it on. Patients submit measurements, taken from medical sensors, through a mobile-first flow and see their full history. Each submission generates an AI-drafted report on the backend only, never in the browser, and that draft lands in a doctor’s queue rather than the patient’s inbox. The doctor account reviews, edits, and approves every report and prescription before the patient sees anything; an unreviewed draft has no path to the patient at all. Authentication runs on Firebase with email verification by OTP and Google sign-in, over a Realtime Database that keeps both sides of the history in sync.',
    result:
      'A working patient/doctor monitoring loop (submission, AI drafting, clinical review, release) with full history tracking on both sides and no route for unreviewed output to reach a patient. That last clause is the design: clinical review is not a stage in a workflow that could be reordered or skipped under pressure, it is the only edge between a draft and a patient view. The difference matters precisely when the system is busy rather than when it is being demonstrated, which is the only time safety properties are actually tested.',
    outcomes: [
      'Two roles in one system: patient submission, doctor review',
      'AI drafting confined to the backend, gated behind clinical approval',
      'Doctors edit and approve every report and prescription before release',
      'Review enforced by the data model, not by a procedure someone could skip',
      'Full measurement and treatment history for both roles',
      'Firebase Auth with OTP email verification and Google sign-in',
      'Mobile-first responsive across every screen',
    ],
    images: [
      { src: '/work/chronic-disease-monitoring/patient-dashboard.webp', w: 1903, h: 910, alt: 'Patient dashboard showing logged health measurements and history', caption: 'Patient dashboard: measurements and history' },
      { src: '/work/chronic-disease-monitoring/new-checkup.webp', w: 1910, h: 910, alt: 'New checkup form where a patient submits health measurements', caption: 'Submitting a new set of measurements' },
      { src: '/work/chronic-disease-monitoring/doctor-review.webp', w: 1910, h: 910, alt: 'Doctor review screen for editing and approving an AI-drafted report', caption: 'Doctor review: every draft is edited and approved before release' },
    ],
  },
  {
    slug: 'djalil-location',
    name: 'Djalil Location',
    before: 'Bookings kept in a notebook, and a double booking found only when two clients came for the same car.',
    after: 'One offline desktop app holds the fleet, clients and bookings, and refuses any overlap before it is saved.',
    tag: 'Rental · Desktop',
    category: 'Desktop',
    title: 'Djalil Location: a car rental owner dashboard',
    metaDescription: 'An offline-first Windows app for a car rental business: fleet, clients, bookings and availability on a local database.',
    summary:
      'An offline-first Windows desktop app for a car rental business: fleet, clients, bookings and availability on a local database, so the counter keeps working without a connection.',
    stack: ['Electron', 'Vue 3', 'SQLite', 'Drizzle ORM'],
    metric: 'Offline-first · double-booking blocked twice',
    challenge:
      'A rental office runs on a counter, not a cloud. The system has to open instantly, keep working when the connection drops, and hold customer and contract data on a machine the owner controls rather than someone else’s server. The expensive mistake in this business is renting the same car twice over the same hours, so the booking rules have to hold even when two bookings are entered minutes apart.',
    approach:
      'Built as an Electron desktop app with a Vue 3 interface and SQLite on disk, reached through a typed IPC layer with a lock guard so the renderer can never touch the database directly. Access is owner-controlled: a password set on first launch, Argon2 hashing, a written recovery code, a five-attempt throttle, and auto-lock when the machine idles or Windows locks. Overlap is checked twice — live in the booking form, which names the clashing booking or maintenance period and keeps Save disabled, and again inside the write transaction. The rule is half-open to the minute, so a car returned at 10:00 can leave again at 10:00. Availability is a timeline with bars placed to the minute and a date-range picker kept in the URL. Backups run locally every day and to any S3-compatible storage, gzipped and encrypted with AES-256-GCM before they leave the machine.',
    result:
      'All six phases are in place: the shell and database, cars and clients, bookings with overlap protection, availability and the dashboard, settings and backups, and a signed per-user installer with background updates. The cloud backup path is tested against a local S3-dialect server; it has not yet run against a real provider account.',
    outcomes: [
      'Runs offline against a local SQLite database',
      'Double-booking blocked twice: live in the form, again inside the write transaction',
      'Availability timeline to the minute, with the date each car frees up',
      'Arabic, French and English with a true RTL layout, plus light and dark themes',
      'Daily local backups and encrypted S3-compatible cloud copies, restored through a guarded restart',
      'Per-user Windows installer with background auto-updates',
    ],
    images: [
      { src: '/work/djalil-location/dashboard.webp', w: 1600, h: 1311, tall: true, alt: 'Owner dashboard in French with fleet counters, upcoming bookings, today’s pick-ups and returns, and live fleet status', caption: 'The dashboard: fleet, revenue this month, and what moves today' },
      { src: '/work/djalil-location/fleet.webp', w: 1600, h: 1000, alt: 'Fleet grid in French with category filters and a status badge on every car', caption: 'The fleet, filtered by category, each car badged free, rented or in maintenance' },
      { src: '/work/djalil-location/fleet-arabic.webp', w: 1600, h: 1000, alt: 'The same fleet screen in Arabic, mirrored right to left with the sidebar on the right', caption: 'The same screen in Arabic, mirrored right to left' },
      { src: '/work/djalil-location/availability.webp', w: 1600, h: 1000, alt: 'Availability screen with date presets and a per-car timeline of bookings across four days', caption: 'Availability: presets, a per-car timeline, and when each car frees up' },
      { src: '/work/djalil-location/booking-form.webp', w: 1600, h: 1000, alt: 'New booking dialog with client, car, dates and hours, a green confirmation that the car is free, and an estimated total', caption: 'The booking form: the conflict check runs as the dates are picked' },
      { src: '/work/djalil-location/booking-detail.webp', w: 1600, h: 1000, alt: 'Booking detail page with a three-step status trail, client and car cards, and the dates and amount', caption: 'A booking: status trail, client, car, and what it comes to' },
      { src: '/work/djalil-location/dashboard-dark.webp', w: 1600, h: 1000, alt: 'The same dashboard in dark mode', caption: 'The same dashboard in dark mode' },
    ],
  },
  {
    slug: 'onyxia-jewelry',
    name: 'Onyxia',
    tag: 'Retail · Web',
    category: 'Web',
    title: 'Onyxia: jewellery storefront and order desk',
    summary: 'An Arabic storefront for a jewellery brand, with cart, checkout, per-wilaya delivery and an admin the shop runs orders from.',
    stack: ['Express', 'MongoDB', 'Vanilla JS', 'RTL Arabic'],
    metric: 'Storefront + admin + delivery pricing',
    challenge:
      'Selling jewellery online in Algeria means handling the parts a hosted cart does not: delivery priced per wilaya, orders confirmed by phone, and a shop team that needs to manage stock and orders without touching code. A hosted platform assumes one shipping rate, a card payment and a customer who never speaks to anyone. None of those hold here — delivery cost differs across forty-eight wilayas, most orders are settled on delivery after a confirmation call, and the person running the shop is a jeweller rather than an operator of software. Anything that requires a developer to change a price or a delivery rate is a system the shop will stop using.',
    approach:
      'The storefront is deliberately dependency-free on the front end: hand-written HTML, CSS and JavaScript so pages stay fast on mobile connections, with a right-to-left Arabic layout throughout and a language switcher in the header. That choice is not stylistic. Jewellery sells on photography, so the pages are built around large images, and the budget those images consume on a mobile connection is budget a framework cannot also have. Behind it sits an Express and MongoDB service covering products, orders, cities and language, with image upload handled on the server. The admin side is part of the same build: product creation and editing, an order list, and a per-order view the shop uses to work through the day, behind a session-backed login.',
    result:
      'A complete retail loop the shop operates itself, from a customer browsing the catalogue to the team marking an order fulfilled. The parts that usually require a developer — adding a product, replacing its photography, changing what delivery costs to a given wilaya, moving an order through its states — are all things the jeweller does from the admin, which is the difference between a storefront that stays current and one that is accurate for a month and then quietly wrong. The shop does not wait on a developer to put something new on sale, and nothing on the site goes stale while it waits for one.',
    outcomes: [
      'Catalogue, product pages, cart and checkout in Arabic',
      'Per-city delivery handling rather than one flat rate',
      'Image-led catalogue with no front-end framework competing for bandwidth',
      'Arabic and English, with a switcher in the header',
      'Admin for products, images, and order status',
      'Session-backed login for the shop team',
    ],
    images: [
      { src: '/work/onyxia-jewelry/home.webp', w: 1600, h: 1120, alt: 'Onyxia jewellery landing page with the brand mark on a dark starfield', caption: 'The landing page' },
    ],
  },
  {
    slug: 'sotex',
    name: 'Sotex',
    tag: 'Retail · Web',
    category: 'Web',
    title: 'Sotex: one boutique, any product, every order tracked',
    metaTitle: 'Sotex: one boutique, any product, tracked',
    metaDescription: 'An Arabic single-product boutique relaunched for whatever is on sale, with every order landing in an admin dashboard.',
    summary: 'An Arabic single-product boutique that is relaunched for whatever is being sold, from a beauty kit to vehicle insulation, with every order landing in an admin dashboard.',
    stack: ['Tailwind CSS', 'JavaScript', 'Firebase Firestore', 'Firebase Auth', 'RTL Arabic'],
    metric: 'Same storefront, any product · 58 wilayas',
    challenge:
      'Small sellers in Algeria often push one product at a time and switch when the next one comes in. Rebuilding a shop for each launch is slow, and orders that arrive by message or email get lost before anyone calls the customer back. The seller is not going to maintain a catalogue either: there is one product, it is the entire page, and when the product changes the page changes with it. What varies between launches is not the layout but the commercial terms — what the thing costs, how that cost is calculated, and what delivery is included — so those are the parts that have to be configuration rather than code.',
    approach: 'The storefront is built around one product at a time: a gallery, a price block and an order form that sit beside each other on desktop and stack on a phone. The product, its pricing rule and the delivery offer change with each launch, so the same page has sold a beauty kit at a flat 5,900 DA with free delivery and vehicle insulation priced at 750 DA per square metre, dropping to 700 DA above ten, with office or home delivery added on top. The address step covers all 58 wilayas and their baladiyat, and the phone is checked against Algerian formats before the order is accepted. Orders are written to Firestore, and a separate admin page behind Firebase Auth lists them with pending and completed counts and total sales.',
    result:
      'A boutique that can be pointed at a new product quickly, with every order kept in one place instead of scattered across messages. Because the pricing is a rule rather than a number, the same page has already sold something priced per unit and something priced per square metre with a volume tier, without either being a special case written for it. Pointing the shop at the next product is a content change, which is the difference between a launch that happens this week and one that waits for a developer to be free.',
    outcomes: [
      'One storefront reused across different products and pricing rules',
      'Flat-price and per-square-metre pricing, with a volume tier',
      'Pricing expressed as a rule, so a new launch is configuration not code',
      'Full wilaya and baladiya address selection across all 58 wilayas',
      'Algerian phone-number validation on submit',
      'Admin dashboard with order status and sales totals',
      'Mobile-first right-to-left layout',
    ],
    images: [
      { src: '/work/sotex/beauty.webp', w: 1600, h: 1120, alt: 'Sotex storefront set up for a beauty and skincare kit at 5,900 DA with free delivery across Algeria', caption: 'Launch one: a beauty kit at a flat price, delivered free' },
      { src: '/work/sotex/insulation.webp', w: 1600, h: 1120, alt: 'The same Sotex storefront set up for vehicle insulation at 750 DA per square metre, with office or home delivery', caption: 'Launch two: the same page selling insulation by the square metre' },
      { src: '/work/sotex/order-form.webp', w: 1600, h: 1120, alt: 'Sotex order form filled in, with a validated phone number, wilaya and baladiya selected, and the order summary totalled', caption: 'Order: 12 m² drops to the 700 DA tier, delivery added to the total' },
      { src: '/work/sotex/admin-dashboard.webp', w: 1600, h: 1120, alt: 'Sotex admin dashboard with order, pending, completed and sales totals above the orders table', caption: 'Admin: every order with its status, and sales totals' },
      { src: '/work/sotex/admin-login.webp', w: 1600, h: 1120, alt: 'Sotex admin sign-in screen', caption: 'Admin sign-in, backed by Firebase Auth' },
    ],
  },
  {
    slug: 'gensior',
    name: 'Gensior',
    tag: 'Healthcare · Web',
    category: 'Web',
    title: 'Gensior: a German pharmaceutical services site',
    summary: 'A German-language site for a pharmaceutical consultancy working in healing-water management, with a product catalogue and an enquiry flow.',
    stack: ['React', 'Vite', 'Netlify Functions', 'Framer Motion'],
    metric: 'Catalogue + enquiry, serverless',
    challenge:
      'A regulated consultancy needs a site that reads as credible to pharmacists and municipalities, presents a product range, and takes enquiries, without standing up a backend to maintain. The audience is narrow and expert: bottling plants, thermal springs and municipal water authorities, who will judge the practice in the first paragraph by whether it uses the vocabulary of qualified-person work and GMP auditing correctly, in German. Generic agency copy fails that test immediately. The second constraint is quieter: the practice is one consultant, so whatever is built has to keep running for years with nobody to operate it — which rules out the usual answer of a CMS with an admin to patch and a database to back up.',
    approach:
      'Built as a React single-page app on Vite, with the service pages, product catalogue and cart as separate components and Framer Motion handling transitions, so moving between sections costs no round trip and reads as deliberate rather than as pages reloading. The contact and ordering path runs through a Netlify function rather than a server, and it exists for exactly one reason: the email provider’s API key has to live somewhere that is not the browser, and a function is the smallest thing that qualifies. Everything else is static files on a CDN. The German copy is organised around the claim the practice actually makes — safety, compliance and quality from the source through to release — rather than around a feature list.',
    result:
      'A site that presents the consultancy and its products in German and routes enquiries to the team, deployed without infrastructure to operate. The entire surface a maintainer has to think about is a Git repository and one environment variable. There is no server that can be left unpatched, no admin login to be compromised, and no database to restore, which for a one-person practice is not a cost saving so much as the difference between a site that still works in three years and one that quietly stopped.',
    outcomes: [
      'Services, about and product sections in German',
      'Product catalogue with a cart flow',
      'Single-page app: moving between sections costs no round trip',
      'Enquiries handled by a serverless function, the one place an API key can live',
      'No database, no admin login, nothing to patch on a schedule',
      'Static deployment, no server to maintain',
    ],
    images: [
      { src: '/work/gensior/home.webp', w: 1600, h: 1120, alt: 'Gensior home page: pharmaceutical services hero over a water image', caption: 'Home: positioning for healing-water management' },
    ],
  },
  {
    slug: 'focuslock',
    name: 'Focus Lock',
    tag: 'Productivity · Desktop',
    category: 'Desktop',
    title: 'Focus Lock: earn your playtime',
    summary: 'A Windows desktop app that keeps games and chosen applications locked until the day’s tasks are done, with XP and levels for finishing them.',
    stack: ['Electron', 'React', 'TypeScript', 'SQLite'],
    metric: 'Task gating with XP and levels',
    challenge:
      'Blockers that simply forbid an application get switched off within a week. The behaviour only sticks if the thing being blocked is something you can win back. Every blocker fails the same way: it works while the novelty lasts, then the user disables it, because the only thing standing between them and the game is their own resolve and the software has made itself the adversary. Stricter enforcement does not fix that — on your own machine you always win that argument eventually. What survives is changing what the reward is: something earned rather than something withheld.',
    approach:
      'Focus Lock inverts the usual blocker: rather than forbidding games outright, it holds them behind the task list and releases them when the work is done. The framing is in the first line of the interface — earn your playtime — and Focus Mode is a button you press rather than a schedule imposed on you, which keeps the user the author of the restriction instead of its subject. Tasks carry a priority and award XP on completion, which feeds levels and achievements. Three counters sit above the list: current level, XP progress, and tasks done out of today’s set, so the state of the gate is visible before you start rather than discovered when something refuses to launch. It is an Electron app with a React and TypeScript renderer, state in Zustand, and SQLite for durable local storage, so nothing leaves the machine.',
    result:
      'A working Windows build, published under MIT with a contribution guide and a code of conduct. Open source is the right default for this particular tool: software that decides what you may run on your own computer is software you should be able to read. There is also no account, no sync and no server, which means there is nothing to be unreachable at the moment you need to unlock something — a failure mode that would end a user’s trust in a productivity tool permanently.',
    outcomes: [
      'Task list with priorities and completion tracking',
      'XP, levels and achievements tied to finished work',
      'Focus Mode that gates the selected applications',
      'Three counters above the list: level, XP progress, tasks done today',
      'Focus Mode started deliberately, not imposed on a schedule',
      'Local SQLite storage, no account and no sync',
      'Open source under the MIT licence, with a contribution guide',
    ],
    images: [
      { src: '/work/focuslock/tasks.webp', w: 1600, h: 800, alt: 'Focus Lock dashboard showing level, XP progress, tasks completed, and a task list', caption: 'The dashboard: level, XP, and the day’s task list' },
    ],
  },
  {
    slug: 'thodz-drop',
    name: 'THODZ Drop',
    tag: 'Utilities · Desktop',
    category: 'Desktop',
    title: 'THODZ Drop: convert files mid-drag on Windows',
    metaTitle: 'THODZ Drop: file conversion for Windows',
    metaDescription: 'A Windows tray app built in Rust that converts photos, video and audio mid-drag: tap Alt, drop on a format. On the Microsoft Store. Read the case study.',
    summary:
      'Our own Windows tray app that converts files while you drag them: tap Alt mid-drag, drop the file on a wedge of the wheel, and the new file lands next to the original. Built in Rust and published on the Microsoft Store.',
    stack: ['Rust', 'Tauri', 'libvips', 'FFmpeg', 'WebView2'],
    metric: 'Drag, tap Alt, drop',
    before: 'Turning a HEIC photo into a JPG or trimming a clip meant opening an app, finding the file and exporting it.',
    after: 'Drag the file, tap Alt and drop it on a format; the result is saved next to the original.',
    challenge:
      'Most file conversion is a small chore with a big detour: a photo from a phone that a form will not accept, a video too heavy to send, a recording that needs its first minute cut. Each one means opening an app or an upload site, finding the file again and choosing where to save the result. We wanted the conversion to happen inside the gesture people already use to move a file, on their own PC, with nothing uploaded and no account.',
    approach:
      'THODZ Drop waits in the Windows tray. Start dragging one file or fifty from File Explorer or the desktop, tap Alt, and a wheel opens under the cursor with the options that fit those files; tap Alt again for Tools, and again for Actions. Each wheel holds six favourites that can be changed in Settings. Tools that need a decision, such as trim and split, open a small window first, with a video preview stepped frame by frame and a waveform for placing cuts. The same options are on the Explorer right-click menu and on a keyboard shortcut, Ctrl+Alt+Space. It is a Tauri app with a Rust core: images go through a pinned libvips build and video and audio through a pinned LGPL FFmpeg, and the original file is never touched.',
    result:
      'Version 0.7 is on the Microsoft Store for Windows 10 and 11, with its own site at drop.thodz.com, where a working copy of the wheel can be tried in the browser. It converts, compresses, resizes and trims images, video and audio, and handles subtitles and everyday file actions. CI runs the conversion, naming and wheel-geometry tests on Windows for every push, together with a speed check on a 12-megapixel image.',
    outcomes: [
      'Three wheels under the cursor: Convert, Tools and Actions',
      'Images, video, audio and subtitles, converted without opening an app',
      'Trim and split with a frame-by-frame preview and a waveform',
      'Explorer right-click menu and a keyboard shortcut, Ctrl+Alt+Space',
      'Runs on the PC: nothing uploaded, no account, the original never touched',
      'Rust and Tauri, with pinned libvips and FFmpeg builds',
      'Published on the Microsoft Store, with tests run on Windows in CI',
    ],
    images: [
      { src: '/work/thodz-drop/wheel.webp', w: 1440, h: 900, alt: 'The Convert wheel on drop.thodz.com: a photo selected, PNG highlighted, and what the converted file will be called', caption: 'The Convert wheel, as it runs in the browser demo on drop.thodz.com' },
      { src: '/work/thodz-drop/trim.webp', w: 1440, h: 1492, alt: 'The Trim window with a video preview, frame buttons, an orange waveform and start and end timecodes', caption: 'Trim: a preview, a waveform and exact timecodes' },
      { src: '/work/thodz-drop/search.webp', w: 920, h: 1040, alt: 'The option search with Convert formats from PNG to PDF and Tools such as Compress and resize to 50%', caption: 'Every option, searchable, when the wheel is not enough' },
      { src: '/work/thodz-drop/settings.webp', w: 1120, h: 1572, alt: 'THODZ Drop settings: the formats on the image Convert wheel, the keyboard shortcut and the output folder', caption: 'Settings: what each wheel holds, and the shortcut' },
      { src: '/work/thodz-drop/copy-to.webp', w: 1000, h: 1012, alt: 'The Copy to dialog listing three saved folders for a photo', caption: 'Actions: copy a file to a saved folder in one drop' },
      { src: '/work/thodz-drop/site.webp', w: 1440, h: 900, alt: 'The drop.thodz.com home page: Drag. Tap Alt. Drop., with a file window to try the wheel', caption: 'drop.thodz.com, where the wheel can be tried before installing' },
    ],
  },
  {
    slug: 'destrukauto',
    name: 'Destruk-Auto',
    tag: 'Automotive · Web',
    category: 'Web',
    title: 'Destruk-Auto: a demo site for a vehicle recycling centre',
    metaTitle: 'Destruk-Auto: vehicle recycling demo site',
    metaDescription: 'A mobile-first demo site for an approved end-of-life vehicle centre near Paris: a phone call and a 30-second quote form, in French. Read the case study.',
    summary:
      'A one-page site we designed and built as a pitch for Destruk-Auto, an approved end-of-life vehicle centre in Île-de-France. It leads with what a visitor came for: the buy-back price, the phone number and a quote form that takes 30 seconds.',
    stack: ['HTML', 'CSS', 'JavaScript', 'Cloudflare Pages'],
    metric: 'Call or quote from the first screen',
    before: 'A WordPress site, and visitors who mostly want two answers: will you take my car, and what will I get for it.',
    after: 'A mobile-first page that opens on the price range, the phone number and a three-field quote form.',
    challenge:
      'Someone with a car that no longer runs wants to know three things quickly: whether the centre will collect it, what they will be paid, and whether the paperwork is legal. They usually ask on a phone, often from the roadside. The page had to answer all three in the first screen and turn the visit into one of two actions, a phone call or a callback request, without stock photos or claims nobody could check.',
    approach:
      'We built it as one static HTML file with its CSS and JavaScript inline: no build step, quick to load and easy to hand over. The first screen carries the offer (free removal, paid 50 to 150 euros depending on condition), a call button and a quote form that asks only for the plate, the car’s condition, the postcode and a phone number. Below it come three steps, the services, the VHU approval number and the certificate of destruction, the départements covered, a FAQ and reviews. On a phone, a call bar stays at the bottom of the screen. The look is charcoal and high-visibility yellow, with a drawn tow truck instead of stock photos, in light and dark themes. Content was taken from the centre’s current site, and the figures and reviews are marked for the client to confirm.',
    result:
      'The demo is live on a private Cloudflare Pages link for the client to review, kept out of search engines with noindex. The quote form has no backend yet; it gets one, together with the confirmed figures, if the client goes ahead.',
    outcomes: [
      'Offer, phone number and quote form on the first screen',
      'A quote form with four fields: plate, condition, postcode, phone',
      'A call bar that stays on screen on phones',
      'VHU approval and certificate of destruction shown up front',
      'Light and dark themes, French copy, no stock photos',
      'One static file, no build, hosted on Cloudflare Pages',
    ],
    images: [
      { src: '/work/destrukauto/home.webp', w: 1440, h: 900, alt: 'Destruk-Auto demo home: wreck removed for free and up to 150 euros, a call button and a drawn tow truck', caption: 'The first screen: the offer, the phone number and the call button' },
      { src: '/work/destrukauto/page.webp', w: 1440, h: 3200, tall: true, alt: 'The Destruk-Auto demo page from the quote form down to how it works, services and the approval', caption: 'The page: quote form, three steps, services and the approval' },
      { src: '/work/destrukauto/dark.webp', w: 1440, h: 900, alt: 'The same first screen in the dark theme', caption: 'The dark theme' },
    ],
  },
  {
    slug: 'social-publishing',
    name: 'THODZ social publishing',
    tag: 'Marketing · Automation',
    category: 'Automation',
    title: 'Publishing to eight social platforms from one calendar',
    metaTitle: 'Social media publishing automation',
    metaDescription: 'How THODZ publishes to YouTube, X, Instagram, Facebook, Threads, Bluesky, Mastodon and DEV from one calendar on our own server. Read the case study.',
    summary:
      'Our own publishing hub at social.thodz.com: an open-source scheduler we host ourselves, connected to eight platforms, so a post is written once and goes out to every channel it fits on its own schedule.',
    stack: ['Self-hosted', 'Open-source scheduler', 'Platform APIs'],
    metric: 'One calendar, eight platforms',
    before: 'The same update posted by hand, one platform at a time.',
    after: 'Posts are scheduled once in one calendar and published to every channel that fits the format.',
    challenge:
      'A small team that builds software also has to show it. Posting the same update by hand to YouTube, X, Instagram, Facebook, Threads, Bluesky, Mastodon and DEV takes longer than writing it, and each platform wants a different format. Hosted schedulers charge per channel and hold the account connections. We wanted one place to plan the week, our own server holding the connections, and a clear view of what went out and what did not.',
    approach:
      'We self-host an open-source scheduler at social.thodz.com and connected THODZ’s accounts to it. Channels are grouped by the kind of post they take: screenshot posts go to Bluesky, Mastodon, Threads and X; short videos to Facebook and Instagram; YouTube takes videos; technical articles go to DEV. A post is written once, attached to a group, and scheduled. The calendar shows every post by day and week, with a mark for each one that was published and a warning on any that failed.',
    result:
      'THODZ’s posts go out through this calendar: in December 2026 it published project screenshots, course announcements and Flutter articles across the channels. We can set up the same hub for a client, on infrastructure the client controls.',
    outcomes: [
      'Eight platforms from one calendar: YouTube, X, Instagram, Facebook, Threads, Bluesky, Mastodon and DEV',
      'Channels grouped by format: screenshots, short videos, technical articles',
      'Written once, scheduled once, published on time',
      'A mark on every published post and a warning on any that failed',
      'Self-hosted: the account connections stay on our server',
    ],
    images: [
      { src: '/work/social-publishing/calendar.webp', w: 1440, h: 900, alt: 'The publishing calendar for December 2026 with posts on several days and the connected channels grouped by format', caption: 'The month view: posts by day, channels grouped by format' },
    ],
  },
];

export const CASE_STUDIES = ALL_CASE_STUDIES.filter((c) => !c.hidden);
export const CASE_STUDIES_ALL = ALL_CASE_STUDIES;

// Case studies that have real screenshots, newest-first by list order. Used to
// lead the work page and the homepage grid with the ones that show something.
export const CASE_STUDIES_WITH_IMAGES = CASE_STUDIES.filter((c) => c.images?.length);

// The homepage carousel, in presentation order. Every entry here needs a
// screenshot and a before/after pair; anything missing either is filtered out
// rather than rendered as an empty frame, so this list degrades safely if a
// case study is pulled or a screenshot is removed.
const FEATURED_ORDER = [
  'sadjia-ceram',
  'logistics-dashboard',
  'little-hafiz',
  'chronic-disease-monitoring',
  'thodz-builder',
  'ability-beyond-disability',
];

export const FEATURED_CASE_STUDIES = FEATURED_ORDER.map((slug) =>
  CASE_STUDIES.find((c) => c.slug === slug)
).filter((c) => c && c.images?.length && c.before && c.after);
