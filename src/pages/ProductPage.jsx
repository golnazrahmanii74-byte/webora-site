import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import products from "../data/products.js";
import { useCart } from "../context/CartContext.jsx";
import Reveal from "../components/Reveal.jsx";
import { ProductCard } from "../components/FeaturedProducts.jsx";
import { CheckIcon, MinusIcon, PlusIcon } from "../components/Icons.jsx";
import "./ProductPage.css";

const METALS = ["18k Yellow Gold", "18k Rose Gold"];

export default function ProductPage() {
  const { slug } = useParams();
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
          <span className="eyebrow">Not found</span>
          <h1>This piece has left the atelier.</h1>
          <Link to="/#featured" className="btn btn--dark">
            Browse the collection
          </Link>
        </div>
      </main>
    );
  }

  const related = products.filter((item) => item.id !== product.id).slice(0, 3);

  return (
    <main id="main" className="product-page">
      <div className="container">
        <nav className="breadcrumbs" aria-label="Breadcrumb">
          <Link to="/">Home</Link>
          <span aria-hidden="true">/</span>
          <Link to="/#collections">Shop</Link>
          <span aria-hidden="true">/</span>
          <span aria-current="page">{product.name}</span>
        </nav>

        <div className="pdp">
          <div className="pdp__gallery">
            <figure className="pdp__frame">
              <img src={product.image} alt={product.name} />
            </figure>
            <p className="pdp__caption">
              Shot in direct desert light — {product.collection}
            </p>
          </div>

          <div className="pdp__info">
            <span className="eyebrow">{product.collection}</span>
            <h1>{product.name}</h1>

            <p className="pdp__price">
              {product.compareAt && (
                <s className="pdp__compare">${product.compareAt}</s>
              )}
              <span className="pdp__now">${product.price}</span>
              {product.badge && <span className="pdp__badge">{product.badge}</span>}
            </p>

            <p className="pdp__desc">{product.description}</p>

            <fieldset className="pdp__metals">
              <legend className="eyebrow">Metal</legend>
              <div className="pdp__metal-options">
                {METALS.map((option) => (
                  <button
                    key={option}
                    type="button"
                    className={`metal-option${metal === option ? " is-active" : ""}`}
                    aria-pressed={metal === option}
                    onClick={() => setMetal(option)}
                  >
                    {option}
                  </button>
                ))}
              </div>
            </fieldset>

            <div className="pdp__buy">
              <div className="qty qty--lg">
                <button
                  type="button"
                  aria-label="Decrease quantity"
                  onClick={() => setQty((value) => Math.max(1, value - 1))}
                >
                  <MinusIcon />
                </button>
                <span aria-label={`Quantity ${qty}`}>{qty}</span>
                <button
                  type="button"
                  aria-label="Increase quantity"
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
                Add to bag — ${product.price * qty}
              </button>
            </div>

            <ul className="pdp__assurances">
              <li>
                <CheckIcon size={13} /> Complimentary worldwide shipping over $150
              </li>
              <li>
                <CheckIcon size={13} /> 30-day returns, no questions asked
              </li>
              <li>
                <CheckIcon size={13} /> {product.metal} · {product.weight}
              </li>
            </ul>

            <details className="pdp__detail">
              <summary>Craftsmanship</summary>
              <p>
                Forged by hand in our Arizona atelier from solid 18k gold. Each
                piece is finished, inspected and signed by the goldsmith before
                it leaves the bench.
              </p>
            </details>
            <details className="pdp__detail">
              <summary>Shipping &amp; returns</summary>
              <p>
                Insured, tracked delivery within 2–4 business days domestically
                and 5–9 days internationally. Returns accepted within 30 days on
                unworn pieces.
              </p>
            </details>
          </div>
        </div>
      </div>

      <section className="section pdp__related" aria-labelledby="related-title">
        <div className="container">
          <Reveal className="section-head">
            <span className="eyebrow">Continue the collection</span>
            <h2 id="related-title">You may also like</h2>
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
