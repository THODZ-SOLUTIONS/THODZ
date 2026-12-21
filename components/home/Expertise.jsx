'use client';

import { useState } from 'react';
import { fill } from '@/lib/fill';
import { srcSetFor } from '@/lib/img';

// Seven services, one panel each. The server HTML holds every panel; styles
// (under the `js` class) show only the active one, and without script they
// all show, each with its link to the service page. The list of tabs is
// hidden without script, since it would do nothing.
export default function Expertise({ title, items, learnMore }) {
  const [active, setActive] = useState(items[0].id);

  return (
    <section className="expertise" id="expertise" aria-labelledby="expertise-title">
      <div className="container expertise__grid">
        <div className="expertise__list">
          <h2 id="expertise-title">{title}</h2>
          <ul className="services">
            {items.map((it) => (
              <li key={it.id}>
                <button
                  type="button"
                  className={`services__item${active === it.id ? ' is-active' : ''}`}
                  aria-pressed={active === it.id}
                  onClick={() => setActive(it.id)}
                  onFocus={() => setActive(it.id)}
                  onPointerEnter={(e) => e.pointerType === 'mouse' && setActive(it.id)}
                >
                  {it.label}
                </button>
              </li>
            ))}
          </ul>
        </div>
        <div className="expertise__media">
          {items.map((it) => (
            <figure
              key={it.id}
              className={`panel${it.shot ? '' : ' panel--type'}${active === it.id ? ' is-active' : ''}`}
              data-panel-id={it.id}
            >
              {it.shot ? (
                <>
                  <div className="panel__frame" data-slot={`exp-${it.id}`} data-kind="product">
                    <img
                      src={it.shot.src}
                      {...srcSetFor(it.shot.src, '(max-width: 60rem) 100vw, 50vw')}
                      width={it.shot.w}
                      height={it.shot.h}
                      alt={it.alt}
                      loading="lazy"
                      decoding="async"
                    />
                  </div>
                  <figcaption>{it.line}</figcaption>
                </>
              ) : (
                <p className="panel__spec">{it.line}</p>
              )}
              <a className="panel__link" href={it.href}>{fill(learnMore, { label: it.label })}</a>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}
