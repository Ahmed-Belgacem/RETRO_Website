import { useEffect } from "react";
import { formatPrice } from "../data/products";
import { useCart } from "../context/CartContext";

export default function CartPopup() {
  const {
    items,
    isOpen,
    cartCount,
    subtotal,
    increment,
    decrement,
    removeItem,
    closeCart,
  } = useCart();

  useEffect(() => {
    if (!isOpen) return undefined;

    const handleKey = (event) => {
      if (event.key === "Escape") closeCart();
    };

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    document.addEventListener("keydown", handleKey);

    return () => {
      document.body.style.overflow = previousOverflow;
      document.removeEventListener("keydown", handleKey);
    };
  }, [isOpen, closeCart]);

  if (!isOpen) return null;

  return (
    <div
      className="cartpop active"
      onClick={(event) => {
        if (event.target === event.currentTarget) closeCart();
      }}
    >
      <div className="cartcontent" role="dialog" aria-modal="true" aria-label="Your cart">
        <div className="cart-head-row">
          <div className="cart-head-left">
            <i className="fa-solid fa-cart-shopping" />
            <h2 className="carttitle">Your Cart</h2>
            <span className="cart-head-count">{cartCount}</span>
            <div className="badgey">
              <span className="cartitems">Item(s)</span>
            </div>
          </div>
          <button className="close-btn" onClick={closeCart} aria-label="Close cart">
            <i className="fa-solid fa-xmark" />
          </button>
        </div>

        <div className="cartdivide" />

        {items.length === 0 ? (
          <div className="row text-center my-4">
            <h3 className="carttitle2">Your Cart Is Empty</h3>
            <h5 className="cartsub">Add Some Items To Get Started</h5>
          </div>
        ) : (
          <div className="cart-items">
            {items.map((item) => (
              <div className="cart-item" key={item.id}>
                <div className="cart-item-name">{item.name}</div>
                <div className="cart-item-sub">
                  {formatPrice(item.price)} each
                </div>
                <div className="cart-item-bottom">
                  <div className="cart-item-controls">
                    <button
                      className="cart-minus"
                      onClick={() => decrement(item.id)}
                      aria-label={`Decrease quantity of ${item.name}`}
                    >
                      -
                    </button>
                    <span className="cart-qty">{item.quantity}</span>
                    <button
                      className="cart-plus"
                      onClick={() => increment(item.id)}
                      aria-label={`Increase quantity of ${item.name}`}
                    >
                      +
                    </button>
                  </div>
                  <div className="cart-prices">
                    <button
                      className="cart-delete"
                      onClick={() => removeItem(item.id)}
                      aria-label={`Remove ${item.name}`}
                    >
                      <i className="fa-regular fa-trash-can" />
                    </button>
                    <div className="cart-item-price">
                      {formatPrice(item.price * item.quantity)}
                    </div>
                  </div>
                </div>
              </div>
            ))}

            <div className="cart-summary">
              <span>Subtotal</span>
              <strong>{formatPrice(subtotal)}</strong>
            </div>
          </div>
        )}

        <div className="row">
          <button className="continue-btn" onClick={closeCart}>
            Continue Shopping
          </button>
        </div>
      </div>
    </div>
  );
}
