import { srcSetFor } from '@/lib/img';

// The stacking deck of case studies. Server-rendered; components/motion/
// MotionProvider.jsx shrinks each card a little as the next one covers it.
// `studies`: [{ slug, name, line, sector, platform, href, readLabel,
//   shots: [{ src, w, h, alt }], phones }]
export default function WorkDeck({ studies, id, title, allHref, allLabel }) {
  return (
    <>
      {title ? (
        <div className="container work__head">
          <h2 id={id}>{title}</h2>
          <a className="btn btn--line" href={allHref}>{allLabel}</a>
        </div>
      ) : null}
      <ol className="container deck" data-deck>
        {studies.map((s, i) => (
          <li className="deck__card" key={s.slug}>
            <div className="deck__text">
              <span className="num">{String(i + 1).padStart(2, '0')}</span>
              <h3>{s.name}</h3>
              <p>{s.line}</p>
              <p className="deck__meta">
                <span>{s.sector}</span>
                <span>{s.platform}</span>
              </p>
              <a className="deck__link" href={s.href}>{s.readLabel}</a>
            </div>
            <figure className={`deck__shot${s.phones ? ' deck__shot--phones' : ''}`}>
              {s.shots.map((sh) => (
                <img
                  key={sh.src}
                  src={sh.src}
                  {...srcSetFor(sh.src, s.phones ? '(max-width: 60rem) 45vw, 20vw' : '(max-width: 60rem) 100vw, 60vw')}
                  width={sh.w}
                  height={sh.h}
                  alt={sh.alt}
                  loading="lazy"
                  decoding="async"
                />
              ))}
            </figure>
          </li>
        ))}
      </ol>
    </>
  );
}
