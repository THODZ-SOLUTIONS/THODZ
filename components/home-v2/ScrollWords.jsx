'use client';

import { useMemo, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useGSAP } from '@gsap/react';

gsap.registerPlugin(ScrollTrigger, useGSAP);

/**
 * A paragraph that is read into existence: as it scrolls through the middle
 * of the screen, each word goes from faint to full.
 *
 * Rendered at full opacity in the HTML; GSAP dims the words only once it is
 * running, so without JS (and under reduced motion) it is plain text.
 * Intl.Segmenter splits by real words in every locale, which matters for
 * Japanese, where there are no spaces to split on.
 */
export function ScrollWords({ text, locale, className = '' }) {
  const ref = useRef(null);

  const words = useMemo(() => {
    if (typeof Intl !== 'undefined' && Intl.Segmenter) {
      return [...new Intl.Segmenter(locale, { granularity: 'word' }).segment(text)].map((s) => s.segment);
    }
    return text.split(/(\s+)/);
  }, [text, locale]);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add('(prefers-reduced-motion: no-preference)', () => {
        gsap.fromTo(
          ref.current.querySelectorAll('.v2-word'),
          // 0.5 keeps even the faint words at 3:1 or better in both themes
          // (WCAG AA for large text); 0.16 measured 1.41:1.
          { opacity: 0.5 },
          {
            opacity: 1,
            stagger: 0.05,
            ease: 'none',
            scrollTrigger: {
              trigger: ref.current,
              start: 'top 78%',
              end: 'bottom 45%',
              scrub: 0.6,
            },
          }
        );
      });
    },
    { scope: ref }
  );

  return (
    <p ref={ref} className={className}>
      {words.map((w, i) =>
        /^\s+$/.test(w) ? (
          w
        ) : (
          <span key={i} className="v2-word">
            {w}
          </span>
        )
      )}
    </p>
  );
}
