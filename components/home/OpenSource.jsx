'use client';

import { useState } from 'react';

const GROUPS = ['ui', 'tools', 'reliability'];
const PUB = 'https://pub.dev';

// Packages in three groups behind tabs. Every group is in the server HTML
// with its heading; with script the tabs show one group at a time.
export default function OpenSource({ packages, t, publisherHref }) {
  const [group, setGroup] = useState('ui');
  const move = (from, step) => {
    const rtl = document.documentElement.dir === 'rtl';
    const next = GROUPS[(GROUPS.indexOf(from) + (rtl ? -step : step) + GROUPS.length) % GROUPS.length];
    setGroup(next);
    document.getElementById(`os-tab-${next}`)?.focus();
  };

  return (
    <section className="os" id="open-source" aria-labelledby="os-title">
      <div className="container">
        <div className="os__head">
          <div>
            <h2 id="os-title">{t.title}</h2>
            <p className="lead">{t.lead}</p>
          </div>
          <a className="btn btn--line" href={publisherHref}>{t.all}</a>
        </div>
        <div className="os__tabs" role="tablist" aria-label={t.tabsLabel}>
          {GROUPS.map((g) => (
            <button
              key={g}
              type="button"
              role="tab"
              id={`os-tab-${g}`}
              aria-controls={`os-${g}`}
              aria-selected={group === g}
              tabIndex={group === g ? 0 : -1}
              onClick={() => setGroup(g)}
              onKeyDown={(e) => {
                if (e.key === 'ArrowRight') { e.preventDefault(); move(g, 1); }
                if (e.key === 'ArrowLeft') { e.preventDefault(); move(g, -1); }
              }}
            >
              {t.groups[g]}
            </button>
          ))}
        </div>
        {GROUPS.map((g) => (
          <div
            key={g}
            className={`os__panel${group === g ? ' is-on' : ''}`}
            role="tabpanel"
            id={`os-${g}`}
            aria-labelledby={`os-tab-${g}`}
          >
            <h3 className="os__group">{t.groups[g]}</h3>
            <ul className="os__list">
              {packages.filter((p) => p.group === g).map((p) => (
                <li key={p.name}>
                  <a className="pkg" href={`${PUB}/packages/${p.name}`}>
                    <span className="pkg__name">{p.name}</span>
                    <span className="pkg__what">{p.line}</span>
                    <span className="pkg__pts"><span className="num">{p.points}</span> {t.points}</span>
                  </a>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </section>
  );
}
