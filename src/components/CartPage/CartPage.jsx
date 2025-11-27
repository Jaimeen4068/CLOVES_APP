import React, { useContext } from "react";
import "./CartPage.scss";
import { CartContext } from "../../context/CartContext";
import { useNavigate } from "react-router-dom";

const CartPage = () => {
  const { cart, increaseQty, decreaseQty, removeItem, totalPrice } =
    useContext(CartContext);

  const navigate = useNavigate();

  return (
    <div className="cart-page container py-5">
      <div className="row">

        {/* LEFT SIDE – CART ITEMS */}
        <div className="col-md-8">
          <h2 className="mb-3">My cart</h2>
          <hr />

          {cart.length === 0 && <h4>Your cart is empty</h4>}

          {cart.map((item) => (
            <div className="cart-item-row d-flex align-items-center" key={item.id}>
              
              <div className="cart-img-box">
                <img src={item.image} alt={item.title} />
              </div>

              <div className="cart-details-box">
                <h5>{item.title}</h5>
                <p className="price-text">${item.price.toFixed(2)}</p>
              </div>

              {/* QTY */}
              <div className="cart-qty-box">
                <button onClick={() => decreaseQty(item.id)}>−</button>
                <span>{item.qty}</span>
                <button onClick={() => increaseQty(item.id)}>+</button>
              </div>

              {/* TOTAL PRICE */}
              <div className="cart-line-total">
                ${(item.qty * item.price).toFixed(2)}
              </div>

              {/* DELETE */}
              <button className="cart-delete-btn" onClick={() => removeItem(item.id)}>
                🗑
              </button>
            </div>
          ))}

          <hr />

          {/* PROMO CODE */}
          <div className="promo-section mt-3">
            <label className="promo-label">Enter a promo code</label>
            <div className="d-flex gap-3 mt-2">
              <input type="text" placeholder="e.g., SAVE50" className="promo-input" />
              <button className="apply-btn">Apply</button>
            </div>
          </div>
        </div>

        {/* RIGHT SIDE – ORDER SUMMARY */}
        <div className="col-md-4">
          <div className="summary-card">

            <h3>Order summary</h3>

            <div className="summary-row">
              <span>Subtotal</span>
              <span>${totalPrice.toFixed(2)}</span>
            </div>

            <div className="summary-row link">
              <span>Estimate Delivery</span>
            </div>

            <div className="summary-row total">
              <strong>Total</strong>
              <strong>${totalPrice.toFixed(2)}</strong>
            </div>

            {/* CHECKOUT BUTTON */}
            <button
              className="checkout-btn"
              onClick={() => navigate("/invoice")}
            >
              Checkout
            </button>

            <div className="secure-checkout">
              🔒 Secure Checkout
            </div>
          </div>
        </div>

      </div>
    </div>
  );
};

export default CartPage;
