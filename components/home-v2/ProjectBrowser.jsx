'use client';

import { useEffect, useId, useMemo, useRef, useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { Icon } from '@/components/core/Icon';

/**
 * Every project, filterable by category and searchable. The list is in the
 * server HTML (all cards render, nothing is hidden until JS runs); the filter
 * and search only narrow it.
 *
 * Cards with showcase captures cycle through them while hovered or focused;
 * with reduced motion they keep the first one. Projects without captures get
 * a typographic cover rather than a borrowed image.
 *
 * With `pageSize` (the home page), only that many cards show at first and
 * "Show more" reveals the next batch, so the section stays a preview rather
 * than a long scroll. Without it (/work) every card shows.
 */
export function ProjectBrowser({ items, categories, t, pageSize }) {
  const [cat, setCat] = useState('all');
  const [q, setQ] = useState('');
  const [limit, setLimit] = useState(pageSize || Infinity);
  const searchId = useId();
  const gridRef = useRef(null);
  const rootRef = useRef(null);
  const focusFrom = useRef(null);

  // A new filter or search starts again from the first batch.
  useEffect(() => {
    setLimit(pageSize || Infinity);
  }, [cat, q, pageSize]);

  // After "Show more", move keyboard focus to the first newly revealed card.
  useEffect(() => {
    if (focusFrom.current === null) return;
    gridRef.current?.querySelectorAll('.v2-browse-link')[focusFrom.current]?.focus({ preventScroll: true });
    focusFrom.current = null;
  }, [limit]);

  const shown = useMemo(() => {
    const needle = q.trim().toLowerCase();
    return items.filter(
      (p) =>
        (cat === 'all' || p.category === cat) &&
        (!needle || `${p.title} ${p.tag} ${p.summary} ${p.stack.join(' ')}`.toLowerCase().includes(needle))
    );
  }, [items, cat, q]);

  const visible = shown.slice(0, limit);
  const remaining = shown.length - visible.length;
  const canCollapse = pageSize && remaining === 0 && shown.length > pageSize;

  const showMore = () => {
    focusFrom.current = visible.length;
    setLimit((l) => l + pageSize);
  };
  const showLess = () => {
    setLimit(pageSize);
    rootRef.current?.closest('section')?.querySelector('#all-projects')?.scrollIntoView({ block: 'start' });
  };

  return (
    <div className="v2-browse" ref={rootRef}>
      <div className="v2-browse-bar">
        <div className="v2-browse-chips" role="group" aria-label={t.browseFilterLabel}>
          {[{ value: 'all', label: t.browseAll }, ...categories].map((c) => {
            const count = c.value === 'all' ? items.length : items.filter((p) => p.category === c.value).length;
            return (
              <button
                key={c.value}
                type="button"
                className="v2-browse-chip"
                aria-pressed={cat === c.value}
                onClick={() => setCat(c.value)}
              >
                {c.label}
                <span className="v2-browse-chip-n">{count}</span>
              </button>
            );
          })}
        </div>
        <label className="v2-browse-search" htmlFor={searchId}>
          <Icon name="Search" size={16} aria-hidden="true" />
          <span className="sr-only">{t.browseSearch}</span>
          <input
            id={searchId}
            type="search"
            value={q}
            onChange={(e) => setQ(e.target.value)}
            placeholder={t.browseSearch}
            autoComplete="off"
          />
        </label>
      </div>

      <p className="v2-browse-count" aria-live="polite">
        {t.browseCount.replace('{n}', String(shown.length))}
      </p>

      {shown.length ? (
        <ul className="v2-browse-grid" ref={gridRef}>
          {visible.map((p) => (
            <li key={p.slug}>
              <BrowseCard p={p} t={t} />
            </li>
          ))}
        </ul>
      ) : (
        <p className="v2-browse-empty">{t.browseEmpty}</p>
      )}

      {(remaining > 0 || canCollapse) && (
        <div className="v2-browse-more">
          {remaining > 0 ? (
            <button type="button" className="v2-btn v2-btn--ghost" onClick={showMore}>
              {t.browseMore}
              <span className="v2-browse-chip-n">+{remaining}</span>
              <Icon name="ChevronDown" size={16} aria-hidden="true" />
            </button>
          ) : (
            <button type="button" className="v2-btn v2-btn--ghost" onClick={showLess}>
              {t.browseLess}
              <Icon name="ChevronUp" size={16} aria-hidden="true" />
            </button>
          )}
        </div>
      )}
    </div>
  );
}

function BrowseCard({ p, t }) {
  const [frame, setFrame] = useState(0);
  const timer = useRef(null);
  const n = p.cover.shots.length;

  const start = () => {
    if (n < 2 || timer.current) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    timer.current = setInterval(() => setFrame((f) => (f + 1) % n), 1400);
  };
  const stop = () => {
    clearInterval(timer.current);
    timer.current = null;
    setFrame(0);
  };
  useEffect(() => () => clearInterval(timer.current), []);

  const external = p.href.startsWith('http');
  const LinkTag = external ? 'a' : Link;
  const linkProps = external ? { href: p.href, target: '_blank', rel: 'noopener noreferrer' } : { href: p.href };

  return (
    <article
      className="v2-browse-card"
      data-cover={p.cover.kind}
      onMouseEnter={start}
      onMouseLeave={stop}
      onFocus={start}
      onBlur={stop}
    >
      <div className="v2-browse-cover" aria-hidden="true">
        {p.cover.kind === 'desktop' &&
          p.cover.shots.map((s, i) => (
            <Image
              key={s.src}
              src={s.src}
              // The first shot names the project for image search; the
              // cover is aria-hidden, so screen readers hear the title once.
              alt={i === 0 ? `${p.title}: ${s.label}` : ''}
              width={s.w}
              height={s.h}
              sizes="(max-width: 680px) 92vw, (max-width: 1100px) 46vw, 380px"
              loading="lazy"
              className="v2-browse-shot"
              data-on={i === frame}
            />
          ))}
        {p.cover.kind === 'mobile' && (
          <div className="v2-browse-phones">
            {[0, 1].map((k) => {
              const s = p.cover.shots[(frame + k) % n];
              return (
                <div key={k} className="v2-browse-phone">
                  <Image src={s.src} alt={k === 0 ? `${p.title}: ${s.label}` : ''} width={s.w} height={s.h} sizes="140px" loading="lazy" />
                </div>
              );
            })}
          </div>
        )}
        {p.cover.kind === 'none' && (
          <div className="v2-browse-mono">
            <span className="v2-browse-mono-mark">{p.title.replace(/[^A-Za-z0-9؀-ۿ ]/g, '').split(' ').filter(Boolean).slice(0, 2).map((w) => w[0]).join('').toUpperCase()}</span>
            <span className="v2-browse-mono-stack">{p.stack.slice(0, 3).join(' · ')}</span>
          </div>
        )}
        {n > 1 && (
          <span className="v2-browse-dots">
            {p.cover.shots.map((s, i) => (
              <span key={s.src} data-on={i === frame} />
            ))}
          </span>
        )}
      </div>

      <div className="v2-browse-body">
        <span className="v2-browse-tag">{p.tag}</span>
        <h3 className="v2-browse-title">
          <LinkTag {...linkProps} className="v2-browse-link">
            {p.title}
          </LinkTag>
        </h3>
        <p className="v2-browse-summary">{p.summary}</p>
        <span className="v2-browse-go">
          {external ? t.browseRepo : t.readCase}
          <Icon name={external ? 'ExternalLink' : 'ArrowRight'} size={14} className={external ? '' : 'icon-flip-rtl'} aria-hidden="true" />
        </span>
      </div>
    </article>
  );
}
