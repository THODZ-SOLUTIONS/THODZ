// The screenshots of one case study, each in a figure with its alt text and,
// when the data has one, a caption. Renders nothing for a study without images,
// so there is never an empty frame. `images`: [{ src, w, h, alt, caption }].
export default function Gallery({ images, label }) {
  if (!images?.length) return null;
  return (
    <section className="cs-gallery" aria-label={label}>
      <div className="container">
        <ul className="cs-shots">
          {images.map((img, i) => (
            <li key={img.src}>
              <figure className="cs-shot">
                <img src={img.src} width={img.w} height={img.h} alt={img.alt} loading={i === 0 ? 'eager' : 'lazy'} />
                {img.caption ? <figcaption>{img.caption}</figcaption> : null}
              </figure>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
