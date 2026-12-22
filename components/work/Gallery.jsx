import { srcSetFor } from '@/lib/img';

// Wider than 4:5 tall and a capture is a full page, not a screen: it is shown
// in a frame with a capped height, top-aligned, so the first thing a visitor
// sees is the top of the page and the image that paints first is not a
// several-screen scroll. The file itself is unchanged.
const TALL = 1.25;
const SIZES = '(max-width: 60rem) 100vw, 50vw';

// The screenshots of one case study, each in a figure with its alt text and,
// when the data has one, a caption. Renders nothing for a study without images,
// so there is never an empty frame. `images`: [{ src, w, h, alt, caption }].
export default function Gallery({ images, label }) {
  if (!images?.length) return null;
  return (
    <section className="cs-gallery" aria-label={label}>
      <div className="container">
        <ul className="cs-shots">
          {images.map((img, i) => {
            const first = i === 0;
            const tall = img.h / img.w > TALL;
            const el = (
              <img
                src={img.src}
                {...srcSetFor(img.src, SIZES)}
                width={img.w}
                height={img.h}
                alt={img.alt}
                loading={first ? 'eager' : 'lazy'}
                fetchPriority={first ? 'high' : undefined}
                decoding={first ? undefined : 'async'}
              />
            );
            return (
              <li key={img.src}>
                <figure className="cs-shot">
                  {tall ? <div className="cs-shot__frame">{el}</div> : el}
                  {img.caption ? <figcaption>{img.caption}</figcaption> : null}
                </figure>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
