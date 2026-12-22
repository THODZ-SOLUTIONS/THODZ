// The opening of About and Pricing: one heading, one lead.
export default function PageHead({ title, lead, price = false, short = false }) {
  return (
    <header className={`container pg-head${price ? ' pg-head--price' : ''}${short ? ' pg-head--short' : ''}`}>
      <h1>{title}</h1>
      <p className="lead pg-lead">{lead}</p>
    </header>
  );
}
