import Reveal from "./Reveal.jsx";
import { ArrowRightIcon } from "./Icons.jsx";
import "./About.css";

const FACTS = [
  { term: "18k", detail: "Solid gold — never plated or filled" },
  { term: "42", detail: "Hands at the bench, one piece at a time" },
  { term: "∞", detail: "Complimentary care for the life of the piece" },
];

export default function About() {
  return (
    <section id="about" className="section about">
      <div className="container about__inner">
        <Reveal className="about__media">
          <img
            src="/images/editorial-atelier.jpg"
            alt="A goldsmith shaping a fine gold ring at a sunlit workbench"
            loading="lazy"
          />
          <span className="about__stamp" aria-hidden="true">
            Est. 2014
          </span>
        </Reveal>

        <Reveal className="about__body" delay={140}>
          <span className="eyebrow">The Atelier</span>
          <h2>
            Unearthed,
            <br />
            <em>not manufactured.</em>
          </h2>
          <p>
            Every Desert Sands piece begins with a walk across the dunes — a
            study of how light falls, how sand settles, how a curve holds the
            eye. What follows is slow: hand-forged links, hand-set stones, a
            finish polished until it feels like water.
          </p>
          <p>
            We work in solid 18k gold only. No plating, no shortcuts — just
            metal with weight, made to be worn every day and passed on.
          </p>

          <dl className="about__facts">
            {FACTS.map((fact) => (
              <div key={fact.term}>
                <dt>{fact.term}</dt>
                <dd>{fact.detail}</dd>
              </div>
            ))}
          </dl>

          <a className="text-link" href="#journal">
            Read our story <ArrowRightIcon size={14} />
          </a>
        </Reveal>
      </div>
    </section>
  );
}
