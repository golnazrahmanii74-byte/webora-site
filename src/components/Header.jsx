import { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import AnnouncementTicker from "./AnnouncementTicker.jsx";
import SearchOverlay from "./SearchOverlay.jsx";
import { useCart } from "../context/CartContext.jsx";
import useLockBodyScroll from "../hooks/useLockBodyScroll.js";
import { BagIcon, CloseIcon, MenuIcon, SearchIcon } from "./Icons.jsx";
import "./Header.css";

export const NAV_LINKS = [
  { label: "Home", to: "/" },
  { label: "Shop By", to: "/#collections" },
  { label: "About", to: "/#about" },
  { label: "Gallery", to: "/#gallery" },
  { label: "Blog", to: "/#journal" },
  { label: "FAQ", to: "/#faq" },
  { label: "Contact", to: "/#contact" },
];

export default function Header({ overlay = false }) {
  const { count, openCart } = useCart();
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);

  useLockBodyScroll(menuOpen || searchOpen);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const solid = !overlay || scrolled;

  return (
    <>
      <header
        className={[
          "site-header",
          solid ? "is-solid" : "",
          scrolled ? "is-condensed" : "",
        ]
          .filter(Boolean)
          .join(" ")}
      >
        <AnnouncementTicker />
        <div className="site-header__bar">
          <div className="site-header__left">
            <nav className="site-nav" aria-label="Primary">
              <ul className="site-nav__list">
                {NAV_LINKS.map((link) => (
                  <li key={link.label}>
                    <Link className="site-nav__link" to={link.to}>
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>
            <button
              type="button"
              className="icon-btn menu-toggle"
              aria-label="Open menu"
              aria-expanded={menuOpen}
              onClick={() => setMenuOpen(true)}
            >
              <MenuIcon />
            </button>
          </div>

          <Link to="/" className="brand" aria-label="The Desert Sands Goldsmith — home">
            <span className="brand__main">The Desert Sands</span>
            <span className="brand__sub">Goldsmith</span>
          </Link>

          <div className="site-header__actions">
            <button
              type="button"
              className="icon-btn"
              aria-label="Search the collection"
              onClick={() => setSearchOpen(true)}
            >
              <SearchIcon />
            </button>
            <button
              type="button"
              className="icon-btn cart-btn"
              aria-label={`View shopping bag — ${count} ${count === 1 ? "item" : "items"}`}
              onClick={openCart}
            >
              <BagIcon />
              <span className="cart-btn__count" aria-hidden="true">
                {count}
              </span>
            </button>
          </div>
        </div>
      </header>

      {menuOpen && (
        <div className="mobile-menu" role="dialog" aria-modal="true" aria-label="Site menu">
          <div className="mobile-menu__top">
            <span className="brand brand--menu">
              <span className="brand__main">The Desert Sands</span>
              <span className="brand__sub">Goldsmith</span>
            </span>
            <button
              type="button"
              className="icon-btn"
              aria-label="Close menu"
              onClick={() => setMenuOpen(false)}
              autoFocus
            >
              <CloseIcon />
            </button>
          </div>
          <nav aria-label="Mobile">
            <ul className="mobile-menu__list">
              {NAV_LINKS.map((link) => (
                <li key={link.label}>
                  <Link to={link.to} onClick={() => setMenuOpen(false)}>
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
          <p className="mobile-menu__note">
            Fine gold jewellery, shaped by sun, wind and time.
          </p>
        </div>
      )}

      <SearchOverlay open={searchOpen} onClose={() => setSearchOpen(false)} />
    </>
  );
}
