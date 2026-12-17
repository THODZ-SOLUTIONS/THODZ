import { fill } from '@/lib/fill';

// Four ways to work with us, each card with a line drawing that traces itself
// (MotionProvider adds `is-drawn`). `engagements` comes from lib/content.js.
const ART = [
  <>
    <path className="draw" d="M48 14 80 30 48 46 16 30Z" />
    <path className="draw" d="M16 44 48 60 80 44" />
    <path className="draw" d="M16 58 48 74 80 58" />
  </>,
  <>
    <circle className="draw" cx="48" cy="48" r="34" />
    <circle className="draw" cx="48" cy="48" r="20" />
    <circle className="draw" cx="48" cy="48" r="6" />
  </>,
  <>
    <path className="draw" d="M48 14 77 31 77 65 48 82 19 65 19 31Z" />
    <path className="draw" d="M48 14 48 48 77 65M48 48 19 65" />
  </>,
  <>
    <path className="draw" d="M14 74H82" />
    <path className="draw" d="M24 74V54M40 74V42M56 74V50M72 74V34" />
  </>,
];

export default function Engage({ t, engagements }) {
  const from = engagements.find((e) => e.startingAt);
  return (
    <section className="engage" id="engage" aria-labelledby="engage-title">
      <div className="container">
        <div className="engage__head">
          <h2 id="engage-title">{t.title}</h2>
          {from ? (
            <p className="engage__price">
              <span className="engage__from">{t.from}</span> <span className="num">{fill(t.price, { n: from.startingAt })}</span>
            </p>
          ) : null}
        </div>
        <div className="engage__grid" data-engage>
          {engagements.map((e, i) => (
            <article className="card" key={e.name}>
              <h3>{e.name}</h3>
              <p>{e.line}</p>
              <svg className="card__art" viewBox="0 0 96 96" aria-hidden="true">{ART[i % ART.length]}</svg>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
