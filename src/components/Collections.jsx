import { collections } from "../data/products.js";
import Reveal from "./Reveal.jsx";
import "./Collections.css";

export default function Collections({ onSelect }) {
  return (
    <section id="collections" className="section collections">
      <div className="container">
        <Reveal className="section-head">
          <span className="eyebrow">Elevate Your Style</span>
          <h2>The Sands Collections</h2>
        </Reveal>

        <div className="collections__grid">
          {collections.map((collection, index) => (
            <Reveal
              key={collection.title}
              delay={index * 110}
              className={`collection-card collection-card--${index}`}
            >
              <a
                href="#featured"
                className="collection-card__link"
                onClick={(event) => {
                  event.preventDefault();
                  onSelect(collection.filter);
                }}
              >
                <span className="collection-card__media">
                  <img
                    src={collection.image}
                    alt={`${collection.title} — ${collection.caption}`}
                    loading="lazy"
                  />
                </span>
                <span className="collection-card__pill">{collection.title}</span>
              </a>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
