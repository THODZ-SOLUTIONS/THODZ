import Image from 'next/image';
import { Screenshot } from '@/components/marketing/Screenshot';

/**
 * Case study visuals built from the project's showcase captures: the hero in
 * a laptop with a phone in front (or two phones for a phone-only app), and a
 * gallery of the remaining screens. Server components; no client JS.
 */
export function CaseDevices({ title, shots }) {
  const laptop = shots.desktop[0];
  const phones = laptop ? shots.mobile.slice(0, 1) : shots.mobile.slice(0, 2);
  if (!laptop && !phones.length) return null;
  const alt = (img) => `${title}: ${img.label}`;

  return (
    <div className={`case-devices v2-deck-scene${laptop ? '' : ' v2-deck-scene--phones'}`}>
      {laptop && (
        <div className="v2-laptop">
          <div className="v2-laptop-screen">
            <Image src={laptop.src} alt={alt(laptop)} width={laptop.w} height={laptop.h} priority sizes="(max-width: 960px) 92vw, 820px" />
          </div>
          <div className="v2-laptop-base" />
        </div>
      )}
      {phones.map((p, k) => (
        <div key={p.src} className="v2-phone" data-n={k}>
          <div className="v2-phone-screen">
            <Image
              src={p.src}
              alt={alt(p)}
              width={p.w}
              height={p.h}
              priority={!laptop}
              sizes={laptop ? '(max-width: 960px) 26vw, 220px' : '(max-width: 960px) 40vw, 300px'}
            />
          </div>
        </div>
      ))}
    </div>
  );
}

export function CaseGallery({ title, shots, heading }) {
  // The hero already shows the first desktop shot and the first phone(s).
  const desktop = shots.desktop.slice(1);
  const mobile = shots.desktop.length ? shots.mobile.slice(1) : shots.mobile.slice(2);
  if (!desktop.length && !mobile.length) return null;

  return (
    <div className="case-section">
      <h2 style={{ marginBottom: 20 }}>{heading}</h2>
      {desktop.length > 0 && (
        <div className="grid-2 case-gallery-desktop">
          {desktop.map((img) => (
            <Screenshot
              key={img.src}
              image={{ ...img, alt: `${title}: ${img.label}`, caption: img.label }}
              height={250}
              sizes="(max-width: 860px) 100vw, 440px"
            />
          ))}
        </div>
      )}
      {mobile.length > 0 && (
        <ul className="case-gallery-phones">
          {mobile.map((img) => (
            <li key={img.src}>
              <figure>
                <div className="v2-phone">
                  <div className="v2-phone-screen">
                    <Image src={img.src} alt={`${title}: ${img.label}`} width={img.w} height={img.h} sizes="(max-width: 680px) 42vw, 200px" />
                  </div>
                </div>
                <figcaption>{img.label}</figcaption>
              </figure>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
