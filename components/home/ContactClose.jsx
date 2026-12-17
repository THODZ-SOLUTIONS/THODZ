// The closing line and the one big action. `data-magnetic` lets the button
// lean toward a nearby pointer (MotionProvider).
export default function ContactClose({ title, book, discoveryHref, email }) {
  return (
    <section className="contact" id="contact" aria-labelledby="contact-title">
      <div className="container contact__inner">
        <h2 id="contact-title">{title}</h2>
        <div className="contact__actions">
          <a className="btn btn--big" href={discoveryHref} data-magnetic>{book}</a>
          <a className="contact__mail" href={`mailto:${email}`}>{email}</a>
        </div>
      </div>
    </section>
  );
}
