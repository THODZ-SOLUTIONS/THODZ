import { Fragment } from 'react';
import Link from 'next/link';
import { Icon } from '@/components/core/Icon';
import { JsonLd } from '@/components/core/JsonLd';
import { Reveal } from '@/components/core/Reveal';
import { ORG_ID, WEBSITE_ID } from '@/lib/seo';
import { SERVICE_LOCALES } from '@/lib/services';
import { CONTACT, PRODUCTS, SITE_URL, visible } from '@/lib/config';
import { getDictionary, getContent } from '@/lib/i18n';
import { Testimonial } from '@/components/marketing/Testimonial';
import { ContactForm } from '@/components/forms/ContactForm';
import { Magnetic } from '@/components/home-v2/Magnetic';
import { LiveClock } from '@/components/home-v2/LiveClock';
import { LayerStackLoader } from '@/components/home-v2/LayerStackLoader';
import { ScrollWords } from '@/components/home-v2/ScrollWords';
import { ProblemExplorer } from '@/components/home-v2/ProblemExplorer';
import { StackCards } from '@/components/home-v2/StackCards';
import { ProjectBrowser } from '@/components/home-v2/ProjectBrowser';
import { DECK_ORDER, buildBrowseItems, deviceShots } from '@/lib/showcase';
import { TiltCard } from '@/components/home-v2/TiltCard';
import { Carousel } from '@/components/home-v2/Carousel';
import { ProcessRail } from '@/components/home-v2/ProcessRail';
import { PricingFinder } from '@/components/home-v2/PricingFinder';

// v2 home ("Signal"). Server-rendered throughout: every heading, paragraph,
// link and the structured data are in the HTML. The motion, 3D and scroll
// effects are client islands layered on top, and each one degrades to the
// plain content without JavaScript or under prefers-reduced-motion.
export default async function HomePage({ params }) {
  const { locale } = await params;
  const t = getDictionary(locale);
  const content = getContent(locale);

  const bySlug = new Map(content.CASE_STUDIES.map((c) => [c.slug, c]));
  // The deck: projects with showcase captures, each in a laptop and phone
  // (or two phones). Only what renders crosses to the client.
  const deck = DECK_ORDER.map((slug) => bySlug.get(slug))
    .filter(Boolean)
    .map((c) => ({
      slug: c.slug,
      tag: c.tag,
      title: c.title,
      before: c.before || null,
      after: c.after || null,
      summary: c.summary || null,
      metric: c.metric,
      ...deviceShots(c.slug),
    }));

  // The browser: every case study plus the extra projects, captures first.
  const browse = buildBrowseItems(content.CASE_STUDIES, locale, t.home.extraProjects);
  const browseCats = t.form.typeOptions.filter((o) => browse.some((p) => p.category === o.value));

  return (
    <>
      <JsonLd
        data={{
          '@context': 'https://schema.org',
          '@type': 'WebSite',
          '@id': WEBSITE_ID,
          name: 'THODZ',
          alternateName: 'THODZ SOLUTIONS',
          // The site name is read from the WebSite on the home page, and Google wants
          // its url to be the root domain, not a locale.
          url: `${SITE_URL}/`,
          inLanguage: locale,
          publisher: { '@id': ORG_ID },
        }}
      />
      {PRODUCTS.map((p) => (
        <JsonLd
          key={p.url}
          data={{
            '@context': 'https://schema.org',
            '@type': 'SoftwareApplication',
            name: p.name,
            url: p.url,
            description: p.description,
            applicationCategory: p.category,
            operatingSystem: p.os,
            sameAs: p.listings,
            publisher: { '@id': ORG_ID },
          }}
        />
      ))}
      <JsonLd
        data={{
          '@context': 'https://schema.org',
          '@type': 'FAQPage',
          mainEntity: content.FAQ.map((f) => ({
            '@type': 'Question',
            name: f.q,
            acceptedAnswer: { '@type': 'Answer', text: f.a },
          })),
        }}
      />

      <Hero locale={locale} t={t.home} />
      <Marquee services={content.SERVICES} />
      <Intro locale={locale} t={t.home} content={content} />
      <Problems locale={locale} t={t.home} content={content} />
      <section id="work" className="v2-section v2-section--sunken">
        <div className="v2-container">
          <Reveal>
            <Heading index="02" label={t.home.shippedLabel} title={t.home.shippedTitle} />
          </Reveal>
          <StackCards locale={locale} studies={deck} t={t.home} />

          <div id="all-projects" className="v2-browse-head">
            <div className="v2-eyebrow">
              <span className="v2-eyebrow-index">02.1</span>
              <span>{t.home.browseLabel}</span>
            </div>
            <h3 className="v2-browse-heading">{t.home.browseTitle}</h3>
            <p className="v2-browse-sub">{t.home.browseSub}</p>
          </div>
          <ProjectBrowser items={browse} categories={browseCats} t={t.home} pageSize={6} />

          <div className="v2-work-foot">
            <p className="v2-work-foot-tags">{content.SERVICES.slice(0, 6).map((s) => s.title).join(' · ')}</p>
            <Link href={`/${locale}/work`} className="v2-btn v2-btn--primary">
              {t.home.viewAllProjects}
              <Icon name="ArrowRight" size={17} className="icon-flip-rtl" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>
      <OpenSource t={t.home} content={content} locale={locale} />
      <Proof t={t.home} content={content} />
      <Process t={t.home} content={content} />
      <Pricing locale={locale} t={t.home} tCard={t.engagementCard} content={content} />
      <FaqSection t={t.home} content={content} />
      <Start locale={locale} t={t.home} tForm={t.form} />
    </>
  );
}

