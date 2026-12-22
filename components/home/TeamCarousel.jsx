'use client';

import { useRef, useState } from 'react';
import { fill } from '@/lib/fill';
import { useReady } from './use-ready';

const Chevron = ({ d }) => (
  <svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true">
    <path d={d} fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

// A stacked, swipeable deck of people. The server HTML lists everyone; once
// scripts run (the `js` class) the cards stack, the one in front is shown,
// and the rest keep only their edges. A person with no photo yet shows the
// "Photo to come" slot, never a stand-in face.
export default function TeamCarousel({ team, t, id = 'team' }) {
  const n = team.length;
  const [at, setAt] = useState(0);
  const ready = useReady();
  const x0 = useRef(null);

  const go = (d) => setAt((a) => (a + d + n) % n);
  // Visual direction: in right-to-left pages the arrows and swipes mirror.
  const rtl = () => document.documentElement.dir === 'rtl';

  return (
    <section className="team" id={id} aria-labelledby={`${id}-title`}>
      <div className="container team__head">
        <h2 id={`${id}-title`}>{t.title}</h2>
        <div className="team__controls">
          <button className="round" type="button" aria-label={t.prev} onClick={() => go(-1)}>
            <Chevron d="M15 6 9 12l6 6" />
          </button>
          <button className="round" type="button" aria-label={t.next} onClick={() => go(1)}>
            <Chevron d="m9 6 6 6-6 6" />
          </button>
        </div>
      </div>
      <div className="container">
        <ol
          className="stack"
          style={{ '--n': n }}
          aria-roledescription={ready ? 'carousel' : undefined}
          aria-label={t.label}
          tabIndex={ready ? 0 : undefined}
          onKeyDown={(e) => {
            if (e.key === 'ArrowRight') { e.preventDefault(); go(rtl() ? -1 : 1); }
            if (e.key === 'ArrowLeft') { e.preventDefault(); go(rtl() ? 1 : -1); }
          }}
          onPointerDown={(e) => { x0.current = e.clientX; }}
          onPointerUp={(e) => {
            if (x0.current === null) return;
            const dx = e.clientX - x0.current;
            x0.current = null;
            if (Math.abs(dx) > 60) go((dx < 0 ? 1 : -1) * (rtl() ? -1 : 1));
          }}
          onPointerCancel={() => { x0.current = null; }}
        >
          {team.map((p, i) => {
            const k = (i - at + n) % n;
            return (
              <li
                key={p.slug}
                className={`person${k > 0 ? ' is-behind' : ''}${k > 2 ? ' is-far' : ''}`}
                style={{ '--k': k }}
                aria-hidden={ready ? String(k !== 0) : undefined}
                inert={ready && k !== 0 ? true : undefined}
              >
                <div className="person__text">
                  <span className="num">{String(i + 1).padStart(2, '0')}</span>
                  <h3>{p.name}</h3>
                  <p className="person__role">{p.role}</p>
                  {p.line ? <p>{p.line}</p> : null}
                  <a className="person__link" href={p.linkedin} rel="noreferrer" target="_blank">
                    {fill(t.linkedin, { name: p.name })}
                  </a>
                </div>
                <figure className="person__photo" data-slot={`team-${i + 1}`}>
                  {p.photo ? <img src={p.photo} width="460" height="460" alt={p.name} loading="lazy" /> : null}
                  <p className="slot-note">{t.photoToCome}</p>
                </figure>
              </li>
            );
          })}
        </ol>
        {ready ? (
          <p className="team__count" aria-live="polite">
            {fill(t.count, { n: at + 1, total: n, name: team[at].name })}
          </p>
        ) : null}
      </div>
    </section>
  );
}
