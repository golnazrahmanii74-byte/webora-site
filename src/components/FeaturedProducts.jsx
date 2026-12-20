import { Link } from "react-router-dom";
import { getFilters, getProducts } from "../data/products.js";
import { useCart } from "../context/CartContext.jsx";
import { useLanguage } from "../context/LanguageContext.jsx";
import { formatPrice, interpolate } from "../i18n/format.js";
import Reveal from "./Reveal.jsx";
import { BagIcon } from "./Icons.jsx";
import "./Products.css";

export function ProductCard({ product }) {
  const { addItem } = useCart();
  const { lang, t } = useLanguage();
  const hasDiscount = Boolean(product.compareAt);
  const viewLabel = interpolate(t.featured.viewAria, { name: product.name });
  const addLabel = interpolate(t.featured.addAria, { name: product.name });

  return (
    <article className="product-card">
      <div className="product-card__media">
        <Link to={`/shop/${product.slug}`} aria-label={viewLabel}>
          <img src={product.image} alt={product.name} loading="lazy" />
        </Link>
        {product.badge && (
          <span
            className={`product-card__badge${
              product.badgeNew ? " product-card__badge--new" : ""
            }`}
          >
            {product.badge}
          </span>
        )}
        <button
          type="button"
          className="product-card__add"
          aria-label={addLabel}
          onClick={() => addItem(product)}
        >
          <BagIcon size={15} />
          <span>{t.featured.addToBag}</span>
        </button>
      </div>

      <div className="product-card__body">
        <div className="product-card__text">
          <h3>
            <Link to={`/shop/${product.slug}`}>{product.name}</Link>
          </h3>
          <p className="product-card__price">
            {hasDiscount && (
              <s className="product-card__compare">
                {formatPrice(product.compareAt, lang)}
              </s>
            )}
            <span className={hasDiscount ? "product-card__now" : ""}>
              {formatPrice(product.price, lang)}
            </span>
          </p>
        </div>
        <button
          type="button"
          className="product-card__icon"
          aria-label={addLabel}
          onClick={() => addItem(product)}
        >
          <BagIcon size={16} />
        </button>
      </div>
    </article>
  );
}

export default function FeaturedProducts({ activeFilter, setActiveFilter }) {
  const { lang, t } = useLanguage();
  const products = getProducts(lang);
  const filters = getFilters(lang);
  const visible = products.filter((product) => product.tags.includes(activeFilter));

  return (
    <section id="featured" className="section featured">
      <div className="container">
        <Reveal className="section-head">
          <span className="eyebrow">{t.featured.eyebrow}</span>
          <h2>{t.featured.title}</h2>
        </Reveal>

        <Reveal className="filter-tabs">
          <div className="filter-tabs__list" role="group" aria-label={t.featured.filterAria}>
            {filters.map((filter) => (
              <button
                key={filter.id}
                type="button"
                className={`filter-tab${activeFilter === filter.id ? " is-active" : ""}`}
                aria-pressed={activeFilter === filter.id}
                onClick={() => setActiveFilter(filter.id)}
              >
                {filter.label}
              </button>
            ))}
          </div>
        </Reveal>

        <div className="product-grid" aria-live="polite">
          {visible.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>

        <div className="featured__footer">
          <span className="eyebrow">{t.featured.footer}</span>
        </div>
      </div>
    </section>
  );
}
