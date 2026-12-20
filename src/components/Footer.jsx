import { useState } from "react";
import { Link } from "react-router-dom";
import { ArrowRightIcon, InstagramIcon, PinterestIcon, SparkleIcon } from "./Icons.jsx";
import { useLanguage } from "../context/LanguageContext.jsx";
import "./Footer.css";

const EXPLORE_LINKS = ["/#collections", "/#featured", "/#about", "/#journal"];

export default function Footer() {
  const { t } = useLanguage();
  const f = t.footer;
  const [subscribed, setSubscribed] = useState(false);

  return (
    <footer id="contact" className="footer">
      <div className="container footer__top">
        <div className="footer__brand">
          <span className="brand brand--footer">
            <span className="brand__main">{t.brand.main}</span>
            <span className="brand__sub">{t.brand.sub}</span>
          </span>
          <p className="footer__tagline">{f.tagline}</p>
          <div className="footer__socials">
            <a href="#gallery" aria-label={f.galleryAria}>
              <InstagramIcon />
            </a>
            <a href="#gallery" aria-label={f.collectionsAria}>
              <PinterestIcon />
            </a>
          </div>
        </div>

        <div className="footer__newsletter">
          <span className="eyebrow">{f.newsletterEyebrow}</span>
          <h2>{f.newsletterTitle}</h2>
          <form
            className="newsletter"
            onSubmit={(event) => {
              event.preventDefault();
              setSubscribed(true);
              event.currentTarget.reset();
            }}
          >
            <label className="visually-hidden" htmlFor="newsletter-email">
              {f.emailLabel}
            </label>
            <input
              id="newsletter-email"
              type="email"
              name="email"
              required
              placeholder={f.emailPlaceholder}
              autoComplete="email"
            />
            <button type="submit" className="newsletter__submit" aria-label={f.subscribeAria}>
              <ArrowRightIcon size={16} />
            </button>
          </form>
          <p className="footer__newsletter-note" aria-live="polite">
            {subscribed ? f.subscribed : f.newsletterNote}
          </p>
        </div>
      </div>

      <div className="container footer__grid">
        <div className="footer__col">
          <span className="footer__heading">{f.explore}</span>
          <ul>
            {EXPLORE_LINKS.map((to, index) => (
              <li key={to}>
                <Link to={to}>{f.exploreLinks[index]}</Link>
              </li>
            ))}
          </ul>
        </div>

        <div className="footer__col">
          <span className="footer__heading">{f.care}</span>
          <ul>
            {f.careLinks.map((label) => (
              <li key={label}>
                <Link to="/#faq">{label}</Link>
              </li>
            ))}
          </ul>
        </div>

        <div className="footer__col footer__col--contact">
          <span className="footer__heading">{f.atelier}</span>
          <p>
            {f.appointment}
            <br />
            {f.location}
          </p>
          <a href={`mailto:${f.email}`} className="footer__email">
            {f.email}
          </a>
          <p className="footer__hours">{f.hours}</p>
        </div>

        <div className="footer__col footer__col--mark">
          <SparkleIcon size={26} />
          <p>{f.mark}</p>
        </div>
      </div>

      <div className="container footer__bottom">
        <span>{f.copyright}</span>
        <span className="footer__legal">
          {f.legal.map((label) => (
            <a key={label} href="#faq">
              {label}
            </a>
          ))}
        </span>
      </div>
    </footer>
  );
}
