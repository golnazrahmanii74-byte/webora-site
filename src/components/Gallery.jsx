import { gallery } from "../data/products.js";
import Reveal from "./Reveal.jsx";
import "./Gallery.css";

export default function Gallery() {
  return (
    <section id="gallery" className="section gallery">
      <div className="container">
        <Reveal className="section-head">
          <span className="eyebrow">In the Field</span>
          <h2>The Desert Gallery</h2>
        </Reveal>

        <div className="gallery__grid">
          {gallery.map((item, index) => (
            <Reveal
              key={item.caption}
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