/** Section heading: an index and label, a display title, an optional lede. */
function Heading({ index, label, title, sub }) {
  return (
    <div className="v2-heading">
      <div className="v2-eyebrow">
        {index && <span className="v2-eyebrow-index">{index}</span>}
        <span>{label}</span>
      </div>
      <h2 className="v2-h2">{title}</h2>
      {sub && <p className="v2-lede">{sub}</p>}
    </div>
  );
}

function Hero({ locale, t }) {
  // Split into words for the staggered rise. Languages written without
  // spaces (Japanese) come through as one piece and rise as a line.
  const words = t.heroTitle.split(' ');

  return (
    <section className="v2-hero">
      <div className="v2-hero-bg" aria-hidden="true">
        <span className="v2-aura v2-aura--1" />
        <span className="v2-aura v2-aura--2" />
        <span className="v2-aura v2-aura--3" />
        <span className="v2-hero-grid" />
      </div>

      <div className="v2-container v2-hero-inner">
        <div className="v2-hero-copy">
          <LiveClock />
          {/* The eyebrow stays inside the h1: it carries the phrase people
              search for, while the slogan is what a reader takes away. */}
          <h1 className="v2-hero-title">
            <span className="v2-hero-eyebrow">{t.heroEyebrow}</span>
            <span className="v2-hero-words">
              {/* The space sits between the masks, not inside one: a trailing
                  space inside an inline-block collapses. */}
              {words.map((w, i) => (
                <Fragment key={i}>
                  {i > 0 && ' '}
                  <span className="v2-hero-word" style={{ '--i': i }}>
                    <span>{w}</span>
                  </span>
                </Fragment>
              ))}
            </span>
          </h1>
          <p className="v2-hero-sub">{t.heroSub}</p>

          <div className="v2-hero-actions">
            <Magnetic>
              <Link href={CONTACT.bookingUrl || `/${locale}/contact`} className="v2-btn v2-btn--primary v2-btn--lg">
                {t.heroCtaPrimary}
                <Icon name="ArrowRight" size={18} className="icon-flip-rtl" aria-hidden="true" />
              </Link>
            </Magnetic>
            <Link href={`/${locale}/work`} className="v2-btn v2-btn--ghost v2-btn--lg">
              {t.heroCtaSecondary}
            </Link>
          </div>

          <ul className="v2-hero-assurances">
            {[t.heroAssuranceReply, t.heroAssurancePrice].map((a) => (
              <li key={a}>
                <Icon name="Check" size={15} aria-hidden="true" />
                <span>{a}</span>
              </li>
            ))}
          </ul>
        </div>

        <div className="v2-hero-visual">
          <LayerStackLoader />
        </div>
      </div>

      <a href="#intro" className="v2-scroll-cue" aria-hidden="true" tabIndex={-1}>
        <span />
      </a>
    </section>
  );
}

