import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { useCart } from "../context/CartContext.jsx";
import { useLanguage } from "../context/LanguageContext.jsx";
import { getProducts } from "../data/products.js";
import { formatNumber, formatPrice, interpolate } from "../i18n/format.js";
import useLockBodyScroll from "../hooks/useLockBodyScroll.js";
import {
  ArrowRightIcon,
  BagIcon,
  CloseIcon,
  MinusIcon,
  PlusIcon,
  TrashIcon,
} from "./Icons.jsx";
import "./CartDrawer.css";

const FREE_SHIPPING = 150;
const LEGACY_METALS = { "18k Yellow Gold": "yellow", "18k Rose Gold": "rose" };

export default function CartDrawer() {
  const { items, isOpen, closeCart, subtotal, count, updateQty, removeItem } = useCart();
  const { lang, t } = useLanguage();
  const c = t.cart;
  const [checkoutNote, setCheckoutNote] = useState(false);

  useLockBodyScroll(isOpen);

  useEffect(() => {
    if (!isOpen) return undefined;
    setCheckoutNote(false);
    const onKeyDown = (event) => {
      if (event.key === "Escape") closeCart();
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [isOpen, closeCart]);

  if (!isOpen) return null;

  const products = getProducts(lang);
  const money = (value) => formatPrice(value, lang);
  const remaining = Math.max(0, FREE_SHIPPING - subtotal);
  const progress = Math.min(100, (subtotal / FREE_SHIPPING) * 100);
  const headText = interpolate(c.head, {
    count: formatNumber(count, lang),
    unit: count === 1 ? c.itemSingular : c.itemPlural,
  });

  const resolveItem = (item) => {
    const product = products.find((entry) => entry.id === item.id);
    const metalKey = item.metalId ?? LEGACY_METALS[item.metal];
    const metalLabel =
      metalKey === "yellow" || metalKey === "rose"
        ? c.metals[metalKey]
        : product?.metal ?? item.metal ?? "";
    return {
      name: product?.name ?? item.name ?? item.slug,
      metalLabel,
    };
  };

  return (
    <div className="cart-overlay" onClick={closeCart}>
      <aside
        className="cart-drawer"
        role="dialog"
        aria-modal="true"
        aria-label={c.aria}
        onClick={(event) => event.stopPropagation()}
      >
        <header className="cart-drawer__head">
          <span className="eyebrow">{headText}</span>
          <button type="button" className="icon-btn" aria-label={c.close} onClick={closeCart} autoFocus>
            <CloseIcon />
          </button>
        </header>

        {items.length === 0 ? (
          <div className="cart-empty">
            <BagIcon size={30} />
            <h2>{c.emptyTitle}</h2>
            <p>{c.emptyText}</p>
            <button type="button" className="btn btn--dark" onClick={closeCart}>
              {c.continue}
            </button>
          </div>
        ) : (
          <>
            <div className="cart-ship">
              <p>
                {remaining > 0
                  ? interpolate(c.remaining, { amount: money(remaining) })
                  : c.unlocked}
              </p>
              <div className="cart-ship__bar">
                <span style={{ width: `${progress}%` }} />
              </div>
            </div>

            <ul className="cart-items">
              {items.map((item) => {
                const { name, metalLabel } = resolveItem(item);
                return (
                  <li className="cart-item" key={item.key}>
                    <img src={item.image} alt="" />
                    <div className="cart-item__body">
                      <Link to={`/shop/${item.slug}`} onClick={closeCart}>
                        {name}
                      </Link>
                      <span className="cart-item__metal">{metalLabel}</span>
                      <div className="cart-item__row">
                        <div className="qty">
                          <button
                            type="button"
                            aria-label={interpolate(c.decrease, { name })}
                            onClick={() => updateQty(item.key, -1)}
                          >
                            <MinusIcon />
                          </button>
                          <span
                            aria-label={interpolate(c.quantity, {
                              qty: formatNumber(item.qty, lang),
                            })}
                          >
                            {formatNumber(item.qty, lang)}
                          </span>
                          <button
                            type="button"
                            aria-label={interpolate(c.increase, { name })}
                            onClick={() => updateQty(item.key, 1)}
                          >
                            <PlusIcon />
                          </button>
                        </div>
                        <span className="cart-item__price">
                          {money(item.price * item.qty)}
                        </span>
                      </div>
                    </div>
                    <button
                      type="button"
                      className="cart-item__remove"
                      aria-label={interpolate(c.remove, { name })}
                      onClick={() => removeItem(item.key)}
                    >
                      <TrashIcon />
                    </button>
                  </li>
                );
              })}
            </ul>

            <footer className="cart-drawer__foot">
              <div className="cart-total">
                <span>{c.subtotal}</span>
                <span>{money(subtotal)}</span>
              </div>
              <p className="cart-note">{c.taxNote}</p>
              <button
                type="button"
                className="btn btn--gold cart-checkout"
                onClick={() => setCheckoutNote(true)}
              >
                {c.checkout} <ArrowRightIcon size={15} />
              </button>
              <p className="cart-checkout-note" role="status">
                {checkoutNote ? c.checkoutNote : ""}
              </p>
            </footer>
          </>
        )}
      </aside>
    </div>
  );
}
