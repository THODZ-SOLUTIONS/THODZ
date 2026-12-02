'use client';

import { useId, useState } from 'react';
import Link from 'next/link';
import { AnimatePresence, motion } from 'motion/react';
import { Icon } from '@/components/core/Icon';

/**
 * "Pick the sentence that sounds like your week."
 *
 * Same contract as v1's ProblemPicker: a real ARIA tablist with roving focus,
 * one panel rendered at a time. What v2 adds is motion that explains the
 * structure: the highlight slides to the chosen sentence (a shared layoutId),
 * the answer swaps in from the reading direction, and the nine disciplines
 * light up to show which ones this job draws on.
 */
export function ProblemExplorer({ locale, problems, disciplineLabels, disciplineKeys, t }) {
  const [active, setActive] = useState(0);
  const baseId = useId();
  const current = problems[active];

  function onKeyDown(e) {
    const last = problems.length - 1;
    let next = null;
    if (e.key === 'ArrowDown') next = active === last ? 0 : active + 1;
    else if (e.key === 'ArrowUp') next = active === 0 ? last : active - 1;
    else if (e.key === 'Home') next = 0;
    else if (e.key === 'End') next = last;
    if (next === null) return;
    e.preventDefault();
    setActive(next);
    document.getElementById(`${baseId}-tab-${next}`)?.focus();
  }

  return (
    <div className="v2-problems">
      <div
        className="v2-problem-list"
        role="tablist"
        aria-orientation="vertical"
        aria-label={t.pickerLabel}
        onKeyDown={onKeyDown}
      >
        {problems.map((p, i) => (
          <button
            key={p.title}
            id={`${baseId}-tab-${i}`}
            type="button"
            role="tab"
            className="v2-problem-tab"
            aria-selected={i === active}
            aria-controls={`${baseId}-panel`}
            tabIndex={i === active ? 0 : -1}
            onClick={() => setActive(i)}
          >
            {i === active && (
              <motion.span
                layoutId={`${baseId}-highlight`}
                className="v2-problem-highlight"
                transition={{ type: 'spring', stiffness: 380, damping: 34 }}
              />
            )}
            <span className="v2-problem-index" aria-hidden="true">
              {String(i + 1).padStart(2, '0')}
            </span>
            <span className="v2-problem-title">{p.title}</span>
            <Icon name="ArrowRight" size={18} className="v2-problem-arrow icon-flip-rtl" aria-hidden="true" />
          </button>
        ))}
      </div>

      <div
        className="v2-problem-panel"
        id={`${baseId}-panel`}
        role="tabpanel"
        aria-labelledby={`${baseId}-tab-${active}`}
        tabIndex={-1}
      >
        <AnimatePresence mode="wait" initial={false}>
          <motion.div
            key={active}
            initial={{ opacity: 0, y: 14, filter: 'blur(6px)' }}
            animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
            exit={{ opacity: 0, y: -10, filter: 'blur(4px)' }}
            transition={{ duration: 0.32, ease: [0.16, 1, 0.3, 1] }}
          >
            <div className="v2-label">{t.whatWedBuild}</div>
            <p className="v2-problem-build">{current.build}</p>

            <ul className="v2-problem-gets">
              {current.gets.map((g) => (
                <li key={g}>
                  <Icon name="Check" size={16} aria-hidden="true" />
                  <span>{g}</span>
                </li>
              ))}
            </ul>

            <div className="v2-problem-meta">
              <div>
                <div className="v2-label">{t.firstStep}</div>
                <p>{current.first}</p>
              </div>
              {current.ref && current.refLabel && (
                <div>
                  <div className="v2-label">{t.weveShipped}</div>
                  <Link href={`/${locale}/work/${current.ref}`} className="v2-link">
                    {current.refLabel}
                    <Icon name="ArrowUpRight" size={15} aria-hidden="true" />
                  </Link>
                </div>
              )}
            </div>
          </motion.div>
        </AnimatePresence>

        <div className="v2-problem-disciplines">
          <div className="v2-label">{t.disciplinesNote}</div>
          <div className="v2-chips">
            {disciplineKeys.map((key, i) => {
              const on = current.disciplines?.includes(key);
              return (
                <span key={key} className="v2-chip" data-on={on}>
                  {disciplineLabels[i]}
                </span>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
}
