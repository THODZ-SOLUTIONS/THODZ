// The rest of the portfolio as a two-column list. `rows`: [{ name, sector,
// platform, href }]. THODZ Social links to its repository, the others to
// their case study.
export default function MoreWork({ title, rows }) {
  return (
    <div className="container more">
      <h3 className="more__title">{title}</h3>
      <ul className="more__list">
        {rows.map((r) => (
          <li key={r.href}>
            <a className="more__row" href={r.href}>
              <span className="more__name">{r.name}</span>
              <span className="more__sec">{r.sector}</span>
              <span className="more__plat">{r.platform}</span>
            </a>
          </li>
        ))}
      </ul>
    </div>
  );
}
