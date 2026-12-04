'use client';

import { useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useGSAP } from '@gsap/react';

gsap.registerPlugin(ScrollTrigger, useGSAP);

/**
 * The six steps of an engagement on one rail. The rail fills as you scroll,
 * and each step switches on when the fill reaches it, so the reader moves
 * through the process at the pace they read it.
 *
 * Every step is fully visible in the HTML; the dimmed "not yet" state exists
 * only while GSAP is running, and never under reduced motion.
 */
export function ProcessRail({ steps }) {
  const ref = useRef(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add('(prefers-reduced-motion: no-preference)', () => {
        gsap.fromTo(
          ref.current.querySelector('.v2-rail-fill'),
          { scaleY: 0 },
          {
            scaleY: 1,
            ease: 'none',
            scrollTrigger: { trigger: ref.current, start: 'top 65%', end: 'bottom 65%', scrub: 0.5 },
          }
        );
        // A step stays on once the fill has reached it, and goes back off
        // only when the reader scrolls back above it.
        ref.current.querySelectorAll('.v2-step').forEach((step) => {
          ScrollTrigger.create({
            trigger: step,
            start: 'top 65%',
            onEnter: () => step.classList.add('is-on'),
            onLeaveBack: () => step.classList.remove('is-on'),
          });
        });
        ref.current.dataset.animated = 'true';
        return () => {
          if (ref.current) delete ref.current.dataset.animated;
        };
      });
    },
    { scope: ref }
  );

  return (
    <ol ref={ref} className="v2-rail">
      <span className="v2-rail-line" aria-hidden="true">
        <span className="v2-rail-fill" />
      </span>
      {steps.map((s, i) => (
        <li key={s.title} className="v2-step">
          <span className="v2-step-node" aria-hidden="true" />
          <div className="v2-step-when">{s.when || String(i + 1).padStart(2, '0')}</div>
          <h3 className="v2-step-title">{s.title}</h3>
          <p className="v2-step-text">{s.text}</p>
        </li>
      ))}
    </ol>
  );
}
