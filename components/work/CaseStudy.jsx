import Gallery from './Gallery';

// A long paragraph set as a few short blocks, split at sentence ends and never
// inside a sentence, so one screen holds one idea. The words are unchanged.
function chunk(text, target = 12) {
  const sentences = text.match(/[^.!?؟]+(?:[.!?؟]+|$)\s*/g) || [text];
  const out = [];
  let cur = '';
  for (const sentence of sentences) {
    cur += sentence;
    if (cur.split(/\s+/).length >= target) {
      out.push(cur.trim());
      cur = '';
    }
  }
  if (cur.trim()) out.push(cur.trim());
  return out;
}

const Prose = ({ text }) => (
  <div className="wk-prose">
    {chunk(text).map((p) => (
      <p key={p}>{p}</p>
    ))}
  </div>
);

// One case study: the head (name, one line, sector and platform as two labels),
// the gallery when there are images, then the problem, approach, stack and
// outcome from whichever fields the study has, then a link to the next study.
// `study`: { title, summary, sector, platform, images, challenge, approach,
// stack, result, outcomes }; `next`: { title, href }; `t`: the caseStudy
// dictionary plus `stackLabel`.
export default function CaseStudy({ study, next, t, backHref }) {
  const prose = [
    { id: 'challenge', title: t.challenge, body: study.challenge },
    { id: 'approach', title: t.approach, body: study.approach },
  ].filter((s) => s.body);

  return (
    <>
      <header className={`container wk-head${study.images?.length ? '' : ' wk-head--bare'}`}>
        <a className="wk-back" href={backHref}>{t.back}</a>
        <h1>{study.title}</h1>
        <p className="lead wk-lead">{study.summary}</p>
        <p className="wk-meta">
          <span>{study.sector}</span>
          {study.platform ? <span>{study.platform}</span> : null}
        </p>
      </header>

      <Gallery images={study.images} label={t.insideBuild} />

      {prose.map((s) => (
        <section className="wk-sec" key={s.id} aria-labelledby={`wk-${s.id}`}>
          <div className="container wk-sec__grid">
            <h2 id={`wk-${s.id}`}>{s.title}</h2>
            <Prose text={s.body} />
          </div>
        </section>
      ))}

      {study.stack?.length ? (
        <section className="wk-sec wk-sec--wide" aria-labelledby="wk-stack">
          <div className="container wk-sec__grid">
            <h2 id="wk-stack">{t.stackTitle}</h2>
            <ul className="wk-stack" dir="ltr">
              {study.stack.map((s) => (
                <li key={s}>{s}</li>
              ))}
            </ul>
          </div>
        </section>
      ) : null}

      {study.result ? (
        <section className="wk-sec" aria-labelledby="wk-result">
          <div className="container wk-sec__grid">
            <h2 id="wk-result">{t.result}</h2>
            <Prose text={study.result} />
          </div>
        </section>
      ) : null}

      {study.outcomes?.length ? (
        <section className="wk-sec" aria-labelledby="wk-shipped">
          <div className="container wk-sec__grid">
            <h2 id="wk-shipped">{t.whatShipped}</h2>
            <ul className="wk-outcomes">
              {study.outcomes.map((o) => (
                <li key={o}>{o}</li>
              ))}
            </ul>
          </div>
        </section>
      ) : null}

      <nav className="wk-next" aria-label={t.nextCase}>
        <div className="container">
          <a className="wk-next__link" href={next.href}>
            <span className="wk-next__label">{t.nextCase}</span>
            <span className="wk-next__title">{next.title}</span>
            <span className="wk-next__arrow" aria-hidden="true">{t.nextArrow}</span>
          </a>
        </div>
      </nav>
    </>
  );
}
