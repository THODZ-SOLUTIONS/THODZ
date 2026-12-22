// The process as numbered steps, a real ordered list. `steps`: [{ when, title, text }].
export default function Steps({ title, steps, id = 'process' }) {
  return (
    <section className="pg-sec" aria-labelledby={`${id}-title`}>
      <div className="container pg-sec__grid">
        <h2 id={`${id}-title`}>{title}</h2>
        <ol className="steps pg-list">
          {steps.map((s) => (
            <li key={s.when}>
              <span className="num pg-list__n">{s.when}</span>
              <h3>{s.title}</h3>
              <p>{s.text}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
