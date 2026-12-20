import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import { getProducts } from "../data/products.js";
import { useCart } from "../context/CartContext.jsx";
import { useLanguage } from "../context/LanguageContext.jsx";
import { formatNumber, formatPrice, interpolate } from "../i18n/format.js";
import Reveal from "../components/Reveal.jsx";
import { ProductCard } from "../components/FeaturedProducts.jsx";
import { CheckIcon, MinusIcon, PlusIcon } from "../components/Icons.jsx";
import "./ProductPage.css";

const METALS = ["yellow", "rose"];

export default function ProductPage() {
  const { slug } = useParams();
  const { lang, t } = useLanguage();
  const p = t.product;
  const products = getProducts(lang);
  const product = products.find((item) => item.slug === slug);
  const [metal, setMetal] = useState(METALS[0]);
  const [qty, setQty] = useState(1);
  const { addItem } = useCart();

  useEffect(() => {
    setMetal(METALS[0]);
    setQty(1);
  }, [slug]);

  if (!product) {
    return (
      <main id="main" className="product-page product-page--missing">
        <div className="container">
          <span className="eyebrow">{p.notFoundEyebrow}</span>
          <h1>{p.notFoundTitle}</h1>
          <Link to="/#featured" className="btn btn--dark">
            {p.notFoundCta}
          </Link>
        </div>
      </main>
    );
  }

  const related = products.filter((item) => item.id !== product.id).slice(0, 3);

  return (
    <main id="main" className="product-page">
      <div className="container">
        <nav className="breadcrumbs" aria-label={p.breadcrumbAria}>
          <Link to="/">{p.home}</Link>
          <span aria-hidden="true">/</span>
          <Link to="/#collections">{p.shop}</Link>
          <span aria-hidden="true">/</span>
          <span aria-current="page">{product.name}</span>
        </nav>

        <div className="pdp">
          <div className="pdp__gallery">
            <figure className="pdp__frame">
              <img src={product.image} alt={product.name} />
            </figure>
            <p className="pdp__caption">
              {interpolate(p.caption, { collection: product.collection })}
            </p>
          </div>

          <div className="pdp__info">
            <span className="eyebrow">{product.collection}</span>
            <h1>{product.name}</h1>

            <p className="pdp__price">
              {product.compareAt && (
                <s className="pdp__compare">{formatPrice(product.compareAt, lang)}</s>
              )}
              <span className="pdp__now">{formatPrice(product.price, lang)}</span>
              {product.badge && <span className="pdp__badge">{product.badge}</span>}
            </p>

            <p className="pdp__desc">{product.description}</p>

            <fieldset className="pdp__metals">
              <legend className="eyebrow">{p.metal}</legend>
              <div className="pdp__metal-options">
                {METALS.map((option) => (
                  <button
                    key={option}
                    type="button"
                    className={`metal-option${metal === option ? " is-active" : ""}`}
                    aria-pressed={metal === option}
                    onClick={() => setMetal(option)}
                  >
                    {p.metals[option]}
                  </button>
                ))}
              </div>
            </fieldset>

            <div className="pdp__buy">
              <div className="qty qty--lg">
                <button
                  type="button"
                  aria-label={p.decrease}
                  onClick={() => setQty((value) => Math.max(1, value - 1))}
                >
                  <MinusIcon />
                </button>
                <span aria-label={interpolate(p.quantity, { qty: formatNumber(qty, lang) })}>
                  {formatNumber(qty, lang)}
                </span>
                <button
                  type="button"
                  aria-label={p.increase}
                  onClick={() => setQty((value) => value + 1)}
                >
                  <PlusIcon />
                </button>
              </div>
              <button
                type="button"
                className="btn btn--dark pdp__add"
                onClick={() => addItem(product, { metal, qty })}
              >
                {interpolate(p.add, { price: formatPrice(product.price * qty, lang) })}
              </button>
            </div>

            <ul className="pdp__assurances">
              <li>
                <CheckIcon size={13} /> {p.assuranceShipping}
              </li>
              <li>
                <CheckIcon size={13} /> {p.assuranceReturns}
              </li>
              <li>
                <CheckIcon size={13} /> {product.metal} · {product.weight}
              </li>
            </ul>

            <details className="pdp__detail">
              <summary>{p.craftTitle}</summary>
              <p>{p.craftBody}</p>
            </details>
            <details className="pdp__detail">
              <summary>{p.shippingTitle}</summary>
              <p>{p.shippingBody}</p>
            </details>
          </div>
        </div>
      </div>

      <section className="section pdp__related" aria-labelledby="related-title">
        <div className="container">
          <Reveal className="section-head">
            <span className="eyebrow">{p.relatedEyebrow}</span>
            <h2 id="related-title">{p.relatedTitle}</h2>
          </Reveal>
          <div className="product-grid product-grid--related">
            {related.map((item) => (
              <ProductCard key={item.id} product={item} />
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}
