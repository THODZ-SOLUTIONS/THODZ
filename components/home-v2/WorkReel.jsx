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
 * Shipped work as a reel. On a wide screen with motion allowed the section
 * pins and vertical scrolling drives the reel sideways, one project after
 * another, with a progress rail. Everywhere else (phones, reduced motion, no
 * JS) it is a native horizontally scrolling row with snap points, which is
 * what a thumb expects anyway.
 *
 * RTL: the row lays out right-to-left, so the overflow sits on the left and
 * the pinned translation runs positive instead of negative.
 */
export function WorkReel({ locale, studies, t, heading, foot }) {
  const section = useRef(null);
  const viewport = useRef(null);
  const track = useRef(null);
  const bar = useRef(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add('(min-width: 960px) and (prefers-reduced-motion: no-preference)', () => {
        const rtl = document.documentElement.dir === 'rtl';
        const distance = () => Math.max(0, track.current.scrollWidth - viewport.current.clientWidth);
        viewport.current.dataset.pinned = 'true';

        const tl = gsap.timeline({
          scrollTrigger: {
            trigger: section.current,
            start: 'top top',
            end: () => `+=${distance()}`,
            pin: true,
            scrub: 0.7,
            invalidateOnRefresh: true,
          },
        });
        tl.to(track.current, { x: () => (rtl ? 1 : -1) * distance(), ease: 'none' }, 0).fromTo(
          bar.current,
          { scaleX: 0 },
          { scaleX: 1, ease: 'none' },
          0
        );

        return () => {
          delete viewport.current?.dataset.pinned;
        };
      });
    },
    { scope: section }
  );

  return (
    <section id="work" ref={section} className="v2-reel">
      <div className="v2-container v2-reel-head">
        {heading}
        <div className="v2-reel-rail" aria-hidden="true">
          <span ref={bar} className="v2-reel-rail-fill" />
        </div>
      </div>

      <div ref={viewport} className="v2-reel-viewport">
        <div ref={track} className="v2-reel-track">
          {studies.map((s, i) => (
            <article key={s.slug} className="v2-case">
              <Link href={`/${locale}/work/${s.slug}`} className="v2-case-shot" tabIndex={-1} aria-hidden="true">
                {s.image ? (
                  <Image
                    src={s.image.src}
                    alt=""
                    width={s.image.w}
                    height={s.image.h}
                    sizes="(max-width: 960px) 86vw, 760px"
                    loading={i < 2 ? 'eager' : 'lazy'}
                  />
                ) : (
                  <span className="v2-case-shot-empty">{s.tag}</span>
                )}
                <span className="v2-case-index">{String(i + 1).padStart(2, '0')}</span>
              </Link>
              <div className="v2-case-body">
                <div className="v2-case-tag">{s.tag}</div>
                <h3 className="v2-case-title">
                  <Link href={`/${locale}/work/${s.slug}`}>{s.title}</Link>
                </h3>
                {s.before && s.after && (
                  <dl className="v2-case-ba">
                    <div>
                      <dt>{t.before}</dt>
                      <dd>{s.before}</dd>
                    </div>
                    <div>
                      <dt>{t.after}</dt>
                      <dd>{s.after}</dd>
                    </div>
                  </dl>
                )}
                <div className="v2-case-foot">
                  <span className="v2-case-metric">{s.metric}</span>
                  <Link href={`/${locale}/work/${s.slug}`} className="v2-link">
                    {t.readCase}
                    <Icon name="ArrowRight" size={15} className="icon-flip-rtl" aria-hidden="true" />
                  </Link>
                </div>
              </div>
            </article>
          ))}
          {foot && <div className="v2-case v2-case--end">{foot}</div>}
        </div>
      </div>
    </section>
  );
}
