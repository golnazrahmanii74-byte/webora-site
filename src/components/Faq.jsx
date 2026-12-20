import { useState } from "react";
import { faqs } from "../data/products.js";
import Reveal from "./Reveal.jsx";
import { PlusIcon } from "./Icons.jsx";
import "./Faq.css";

export default function Faq() {
  const [openIndex, setOpenIndex] = useState(0);

  return (
    <section id="faq" className="section faq">
      <div className="container faq__inner">
        <Reveal className="faq__intro">
          <span className="eyebrow">Questions</span>
          <h2>
            Before you
            <br />
            <em>wear it.</em>
          </h2>
          <p>
            Everything worth knowing about our gold, our shipping and the care
            of a piece meant to outlast the season.
          </p>
        </Reveal>

        <div className="faq__list">
          {faqs.map((item, index) => {
            const isOpen = openIndex === index;
            return (
              <div className={`faq-item${isOpen ? " is-open" : ""}`} key={item.question}>
                <h3>
                  <button
                    type="button"
                    className="faq-item__question"
                    aria-expanded={isOpen}
                    aria-controls={`faq-answer-${index}`}
                    onClick={() => setOpenIndex(isOpen ? -1 : index)}
                  >
                    <span>{item.question}</span>
                    <span className="faq-item__icon" aria-hidden="true">
                      <PlusIcon size={15} />
                    </span>
                  </button>
                </h3>
                <div
                  className="faq-item__answer"
                  id={`faq-answer-${index}`}
                  role="region"
                  hidden={!isOpen}
                >
                  <p>{item.answer}</p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
