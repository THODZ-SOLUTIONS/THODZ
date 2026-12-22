// What comes with a project, as a ruled definition list. `items`: [{ label, text }].
export default function Terms({ title, items, id = 'terms' }) {
  return (
    <section className="pg-sec" id={id} aria-labelledby={`${id}-title`}>
      <div className="container pg-sec__grid">
        <h2 id={`${id}-title`}>{title}</h2>
        <dl className="pg-terms">
          {items.map((t) => (
            <div key={t.label}>
              <dt>{t.label}</dt>
              <dd>{t.text}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
