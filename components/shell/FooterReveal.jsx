'use client';

import { useEffect } from 'react';

// The footer's content rises from beneath as the page ends: it starts 30% of
// its own height up, behind the page's last section (the footer clips it), and
// settles to place as the footer comes into view, scrubbed to the scroll.
// Nothing here is needed to read the footer: without JavaScript, or under
// prefers-reduced-motion, it simply sits in place, fully visible and usable.
//
// GSAP loads only after the reduced-motion check, as a separate chunk, so a
// page without other motion does not ship it in its first bundle.
export default function FooterReveal() {
  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return undefined;
    const footer = document.querySelector('[data-footer]');
    const inner = document.querySelector('[data-footer-inner]');
    if (!footer || !inner) return undefined;

    let cancelled = false;
    let cleanup = () => {};
    (async () => {
      const [{ default: gsap }, { ScrollTrigger }] = await Promise.all([import('gsap'), import('gsap/ScrollTrigger')]);
      if (cancelled) return;
      gsap.registerPlugin(ScrollTrigger);
      const tween = gsap.fromTo(
        inner,
        { yPercent: -30 },
        { yPercent: 0, ease: 'none', scrollTrigger: { trigger: footer, start: 'top bottom', end: 'bottom bottom', scrub: true } }
      );
      // Images finish loading after layout; positions are measured again.
      const refresh = () => ScrollTrigger.refresh();
      window.addEventListener('load', refresh);
      cleanup = () => {
        window.removeEventListener('load', refresh);
        tween.scrollTrigger?.kill();
        tween.kill();
        gsap.set(inner, { clearProps: 'transform' });
      };
    })();

    return () => {
      cancelled = true;
      cleanup();
    };
  }, []);

  return null;
}