// Two rows of service names drifting in opposite directions. Pure CSS; the
// second copy of each row exists only to make the loop seamless.
function Marquee({ services }) {
  const row = (reverse) => (
    <div className={`v2-marquee-row${reverse ? ' v2-marquee-row--reverse' : ''}`}>
      {[0, 1].map((copy) => (
        <div className="v2-marquee-track" key={copy} aria-hidden={copy === 1 || undefined}>
          {services.map((s) => (
            <span className="v2-marquee-item" key={s.title}>
              <Icon name={s.icon} size={22} aria-hidden="true" />
              {s.title}
            </span>
          ))}
        </div>
      ))}
    </div>
  );
  return (
    <div className="v2-marquee">
      {row(false)}
      <div aria-hidden="true">{row(true)}</div>
    </div>
  );
}

function Intro({ locale, t, content }) {
  const hasServices = SERVICE_LOCALES.includes(locale);
  return (
    <section id="intro" className="v2-section v2-intro">
      <div className="v2-container">
        <ScrollWords text={t.intro} locale={locale} className="v2-intro-text" />
        {hasServices && (
          <nav className="v2-intro-links" aria-label={t.introServicesLabel}>
            {content.SERVICE_PAGES.map((s) => (
              <Link key={s.slug} href={`/${locale}/services/${s.slug}`} className="v2-pill">
                {s.title}
                <Icon name="ArrowUpRight" size={14} aria-hidden="true" />
              </Link>
            ))}
          </nav>
        )}
      </div>
    </section>
  );
}

function Problems({ locale, t, content }) {
  return (
    <section id="problems" className="v2-section">
      <div className="v2-container">
        <Reveal>
          <Heading index="01" label={t.problemLabel} title={t.problemTitle} sub={t.problemSub} />
        </Reveal>
        <Reveal delay={120}>
          <ProblemExplorer
            locale={locale}
            problems={content.PROBLEMS}
            disciplineLabels={content.DISCIPLINE_LABELS}
            disciplineKeys={content.DISCIPLINE_KEYS}
            t={t}
          />
        </Reveal>
      </div>
    </section>
  );
}

function OpenSource({ t, content, locale }) {
  const pkgs = content.OPEN_SOURCE;
  if (!pkgs?.length) return null;
  const date = new Intl.DateTimeFormat(locale, { month: 'short', year: 'numeric', timeZone: 'UTC' });
  return (
    <section id="open-source" className="v2-section">
      <div className="v2-container">
        <Reveal>
          <Heading label={t.openSourceLabel} title={t.openSourceTitle} sub={t.openSourceSub} />
        </Reveal>
        <Reveal delay={120}>
          <Carousel
            className="v2-oss"
            label={t.openSourceCarousel}
            prevLabel={t.openSourcePrev}
            nextLabel={t.openSourceNext}
          >
            {pkgs.map((p) => (
              <TiltCard key={p.name} href={p.pubUrl} target="_blank" rel="noopener noreferrer" className="v2-oss-card" max={4}>
                <span className="v2-oss-glow" aria-hidden="true" />
                <span className="v2-oss-name">{p.name}</span>
                <h3 className="v2-oss-title">{p.tagline}</h3>
                <p className="v2-oss-desc">{p.description}</p>
                <span className="v2-oss-meta">
                  {p.language} · v{p.version} · <time dateTime={p.published}>{date.format(new Date(p.published))}</time>
                </span>
                <span className="v2-link">
                  {t.openSourceCta}
                  <Icon name="ArrowUpRight" size={15} aria-hidden="true" />
                </span>
              </TiltCard>
            ))}
          </Carousel>
        </Reveal>
        {t.openSourceClosing && (
          <Reveal delay={180}>
            <p className="v2-oss-closing">{t.openSourceClosing}</p>
          </Reveal>
        )}
      </div>
    </section>
  );
}

// Real, approved quotes only; renders nothing until one exists.
function Proof({ t, content }) {
  const quotes = visible(content.TESTIMONIALS);
  if (!quotes.length) return null;
  return (
    <section className="v2-section">
      <div className="v2-container">
        <div className="v2-eyebrow">{t.proofEyebrow}</div>
        <div className="v2-quotes">
          {quotes.map((q) => (
            <Testimonial key={q.name + q.quote.slice(0, 12)} {...q} />
          ))}
        </div>
      </div>
    </section>
  );
}

