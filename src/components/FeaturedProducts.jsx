import { Link } from "react-router-dom";
import products, { filters } from "../data/products.js";
import { useCart } from "../context/CartContext.jsx";
import Reveal from "./Reveal.jsx";
import { BagIcon } from "./Icons.jsx";
import "./Products.css";

export function ProductCard({ product }) {
  const { addItem } = useCart();
  const hasDiscount = Boolean(product.compareAt);

  return (
    <article className="product-card">
      <div className="product-card__media">
        <Link to={`/shop/${product.slug}`} aria-label={`View ${product.name}`}>
          <img src={product.image} alt={product.name} loading="lazy" />
        </Link>
        {product.badge && (
          <span
            className={`product-card__badge${
              product.badge === "New In" ? " product-card__badge--new" : ""
            }`}
          >
            {product.badge}
          </span>
        )}
        <button
          type="button"
          className="product-card__add"
          aria-label={`Add ${product.name} to bag`}
          onClick={() => addItem(product)}
        >
          <BagIcon size={15} />
          <span>Add to bag</span>
        </button>
      </div>

      <div className="product-card__body">
        <div className="product-card__text">
          <h3>
            <Link to={`/shop/${product.slug}`}>{product.name}</Link>
          </h3>
          <p className="product-card__price">
            {hasDiscount && (
              <s className="product-card__compare">${product.compareAt}</s>
            )}
            <span className={hasDiscount ? "product-card__now" : ""}>
              ${product.price}
            </span>
          </p>
        </div>
        <button
          type="button"
          className="product-card__icon"
          aria-label={`Add ${product.name} to bag`}
          onClick={() => addItem(product)}
        >
          <BagIcon size={16} />
        </button>
      </div>
    </article>
  );
}

export default function FeaturedProducts({ activeFilter, setActiveFilter }) {
  const visible = products.filter((product) => product.tags.includes(activeFilter));

  return (
    <section id="featured" className="section featured">
      <div className="container">
        <Reveal className="section-head">
          <span className="eyebrow">Crafted for Forever</span>
          <h2>See What&rsquo;s New Today</h2>
        </Reveal>

        <Reveal className="filter-tabs">
          <div className="filter-tabs__list" role="group" aria-label="Filter products">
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
          <span className="eyebrow">Solid 18k gold · Hand finished · Complimentary shipping</span>
        </div>
      </div>
    </section>
  );
}
