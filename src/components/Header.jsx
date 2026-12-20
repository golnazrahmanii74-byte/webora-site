import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import AnnouncementTicker from "./AnnouncementTicker.jsx";
import SearchOverlay from "./SearchOverlay.jsx";
import LangToggle from "./LangToggle.jsx";
import { useCart } from "../context/CartContext.jsx";
import { useLanguage } from "../context/LanguageContext.jsx";
import { formatNumber, interpolate } from "../i18n/format.js";
import useLockBodyScroll from "../hooks/useLockBodyScroll.js";
import { BagIcon, CloseIcon, MenuIcon, SearchIcon } from "./Icons.jsx";
import "./Header.css";

export const NAV_LINKS = [
  { key: "home", to: "/" },
  { key: "shopBy", to: "/#collections" },
  { key: "about", to: "/#about" },
  { key: "gallery", to: "/#gallery" },
  { key: "blog", to: "/#journal" },
  { key: "faq", to: "/#faq" },
  { key: "contact", to: "/#contact" },
];

export default function Header({ overlay = false }) {
  const { count, openCart } = useCart();
  const { lang, t } = useLanguage();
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
  const bagLabel = interpolate(t.cart.bagAria, {
    count: formatNumber(count, lang),
    unit: count === 1 ? t.cart.itemSingular : t.cart.itemPlural,
  });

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
            <nav className="site-nav" aria-label={t.menu.primaryNav}>
              <ul className="site-nav__list">
                {NAV_LINKS.map((link) => (
                  <li key={link.key}>
                    <Link className="site-nav__link" to={link.to}>
                      {t.nav[link.key]}
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>
            <button
              type="button"
              className="icon-btn menu-toggle"
              aria-label={t.menu.open}
              aria-expanded={menuOpen}
              onClick={() => setMenuOpen(true)}
            >
              <MenuIcon />
            </button>
          </div>

          <Link to="/" className="brand" aria-label={t.brand.homeAria}>
            <span className="brand__main">{t.brand.main}</span>
            <span className="brand__sub">{t.brand.sub}</span>
          </Link>

          <div className="site-header__actions">
            <LangToggle />
            <button
              type="button"
              className="icon-btn"
              aria-label={t.search.aria}
              onClick={() => setSearchOpen(true)}
            >
              <SearchIcon />
            </button>
            <button
              type="button"
              className="icon-btn cart-btn"
              aria-label={bagLabel}
              onClick={openCart}
            >
              <BagIcon />
              <span className="cart-btn__count" aria-hidden="true">
                {formatNumber(count, lang)}
              </span>
            </button>
          </div>
        </div>
      </header>

      {menuOpen && (
        <div className="mobile-menu" role="dialog" aria-modal="true" aria-label={t.menu.label}>
          <div className="mobile-menu__top">
            <span className="brand brand--menu">
              <span className="brand__main">{t.brand.main}</span>
              <span className="brand__sub">{t.brand.sub}</span>
            </span>
            <div className="mobile-menu__actions">
              <LangToggle />
              <button
                type="button"
                className="icon-btn"
                aria-label={t.menu.close}
                onClick={() => setMenuOpen(false)}
                autoFocus
              >
                <CloseIcon />
              </button>
            </div>
          </div>
          <nav aria-label={t.menu.label}>
            <ul className="mobile-menu__list">
              {NAV_LINKS.map((link) => (
                <li key={link.key}>
                  <Link to={link.to} onClick={() => setMenuOpen(false)}>
                    {t.nav[link.key]}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
          <p className="mobile-menu__note">{t.menu.note}</p>
        </div>
      )}

      <SearchOverlay open={searchOpen} onClose={() => setSearchOpen(false)} />
    </>
  );
}