function Process({ t, content }) {
  return (
    <section id="process" className="v2-section">
      <div className="v2-container v2-process">
        <div className="v2-process-head">
          <Reveal>
            <Heading index="03" label={t.timelineLabel} title={t.timelineTitle} sub={t.timelineSub} />
          </Reveal>
        </div>
        <ProcessRail steps={content.TIMELINE} />
      </div>
    </section>
  );
}

function Pricing({ locale, t, tCard, content }) {
  return (
    <section id="pricing" className="v2-section v2-section--sunken">
      <div className="v2-container">
        <Reveal>
          <Heading index="04" label={t.pricingLabel} title={t.pricingTitle} sub={t.pricingSub} />
        </Reveal>
        <Reveal delay={120}>
          <PricingFinder locale={locale} engagements={content.ENGAGEMENTS} t={t} tCard={tCard} />
        </Reveal>
        <div className="v2-center">
          <Link href={`/${locale}/pricing`} className="v2-link">
            {t.pricingCta}
            <Icon name="ArrowRight" size={15} className="icon-flip-rtl" aria-hidden="true" />
          </Link>
        </div>
      </div>
    </section>
  );
}

// Native <details>: works without JS, keyboard operable, and expandable by
// the browser's find-in-page.
function FaqSection({ t, content }) {
  return (
    <section id="faq" className="v2-section">
      <div className="v2-container v2-faq-layout">
        <Reveal>
          <Heading index="05" label={t.faqLabel} title={t.faqTitle} />
          <p className="v2-lede">
            {t.faqSub}{' '}
            <a href={`https://wa.me/${CONTACT.whatsapp}`} rel="noopener noreferrer" className="v2-inline-link">
              WhatsApp
            </a>
            .
          </p>
        </Reveal>
        <div className="v2-faq">
          {content.FAQ.map((item, i) => (
            <details key={item.q} className="v2-faq-item">
              <summary>
                <span className="v2-faq-index">{String(i + 1).padStart(2, '0')}</span>
                <span className="v2-faq-q">{item.q}</span>
                <span className="v2-faq-icon" aria-hidden="true" />
              </summary>
              <p>{item.a}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}

function Start({ locale, t, tForm }) {
  const channels = [
    CONTACT.bookingUrl && { icon: 'CalendarDays', title: CONTACT.bookingLabel, sub: t.channelBookSub, href: CONTACT.bookingUrl },
    { icon: 'MessageCircle', title: 'WhatsApp', sub: CONTACT.phoneDisplay, href: `https://wa.me/${CONTACT.whatsapp}` },
    { icon: 'Mail', title: t.channelEmail, sub: CONTACT.email, href: `mailto:${CONTACT.email}` },
  ].filter(Boolean);

  return (
    <section id="contact" className="v2-section v2-start">
      <div className="v2-start-bg" aria-hidden="true">
        <span className="v2-aura v2-aura--1" />
        <span className="v2-aura v2-aura--3" />
      </div>
      <div className="v2-container">
        <Reveal>
          <div className="v2-eyebrow">
            <span className="v2-eyebrow-index">06</span>
            <span>{t.startLabel}</span>
          </div>
          <h2 className="v2-start-title">{t.startTitle}</h2>
        </Reveal>

        <div className="v2-start-grid">
          <div className="v2-start-panel">
            <ContactForm locale={locale} t={tForm} />
          </div>
          <aside className="v2-start-aside">
            <div className="v2-label">{t.preferToTalk}</div>
            {channels.map((c) => (
              <a key={c.title} href={c.href} className="v2-channel" rel="noopener noreferrer">
                <span className="v2-channel-icon">
                  <Icon name={c.icon} size={19} aria-hidden="true" />
                </span>
                <span>
                  <span className="v2-channel-title">{c.title}</span>
                  <span className="v2-channel-sub" dir="ltr">
                    {c.sub}
                  </span>
                </span>
                <Icon name="ArrowUpRight" size={16} className="v2-channel-arrow" aria-hidden="true" />
              </a>
            ))}
            <p className="v2-start-note">
              <LiveClock /> {t.startNote}
            </p>
          </aside>
        </div>
      </div>
    </section>
  );
}
