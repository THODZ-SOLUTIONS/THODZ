import HairlineMark from './HairlineMark';

// The text layer sits over the mark; styles/home.css lets the pointer through
// its empty space (the mark answers it) while its own links still take clicks.
export default function Hero({ t, discoveryHref }) {
  return (
    <section className="hero" id="top" aria-labelledby="hero-title">
      <div className="hero__stage">
        <HairlineMark label={t.markLabel} />
      </div>
      <div className="container hero__grid">
        <div className="hero__text">
          <h1 id="hero-title">{t.title}</h1>
          <p className="lead">{t.lead}</p>
          <div className="hero__actions">
            <a className="btn" href={discoveryHref}>{t.book}</a>
            <a className="btn btn--line" href="#work">{t.see}</a>
          </div>
        </div>
        <div className="hero__foot">
          <dl className="hero__facts">
            {t.facts.map((f) => (
              <div key={f.label}>
                <dt>{f.label}</dt>
                <dd className="num">{f.value}</dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </section>
  );
}
