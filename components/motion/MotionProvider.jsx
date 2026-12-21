'use client';

import { useEffect } from 'react';
import { anchorTarget, focusTarget } from '@/lib/anchor';

// Motion for a page, added after the HTML has rendered: smooth scroll
// (Lenis), the deck shrinking as the next card covers it, the statement
// lighting word by word, the engagement drawings tracing themselves, and the
// closing button leaning toward the pointer. GSAP, ScrollTrigger and Lenis are
// loaded with dynamic import() once the page is idle, so they are not in the
// first bundle and do not compete with the first paint; the page reads and
// scrolls normally until they arrive. It renders nothing and looks for
// its elements by data attribute, so any page that carries them gets the
// motion. Every piece is off under prefers-reduced-motion; the content is
// complete and readable without any of it.
export default function MotionProvider() {
  useEffect(() => {
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const fine = window.matchMedia('(pointer: fine)').matches;
    const cleanups = [];

    // Words and drawings land on their end state at once under reduced motion.
    const words = [...document.querySelectorAll('[data-reveal-words] .w')];
    const cards = [...document.querySelectorAll('[data-engage] .card')];
    if (reduced) {
      words.forEach((w) => w.classList.add('is-lit'));
      cards.forEach((c) => c.classList.add('is-drawn'));
      return undefined;
    }

    // In-page links (the skip link most of all) work at once. Until Lenis has
    // loaded the browser makes the jump; focus is still moved to the target.
    let lenis = null;
    const onAnchor = (e) => {
      const a = e.target.closest?.('a[href^="#"]');
      if (!a || e.defaultPrevented || e.metaKey || e.ctrlKey || e.shiftKey) return;
      const id = a.getAttribute('href');
      const el = anchorTarget(id, document);
      if (!el) return;
      if (lenis) {
        e.preventDefault();
        lenis.scrollTo(el, { offset: -88 });
        history.replaceState(null, '', id);
      }
      // Focus follows the scroll, without a jump.
      focusTarget(el);
    };
    document.addEventListener('click', onAnchor);
    cleanups.push(() => document.removeEventListener('click', onAnchor));

    // Everything else waits for an idle moment, then for the three libraries.
    let cancelled = false;
    const start = ({ gsap, ScrollTrigger, Lenis }) => {
      gsap.registerPlugin(ScrollTrigger);

      // Smooth scroll, driven by GSAP's ticker so ScrollTrigger reads the same position.
      lenis = new Lenis({ lerp: 0.1 });
      lenis.on('scroll', ScrollTrigger.update);
      const tick = (t) => lenis.raf(t * 1000);
      gsap.ticker.add(tick);
      gsap.ticker.lagSmoothing(0);
      cleanups.push(() => {
        gsap.ticker.remove(tick);
        lenis.destroy();
        lenis = null;
      });

      const ctx = gsap.context(() => {
        // Work deck: each card shrinks a little as the next one covers it.
        const mm = gsap.matchMedia();
        mm.add('(min-width: 60.01rem)', () => {
          const deck = gsap.utils.toArray('.deck__card');
          deck.forEach((card, i) => {
            const next = deck[i + 1];
            if (!next) return;
            gsap.to(card, {
              scale: 0.92 + i * 0.01,
              ease: 'none',
              scrollTrigger: { trigger: next, start: 'top bottom', end: 'top 104px', scrub: true },
            });
          });
        });

        // Statement: words light one by one as it scrolls through.
        const statement = document.querySelector('[data-reveal-words]');
        if (statement && words.length) {
          ScrollTrigger.create({
            trigger: statement,
            start: 'top 80%',
            end: 'bottom 45%',
            scrub: true,
            onUpdate: (st) => {
              const n = Math.round(st.progress * words.length);
              words.forEach((w, i) => w.classList.toggle('is-lit', i < n));
            },
          });
        }
      });
      cleanups.push(() => ctx.revert());

      // Engagement cards: the drawing traces itself on arrival and on hover.
      const draw = (card) => {
        card.classList.remove('is-drawn');
        void card.offsetWidth;
        card.classList.add('is-drawn');
      };
      const timers = [];
      const io = new IntersectionObserver(
        (entries) => entries.forEach((e) => {
          if (!e.isIntersecting) return;
          timers.push(setTimeout(() => draw(e.target), cards.indexOf(e.target) * 150));
          io.unobserve(e.target);
        }),
        { threshold: 0.4 }
      );
      const hover = new Map();
      cards.forEach((c) => {
        io.observe(c);
        const h = () => draw(c);
        hover.set(c, h);
        c.addEventListener('mouseenter', h);
      });
      cleanups.push(() => {
        io.disconnect();
        timers.forEach(clearTimeout);
        hover.forEach((h, c) => c.removeEventListener('mouseenter', h));
      });

      // The closing action leans toward a nearby pointer and settles back.
      const mag = document.querySelector('[data-magnetic]');
      if (mag && fine) {
        const zone = mag.parentElement;
        const move = (e) => {
          const r = mag.getBoundingClientRect();
          gsap.to(mag, { x: (e.clientX - (r.left + r.width / 2)) * 0.25, y: (e.clientY - (r.top + r.height / 2)) * 0.35, duration: 0.4, ease: 'power3.out' });
        };
        const leave = () => gsap.to(mag, { x: 0, y: 0, duration: 0.8, ease: 'power3.out' });
        zone.addEventListener('pointermove', move);
        zone.addEventListener('pointerleave', leave);
        cleanups.push(() => {
          zone.removeEventListener('pointermove', move);
          zone.removeEventListener('pointerleave', leave);
          gsap.killTweensOf(mag);
          gsap.set(mag, { clearProps: 'transform' });
        });
      }

      // Images finish loading after layout; positions are measured again.
      // The page is usually loaded by now; measure once more then, or on load.
      const refresh = () => ScrollTrigger.refresh();
      if (document.readyState === 'complete') refresh();
      else window.addEventListener('load', refresh);
      cleanups.push(() => window.removeEventListener('load', refresh));
    };

    const load = () =>
      Promise.all([import('gsap'), import('gsap/ScrollTrigger'), import('lenis')]).then(([g, st, l]) => {
        if (cancelled) return;
        start({ gsap: g.gsap || g.default, ScrollTrigger: st.ScrollTrigger, Lenis: l.default });
      });
    const idle = window.requestIdleCallback
      ? window.requestIdleCallback(load, { timeout: 1200 })
      : setTimeout(load, 1200);
    cleanups.push(() => {
      cancelled = true;
      if (window.requestIdleCallback) window.cancelIdleCallback(idle);
      else clearTimeout(idle);
    });

    return () => cleanups.reverse().forEach((fn) => fn());
  }, []);

  return null;
}
