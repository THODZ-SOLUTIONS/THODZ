import { srcSetFor } from '@/lib/img';

// One service: what it is, the problem, how we build it, what you get, the
// work that proves it. Server-rendered, no script needed. `t` holds the
// translated labels; `proof` is [{ slug, title, summary, tag, href, shot }].
export default function ServicePage({ service, t, proof, backHref, discoveryHref }) {
  const sections = [
    { id: 'problem', title: t.problem, body: service.problem },
    { id: 'approach', title: t.approach, body: service.approach },
    { id: 'delivery', title: t.delivery, body: service.delivery },
  ];

  return (
    <>
      <header className="container sv-head">
        <a className="sv-back" href={backHref}>{t.back}</a>
        <h1>{service.title}</h1>
        <p className="lead sv-lead">{service.summary}</p>
        <div className="sv-meta">
          <p className="sv-stacklabel" id="sv-stack-label">{t.stackLabel}</p>
          <ul className="sv-stack" aria-labelledby="sv-stack-label" dir="ltr">
            {service.stack.map((s) => (
              <li key={s}>{s}</li>
            ))}
          </ul>
        </div>
        <a className="btn" href={discoveryHref}>{t.book}</a>
      </header>

      {sections.map((s) => (
        <section className="sv-sec" key={s.id} aria-labelledby={`sv-${s.id}`}>
          <div className="container sv-sec__grid">
            <h2 id={`sv-${s.id}`}>{s.title}</h2>
            <div className="sv-prose">
              <p>{s.body}</p>
            </div>
          </div>
        </section>
      ))}

      <section className="sv-sec" aria-labelledby="sv-outcomes">
        <div className="container sv-sec__grid">
          <h2 id="sv-outcomes">{t.outcomes}</h2>
          <ul className="sv-outcomes">
            {service.outcomes.map((o) => (
              <li key={o}>{o}</li>
            ))}
          </ul>
        </div>
      </section>

      {proof.length ? (
        <section className="sv-sec sv-proof" aria-labelledby="sv-proof">
          <div className="container">
            <h2 id="sv-proof">{t.proof}</h2>
            <ul className="sv-cards">
              {proof.map((p) => (
                <li className="sv-card" key={p.slug}>
                  {p.shot ? (
                    <div className={`sv-card__shot${p.shot.phone ? ' sv-card__shot--phone' : ''}`}>
                      <img
                        src={p.shot.src}
                        {...srcSetFor(p.shot.src, p.shot.phone ? '(max-width: 60rem) 60vw, 20vw' : '(max-width: 40rem) 100vw, (max-width: 60rem) 50vw, 33vw')}
                        width={p.shot.w}
                        height={p.shot.h}
                        alt=""
                        loading="lazy"
                        decoding="async"
                      />
                    </div>
                  ) : null}
                  <h3 className="sv-card__title">
                    <a href={p.href}>{p.title}</a>
                  </h3>
                  <p className="sv-card__text">{p.summary}</p>
                  <p className="sv-card__tag">{p.tag}</p>
                </li>
              ))}
            </ul>
          </div>
        </section>
      ) : null}
    </>
  );
}
