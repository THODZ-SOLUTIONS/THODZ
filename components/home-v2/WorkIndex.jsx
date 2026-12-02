'use client';

import { useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { Icon } from '@/components/core/Icon';

/**
 * Shipped work as an index: a list of projects beside a large preview that
 * stays in view and crossfades to whichever project is being read.
 *
 * It never takes the scroll. The page moves at the reader's own speed; the
 * preview follows the row nearest the middle of the screen, and hovering or
 * focusing a row shows that one instead. (v2's first draft pinned the section
 * and turned vertical scrolling into a long sideways reel, which held anyone
 * who just wanted to get past it.)
 *
 * Below 960px there is no side panel: each row carries its own screenshot.
 */
export function WorkIndex({ locale, studies, t }) {
  const [active, setActive] = useState(0);
  const [pointer, setPointer] = useState(null); // hovered/focused row wins
  const list = useRef(null);
  const shown = pointer ?? active;

  useEffect(() => {
    const rows = [...list.current.querySelectorAll('[data-row]')];
    // A thin band across the middle of the viewport: the row crossing it is
    // the one being read.
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (e.isIntersecting) setActive(Number(e.target.dataset.row));
        }
      },
      { rootMargin: '-45% 0px -50% 0px' }
    );
    rows.forEach((r) => io.observe(r));
    return () => io.disconnect();
  }, []);

  const current = studies[shown];

  return (
    <div className="v2-work">
      <div className="v2-work-preview" aria-hidden="true">
        <div className="v2-work-frame">
          {studies.map((s, i) =>
            s.image ? (
              <Image
                key={s.slug}
                src={s.image.src}
                alt=""
                width={s.image.w}
                height={s.image.h}
                sizes="(max-width: 960px) 0px, 640px"
                className="v2-work-shot"
                data-on={i === shown}
                loading={i < 2 ? 'eager' : 'lazy'}
              />
            ) : (
              <span key={s.slug} className="v2-work-shot v2-work-shot--empty" data-on={i === shown}>
                {s.tag}
              </span>
            )
          )}
          <div className="v2-work-hud">
            <span className="v2-work-count">
              {String(shown + 1).padStart(2, '0')}
              <span> / {String(studies.length).padStart(2, '0')}</span>
            </span>
            <span className="v2-work-metric">{current.metric}</span>
          </div>
        </div>
      </div>

      <ol ref={list} className="v2-work-list" onPointerLeave={() => setPointer(null)}>
        {studies.map((s, i) => (
          <li
            key={s.slug}
            data-row={i}
            className="v2-work-row"
            data-on={i === shown}
            onPointerEnter={(e) => e.pointerType === 'mouse' && setPointer(i)}
          >
            <Link
              href={`/${locale}/work/${s.slug}`}
              className="v2-work-link"
              onFocus={() => setPointer(i)}
              onBlur={() => setPointer(null)}
            >
              {s.image && (
                <span className="v2-work-inline" aria-hidden="true">
                  <Image
                    src={s.image.src}
                    alt=""
                    width={s.image.w}
                    height={s.image.h}
                    sizes="(max-width: 960px) 92vw, 0px"
                    loading="lazy"
                  />
                </span>
              )}
              <span className="v2-work-index">{String(i + 1).padStart(2, '0')}</span>
              <span className="v2-work-main">
                <span className="v2-work-tag">{s.tag}</span>
                <span className="v2-work-title">{s.title}</span>
                {s.before && s.after && (
                  <span className="v2-work-ba">
                    <span className="v2-work-ba-col">
                      <span className="v2-work-ba-label">{t.before}</span>
                      <span className="v2-work-ba-text">{s.before}</span>
                    </span>
                    <span className="v2-work-ba-col v2-work-ba-col--after">
                      <span className="v2-work-ba-label">{t.after}</span>
                      <span className="v2-work-ba-text">{s.after}</span>
                    </span>
                  </span>
                )}
              </span>
              <Icon name="ArrowUpRight" size={20} className="v2-work-go" aria-hidden="true" />
            </Link>
          </li>
        ))}
      </ol>
    </div>
  );
}
