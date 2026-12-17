import { CONTACT } from '@/lib/config';

// The legal pages (privacy, terms): the dictionary's structured prose in a
// readable measure. Each section has a heading, optional paragraphs, and
// optional list items with a bold lead. The {email} token in any text becomes
// a mailto link, so the address lives in lib/config.js only.
function withEmail(text) {
  const parts = text.split('{email}');
  if (parts.length === 1) return text;
  return parts.flatMap((part, i) =>
    i === 0 ? [part] : [<a key={i} href={`mailto:${CONTACT.email}`}>{CONTACT.email}</a>, part]
  );
}

export default function Legal({ t }) {
  return (
    <article className="container lg">
      <header className="lg__head">
        <h1>{t.title}</h1>
        <p className="lg__updated">{t.updated}</p>
        <p className="lg__intro">{t.intro}</p>
      </header>
      <div className="prose">
        {t.sections.map((s) => (
          <section key={s.h}>
            <h2>{s.h}</h2>
            {s.ps?.map((p) => (
              <p key={p}>{withEmail(p)}</p>
            ))}
            {s.items?.length > 0 && (
              <ul>
                {s.items.map((item) => (
                  <li key={item.text}>
                    {item.lead && <strong>{item.lead}</strong>}
                    {item.lead ? ' ' : ''}
                    {withEmail(item.text)}
                  </li>
                ))}
              </ul>
            )}
          </section>
        ))}
      </div>
    </article>
  );
}
