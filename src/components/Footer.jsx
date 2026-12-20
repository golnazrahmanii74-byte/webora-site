import { useState } from "react";
import { Link } from "react-router-dom";
import { ArrowRightIcon, InstagramIcon, PinterestIcon, SparkleIcon } from "./Icons.jsx";
import "./Footer.css";

export default function Footer() {
  const [subscribed, setSubscribed] = useState(false);

  return (
    <footer id="contact" className="footer">
      <div className="container footer__top">
        <div className="footer__brand">
          <span className="brand brand--footer">
            <span className="brand__main">The Desert Sands</span>
            <span className="brand__sub">Goldsmith</span>
          </span>
          <p className="footer__tagline">
            Fine gold jewellery, shaped by sun, wind and time.
          </p>
          <div className="footer__socials">
            <a href="#gallery" aria-label="View our gallery on the site">
              <InstagramIcon />
            </a>
            <a href="#gallery" aria-label="View our pinned collections">
              <PinterestIcon />
            </a>
          </div>
        </div>

        <div className="footer__newsletter">
          <span className="eyebrow">The List</span>
          <h2>Private access, quietly delivered.</h2>
          <form
            className="newsletter"
            onSubmit={(event) => {
              event.preventDefault();
              setSubscribed(true);
              event.currentTarget.reset();
            }}
          >
            <label className="visually-hidden" htmlFor="newsletter-email">
              Email address
            </label>
            <input
              id="newsletter-email"
              type="email"
              name="email"
              required
              placeholder="Email address"
              autoComplete="email"
            />
            <button type="submit" className="newsletter__submit" aria-label="Subscribe to the list">
              <ArrowRightIcon size={16} />
            </button>
          </form>
          <p className="footer__newsletter-note" aria-live="polite">
            {subscribed
              ? "Thank you — you are on the list."
              : "New pieces, atelier notes and private sales. No noise."}
          </p>
        </div>
      </div>

      <div className="container footer__grid">
        <div className="footer__col">
          <span className="footer__heading">Explore</span>
          <ul>
            <li><Link to="/#collections">Shop by collection</Link></li>
            <li><Link to="/#featured">New arrivals</Link></li>
            <li><Link to="/#about">The atelier</Link></li>
            <li><Link to="/#journal">The journal</Link></li>
          </ul>
        </div>

        <div className="footer__col">
          <span className="footer__heading">Care</span>
          <ul>
            <li><Link to="/#faq">Shipping &amp; delivery</Link></li>
            <li><Link to="/#faq">Returns &amp; exchanges</Link></li>
            <li><Link to="/#faq">Repairs &amp; resizing</Link></li>
            <li><Link to="/#faq">Jewellery care</Link></li>
          </ul>
        </div>

        <div className="footer__col footer__col--contact">
          <span className="footer__heading">The Atelier</span>
          <p>
            By appointment only
            <br />
            Scottsdale, Arizona
          </p>
          <a href="mailto:atelier@desertsands.gold" className="footer__email">
            atelier@desertsands.gold
          </a>
          <p className="footer__hours">Mon–Fri, 10am–5pm MST</p>
        </div>

        <div className="footer__col footer__col--mark">
          <SparkleIcon size={26} />
          <p>Solid 18k gold. Hand-finished. Made to be kept.</p>
        </div>
      </div>

      <div className="container footer__bottom">
        <span>© 2026 The Desert Sands Goldsmith</span>
        <span className="footer__legal">
          <a href="#faq">Privacy</a>
          <a href="#faq">Terms</a>
          <a href="#faq">Accessibility</a>
        </span>
      </div>
    </footer>
  );
}
