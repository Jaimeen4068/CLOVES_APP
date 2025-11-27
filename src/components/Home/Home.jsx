import React, { useContext, useState } from "react";
import { Link } from "react-router-dom";
import "./Home.scss";

// Font Awesome Icons
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faTruck,
  faBasketShopping,
  faHeadset,
  faMobileAlt,
} from "@fortawesome/free-solid-svg-icons";

// Images
import product1 from "../../assets/product1.avif";
import product2 from "../../assets/product2.avif";
import product3 from "../../assets/product3.avif";
import product4 from "../../assets/product4.avif";
import product5 from "../../assets/product5.avif";
import winesBg from "../../assets/wines.avif";
import cleaningImage from "../../assets/cleaning.avif";

import { CartContext } from "../../context/CartContext";

const Home = () => {
  const { addToCart } = useContext(CartContext);

  // -------------------------
  // QUANTITY MANAGEMENT
  // -------------------------
  const [quantities, setQuantities] = useState({});

  const getQty = (id) => quantities[id] || 1;

  const increase = (id) => {
    setQuantities((prev) => ({
      ...prev,
      [id]: getQty(id) + 1,
    }));
  };

  const decrease = (id) => {
    setQuantities((prev) => ({
      ...prev,
      [id]: Math.max(1, getQty(id) - 1),
    }));
  };

  // -------------------------
  // PRODUCT LIST
  // -------------------------
  const products = [
    {
      id: 1,
      image: product1,
      title: "Hand Cream",
      price: 2.99,
      label: "Best Deal",
    },
    {
      id: 2,
      image: product2,
      title: "Herbal Tea 16 ct.",
      price: 3.99,
      label: "Best Deal",
    },
    {
      id: 3,
      image: product3,
      title: "Strawberries - 1lb",
      price: 4.49,
      oldPrice: 4.99,
      label: "Best Deal",
    },
    {
      id: 4,
      image: product4,
      title: "Hass Avocados - 1lb",
      price: 2.69,
      oldPrice: 2.99,
      label: "Best Deal",
    },
    {
      id: 5,
      image: product5,
      title: "Boneless Chicken Thighs - 1lb",
      price: 4.04,
      oldPrice: 4.49,
      label: "Best Deal",
    },
  ];

  return (
    <div className="home-page">
      {/* HERO SECTION */}
      <div className="stock">
        <div className="text-content">
          <p className="tagline">Easy, Fresh & Convenient</p>
          <p className="tag">Stock Up on</p>
          <p className="tag">Daily Essentials</p>
          <p className="pere">Save Big on Your</p>
          <p className="pere">Favorite Brands</p>
          <button>Shop Now</button>
        </div>
      </div>

      {/* FEATURES SECTION */}
      <div className="features">
        <div className="feature">
          <FontAwesomeIcon icon={faTruck} className="feature-icon" />
          <div>
            <h4>Free Delivery</h4>
            <p>To Your Door</p>
          </div>
        </div>

        <div className="divider"></div>

        <div className="feature">
          <FontAwesomeIcon icon={faBasketShopping} className="feature-icon" />
          <div>
            <h4>Local Pickup</h4>
            <p>
              Check Out <a href="#">Locations</a>
            </p>
          </div>
        </div>

        <div className="divider"></div>

        <div className="feature">
          <FontAwesomeIcon icon={faHeadset} className="feature-icon" />
          <div>
            <h4>Available for You</h4>
            <p>
              <a href="#">Online Support</a> 24/7
            </p>
          </div>
        </div>

        <div className="divider"></div>

        <div className="feature">
          <FontAwesomeIcon icon={faMobileAlt} className="feature-icon" />
          <div>
            <h4>Order on the Go</h4>
            <p>
              <a href="#">Download</a> Our App
            </p>
          </div>
        </div>
      </div>

      {/* BEST DEALS SECTION */}
      <div className="bestdeal">
        <h2>Best Deals</h2>

        <div className="deal-container">
          {products.map((item) => (
            <div className="deal-card" key={item.id}>
              <span className="deal-label">{item.label}</span>

              <Link to={`/product/${item.id}`} className="deal-link">
                <img src={item.image} alt={item.title} className="deal-img" />
              </Link>

              <Link to={`/product/${item.id}`} className="deal-link">
                <p className="deal-title">{item.title}</p>
              </Link>

              <div className="price">
                {item.oldPrice && (
                  <span className="old-price">${item.oldPrice}</span>
                )}
                <span className="new-price">${item.price}</span>
              </div>

              {/* QUANTITY BUTTONS */}
              <div className="quantity-box">
                <button onClick={() => decrease(item.id)}>−</button>
                <span>{getQty(item.id)}</span>
                <button onClick={() => increase(item.id)}>+</button>
              </div>

              {/* ADD TO CART */}
              <button
                className="add-btn"
                onClick={(e) => {
                  e.preventDefault();
                  addToCart(
                    {
                      id: item.id,
                      title: item.title,
                      price: Number(item.price),
                      image: item.image,
                    },
                    getQty(item.id)
                  );
                }}
              >
                Add to Cart
              </button>
            </div>
          ))}
        </div>

        <div className="shop-btn-container">
          <button className="shop-deals-btn">Shop Best Deals</button>
        </div>
      </div>

      {/* WINE SECTION */}
      <div className="wines container my-5">
        <div className="row g-5 align-items-stretch">
          <div className="col-md-8">
            <div
              className="wine-card d-flex flex-column justify-content-center"
              style={{
                backgroundImage: `url(${winesBg})`,
                backgroundSize: "cover",
                backgroundPosition: "center",
              }}
            >
              <div className="limited-badge">Limited Supply</div>

              <p className="fw">It’s Wine O'Clock!</p>

              <h2 className="mb-3" style={{ fontSize: "60px" }}>
                Great Deals on <br />
                <span style={{ fontSize: "95px", fontWeight: "700" }}>
                  Selected Wines
                </span>
              </h2>

              <p className="mb-4" style={{ fontSize: "20px" }}>
                I'm a paragraph. Click here to add your own text and edit me.
              </p>

              <button className="shop-now">Shop Now</button>
            </div>
          </div>

          {/* CLEANING SECTION */}
          <div className="col-md-4">
            <div
              className="clean-card"
              style={{
                backgroundImage: `url(${cleaningImage})`,
              }}
            >
              <p
                className="fw-bold mb-1"
                style={{ fontSize: "30px", color: "black" }}
              >
                Deal of the Week
              </p>

              <h1
                style={{
                  fontSize: "95px",
                  color: "black",
                  fontWeight: "800",
                }}
              >
                40<span>%</span>
                <small>off</small>
              </h1>

              <p
                className="mb-4"
                style={{
                  color: "black",
                  fontSize: "40px",
                  fontWeight: "500",
                }}
              >
                Cleaning Supplies
              </p>

              <button className="shop-now">Shop Now</button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Home;
