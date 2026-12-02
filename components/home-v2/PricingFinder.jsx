'use client';

import { useId, useState } from 'react';
import Link from 'next/link';
import { AnimatePresence, motion } from 'motion/react';
import { Icon } from '@/components/core/Icon';

/**
 * Two questions, three engagement models, one highlighted. Same matching rule
 * as v1's PricingPicker (advisory, never a quote: prices stay "Scoped per
 * project" until lib/content.js carries a real floor):
 *
 *   live && !known -> support & operations
 *   known          -> fixed-price project
 *   otherwise      -> monthly retainer
 */
function matchIndex(known, live) {
  if (live === 'yes' && known === 'no') return 2;
  if (known === 'yes') return 0;
  return 1;
}

function Toggle({ label, value, onChange, yes, no }) {
  const id = useId();
  return (
    <div className="v2-q">
      <span className="v2-q-label" id={id}>
        {label}
      </span>
      <div className="v2-segment" role="radiogroup" aria-labelledby={id}>
        {[
          ['yes', yes],
          ['no', no],
        ].map(([v, text]) => (
          <button
            key={v}
            type="button"
            role="radio"
            aria-checked={value === v}
            className="v2-segment-option"
            onClick={() => onChange(v)}
          >
            {value === v && (
              <motion.span
                layoutId={`${id}-thumb`}
                className="v2-segment-thumb"
                transition={{ type: 'spring', stiffness: 420, damping: 34 }}
              />
            )}
            <span className="v2-segment-text">{text}</span>
          </button>
        ))}
      </div>
    </div>
  );
}

export function PricingFinder({ locale, engagements, t, tCard }) {
  const [known, setKnown] = useState('yes');
  const [live, setLive] = useState('no');
  const match = matchIndex(known, live);

  return (
    <div>
      <div className="v2-quiz">
        <Toggle label={t.qKnown} value={known} onChange={setKnown} yes={t.yes} no={t.notYet} />
        <Toggle label={t.qLive} value={live} onChange={setLive} yes={t.yes} no={t.no} />
      </div>

      <div className="v2-plans">
        {engagements.slice(0, 3).map((e, i) => {
          const on = i === match;
          return (
            <motion.article
              key={e.name}
              className="v2-plan"
              data-match={on}
              layout
              animate={{ y: on ? -10 : 0 }}
              transition={{ type: 'spring', stiffness: 260, damping: 26 }}
            >
              <div className="v2-plan-top">
                <span className="v2-plan-index">{String(i + 1).padStart(2, '0')}</span>
                <AnimatePresence>
                  {on && (
                    <motion.span
                      className="v2-plan-badge"
                      initial={{ opacity: 0, scale: 0.85 }}
                      animate={{ opacity: 1, scale: 1 }}
                      exit={{ opacity: 0, scale: 0.85 }}
                    >
                      <span className="v2-live-dot" />
                      {t.fitsYourAnswers}
                    </motion.span>
                  )}
                </AnimatePresence>
              </div>
              <h3 className="v2-plan-name">{e.name}</h3>
              <p className="v2-plan-best">{e.bestFor}</p>
              <div className="v2-plan-figure">{e.startingAt || tCard.scoped}</div>
              <p className="v2-plan-billing">{e.billing}</p>
              <ul className="v2-plan-list">
                {e.includes.map((inc) => (
                  <li key={inc}>
                    <Icon name="Check" size={15} aria-hidden="true" />
                    <span>{inc}</span>
                  </li>
                ))}
              </ul>
              <Link href={`/${locale}/contact`} className={`v2-btn ${on ? 'v2-btn--primary' : 'v2-btn--ghost'} v2-btn--block`}>
                {t.cardCta}
                <Icon name="ArrowRight" size={16} className="icon-flip-rtl" aria-hidden="true" />
              </Link>
            </motion.article>
          );
        })}
      </div>
    </div>
  );
}
