'use client';

import { useCallback, useEffect, useRef, useState } from 'react';
import { Icon } from '@/components/core/Icon';

/**
 * A horizontal carousel over server-rendered children. The track is a native
 * scroll-snap row, so every card is in the HTML, it swipes on touch and
 * scrolls with a trackpad or the keyboard without any JavaScript. The arrows
 * and the progress bar are the only client parts. Works right to left:
 * "next" always moves toward the end of the reading direction.
 */
export function Carousel({ children, label, prevLabel, nextLabel, className = '' }) {
  const track = useRef(null);
  const [state, setState] = useState({ start: true, end: false, progress: 0, ratio: 1 });

  const measure = useCallback(() => {
    const el = track.current;
    if (!el) return;
    const max = el.scrollWidth - el.clientWidth;
    // scrollLeft is negative in RTL in every current browser.
    const pos = Math.abs(el.scrollLeft);
    setState({
      start: pos <= 2,
      end: pos >= max - 2,
      progress: max > 0 ? pos / max : 0,
      ratio: el.scrollWidth ? el.clientWidth / el.scrollWidth : 1,
    });
  }, []);

  useEffect(() => {
    const el = track.current;
    if (!el) return undefined;
    measure();
    el.addEventListener('scroll', measure, { passive: true });
    const ro = new ResizeObserver(measure);
    ro.observe(el);
    return () => {
      el.removeEventListener('scroll', measure);
      ro.disconnect();
    };
  }, [measure]);

  function step(dir) {
    const el = track.current;
    const card = el?.firstElementChild;
    if (!card) return;
    const gap = parseFloat(getComputedStyle(el).columnGap) || 0;
    const rtl = getComputedStyle(el).direction === 'rtl';
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    // One card per press, a page at a time when several fit.
    const perView = Math.max(1, Math.floor((el.clientWidth + gap) / (card.offsetWidth + gap)));
    const delta = perView * (card.offsetWidth + gap) * dir * (rtl ? -1 : 1);
    el.scrollBy({ left: delta, behavior: reduced ? 'auto' : 'smooth' });
  }

  const bar = Math.max(state.ratio, 0.08);

  return (
    <div className={`v2-carousel ${className}`.trim()} role="region" aria-roledescription="carousel" aria-label={label}>
      <div ref={track} className="v2-carousel-track" tabIndex={0}>
        {children}
      </div>
      <div className="v2-carousel-controls">
        <div className="v2-carousel-progress" aria-hidden="true">
          <span style={{ width: `${bar * 100}%`, insetInlineStart: `${state.progress * (1 - bar) * 100}%` }} />
        </div>
        <button type="button" className="v2-carousel-btn" onClick={() => step(-1)} disabled={state.start} aria-label={prevLabel}>
          <Icon name="ArrowLeft" size={18} aria-hidden="true" className="v2-carousel-arrow" />
        </button>
        <button type="button" className="v2-carousel-btn" onClick={() => step(1)} disabled={state.end} aria-label={nextLabel}>
          <Icon name="ArrowRight" size={18} aria-hidden="true" className="v2-carousel-arrow" />
        </button>
      </div>
    </div>
  );
}
