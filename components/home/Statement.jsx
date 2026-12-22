// One sentence that lights word by word as the page scrolls past it
// (components/motion/MotionProvider.jsx toggles `is-lit`). Every word is in
// the server HTML; without script, or under reduced motion, all are lit.
export default function Statement({ label, text }) {
  const words = text.trim().split(/\s+/);
  return (
    <section className="manifesto" aria-label={label}>
      <div className="container">
        <p className="manifesto__text" data-reveal-words>
          {words.map((w, i) => (
            <span key={i}>
              <span className="w">{w}</span>
              {i < words.length - 1 ? ' ' : null}
            </span>
          ))}
        </p>
      </div>
    </section>
  );
}
