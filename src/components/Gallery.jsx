import { getGallery } from "../data/products.js";
import { useLanguage } from "../context/LanguageContext.jsx";
import Reveal from "./Reveal.jsx";
import "./Gallery.css";

export default function Gallery() {
  const { lang, t } = useLanguage();
  const items = getGallery(lang);

  return (
    <section id="gallery" className="section gallery">
      <div className="container">
        <Reveal className="section-head">
          <span className="eyebrow">{t.gallery.eyebrow}</span>
          <h2>{t.gallery.title}</h2>
        </Reveal>

        <div className="gallery__grid">
          {items.map((item, index) => (
            <Reveal
              key={item.image}
              className={`gallery__item gallery__item--${index}`}
              delay={index * 90}
            >
              <figure>
                <img src={item.image} alt={item.caption} loading="lazy" />
                <figcaption>{item.caption}</figcaption>
              </figure>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
