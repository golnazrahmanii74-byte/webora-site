import { useState } from "react";
import { getFaqs } from "../data/products.js";
import { useLanguage } from "../context/LanguageContext.jsx";
import Reveal from "./Reveal.jsx";
import { PlusIcon } from "./Icons.jsx";
import "./Faq.css";

export default function Faq() {
  const { lang, t } = useLanguage();
  const items = getFaqs(lang);
  const [openIndex, setOpenIndex] = useState(0);

  return (
    <section id="faq" className="section faq">
      <div className="container faq__inner">
        <Reveal className="faq__intro">
          <span className="eyebrow">{t.faq.eyebrow}</span>
          <h2>
            {t.faq.titleLine1}
            <br />
            <em>{t.faq.titleEm}</em>
          </h2>
          <p>{t.faq.intro}</p>
        </Reveal>

        <div className="faq__list">
          {items.map((item, index) => {
            const isOpen = openIndex === index;
            return (
              <div className={`faq-item${isOpen ? " is-open" : ""}`} key={index}>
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
