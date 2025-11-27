import React from "react";
import "./Headers.scss";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faUser,
  faMagnifyingGlass,
  faLocationDot,
  faCartShopping,
} from "@fortawesome/free-solid-svg-icons";
import { faHeart } from "@fortawesome/free-regular-svg-icons";
import { useNavigate } from "react-router-dom";

const Headers = () => {
  const navigate = useNavigate();

  return (
    <header className="clovers-header">
      {/* 🔹 Top Red-Dark Bar */}
      <div className="top-bar">
        <div className="container-fluid d-flex justify-content-between align-items-center">
          <div className="left-links">
            <a href="#">About Us</a>
            <a href="#">Customer Support</a>
          </div>
          <div className="center-text">
            Shop on the go, download our app. <a href="#">Details</a>
          </div>
          <div
            className="right-login d-flex align-items-center"
            onClick={() => navigate("/login")}
            style={{ cursor: "pointer" }}
          >
            <FontAwesomeIcon icon={faUser} className="me-2" />
            <span>Log In</span>
          </div>
        </div>
      </div>

      {/* 🔹 Middle Red Section */}
      <div className="main-header">
        <div className="container-fluid d-flex justify-content-between align-items-center">
          {/* Left: Logo */}
          <div className="logo" onClick={() => navigate("/")} style={{ cursor: "pointer" }}>
            Clovers.
          </div>

          {/* Center: Search Icon */}
          <div className="search-icon">
            <FontAwesomeIcon icon={faMagnifyingGlass} />
          </div>

          {/* Right: Icons */}
          <div className="icons d-flex align-items-center gap-4">
            <FontAwesomeIcon icon={faLocationDot} />
            <FontAwesomeIcon icon={faHeart} />
            <div className="cart position-relative">
              <FontAwesomeIcon icon={faCartShopping} />
              <span className="count">0</span>
            </div>
          </div>
        </div>
      </div>

      {/* 🔹 Bottom White Navigation */}
      <nav className="bottom-nav">
        <div className="container-fluid d-flex justify-content-center align-items-center gap-5">
          <a href="#">Deals</a>
          <a href="#">Food</a>
          <a href="#">Beverages</a>
          <a href="#">Household</a>
          <a href="#">Personal Care</a>
          <a href="#" className="active">
            My Orders
          </a>
        </div>
      </nav>
    </header>
  );
};

export default Headers;
