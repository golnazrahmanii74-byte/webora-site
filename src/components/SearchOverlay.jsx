import { useEffect, useRef, useState } from "react";
import { useNavigate } from "react-router-dom";
import { getProducts } from "../data/products.js";
import { useLanguage } from "../context/LanguageContext.jsx";
import { formatPrice, interpolate } from "../i18n/format.js";
import { CloseIcon, SearchIcon } from "./Icons.jsx";
import "./SearchOverlay.css";

export default function SearchOverlay({ open, onClose }) {
  const { lang, t } = useLanguage();
  const s = t.search;
  const [query, setQuery] = useState("");
  const inputRef = useRef(null);
  const navigate = useNavigate();

  useEffect(() => {
    if (!open) return undefined;
    setQuery("");
    const frame = requestAnimationFrame(() => inputRef.current?.focus());
    const onKeyDown = (event) => {
      if (event.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKeyDown);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [open, onClose]);

  if (!open) return null;

  const products = getProducts(lang);
  const term = query.trim().toLowerCase();
  const results = term
    ? products.filter((product) =>
        `${product.name} ${product.collection} ${product.metal}`
          .toLowerCase()
          .includes(term)
      )
    : [];

  const openProduct = (slug) => {
    onClose();
    navigate(`/shop/${slug}`);
  };

  return (
    <div className="search-overlay" role="dialog" aria-modal="true" aria-label={s.aria}>
      <div className="search-overlay__inner">
        <div className="search-overlay__top">
          <span className="eyebrow">{s.eyebrow}</span>
          <button type="button" className="icon-btn" aria-label={s.close} onClick={onClose}>
            <CloseIcon />
          </button>
        </div>

        <form
          className="search-field"
          role="search"
          onSubmit={(event) => {
            event.preventDefault();
            if (results[0]) openProduct(results[0].slug);
          }}
        >
          <SearchIcon size={22} />
          <input
            ref={inputRef}
            type="search"
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder={s.placeholder}
            aria-label={s.inputAria}
          />
        </form>

        <div className="search-overlay__body" aria-live="polite">
          {!term && (
            <div className="search-overlay__suggestions">
              <span className="eyebrow">{s.popular}</span>
              {s.suggestions.map((word) => (
                <button
                  key={word}
                  type="button"
                  className="search-chip"
                  onClick={() => setQuery(word)}
                >
                  {word}
                </button>
              ))}
            </div>
          )}

          {term && results.length === 0 && (
            <p className="search-overlay__empty">
              {interpolate(s.empty, { query })}
            </p>
          )}

          {results.length > 0 && (
            <ul className="search-results">
              {results.map((product) => (
                <li key={product.id}>
                  <button
                    type="button"
                    className="search-result"
                    onClick={() => openProduct(product.slug)}
                  >
                    <img src={product.image} alt="" loading="lazy" />
                    <span className="search-result__text">
                      <span className="search-result__name">{product.name}</span>
                      <span className="search-result__meta">{product.collection}</span>
                    </span>
                    <span className="search-result__price">
                      {formatPrice(product.price, lang)}
                    </span>
                  </button>
                </li>
              ))}
            </ul>
          )}
        </div>
      </div>
    </div>
  );
}
