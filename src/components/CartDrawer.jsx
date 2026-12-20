import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { useCart } from "../context/CartContext.jsx";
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
const money = (value) => `$${value.toLocaleString("en-US")}`;

export default function CartDrawer() {
  const { items, isOpen, closeCart, subtotal, count, updateQty, removeItem } = useCart();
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

  const remaining = Math.max(0, FREE_SHIPPING - subtotal);
  const progress = Math.min(100, (subtotal / FREE_SHIPPING) * 100);

  return (
    <div className="cart-overlay" onClick={closeCart}>
      <aside
        className="cart-drawer"
        role="dialog"
        aria-modal="true"
        aria-label="Shopping bag"
        onClick={(event) => event.stopPropagation()}
      >
        <header className="cart-drawer__head">
          <span className="eyebrow">Shopping bag — {count} {count === 1 ? "item" : "items"}</span>
          <button type="button" className="icon-btn" aria-label="Close bag" onClick={closeCart} autoFocus>
            <CloseIcon />
          </button>
        </header>

        {items.length === 0 ? (
          <div className="cart-empty">
            <BagIcon size={30} />
            <h2>Your bag is empty</h2>
            <p>Pieces you add will be held here until you are ready.</p>
            <button type="button" className="btn btn--dark" onClick={closeCart}>
              Continue shopping
            </button>
          </div>
        ) : (
          <>
            <div className="cart-ship">
              <p>
                {remaining > 0
                  ? `${money(remaining)} away from complimentary worldwide shipping.`
                  : "Complimentary worldwide shipping unlocked."}
              </p>
              <div className="cart-ship__bar">
                <span style={{ width: `${progress}%` }} />
              </div>
            </div>

            <ul className="cart-items">
              {items.map((item) => (
                <li className="cart-item" key={item.key}>
                  <img src={item.image} alt="" />
                  <div className="cart-item__body">
                    <Link to={`/shop/${item.slug}`} onClick={closeCart}>
                      {item.name}
                    </Link>
                    <span className="cart-item__metal">{item.metal}</span>
                    <div className="cart-item__row">
                      <div className="qty">
                        <button
                          type="button"
                          aria-label={`Decrease quantity of ${item.name}`}
                          onClick={() => updateQty(item.key, -1)}
                        >
                          <MinusIcon />
                        </button>
                        <span aria-label={`Quantity ${item.qty}`}>{item.qty}</span>
                        <button
                          type="button"
                          aria-label={`Increase quantity of ${item.name}`}
                          onClick={() => updateQty(item.key, 1)}
                        >
                          <PlusIcon />
                        </button>
                      </div>
                      <span className="cart-item__price">{money(item.price * item.qty)}</span>
                    </div>
                  </div>
                  <button
                    type="button"
                    className="cart-item__remove"
                    aria-label={`Remove ${item.name} from bag`}
                    onClick={() => removeItem(item.key)}
                  >
                    <TrashIcon />
                  </button>
                </li>
              ))}
            </ul>

            <footer className="cart-drawer__foot">
              <div className="cart-total">
                <span>Subtotal</span>
                <span>{money(subtotal)}</span>
              </div>
              <p className="cart-note">Taxes and duties calculated at checkout.</p>
              <button
                type="button"
                className="btn btn--gold cart-checkout"
                onClick={() => setCheckoutNote(true)}
              >
                Proceed to checkout <ArrowRightIcon size={15} />
              </button>
              <p className="cart-checkout-note" role="status">
                {checkoutNote
                  ? "Secure checkout opens here once payments are connected."
                  : ""}
              </p>
            </footer>
          </>
        )}
      </aside>
    </div>
  );
}
