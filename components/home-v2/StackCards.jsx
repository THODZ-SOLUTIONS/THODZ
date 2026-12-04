'use client';

import { useRef } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useGSAP } from '@gsap/react';
import { Icon } from '@/components/core/Icon';

gsap.registerPlugin(ScrollTrigger, useGSAP);

/**
 * Featured projects as a deck. Each card is position: sticky, so as the page
 * scrolls the next one slides up over the last and the deck builds. The
 * scroll is never taken: it is plain CSS stacking, readable without JS.
 *
 * What GSAP adds, with motion allowed: a card shrinks and dims a little as
 * the next one covers it, and the devices drift slightly against the card
 * for depth.
 *
 * Below 760px the cards are taller than the screen, where sticky stops
 * making sense, so they simply follow one another.
 */
export function StackCards({ locale, studies, t }) {
  const root = useRef(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add('(min-width: 760px) and (prefers-reduced-motion: no-preference)', () => {
        const cards = gsap.utils.toArray('.v2-deck-card', root.current);
        cards.forEach((card, i) => {
          const next = cards[i + 1];
          if (next) {
            gsap.to(card.querySelector('.v2-deck-inner'), {
              scale: 0.92,
              ease: 'none',
              scrollTrigger: { trigger: next, start: 'top bottom', end: 'top 20%', scrub: true },
            });
            gsap.to(card.querySelector('.v2-deck-shade'), {
              opacity: 0.6,
              ease: 'none',
              scrollTrigger: { trigger: next, start: 'top bottom', end: 'top 20%', scrub: true },
            });
          }
          gsap.fromTo(
            card.querySelector('.v2-phone'),
            { yPercent: 10 },
            {
              yPercent: -6,
              ease: 'none',
              scrollTrigger: { trigger: card, start: 'top bottom', end: 'top top', scrub: true },
            }
          );
        });
      });
    },
    { scope: root }
  );

  return (
    <div ref={root} className="v2-deck">
      {studies.map((s, i) => (
        <article key={s.slug} className="v2-deck-card" style={{ '--i': i, '--tint': `var(--v2-tint-${i % 3})` }}>
          <div className="v2-deck-inner">
            <div className="v2-deck-copy">
              <div className="v2-deck-top">
                <span className="v2-deck-index">
                  {String(i + 1).padStart(2, '0')}
                  <span> / {String(studies.length).padStart(2, '0')}</span>
                </span>
                <span className="v2-deck-tag">{s.tag}</span>
              </div>

              <h3 className="v2-deck-title">
                <Link href={`/${locale}/work/${s.slug}`}>{s.title}</Link>
              </h3>

              {s.before && s.after ? (
                <dl className="v2-deck-ba">
                  <div>
                    <dt>{t.before}</dt>
                    <dd>{s.before}</dd>
                  </div>
                  <div>
                    <dt>{t.after}</dt>
                    <dd>{s.after}</dd>
                  </div>
                </dl>
              ) : (
                s.summary && <p className="v2-deck-summary">{s.summary}</p>
              )}

              <div className="v2-deck-foot">
                <span className="v2-deck-metric">
                  <span className="v2-live-dot" />
                  {s.metric}
                </span>
                <Link href={`/${locale}/work/${s.slug}`} className="v2-btn v2-btn--ghost">
                  {t.readCase}
                  <Icon name="ArrowRight" size={16} className="icon-flip-rtl" aria-hidden="true" />
                </Link>
              </div>
            </div>

            <div className={`v2-deck-scene${s.laptop ? '' : ' v2-deck-scene--phones'}`} aria-hidden="true">
              {s.laptop && (
                <div className="v2-laptop">
                  <div className="v2-laptop-screen">
                    <Image
                      src={s.laptop.src}
                      alt=""
                      width={s.laptop.w}
                      height={s.laptop.h}
                      sizes="(max-width: 760px) 86vw, 620px"
                      loading={i === 0 ? 'eager' : 'lazy'}
                    />
                  </div>
                  <div className="v2-laptop-base" />
                </div>
              )}
              {s.phones.map((p, k) => (
                <div key={p.src} className="v2-phone" data-n={k}>
                  <div className="v2-phone-screen">
                    <Image
                      src={p.src}
                      alt=""
                      width={p.w}
                      height={p.h}
                      sizes={s.laptop ? '(max-width: 760px) 30vw, 200px' : '(max-width: 760px) 40vw, 260px'}
                      loading={i === 0 && !s.laptop ? 'eager' : 'lazy'}
                    />
                  </div>
                </div>
              ))}
            </div>
            <span className="v2-deck-shade" aria-hidden="true" />
          </div>
        </article>
      ))}
    </div>
  );
}
