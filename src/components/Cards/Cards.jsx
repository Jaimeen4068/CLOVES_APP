import React, { useEffect, useState } from "react";
import "./Cards.scss";

const Cards = () => {
  const [products, setProducts] = useState([]);
  const [quantity, setQuantity] = useState({});

  // Fetch Products From API
  useEffect(() => {
    fetch("http://localhost:5000/api/products")
      .then((res) => res.json())
      .then((data) => {
        setProducts(data);

        // Set default quantity = 1 for each product
        const initialQty = {};
        data.forEach((item) => {
          initialQty[item._id] = 1;
        });
        setQuantity(initialQty);
      })
      .catch((err) => console.log(err));
  }, []);

  // Increase Quantity
  const increaseQty = (id) => {
    setQuantity({
      ...quantity,
      [id]: quantity[id] + 1,
    });
  };

  // Decrease Quantity
  const decreaseQty = (id) => {
    if (quantity[id] > 1) {
      setQuantity({
        ...quantity,
        [id]: quantity[id] - 1,
      });
    }
  };

  // Add To Cart
  const addToCart = (product) => {
    const cartItem = {
      ...product,
      quantity: quantity[product._id],
    };

    console.log("Added to Cart:", cartItem);

    // OPTIONAL: Save in LocalStorage
    let cart = JSON.parse(localStorage.getItem("cart")) || [];
    cart.push(cartItem);
    localStorage.setItem("cart", JSON.stringify(cart));

    alert("Product added to cart!");
  };

  return (
    <div className="cards-container">
      {products.map((item) => (
        <div className="card" key={item._id}>
          <div className="best-deal">Best Deal</div>

          <img src={item.image} alt={item.name} />

          <h3>{item.name}</h3>

          {item.oldPrice > 0 && (
            <p className="old-price">${item.oldPrice}</p>
          )}

          <p className="price">${item.price}</p>

          {/* Quantity Controls */}
          <div className="qty-control">
            <button onClick={() => decreaseQty(item._id)}>-</button>
            <span>{quantity[item._id]}</span>
            <button onClick={() => increaseQty(item._id)}>+</button>
          </div>

          <button
            className="add-btn"
            onClick={() => addToCart(item)}
          >
            Add to Cart
          </button>
        </div>
      ))}
    </div>
  );
};

export default Cards;
