'use client';

import { useEffect, useRef } from 'react';
import { MotionConfig } from 'motion/react';
import Lenis from 'lenis';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

/**
 * The v2 home's runtime: smooth scrolling, the cursor spotlight, and the
 * reduced-motion contract every animated child inherits.
 *
 * - Lenis drives the window scroll and feeds GSAP's ticker, so ScrollTrigger
 *   scrubs stay in step with the smoothed position instead of the raw one.
 * - The spotlight writes --mx/--my on the .v2 root; CSS paints the light.
 *   Fine pointers only: on touch there is no cursor to follow.
 * - prefers-reduced-motion: no Lenis, no spotlight, and MotionConfig makes
 *   every Motion component skip transform animations.
 *
 * Everything is torn down on unmount, so leaving the home page hands the
 * other pages back their native scrolling.
 */
export function HomeShell({ children }) {
  const rootRef = useRef(null);

  useEffect(() => {
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduced) return undefined;

    const lenis = new Lenis({ lerp: 0.11, anchors: { offset: -72 } });
    lenis.on('scroll', ScrollTrigger.update);
    const tick = (time) => lenis.raf(time * 1000);
    gsap.ticker.add(tick);
    gsap.ticker.lagSmoothing(0);

    const root = rootRef.current;
    let frame = 0;
    const fine = window.matchMedia('(pointer: fine)').matches;
    const onMove = (e) => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => {
        root.style.setProperty('--mx', `${e.clientX}px`);
        root.style.setProperty('--my', `${e.clientY}px`);
      });
    };
    if (fine && root) window.addEventListener('pointermove', onMove, { passive: true });

    return () => {
      window.removeEventListener('pointermove', onMove);
      cancelAnimationFrame(frame);
      gsap.ticker.remove(tick);
      gsap.ticker.lagSmoothing(500, 33);
      lenis.destroy();
    };
  }, []);

  return (
    <MotionConfig reducedMotion="user">
      <div ref={rootRef} className="v2">
        <div className="v2-spotlight" aria-hidden="true" />
        {children}
      </div>
    </MotionConfig>
  );
}
