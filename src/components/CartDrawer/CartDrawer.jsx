import React, { useContext } from "react";
import { useNavigate } from "react-router-dom";
import { CartContext } from "../../context/CartContext";
import "./CartDrawer.scss";

const CartDrawer = () => {
  const navigate = useNavigate();
  const {
    cart,
    isOpen,
    setIsOpen,
    increaseQty,
    decreaseQty,
    removeItem,
    totalPrice,
  } = useContext(CartContext);

  return (
    <>
      {/* Overlay */}
      {isOpen && (
        <div
          className="drawer-overlay show"
          onClick={() => setIsOpen(false)}
        />
      )}

      {/* Drawer */}
      <div className={`drawer ${isOpen ? "open" : ""}`}>
        <div className="drawer-head">
          <h3>Cart ({cart.length})</h3>
          <button className="close" onClick={() => setIsOpen(false)}>
            ✖
          </button>
        </div>

        <div className="drawer-body">
          {cart.length === 0 && (
            <div className="empty">
              <p>Your cart is empty</p>
            </div>
          )}

          {cart.map((item) => (
            <div className="cart-item" key={item.id}>
              <div className="img-wrap">
                <img src={item.image} alt={item.title} />
              </div>

              <div className="meta">
                <h4 className="title">{item.title}</h4>
                <p className="price">${item.price.toFixed(2)}</p>

                <div className="qty">
                  <button onClick={() => decreaseQty(item.id)}>−</button>
                  <span>{item.qty}</span>
                  <button onClick={() => increaseQty(item.id)}>+</button>
                </div>
              </div>

              <button
                className="del"
                onClick={() => removeItem(item.id)}
              >
                🗑
              </button>
            </div>
          ))}
        </div>

        <div className="drawer-foot">
          <div className="total">
            <span>Total</span>
            <strong>${totalPrice.toFixed(2)}</strong>
          </div>

          <button
            className="checkout"
            onClick={() => {
              setIsOpen(false);
              navigate("/cart");
            }}
          >
            Checkout
          </button>
        </div>
      </div>
    </>
  );
};

export default CartDrawer;
