import { useCallback, useState } from "react";
import ScrollReveal from "../ScrollReveal/ScrollReveal.jsx";
import "./PhotoGallery.scss";

/**
 * Reusable “Our Moments” gallery for templates and customer invitations.
 * @param {{ images: { src: string, alt?: string }[], eyebrow?: string, title?: string, caption?: string, className?: string }} props
 */
export default function PhotoGallery({
  images = [],
  eyebrow = "CAPTURED WITH LOVE",
  title = "Our Moments",
  caption = "",
  className = "",
}) {
  const [index, setIndex] = useState(0);
  const count = images.length;

  const go = useCallback(
    (delta) => {
      if (count < 1) return;
      setIndex((i) => (i + delta + count) % count);
    },
    [count]
  );

  if (count === 0) return null;

  const current = images[index];

  return (
    <ScrollReveal as="section" className={`photo-gallery ${className}`.trim()} aria-label={title}>
      <p className="photo-gallery__eyebrow font-sans">{eyebrow}</p>
      <h2 className="photo-gallery__title font-script">{title}</h2>

      <div className="photo-gallery__stage">
        <button
          type="button"
          className="photo-gallery__nav photo-gallery__nav--prev"
          onClick={() => go(-1)}
          aria-label="Previous photo"
        >
          ‹
        </button>
        <p className="photo-gallery__frame">
          <img src={current.src} alt={current.alt ?? ""} decoding="async" />
        </p>
        <button
          type="button"
          className="photo-gallery__nav photo-gallery__nav--next"
          onClick={() => go(1)}
          aria-label="Next photo"
        >
          ›
        </button>
      </div>

      {caption ? <p className="photo-gallery__caption font-display">{caption}</p> : null}

      {count > 1 ? (
        <ul className="photo-gallery__thumbs" aria-label="Gallery thumbnails">
          {images.map((img, i) => (
            <li key={img.src}>
              <button
                type="button"
                className={i === index ? "is-active" : undefined}
                onClick={() => setIndex(i)}
                aria-label={`Show photo ${i + 1}`}
                aria-current={i === index ? "true" : undefined}
              >
                <img src={img.src} alt="" decoding="async" />
              </button>
            </li>
          ))}
        </ul>
      ) : null}
    </ScrollReveal>
  );
}