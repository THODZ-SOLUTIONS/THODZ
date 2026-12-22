'use client';

import { useState } from 'react';
import { useReady } from './use-ready';

// An accordion, one answer open at a time. Every answer is in the server HTML;
// the `js` class collapses all but the open one, so without script they all
// read. Once scripts run, closed answers are `inert`, so they leave the
// accessibility tree and the tab order. `items`: [{ q, a }].
export default function Faq({ items, title, id = 'faq' }) {
  const [open, setOpen] = useState(0);
  const ready = useReady();

  return (
    <section className="faq" id={id} aria-labelledby={`${id}-title`}>
      <div className="container faq__grid">
        <h2 id={`${id}-title`}>{title}</h2>
        <div className="accordion">
          {items.map((it, i) => (
            <div className={`qa${open === i ? ' is-open' : ''}`} key={it.q}>
              <h3>
                <button
                  type="button"
                  aria-expanded={ready ? open === i : undefined}
                  aria-controls={ready ? `${id}-a-${i}` : undefined}
                  onClick={() => setOpen(open === i ? -1 : i)}
                >
                  {it.q}
                  <span className="qa__icon" aria-hidden="true" />
                </button>
              </h3>
              <div className="qa__a" id={`${id}-a-${i}`} inert={ready && open !== i ? true : undefined}>
                <p>{it.a}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
