// The nine services as rows: number, title, what it is, where it goes.
// Each row is one link to the service page. `services`: [{ slug, title,
// summary, href }]; `more` is the translated "What this involves".
export default function ServiceIndex({ title, lead, services, more }) {
  return (
    <>
      <header className="container sv-head sv-head--index">
        <h1>{title}</h1>
        <p className="lead sv-lead">{lead}</p>
      </header>
      <section className="container sv-index" aria-label={title}>
        <ol className="sv-list">
          {services.map((s, i) => (
            <li key={s.slug}>
              <a className="sv-row" href={s.href}>
                <span className="num sv-row__n">{String(i + 1).padStart(2, '0')}</span>
                <h2 className="sv-row__title">{s.title}</h2>
                <p className="sv-row__text">{s.summary}</p>
                <span className="sv-row__go">{more}</span>
              </a>
            </li>
          ))}
        </ol>
      </section>
    </>
  );
}
