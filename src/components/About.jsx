import Reveal from "./Reveal.jsx";
import { ArrowRightIcon } from "./Icons.jsx";
import { useLanguage } from "../context/LanguageContext.jsx";
import "./About.css";

export default function About() {
  const { t } = useLanguage();
  const a = t.about;

  return (
    <section id="about" className="section about">
      <div className="container about__inner">
        <Reveal className="about__media">
          <img
            src="/images/editorial-atelier.jpg"
            alt={a.imageAlt}
            loading="lazy"
          />
          <span className="about__stamp" aria-hidden="true">
            {a.stamp}
          </span>
        </Reveal>

        <Reveal className="about__body" delay={140}>
          <span className="eyebrow">{a.eyebrow}</span>
          <h2>
            {a.titleLine1}
            <br />
            <em>{a.titleEm}</em>
          </h2>
          <p>{a.p1}</p>
          <p>{a.p2}</p>

          <dl className="about__facts">
            {a.facts.map((fact) => (
              <div key={fact.term}>
                <dt>{fact.term}</dt>
                <dd>{fact.detail}</dd>
              </div>
            ))}
          </dl>

          <a className="text-link" href="#journal">
            {a.link} <ArrowRightIcon size={14} />
          </a>
        </Reveal>
      </div>
    </section>
  );
}
