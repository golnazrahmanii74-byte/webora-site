import { useState } from "react";
import { journal } from "../data/products.js";
import Reveal from "./Reveal.jsx";
import { ArrowRightIcon } from "./Icons.jsx";
import "./Journal.css";

export default function Journal() {
  const [openIndex, setOpenIndex] = useState(null);

  return (
    <section id="journal" className="section journal">
      <div className="container">
        <Reveal className="section-head">
          <span className="eyebrow">The Journal</span>
          <h2>Notes from the Sand</h2>
        </Reveal>

        <div className="journal__grid">
          {journal.map((post, index) => {
            const isOpen = openIndex === index;
            return (
              <Reveal key={post.title} className="journal-card" delay={index * 100}>
                <article>
                  <div className="journal-card__media">
                    <img src={post.image} alt="" loading="lazy" />
                  </div>
                  <div className="journal-card__meta">
                    <span>{post.category}</span>
                    <span aria-hidden="true">·</span>
                    <span>{post.date}</span>
                  </div>
                  <h3>{post.title}</h3>
                  <p className="journal-card__excerpt">{post.excerpt}</p>
                  <div
                    className={`journal-card__more${isOpen ? " is-open" : ""}`}
                    id={`journal-body-${index}`}
                  >
                    <p>{post.body}</p>
                  </div>
                  <button
                    type="button"
                    className="text-link journal-card__toggle"
                    aria-expanded={isOpen}
                    aria-controls={`journal-body-${index}`}
                    onClick={() => setOpenIndex(isOpen ? null : index)}
                  >
                    {isOpen ? "Close story" : "Read the story"}
                    <ArrowRightIcon size={14} />
                  </button>
                </article>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
