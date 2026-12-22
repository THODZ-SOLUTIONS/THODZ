// Three working principles as ruled rows. `items`: [{ title, description }].
export default function Values({ title, items, id = 'values' }) {
  return (
    <section className="pg-sec" aria-labelledby={`${id}-title`}>
      <div className="container pg-sec__grid">
        <h2 id={`${id}-title`}>{title}</h2>
        <ul className="pg-list">
          {items.map((v) => (
            <li key={v.title}>
              <h3>{v.title}</h3>
              <p>{v.description}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
