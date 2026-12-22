import WorkDeck from '@/components/home/WorkDeck';
import MoreWork from '@/components/home/MoreWork';

// The work index: a heading and one line, the six-card deck, then every other
// project as a list. `deck` and `more` have the shapes WorkDeck and MoreWork
// take. Server-rendered; MotionProvider (in the page) animates the deck.
export default function WorkIndex({ title, lead, deck, more, moreTitle }) {
  return (
    <>
      <header className="container wk-head wk-head--index">
        <h1>{title}</h1>
        <p className="lead wk-lead">{lead}</p>
      </header>
      <section className="work wk-work" aria-label={title}>
        <WorkDeck studies={deck} />
        <MoreWork title={moreTitle} rows={more} />
      </section>
    </>
  );
}
