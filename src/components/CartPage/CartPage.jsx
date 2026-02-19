import React, { useContext } from "react";
import "./CartPage.scss";
import { CartContext } from "../../context/CartContext";
import { useNavigate } from "react-router-dom";

const CartPage = () => {
  const navigate = useNavigate();

  const {
    cart,
    increaseQty,
    decreaseQty,
    removeItem,
    totalPrice,
  } = useContext(CartContext);

  return (
    <div className="fk-cart-wrapper">
      <div className="fk-cart-container">

        {/* LEFT SECTION */}
        <div className="fk-cart-left">
          <h2 className="cart-heading">My Cart ({cart.length})</h2>

          {cart.length === 0 && (
            <div className="empty-box">
              <h3>Your cart is empty</h3>
            </div>
          )}

          {cart.map((item) => (
            <div className="fk-cart-card" key={item.id}>
              <div className="fk-image">
                <img src={item.image} alt={item.title} />
              </div>

              <div className="fk-details">
                <h4>{item.title}</h4>
                <p className="fk-price">
                  ₹{item.price.toFixed(2)}
                </p>

                <div className="fk-qty">
                  <button onClick={() => decreaseQty(item.id)}>−</button>
                  <span>{item.qty}</span>
                  <button onClick={() => increaseQty(item.id)}>+</button>
                </div>
              </div>

              <div className="fk-right">
                <h4>
                  ₹{(item.qty * item.price).toFixed(2)}
                </h4>

                <button
                  className="fk-remove"
                  onClick={() => removeItem(item.id)}
                >
                  REMOVE
                </button>
              </div>
            </div>
          ))}
        </div>

        {/* RIGHT SECTION */}
        <div className="fk-cart-right">
          <div className="price-box">
            <h3>PRICE DETAILS</h3>

            <div className="price-row">
              <span>Price ({cart.length} items)</span>
              <span>₹{totalPrice.toFixed(2)}</span>
            </div>

            <div className="price-row total">
              <strong>Total Amount</strong>
              <strong>₹{totalPrice.toFixed(2)}</strong>
            </div>

            <button
              className="fk-checkout"
              onClick={() => navigate("/invoice")}
            >
              PLACE ORDER
            </button>
          </div>
        </div>

      </div>
    </div>
  );
};

export default CartPage;
