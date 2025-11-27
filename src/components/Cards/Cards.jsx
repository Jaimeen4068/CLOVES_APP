import React, { useState, useContext } from "react";
import { useParams } from "react-router-dom";
import "./Cards.scss";
import { CartContext } from "../../context/CartContext";

const Cards = () => {
  const { id } = useParams();
  const { addToCart } = useContext(CartContext);

  const products = [
    {
      id: 1,
      title: "Hand Cream",
      price: 2.99,
      image: "/images/product1.avif",
    },
    {
      id: 2,
      title: "Herbal Tea 16 ct.",
      price: 3.99,
      image: "/images/product2.avif",
    },
    {
      id: 3,
      title: "Stawberries-1lb",
      price: 4.49,
      image: "/images/product3.avif",
    },
    {
      id: 4,
      title: "Hass Avocados - 1lb",
      price: 2.69,
      image: "/images/product4.avif",
    },
    {
      id: 5,
      title: "Boneless Chicken Things - 1lb",
      price: 4.04,
      image: "/images/product5.avif",
    },
  ];

  const startIndex = products.findIndex((p) => p.id == id);
  const [index, setIndex] = useState(startIndex >= 0 ? startIndex : 0);

  const nextSlide = () => setIndex((prev) => (prev + 1) % products.length);
  const prevSlide = () =>
    setIndex((prev) => (prev - 1 + products.length) % products.length);

  // -------------------------
  // QUANTITY STATE
  // -------------------------
  const [qty, setQty] = useState(1);

  const increase = () => setQty(qty + 1);
  const decrease = () => setQty(Math.max(1, qty - 1));

  const currentProduct = products[index];

  return (
    <div className="product-page">
      <button className="nav-btn left" onClick={prevSlide}>
        ❮
      </button>
      <button className="nav-btn right" onClick={nextSlide}>
        ❯
      </button>

      <div className="slider-wrapper">
        <div className="slide active">
          <img
            src={currentProduct.image}
            className="product-img"
            alt={currentProduct.title}
          />

          <h2 className="title">{currentProduct.title}</h2>
          <p className="price">${currentProduct.price}</p>

          {/* QUANTITY BUTTONS */}
          <div className="count-box">
            <button onClick={decrease}>−</button>
            <span>{qty}</span>
            <button onClick={increase}>+</button>
          </div>

          {/* ADD TO CART */}
          <button
            className="add-cart"
            onClick={() =>
              addToCart(
                {
                  id: currentProduct.id,
                  title: currentProduct.title,
                  image: currentProduct.image,
                  price: currentProduct.price,
                },
                qty
              )
            }
          >
            Add To Cart
          </button>
        </div>
      </div>
    </div>
  );
};

export default Cards;
